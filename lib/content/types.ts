// Shape of all interface copy. ES is the source (Figma "Las buenas intenciones · Idioma"
// variables and research frames); EN mirrors it.

export type Discovery = {
  /** Short name of the theme; used for the carousel position marks. */
  tab: string;
  title: string;
  /** «Pensaba que…» — initial hypothesis, summarised. */
  thought: string;
  /** «Descubrí que…» — finding, summarised. */
  found: string;
  /** Original HMW from the research. */
  question: string;
};

export type MethodCard = {
  tab: string;
  figure: string;
  title: string;
  body: string;
  artefact: string;
  access: string;
  /** Key into the private Miro links config (lib/config.ts). */
  artefactKey: "screening" | "guion" | "matrices";
  imageAlt: string;
};

export type Copy = {
  meta: { title: string; description: string };
  brand: string;
  skipLink: string;
  nav: { label: string; home: string; research: string; switchLanguage: string };
  home: { letter: string[]; signature: string; play: string; keepPlaying: string; meta: string };
  game: {
    yourTurn: string;
    ideas: string;
    progress: (n: number) => string;
    anotherCard: string;
    haveIdea: string;
    imagine: string;
    yourIdea: string;
    hint: string;
    send: string;
    sending: string;
    privacyLink: string;
    nextCard: string;
    enoughForToday: string;
    closingTitle: string;
    closingMessage: string;
    playAgain: string;
    cardNumber: (n: string) => string;
    savedAnnouncement: (n: number) => string;
  };
  pause: {
    label: string;
    title: string;
    context: string;
    findings: string[];
    back: string;
    openResearch: string;
  };
  research: {
    title: string;
    intro: string;
    chapters: { number: string; title: string; description: string; slug: string }[];
    backToIndex: string;
    nextChapter: (n: string, title: string) => string;
    origin: {
      title: string;
      paragraphs: string[];
      photoAlt: string;
      photoCaption: string;
      turningPoint: string;
      after: string[];
      question: string;
    };
    method: {
      title: string;
      hypothesesTitle: string;
      hypotheses: string[];
      cards: MethodCard[];
      closing: string;
      tabsLabel: string;
    };
    data: {
      title: string;
      lede: string;
      discoveries: Discovery[];
      thoughtLabel: string;
      foundLabel: string;
      questionLabel: string;
      flipToQuestion: string;
      flipBack: string;
      closingTitle: string;
      closing: string[];
      invitation: string;
      signature: string;
      play: string;
      note: string;
      tabsLabel: string;
    };
    viewer: { close: string; message: string; requestAccess: string; newTab: string };
  };
  errors: {
    empty: string;
    too_short: string;
    too_long: string;
    at_sign: string;
    rate_limited: string;
    closed: string;
    network: string;
    server: string;
    invalid_request: string;
    conflict: string;
  };
  privacy: { heading: string; intro: string; sections: { heading: string; body: string }[]; unset: string; close: string };
};
