// Runs the real migration against an in-process Postgres (PGlite) and checks
// idempotency, the global rate limit, constraints and that public roles can't read.
import { beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import path from "node:path";

const migration = readFileSync(path.join(__dirname, "../supabase/migrations/001_contributions.sql"), "utf8");

let db: PGlite;
let n = 0;
const token = () => `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`;

async function submit(t: string, text = "An idea worth trying", limits: [number, number] = [10, 120]) {
  const r = await db.query<{ submit_contribution: string }>(
    "select public.submit_contribution($1::smallint, $2, $3::text[], $4, $5, $6::uuid, $7, $8)",
    [1, text, ["card-01"], "card-01", "en", t, limits[0], limits[1]],
  );
  return r.rows[0].submit_contribution;
}

beforeEach(async () => {
  db = new PGlite();
  // Roles that exist in every Supabase project.
  await db.exec("create role anon; create role authenticated; create role service_role;");
  await db.exec(migration);
});

describe("database", () => {
  it("creates a contribution", async () => {
    expect(await submit(token())).toBe("created");
    const r = await db.query<{ count: number }>("select count(*)::int as count from public.contributions");
    expect(r.rows[0].count).toBe(1);
  });

  it("treats an identical retry as a duplicate, not a second row", async () => {
    const t = token();
    expect(await submit(t)).toBe("created");
    expect(await submit(t)).toBe("duplicate");
    const r = await db.query<{ count: number }>("select count(*)::int as count from public.contributions");
    expect(r.rows[0].count).toBe(1);
  });

  it("rejects reuse of a token with different content", async () => {
    const t = token();
    await submit(t, "first version");
    expect(await submit(t, "second version")).toBe("conflict");
  });

  it("enforces the global per-minute limit", async () => {
    for (let i = 0; i < 3; i++) expect(await submit(token(), "idea", [3, 120])).toBe("created");
    expect(await submit(token(), "idea", [3, 120])).toBe("rate_limited");
  });

  it("enforces the global per-hour limit", async () => {
    await db.exec(`insert into public.contributions (hmw_id, idea_text, language, submission_token, created_at)
      select 1, 'old', 'en', gen_random_uuid(), now() - interval '30 minutes' from generate_series(1, 5)`);
    expect(await submit(token(), "idea", [10, 5])).toBe("rate_limited");
  });

  it("refuses @ and over-long text at the database level too", async () => {
    await expect(submit(token(), "mail me@x.com")).rejects.toThrow();
    await expect(submit(token(), "a".repeat(2001))).rejects.toThrow();
  });

  it("does not let public roles read, write or call the function", async () => {
    await submit(token());
    for (const role of ["anon", "authenticated"]) {
      await db.exec(`set role ${role}`);
      await expect(db.query("select * from public.contributions")).rejects.toThrow(/permission denied/);
      await expect(db.query("insert into public.contributions (hmw_id, idea_text, language, submission_token) values (1,'x','en',gen_random_uuid())")).rejects.toThrow(/permission denied/);
      await expect(db.query("delete from public.contributions")).rejects.toThrow(/permission denied/);
      await expect(db.query("select public.submit_contribution(1::smallint,'x',array[]::text[],null,'en',gen_random_uuid())")).rejects.toThrow(/permission denied/);
      await db.exec("reset role");
    }
  });

  it("deletes contributions older than six months", async () => {
    await db.exec(`insert into public.contributions (hmw_id, idea_text, language, submission_token, created_at)
      values (1, 'old idea', 'en', gen_random_uuid(), now() - interval '7 months')`);
    await submit(token());
    const r = await db.query<{ n: number }>("select public.delete_expired_contributions() as n");
    expect(r.rows[0].n).toBe(1);
    const left = await db.query<{ count: number }>("select count(*)::int as count from public.contributions");
    expect(left.rows[0].count).toBe(1);
  });
});
