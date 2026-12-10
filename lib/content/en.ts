import type { Copy } from "./types";

// EN game copy comes from the Figma «Idioma» variables (EN mode).
// Research chapters and a few strings have no EN in Figma yet: those are
// proposed translations, marked «PENDING APPROVAL» in DECISIONS.md.
export const en: Copy = {
  meta: {
    title: "Good Intentions",
    description: "A small collective brainstorming game about exercise, consistency and other humans.",
  },
  brand: "Good Intentions",
  skipLink: "Skip to content",
  nav: { label: "Main navigation", home: "Home", research: "Research", switchLanguage: "Español" },
  home: {
    letter: [
      "Hi, friend.",
      "When it comes to exercise, I have plenty of good intentions and not enough follow-through.",
      "I became obsessed with finding the secret to working out without relying on willpower or guilt.",
      "Twelve interviews later, I had some findings and a blank canvas.",
      "So I made a little brainstorming game to get us started. Let’s see what a few human brains can come up with together.",
    ],
    signature: "— Rita",
    play: "Let’s play!",
    keepPlaying: "Keep playing",
    meta: "One card, one situation, one idea.",
  },
  game: {
    yourTurn: "Your turn.",
    ideas: "Ideas",
    progress: (n) => `${n} of 5 ideas submitted`,
    anotherCard: "Another card",
    haveIdea: "I have an idea",
    imagine: "Imagine...",
    yourIdea: "Your idea",
    hint: "One sentence is enough.",
    send: "Send my idea",
    sending: "Sending your idea…",
    privacyLink: "Privacy notice",
    nextCard: "Next card",
    enoughForToday: "That’s enough for today",
    closingTitle: "To be continued…",
    closingMessage: "Thanks for sharing a little of your time and imagination with me.",
    playAgain: "Play another round",
    cardNumber: (n) => `Card ${n}`,
    savedAnnouncement: (n) => `Idea saved. ${n} of 5 so far.`,
  },
  pause: {
    label: "Research",
    title: "Behind the game",
    context: "12 exploratory interviews. Clues, not universal truths.",
    findings: [
      "Commitment to other people could help us turn intention into action.",
      "Having access to knowledge doesn’t mean knowing how to apply it correctly.",
      "Working out alone doesn’t mean wanting to do everything alone.",
    ],
    back: "Back to the game",
    openResearch: "Behind the game",
  },
  research: {
    title: "Behind the game",
    intro: "From a personal obsession to a collective investigation.",
    chapters: [
      { number: "01", title: "The origin", description: "From a personal itch to a question.", slug: "origen" },
      { number: "02", title: "The research", description: "Fewer assumptions, more conversations.", slug: "investigacion" },
      { number: "03", title: "From data to game", description: "What I found and what’s left to invent.", slug: "datos" },
    ],
    backToIndex: "Back to the index",
    nextChapter: (n, title) => `${n}. ${title}`,
    origin: {
      title: "25 years of exercise and still negotiating with the sofa.",
      paragraphs: [
        "I’m 37, I’ve been doing sport since I was 12 and I train about three times a week. But sooner or later I get bored.",
        "When I mix up my workouts and share them with other people, I have more fun, I’m more consistent and I see results.",
        "With that premise, I tried to build a feature to connect women who wanted to do strength training together. I even took to the streets of my neighbourhood to find participants.",
      ],
      photoAlt: "Two posters taped with green tape to a graffitied wall. One asks “How’s your 2026 bikini plan going? Terrible?”; the other invites women in the neighbourhood to start strength training together.",
      photoCaption: "My first go at guerrilla recruiting. Tape, paper and a lot of faith.",
      turningPoint: "I failed spectacularly.",
      after: [
        "It turns out that putting two strangers together doesn’t mean they’ll want to train together. Even less so when their levels, needs or expectations differ.",
        "I had designed from my own needs, assuming they were everyone else’s.",
        "So I decided to stop inventing solutions and start asking questions.",
      ],
      question: "What role do other people really play in our relationship with exercise?",
    },
    method: {
      title: "Less ego, more evidence.",
      hypothesesTitle: "Three suspect hypotheses.",
      hypotheses: [
        "Social support can boost motivation and consistency.",
        "Help from others can increase our confidence when training.",
        "People who train alone may have their own ways of keeping the habit.",
      ],
      cards: [
        {
          tab: "Casting",
          label: "Card 01.",
          figure: "21",
          title: "Responses",
          body: "to a survey on exercise habits and difficulties, which helped me select profiles for the interviews.",
          artefact: "Screening survey",
          access: "See the survey",
          artefactKey: "screening",
          imageAlt: "Anonymised view of the screening survey question tree.",
        },
        {
          tab: "Interviews",
          label: "Card 02.",
          figure: "12",
          title: "Interviews",
          body: "to understand what drives us, what holds us back and what brings us back to training.",
          artefact: "Interview guide",
          access: "See the interview guide",
          artefactKey: "guion",
          imageAlt: "Anonymised view of the interview guide.",
        },
        {
          tab: "Chaos",
          label: "Card 03.",
          figure: "5",
          title: "Matrices",
          body: "to group patterns, contradictions and needs.",
          artefact: "Matrices",
          access: "Explore the matrices",
          artefactKey: "matrices",
          imageAlt: "Anonymised view of the thematic matrices.",
        },
      ],
      closing: "It turns out humans are far more complicated than our gym routines.",
      tabsLabel: "Research stages",
    },
    data: {
      title: "Wanting isn’t always enough.",
      lede: "I was looking for a cure for my exercise inconsistency.\nThe interviews led me to rethink my three hypotheses and ask new questions.",
      discoveries: [
        {
          tab: "Consistency",
          title: "It’s easier to skip a workout when nobody’s waiting for you.",
          interpretation:
            "I thought training with others helped us stay motivated. I found that, for some, what mattered wasn’t so much motivation as the commitment made to another person.",
          question: "How might we turn good intentions into shared commitments that support consistency?",
        },
        {
          tab: "Confidence",
          title: "Knowing which exercise to do doesn’t mean knowing how to do it well.",
          interpretation:
            "I thought help from others could boost our confidence. I found that one specific difficulty was not knowing how to assess or correct our own technique, even with experience.",
          question: "How might we use other people’s knowledge and feedback to train correctly and with confidence?",
        },
        {
          tab: "Autonomy",
          title: "Training alone doesn’t mean wanting to do everything alone.",
          interpretation:
            "I thought people who trained alone mainly relied on their own strategies. I found they had also benefited from other people’s help, without giving up their independence.",
          question: "How might we get support without giving up deciding when, how and at what pace we train?",
        },
      ],
      closingTitle: "I have questions. I’m short on brains.",
      closing: [
        "This time I want to explore the alternatives before falling in love with a solution.",
        "That’s how this small experiment in collective creativity was born.",
      ],
      invitation: "This is where your brain comes in.",
      signature: "— Rita",
      play: "Let’s play!",
      note: "Exploratory research. Clues, not universal truths",
      tabsLabel: "Discoveries",
    },
    viewer: {
      close: "Close",
      message: "Anonymised material. To see it in full, ask me for access.",
      requestAccess: "Request access",
      newTab: "(opens in a new tab)",
    },
  },
  errors: {
    empty: "Write your idea before sending it.",
    too_short: "That looks a little short to be an idea. Could you add a few words?",
    too_long: "That’s over 2,000 characters. Could you trim it a bit?",
    at_sign:
      "Please remove the @ symbol. To keep contributions anonymous, ideas can’t include email addresses or social media handles.",
    rate_limited:
      "Lots of ideas are arriving at once, so I’ve paused new ones for a minute. Your text is still here; try again in a moment.",
    closed: "Ideas can’t be sent yet. Your text is still here.",
    network: "Your idea didn’t reach me. It could be your connection or mine. Your text is still here, so you can try again.",
    server: "Something went wrong on my side and your idea wasn’t saved. Your text is still here, so you can try again.",
    invalid_request: "Something in the request didn’t add up, so it wasn’t saved. Reloading usually fixes it; copy your text first.",
    conflict: "Something didn’t match up, so your idea wasn’t saved. Your text is still here; try sending it again.",
  },
  privacy: {
    heading: "Privacy notice",
    intro: "The short version: I collect as little as possible and I don’t know who you are. The longer version:",
    sections: [
      {
        heading: "Who is responsible",
        body: "{owner} runs Good Intentions as a personal product design project. You can reach me about privacy at {contact}.",
      },
      {
        heading: "What I store",
        body: "Your idea, the card it answers, the cards you saw in the round, the language you were using and the time it was sent. I don’t ask for your name, email or any profile, and the contribution database stores no IP addresses or device identifiers.",
      },
      {
        heading: "What I don’t control completely",
        body: "This site is hosted on Vercel and ideas are stored with Supabase. Like most hosting services, they may process technical information such as IP addresses in their own logs, independently of the form. So I can’t promise complete technical anonymity, only that I don’t collect identifying information myself.",
      },
      {
        heading: "Why",
        body: "To gather ideas for my design exploration on exercise consistency, confidence and autonomy. Ideas may be analysed, paraphrased and summarised in aggregate, for example in a project presentation or portfolio. They are never published on this site, and nothing here is used for marketing or tracking. Sending an idea is voluntary, and doing so is how you give consent for this use.",
      },
      { heading: "How long", body: "Contributions are kept for six months from when they’re sent, then deleted." },
      {
        heading: "Your rights",
        body: "Because I don’t know who sent what, I can only find an idea if you tell me what it said and roughly when you sent it. Write to {contact} and I’ll delete it.",
      },
      {
        heading: "Your browser",
        body: "No cookies and no analytics. Your browser keeps your language choice, the round in progress and unsent drafts locally so you don’t lose them. Nothing from that is sent anywhere until you press send.",
      },
    ],
    unset: "[to be completed before launch]",
    close: "Close",
  },
};
