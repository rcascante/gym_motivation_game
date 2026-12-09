import type { HmwId } from "../challenges";
import type { CategoryId } from "../deck";

export type ChartRow = { label: string; value: number; total: number };

export type Chapter = {
  hmw: HmwId;
  title: string;
  chartTitle: string;
  rows: ChartRow[];
  observed: string[];
  interpretation: string;
  open: string;
};

export type Copy = {
  meta: { title: string; description: string; ogAlt: string };
  skipLink: string;
  langGroup: string;
  langSwitchTo: { en: string; es: string };
  intro: {
    headline: string;
    chartTitle: string;
    rows: ChartRow[];
    paragraphs: string[];
    ctaChallenges: string;
    ctaResearch: string;
  };
  research: {
    heading: string;
    lede: string;
    methodHeading: string;
    method: string[];
    caveatHeading: string;
    caveat: string;
    labels: { observed: string; interpretation: string; open: string };
    chapters: Chapter[];
    bridge: string;
  };
  chart: { of: string; summary: (rows: ChartRow[]) => string };
  challenges: {
    heading: string;
    intro: string[];
    items: Record<HmwId, { title: string; why: string }>;
    hmwLabel: string;
    cta: string;
    challengeWord: string;
  };
  categories: Record<CategoryId, string>;
  contribute: {
    heading: string;
    lede: string;
    challengeLegend: string;
    noChallenge: string;
    hmwLabel: string;
    ideaLabel: string;
    ideaHint: string;
    counter: (n: number, max: number) => string;
    nudge: string;
    nudgeHint: string;
    another: string;
    dismiss: string;
    newRound: string;
    promptProgress: (seen: number, total: number) => string;
    promptFrom: string;
    beforeHeading: string;
    beforeItems: string[];
    privacyLink: string;
    honeypot: string;
    send: string;
    sending: string;
    successHeading: string;
    successBody: string;
    writeAnother: string;
    otherChallenge: string;
    draftKept: string;
  };
  errors: {
    empty: string;
    too_short: string;
    too_long: string;
    at_sign: string;
    no_challenge: string;
    rate_limited: string;
    closed: string;
    network: string;
    server: string;
    invalid_request: string;
    conflict: string;
  };
  privacy: {
    heading: string;
    intro: string;
    sections: { heading: string; body: string }[];
    unset: string;
  };
  footer: { about: string; method: string };
};
