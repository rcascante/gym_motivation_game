import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { CARDS, cardsForChallenge, drawCard } from "@/lib/deck";
import { HMW } from "@/lib/challenges";
import { COPY } from "@/lib/i18n";

describe("deck", () => {
  it("has the 30 original cards with stable ids in order", () => {
    expect(CARDS).toHaveLength(30);
    CARDS.forEach((c, i) => expect(c.id).toBe(`card-${String(i + 1).padStart(2, "0")}`));
  });

  it("keeps the original category sizes", () => {
    const count = (cat: string) => CARDS.filter((c) => c.category === cat).length;
    expect([count("what-if"), count("steal"), count("constraints"), count("devils-advocate"), count("remix")]).toEqual([7, 5, 6, 6, 6]);
  });

  // When the original prototype is available locally, check the Spanish text is verbatim.
  const original = process.env.ORIGINAL_HTML;
  it.runIf(!!original && existsSync(original!))("matches the original Spanish cards and HMW tags verbatim", () => {
    const html = readFileSync(original!, "utf8");
    const tuples = [...html.matchAll(/\['([^']+)','([^']+)','([^']+)'\]/g)].map((m) => [m[1], m[2], m[3]]);
    expect(tuples).toHaveLength(30);
    tuples.forEach(([title, prompt, tag], i) => {
      const card = CARDS[i];
      expect(card.es.title).toBe(title);
      expect(card.es.prompt).toBe(prompt);
      const expected = tag === "Todos" ? [1, 2, 3] : tag.split(" + ").map(Number);
      expect([...card.hmw]).toEqual(expected);
    });
  });

  it("filters prompts by challenge, including multi-challenge cards", () => {
    for (const h of [1, 2, 3] as const) {
      const list = cardsForChallenge(h);
      expect(list.length).toBeGreaterThan(5);
      expect(list.every((c) => c.hmw.includes(h))).toBe(true);
    }
    expect(cardsForChallenge(2).map((c) => c.id)).toContain("card-13"); // "Todos"
  });

  it("never repeats immediately and covers every relevant card before reshuffling", () => {
    const relevant = cardsForChallenge(1);
    const seen: string[] = [];
    let current: string | null = null;
    for (let i = 0; i < relevant.length; i++) {
      const { card, newRound } = drawCard(1, seen, current);
      expect(newRound).toBe(false);
      expect(card.id).not.toBe(current);
      expect(seen).not.toContain(card.id);
      seen.push(card.id);
      current = card.id;
    }
    const next = drawCard(1, seen, current);
    expect(next.newRound).toBe(true);
    expect(next.card.id).not.toBe(current);
  });
});

describe("copy", () => {
  it("keeps the HMW questions exactly as in the research handoff", () => {
    expect(HMW[1].en).toBe("How might we help people turn their intention to exercise into a shared commitment that supports training consistency?");
    expect(HMW[2].en).toBe("How might we help people benefit from the knowledge and feedback of others to train correctly and confidently?");
    expect(HMW[3].en).toBe("How might we enable people to access social support while maintaining control over when, how and at what pace they train?");
  });

  it("uses the research counts from the handoff in both languages", () => {
    for (const loc of ["en", "es"] as const) {
      const ch = COPY[loc].research.chapters;
      expect(ch[0].rows.map((r) => [r.value, r.total])).toEqual([[11, 12], [11, 11]]);
      expect(ch[1].rows.map((r) => [r.value, r.total])).toEqual([[10, 12], [8, 12], [5, 12], [4, 12], [3, 12]]);
      expect(ch[2].rows.map((r) => [r.value, r.total])).toEqual([[7, 7], [6, 7], [4, 7]]);
      expect(COPY[loc].intro.rows.map((r) => [r.value, r.total])).toEqual([[12, 12], [11, 12]]);
    }
  });

  it("has the same shape in English and Spanish", () => {
    const keys = (o: object): string[] =>
      Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v).map((s) => `${k}.${s}`) : [k]));
    expect(keys(COPY.es).sort()).toEqual(keys(COPY.en).sort());
  });
});
