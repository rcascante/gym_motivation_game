-- Brainstorm & Chill: private contribution storage.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
-- Rollback instructions are at the end of this file.

-- 1. Table -------------------------------------------------------------------
create table if not exists public.contributions (
  id                uuid primary key default gen_random_uuid(),
  hmw_id            smallint not null check (hmw_id between 1 and 3),
  idea_text         text not null
                      check (char_length(btrim(idea_text)) between 1 and 2000)
                      check (position('@' in idea_text) = 0),
  viewed_prompt_ids text[] not null default '{}'
                      check (cardinality(viewed_prompt_ids) <= 30),
  active_prompt_id  text,
  language          text not null check (language in ('en', 'es')),
  created_at        timestamptz not null default now(),
  submission_token  uuid not null unique,
  constraint active_prompt_was_viewed
    check (active_prompt_id is null or active_prompt_id = any (viewed_prompt_ids))
);

comment on table public.contributions is
  'Anonymous ideas from the Brainstorm & Chill site. No names, emails, IPs or device identifiers. Retention: 6 months.';

create index if not exists contributions_created_at_idx on public.contributions (created_at);

-- 2. Lock it down --------------------------------------------------------------
-- RLS on, and no policies at all: anon and authenticated users can do nothing.
-- Only the server (service role / secret key) writes, through the function below.
alter table public.contributions enable row level security;
alter table public.contributions force row level security;
revoke all on table public.contributions from anon, authenticated;

-- 3. Submission function -------------------------------------------------------
-- Does three things atomically:
--   a) Idempotency: the same submission_token with the same content returns the
--      original row instead of creating a duplicate. Same token + different
--      content is a conflict.
--   b) Global rate limit, safe under concurrency: an advisory transaction lock
--      serialises submissions, so the count can't be raced.
--   c) Insert.
-- Returns one of: 'created', 'duplicate', 'conflict', 'rate_limited'.
create or replace function public.submit_contribution(
  p_hmw_id smallint,
  p_idea_text text,
  p_viewed_prompt_ids text[],
  p_active_prompt_id text,
  p_language text,
  p_submission_token uuid,
  p_limit_per_minute int default 10,
  p_limit_per_hour int default 120
)
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  existing public.contributions%rowtype;
  recent_minute int;
  recent_hour int;
begin
  -- One global lock for all submissions (key is arbitrary but fixed).
  perform pg_advisory_xact_lock(424242);

  select * into existing from public.contributions where submission_token = p_submission_token;
  if found then
    if existing.hmw_id = p_hmw_id
       and existing.idea_text = p_idea_text
       and existing.language = p_language
       and existing.viewed_prompt_ids = coalesce(p_viewed_prompt_ids, '{}')
       and existing.active_prompt_id is not distinct from p_active_prompt_id then
      return 'duplicate';
    end if;
    return 'conflict';
  end if;

  select count(*) into recent_minute from public.contributions
    where created_at > now() - interval '1 minute';
  select count(*) into recent_hour from public.contributions
    where created_at > now() - interval '1 hour';
  if recent_minute >= p_limit_per_minute or recent_hour >= p_limit_per_hour then
    return 'rate_limited';
  end if;

  insert into public.contributions
    (hmw_id, idea_text, viewed_prompt_ids, active_prompt_id, language, submission_token)
  values
    (p_hmw_id, p_idea_text, coalesce(p_viewed_prompt_ids, '{}'), p_active_prompt_id, p_language, p_submission_token);

  return 'created';
end;
$$;

revoke all on function public.submit_contribution(smallint, text, text[], text, text, uuid, int, int) from public, anon, authenticated;
grant execute on function public.submit_contribution(smallint, text, text[], text, text, uuid, int, int) to service_role;

-- 4. Retention helper ------------------------------------------------------------
-- Deletes contributions older than six months. Run manually from the SQL editor:
--   select public.delete_expired_contributions();
create or replace function public.delete_expired_contributions()
returns int
language sql
security definer
set search_path = public, pg_temp
as $$
  with deleted as (
    delete from public.contributions
    where created_at < now() - interval '6 months'
    returning 1
  )
  select count(*)::int from deleted;
$$;

revoke all on function public.delete_expired_contributions() from public, anon, authenticated;
grant execute on function public.delete_expired_contributions() to service_role;

-- Rollback (destroys all contributions; export first):
--   drop function if exists public.delete_expired_contributions();
--   drop function if exists public.submit_contribution(smallint, text, text[], text, text, uuid, int, int);
--   drop table if exists public.contributions;
