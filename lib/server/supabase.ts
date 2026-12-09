import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { ContributionInput } from "../validation";
import type { RpcResult } from "./handle-contribution";

// Server-only credentials. Never prefix these with NEXT_PUBLIC_.
function client() {
  // Accepts the names set manually (SUPABASE_SECRET_KEY) and the ones the
  // Vercel ↔ Supabase integration creates (SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_URL).
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("MissingSupabaseConfig");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function submitToSupabase(input: ContributionInput): Promise<RpcResult> {
  const { data, error } = await client().rpc("submit_contribution", {
    p_hmw_id: input.hmwId,
    p_idea_text: input.ideaText,
    p_viewed_prompt_ids: input.viewedPromptIds,
    p_active_prompt_id: input.activePromptId,
    p_language: input.language,
    p_submission_token: input.submissionToken,
  });
  if (error) throw new Error("SupabaseRpcError");
  if (data === "created" || data === "duplicate" || data === "conflict" || data === "rate_limited") return data;
  throw new Error("UnexpectedRpcResult");
}
