// Server-only submission logic, kept separate from the route so it can be tested.
import { parseContribution, type ContributionInput } from "../validation";

export const MAX_BODY_BYTES = 16 * 1024;

export type RpcResult = "created" | "duplicate" | "conflict" | "rate_limited";
export type SubmitFn = (input: ContributionInput) => Promise<RpcResult>;

export type HandlerDeps = {
  enabled: boolean;
  submit: SubmitFn;
};

export type HandlerResponse = { status: number; body: { status?: string; error?: string } };

function json(status: number, body: HandlerResponse["body"]): HandlerResponse {
  return { status, body };
}

function sameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function handleContribution(
  req: { headers: Headers; text: () => Promise<string> },
  deps: HandlerDeps,
): Promise<HandlerResponse> {
  if (!deps.enabled) return json(503, { error: "closed" });

  // Same-origin only. This blocks other websites from posting here;
  // it is not bot protection (that's the honeypot and the rate limit).
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!sameOrigin(req.headers.get("origin"), host)) return json(403, { error: "forbidden" });

  const type = req.headers.get("content-type") ?? "";
  if (!type.toLowerCase().startsWith("application/json")) return json(415, { error: "invalid_request" });

  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return json(413, { error: "invalid_request" });

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return json(400, { error: "invalid_request" });
  }
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return json(413, { error: "invalid_request" });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "invalid_request" });
  }

  const parsed = parseContribution(body);
  if (!parsed.ok) return json(400, { error: parsed.error });

  // Honeypot filled: almost certainly a bot. Pretend it worked, store nothing.
  if (parsed.honeypot) return json(201, { status: "created" });

  let result: RpcResult;
  try {
    result = await deps.submit(parsed.value);
  } catch (err) {
    // Log the failure type only. Never log the idea text.
    console.error("submit_contribution failed:", err instanceof Error ? err.name : "unknown");
    return json(500, { error: "server" });
  }

  switch (result) {
    case "created":
      return json(201, { status: "created" });
    case "duplicate":
      return json(200, { status: "created" });
    case "conflict":
      return json(409, { error: "conflict" });
    case "rate_limited":
      return json(429, { error: "rate_limited" });
    default:
      return json(500, { error: "server" });
  }
}
