// Round state for the game. Pure functions so the flow can be unit-tested;
// the provider persists the state in localStorage so drafts and progress
// survive navigation and reloads.

import { GOOD_INTENTIONS_DECK, isGoodIntentionsCardId, type CardId } from "./good-intentions-deck";

export const IDEAS_PER_ROUND = 5;
export const ROUND_STORAGE_KEY = "gi-round-v1";

export type Step = "turn" | "write" | "saved" | "closed";
export type CloseReason = "voluntary";

export type Round = {
  order: CardId[];
  index: number;
  step: Step;
  ideas: number;
  drafts: Partial<Record<CardId, string>>;
  tokens: Partial<Record<CardId, string>>;
  viewed: CardId[];
  closeReason: CloseReason | null;
};

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newRound(random: () => number = Math.random): Round {
  const order = shuffle(GOOD_INTENTIONS_DECK.map((c) => c.id), random);
  return { order, index: 0, step: "turn", ideas: 0, drafts: {}, tokens: {}, viewed: [order[0]], closeReason: null };
}

export const currentCard = (r: Round): CardId => r.order[r.index % r.order.length];

export function isActive(r: Round | null): r is Round {
  return !!r && r.step !== "closed";
}

/** Next card in the shuffled deck; wraps around after the tenth. Keeps drafts per card. */
export function nextCard(r: Round): Round {
  const index = (r.index + 1) % r.order.length;
  const id = r.order[index];
  return { ...r, index, step: "turn", viewed: r.viewed.includes(id) ? r.viewed : [...r.viewed, id] };
}

export const startWriting = (r: Round): Round => ({ ...r, step: "write" });

export function setDraft(r: Round, text: string): Round {
  const id = currentCard(r);
  return { ...r, drafts: { ...r.drafts, [id]: text } };
}

/** Same token for the same card until it is sent, so a retry is idempotent on the server. */
export function tokenFor(r: Round, makeId: () => string): { round: Round; token: string } {
  const id = currentCard(r);
  const existing = r.tokens[id];
  if (existing) return { round: r, token: existing };
  const token = makeId();
  return { round: { ...r, tokens: { ...r.tokens, [id]: token } }, token };
}

export function ideaSaved(r: Round): Round {
  const id = currentCard(r);
  const drafts = { ...r.drafts };
  const tokens = { ...r.tokens };
  delete drafts[id];
  delete tokens[id];
  return { ...r, drafts, tokens, ideas: Math.min(IDEAS_PER_ROUND, r.ideas + 1), step: "saved" };
}

export const close = (r: Round, reason: CloseReason): Round => ({ ...r, step: "closed", closeReason: reason });

/** Defensive parse of whatever is in storage. Returns null if it isn't a valid round. */
export function parseRound(raw: string | null): Round | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    if (!d || typeof d !== "object") return null;
    const order = Array.isArray(d.order) ? d.order.filter(isGoodIntentionsCardId) : [];
    if (order.length !== GOOD_INTENTIONS_DECK.length) return null;
    const steps: Step[] = ["turn", "write", "saved", "closed"];
    const clean = (o: unknown) =>
      Object.fromEntries(
        Object.entries(o && typeof o === "object" ? (o as Record<string, unknown>) : {}).filter(
          ([k, v]) => isGoodIntentionsCardId(k) && typeof v === "string",
        ),
      ) as Partial<Record<CardId, string>>;
    return {
      order,
      index: Number.isInteger(d.index) && d.index >= 0 ? d.index % order.length : 0,
      step: steps.includes(d.step) ? d.step : "turn",
      ideas: Number.isInteger(d.ideas) ? Math.max(0, Math.min(IDEAS_PER_ROUND, d.ideas)) : 0,
      drafts: clean(d.drafts),
      tokens: clean(d.tokens),
      viewed: Array.isArray(d.viewed) ? d.viewed.filter(isGoodIntentionsCardId).slice(0, 30) : [],
      closeReason: d.closeReason === "voluntary" ? d.closeReason : null,
    };
  } catch {
    return null;
  }
}
