# Brainstorm & Chill

An open, bilingual (EN/ES) design experiment: visitors read a short research story, pick one of three "How might we" challenges, and send an anonymous idea. Ideas are stored privately in Supabase. Built with Next.js + TypeScript and deployed on Vercel.

Design and product decisions are logged in [`DECISIONS.md`](DECISIONS.md).

## Project map

| Where | What |
|---|---|
| `lib/deck.ts` | The 30 original cards (Spanish verbatim, English adaptations), stable IDs `card-01…card-30` |
| `lib/challenges.ts` | The three HMW questions (English exact, Spanish faithful) |
| `lib/i18n/en.ts`, `lib/i18n/es.ts` | All interface copy and research text |
| `components/` | The page: `Experience` (layout, language), `ContributionForm`, `Plates` (charts), `PrivacyNotice` |
| `app/api/contributions/route.ts` | The only server endpoint (POST) |
| `lib/validation.ts` | Validation shared by browser and server |
| `supabase/migrations/001_contributions.sql` | Table, security, rate limit, retention helper |
| `tests/` | Unit, API and database tests |

## 1. Run it locally

Requires Node 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see section 3)
npm run dev                  # http://localhost:3000
```

Submissions stay closed (`503`) until `SUBMISSIONS_ENABLED=true`.

Checks:

```bash
npm test            # unit, API and database tests (database tests run real Postgres in memory)
npm run typecheck
npm run build
```

## 2. Supabase (database)

1. Create a project at supabase.com. Choose an EU region.
2. Open **SQL Editor**, paste the whole of `supabase/migrations/001_contributions.sql` and run it.
3. Open **Project Settings → API Keys** and copy:
   - the **Project URL** → `SUPABASE_URL`
   - a **secret key** (`sb_secret_…`), or the legacy `service_role` key → `SUPABASE_SECRET_KEY`

   Never use the secret key in the browser and never prefix it with `NEXT_PUBLIC_`.
4. Optional but recommended: create a second project for testing (preview deployments), so test data never mixes with real ideas.

What the migration sets up:
- Row Level Security on, with **no policies**: visitors can't read, change or delete anything. Only the server writes, through the `submit_contribution` function.
- A global rate limit (10 ideas per minute and 120 per hour across all visitors). To change it, edit the defaults in the function and run it again.
- Duplicate protection: a retried submission with the same token never creates a second row.

## 3. Environment variables

| Variable | Secret? | Value |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | no | Your production URL, e.g. `https://brainstorm-and-chill.vercel.app` (used for the LinkedIn preview) |
| `NEXT_PUBLIC_OWNER_NAME` | no | The name shown in the privacy notice and footer |
| `NEXT_PUBLIC_PRIVACY_CONTACT` | no | Where people can ask for deletion, e.g. an email address |
| `SUPABASE_URL` | yes | From step 2 |
| `SUPABASE_SECRET_KEY` | yes | From step 2. If you connected Supabase through Vercel's integration, it sets `SUPABASE_SERVICE_ROLE_KEY` and `SUPABASE_URL` for you; the app accepts those names too |
| `SUBMISSIONS_ENABLED` | no | `true` to accept ideas; anything else keeps the form closed |

## 4. GitHub

```bash
git init
git add .
git status        # check: no .env files and no private research documents
git commit -m "Brainstorm & Chill MVP"
```

Create an empty repository on GitHub (it can be private), then:

```bash
git remote add origin https://github.com/<your-user>/brainstorm-and-chill.git
git branch -M main
git push -u origin main
```

Keep the research handoff and the original prototype **outside** this folder. `.gitignore` blocks common names, but it isn't a guarantee.

## 5. Vercel

1. vercel.com → **Add New → Project** → import the GitHub repository. Framework: Next.js (detected automatically).
2. **Settings → Environment Variables**: add the six variables from section 3.
   - Production: real Supabase project, `SUBMISSIONS_ENABLED=false` for now.
   - Preview: test Supabase project, if you made one.
3. Deploy. Every push to `main` redeploys production.
4. Once you know the final URL, set `NEXT_PUBLIC_SITE_URL` to it and redeploy (needed for the LinkedIn preview image).

Rollback: in Vercel → **Deployments**, open an earlier deployment and choose **Promote to Production**.

## 6. Launch checklist

- [ ] Fill in `NEXT_PUBLIC_OWNER_NAME` and `NEXT_PUBLIC_PRIVACY_CONTACT`. Until then, the privacy notice shows "[to be completed before launch]".
- [ ] Read the privacy notice in both languages (`lib/i18n/*.ts` → `privacy`) and confirm you're happy with it. I'm not a lawyer; if you need certainty about GDPR, ask one.
- [ ] Read all the copy aloud in both languages and fix anything that doesn't sound like you.
- [ ] Set `SUBMISSIONS_ENABLED=true` in Production and redeploy.
- [ ] Smoke test on the real URL, on your phone: send one idea in English and one in Spanish, one with a prompt and one without. Check they appear in Supabase (**Table Editor → contributions**). Try an idea with `@` and confirm it's blocked.
- [ ] Delete your test rows (see section 7).
- [ ] Check the LinkedIn preview with LinkedIn's Post Inspector before posting.

## 7. Review, export and delete contributions

- **Review:** Supabase → **Table Editor → contributions**.
- **Export:** same view → **Export → CSV**. Each row includes the challenge (`hmw_id`), the prompts viewed and the one visible when the idea was sent. Viewed prompts are context, not evidence that a prompt caused an idea.
- **Delete one idea** (for example after a deletion request), in the SQL editor:
  ```sql
  delete from public.contributions where id = '<row id>';
  ```
- **Delete test rows** before launch:
  ```sql
  delete from public.contributions where created_at < now();  -- removes everything sent so far
  ```
- **Retention (six months):** once a month, run
  ```sql
  select public.delete_expired_contributions();  -- returns how many rows were deleted
  ```
  Put a monthly reminder in your calendar. Supabase pauses free projects after a week without activity; restore them from the dashboard if that happens.

## Known limitations

- The rate limit is global, not per person: a burst of spam can pause submissions for everyone for a minute. That is the trade-off for not storing IP addresses.
- Rejecting `@` also blocks harmless uses like "5 reps @ 60 kg". This is deliberate for the MVP.
- Vercel and Supabase may log technical data such as IP addresses in their own infrastructure. The privacy notice says so.
- The LinkedIn preview can only be verified after deployment.
