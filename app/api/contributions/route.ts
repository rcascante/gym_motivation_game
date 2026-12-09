import { NextResponse } from "next/server";
import { handleContribution } from "@/lib/server/handle-contribution";
import { submitToSupabase } from "@/lib/server/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const res = await handleContribution(request, {
    enabled: process.env.SUBMISSIONS_ENABLED === "true",
    submit: submitToSupabase,
  });
  return NextResponse.json(res.body, {
    status: res.status,
    headers: { "Cache-Control": "no-store" },
  });
}
