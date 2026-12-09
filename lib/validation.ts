// Shared validation used by both the browser form and the server endpoint.
// The server never trusts the client: it re-runs everything here.

import { isHmwId, type HmwId } from "./challenges";
import { getCard, isCardId } from "./deck";

export const MAX_IDEA_LENGTH = 2000;
export const MAX_VIEWED_PROMPTS = 30;

export type Locale = "en" | "es";

export type IdeaError = "empty" | "too_short" | "too_long" | "at_sign";

/** Checks the idea text. Returns null when valid. Never modifies the text. */
export function validateIdeaText(raw: string): IdeaError | null {
  const text = raw.trim();
  if (text.length === 0) return "empty";
  if (text.includes("@")) return "at_sign";
  if (text.length > MAX_IDEA_LENGTH) return "too_long";
  // "Meaningful": at least three letters or digits in total (any script).
  const meaningful = text.match(/[\p{L}\p{N}]/gu)?.length ?? 0;
  if (meaningful < 3) return "too_short";
  return null;
}

export type ContributionInput = {
  hmwId: HmwId;
  ideaText: string;
  viewedPromptIds: string[];
  activePromptId: string | null;
  language: Locale;
  submissionToken: string;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type ParseResult =
  | { ok: true; value: ContributionInput; honeypot: boolean }
  | { ok: false; error: "invalid_request" | IdeaError };

/** Validates an untrusted request body against the app's known content. */
export function parseContribution(body: unknown): ParseResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, error: "invalid_request" };
  const b = body as Record<string, unknown>;

  const honeypot = typeof b.website === "string" && b.website.trim().length > 0;

  if (!isHmwId(b.hmwId)) return { ok: false, error: "invalid_request" };
  const hmwId = b.hmwId;

  if (b.language !== "en" && b.language !== "es") return { ok: false, error: "invalid_request" };

  if (typeof b.submissionToken !== "string" || !UUID_RE.test(b.submissionToken)) {
    return { ok: false, error: "invalid_request" };
  }

  if (!Array.isArray(b.viewedPromptIds) || b.viewedPromptIds.length > MAX_VIEWED_PROMPTS) {
    return { ok: false, error: "invalid_request" };
  }
  const viewed: string[] = [];
  for (const id of b.viewedPromptIds) {
    if (!isCardId(id) || !getCard(id)!.hmw.includes(hmwId)) return { ok: false, error: "invalid_request" };
    if (!viewed.includes(id)) viewed.push(id);
  }

  let active: string | null = null;
  if (b.activePromptId !== null && b.activePromptId !== undefined) {
    if (!isCardId(b.activePromptId) || !viewed.includes(b.activePromptId)) return { ok: false, error: "invalid_request" };
    active = b.activePromptId;
  }

  if (typeof b.ideaText !== "string") return { ok: false, error: "invalid_request" };
  const textError = validateIdeaText(b.ideaText);
  if (textError) return { ok: false, error: textError };

  return {
    ok: true,
    honeypot,
    value: {
      hmwId,
      ideaText: b.ideaText.trim(),
      viewedPromptIds: viewed,
      activePromptId: active,
      language: b.language,
      submissionToken: b.submissionToken,
    },
  };
}
