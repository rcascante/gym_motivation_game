import { describe, expect, it } from "vitest";
import { GOOD_INTENTIONS_DECK } from "@/lib/good-intentions-deck";
import {
  close,
  currentCard,
  ideaSaved,
  IDEAS_PER_ROUND,
  isActive,
  newRound,
  nextCard,
  parseRound,
  setDraft,
  startWriting,
  tokenFor,
} from "@/lib/round";

const seeded = () => {
  let s = 42;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};

describe("round", () => {
  it("uses exactly the ten approved cards, shuffled", () => {
    const r = newRound(seeded());
    expect([...r.order].sort()).toEqual(GOOD_INTENTIONS_DECK.map((c) => c.id).sort());
    expect(r.step).toBe("turn");
    expect(r.viewed).toEqual([r.order[0]]);
  });

  it("goes through every card before repeating", () => {
    let r = newRound(seeded());
    const seen = new Set([currentCard(r)]);
    for (let i = 1; i < 10; i++) {
      r = nextCard(r);
      seen.add(currentCard(r));
    }
    expect(seen.size).toBe(10);
    expect(currentCard(nextCard(r))).toBe(r.order[0]);
  });

  it("keeps drafts per card while switching cards", () => {
    let r = startWriting(newRound(seeded()));
    const first = currentCard(r);
    r = setDraft(r, "Un grupo que solo se abre a las 19:00");
    r = nextCard(r);
    expect(r.drafts[first]).toBe("Un grupo que solo se abre a las 19:00");
    expect(r.drafts[currentCard(r)]).toBeUndefined();
  });

  it("reuses the submission token for retries of the same card", () => {
    let r = newRound(seeded());
    let n = 0;
    const make = () => `00000000-0000-4000-8000-00000000000${n++}`;
    const a = tokenFor(r, make);
    r = a.round;
    expect(tokenFor(r, make).token).toBe(a.token);
    r = ideaSaved(r);
    expect(r.tokens[currentCard(r)]).toBeUndefined();
  });

  it("counts ideas up to five and closes", () => {
    let r = newRound(seeded());
    for (let i = 0; i < 7; i++) r = ideaSaved(r);
    expect(r.ideas).toBe(IDEAS_PER_ROUND);
    r = close(r, "voluntary");
    expect(isActive(r)).toBe(false);
    expect(r.closeReason).toBe("voluntary");
  });

  it("survives a round-trip through storage and rejects tampered data", () => {
    const r = setDraft(startWriting(newRound(seeded())), "idea");
    expect(parseRound(JSON.stringify(r))).toEqual(r);
    expect(parseRound("not json")).toBeNull();
    expect(parseRound(JSON.stringify({ ...r, order: ["card-01"] }))).toBeNull();
    const evil = parseRound(JSON.stringify({ ...r, ideas: 99, step: "hack", drafts: { "card-01": "x", [r.order[0]]: 3 } }));
    expect(evil?.ideas).toBe(5);
    expect(evil?.step).toBe("turn");
    expect(evil?.drafts).toEqual({});
  });

});
