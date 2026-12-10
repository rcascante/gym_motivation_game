import { describe, expect, it } from "vitest";
import { GOOD_INTENTIONS_DECK, toPlayerCard } from "@/lib/good-intentions-deck";

describe("Good Intentions deck (content only)", () => {
  it("has ten cards with unique, stable ids", () => {
    expect(GOOD_INTENTIONS_DECK).toHaveLength(10);
    const ids = GOOD_INTENTIONS_DECK.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id, i) => expect(id).toBe(`gi-${String(i + 1).padStart(2, "0")}`));
  });

  it("links every card to one of the three challenges", () => {
    for (const card of GOOD_INTENTIONS_DECK) {
      expect(["consistency", "knowledge", "autonomy"]).toContain(card.hmw);
    }
  });

  it("has every field filled in both languages", () => {
    for (const card of GOOD_INTENTIONS_DECK) {
      for (const locale of ["es", "en"] as const) {
        const c = card.content[locale];
        for (const field of [c.title, c.prompt, c.freedom, c.acceptHeading, c.acceptMessage, c.counterLabel]) {
          expect(field.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("never exposes the internal HMW to the interface", () => {
    const player = toPlayerCard(GOOD_INTENTIONS_DECK[0], "es");
    expect(player).not.toHaveProperty("hmw");
    expect(player.title).toBe("El sofá contraataca");
  });
});

describe("deck v2 internal HMW mapping (approved 10 Dec 2026)", () => {
  it("keeps the agreed challenge for each card", () => {
    expect(GOOD_INTENTIONS_DECK.map((c) => c.hmw)).toEqual([
      "consistency", "knowledge", "autonomy", "consistency", "knowledge",
      "consistency", "consistency", "knowledge", "autonomy", "knowledge",
    ]);
  });
});
