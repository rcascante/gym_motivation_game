import type { Copy } from "./types";

export const en: Copy = {
  meta: {
    title: "Brainstorm & Chill — an open design experiment about exercise",
    description:
      "I interviewed twelve people about exercise, consistency and confidence. Now I’m stuck with three open questions. Read what I found and lend me an idea.",
    ogAlt: "Brainstorm & Chill: an open design experiment about exercise, consistency and support.",
  },
  skipLink: "Skip to the challenges",
  langGroup: "Language",
  langSwitchTo: { en: "Read in English", es: "Leer en español" },

  intro: {
    headline: "Twelve people told me why they exercise. Eleven told me how hard it is to find the time.",
    chartTitle: "The twelve people I interviewed",
    rows: [
      { label: "Exercise for their physical and emotional wellbeing", value: 12, total: 12 },
      { label: "Say time and other responsibilities get in the way", value: 11, total: 12 },
    ],
    paragraphs: [
      "Hi, I’m Rita, a product designer. For the past few weeks I’ve been asking people about their relationship with exercise, especially strength training: machines, plates, and that laminated instruction sheet that somehow never answers the question you actually have.",
      "Nobody I spoke to was short of reasons to train. What they were short of was time, certainty that they were doing it right, and on some days the energy to get through the door. That gap between wanting to and actually doing is what I’m trying to understand.",
      "This is part of a ten-week product design mentorship with Uzo. The research is done, and now I’m in the stage where ideas are supposed to appear. I’d rather not wait for them alone, so I’m asking you. Pick one of three challenges and write me an idea. You don’t need an account or an email address, and nobody is going to grade you.",
    ],
    ctaChallenges: "Go to the challenges",
    ctaResearch: "Read what I found first",
  },

  research: {
    heading: "What I found, and what I didn’t",
    lede: "A short tour of the research, with the numbers kept honest and the guesses labelled as guesses.",
    methodHeading: "How I went about it",
    method: [
      "I started with a short screening survey. Twenty-one people who were active at the time told me how, how often and with whom they train.",
      "Then I interviewed twelve people in depth: seven who train on their own, two who train with someone, two who do a bit of both, and one who wasn’t training at the time. I coded the conversations, grouped what kept coming up, and compared it across people.",
      "The survey and the interviews involved different groups, so I don’t mix their numbers.",
    ],
    caveatHeading: "Read this before the numbers",
    caveat:
      "This is a small, self-selected sample. The counts describe the people I spoke to; they don’t describe the population, and they don’t prove cause and effect. A count also isn’t a measure of importance. Think of everything below as a well-informed hunch rather than a law of nature.",
    labels: {
      observed: "What I observed",
      interpretation: "How I read it",
      open: "Still an open question",
    },
    chapters: [
      {
        hmw: 1,
        title: "Wanting to is rarely the hard part",
        chartTitle: "From the interviews",
        rows: [
          { label: "Of the twelve: find time and other responsibilities get in the way", value: 11, total: 12 },
          { label: "Of the eleven training at the time: rely on routines and personal strategies", value: 11, total: 11 },
        ],
        observed: [
          "All twelve gave physical and emotional wellbeing as a reason to exercise. Eleven described time and competing responsibilities as a barrier. And all eleven who were training at the time relied on routines and personal strategies to keep going.",
          "Some also told me it was easier to skip a session when nobody was expecting them, or that they went less often after a training partner stopped coming.",
        ],
        interpretation:
          "A session you’ve arranged with someone seems harder to quietly postpone. In that sense, a shared commitment can help people act on reasons they already have. It works alongside their own habits rather than replacing them, and it does nothing to add hours to the day.",
        open:
          "Whether social support actually improves consistency is still a hypothesis. Twelve conversations can suggest it, but they can’t prove it.",
      },
      {
        hmw: 2,
        title: "Knowing the instructions isn’t the same as knowing you’re doing it right",
        chartTitle: "Out of the twelve people I interviewed",
        rows: [
          { label: "Have current doubts about technique or confidence", value: 10, total: 12 },
          { label: "Struggle with how to perform exercises", value: 8, total: 12 },
          { label: "Struggle to choose exercises or equipment", value: 5, total: 12 },
          { label: "Struggle to assess and correct their own technique", value: 4, total: 12 },
          { label: "Fear injury or doing it wrong", value: 3, total: 12 },
        ],
        observed: [
          "Ten of the twelve described doubts about technique or their own confidence, and these were current rather than something they’d left behind. The most common difficulty was execution, mentioned by eight people, sometimes despite previous experience.",
          "Instructions didn’t always settle the matter. Some mentioned experienced partners or instructors who could explain an exercise and correct a mistake as it happened.",
        ],
        interpretation:
          "Having the information and applying it correctly look like two different skills. Someone who knows what they’re doing can offer what a video can’t: feedback on what you are actually doing. Two caveats I take seriously: company alone doesn’t guarantee good guidance, and feeling confident isn’t the same as being competent.",
        open:
          "The idea that support helps people build confidence with unfamiliar exercises and equipment remains an exploratory hypothesis, and so does any claim about which kind of support helps most.",
      },
      {
        hmw: 3,
        title: "Training alone doesn’t mean wanting to be alone",
        chartTitle: "Out of the seven interviewees who train independently",
        rows: [
          { label: "Have relied on social or technical support at some point", value: 7, total: 7 },
          { label: "Keep going thanks to control over their schedule and pace", value: 6, total: 7 },
          { label: "Want more guidance or confidence", value: 4, total: 7 },
        ],
        observed: [
          "In the screening survey, 14 of the 21 active respondents said they train alone. Among the seven interviewees who train independently, all seven had relied on social or technical support at some point, either now or in the past.",
          "Six said the freedom to choose their own schedule, routine and pace was part of how they keep going. Four described wanting more guidance or confidence.",
        ],
        interpretation:
          "Independence and support don’t seem to be opposites. A permanent partner comes with schedules and preferences to negotiate, and some people would rather keep control. Then again, having had help in the past doesn’t necessarily mean someone needs it now.",
        open:
          "I haven’t decided whether autonomy is a challenge in its own right or a principle that should run through the other two. For the moment it’s both, which I realise is a very designer thing to say.",
      },
    ],
    bridge: "All of which leaves me with three questions I’d rather not answer on my own.",
  },

  chart: {
    of: "of",
    summary: (rows) => rows.map((r) => `${r.label}: ${r.value} of ${r.total}.`).join(" "),
  },

  challenges: {
    heading: "Three questions I can’t answer alone",
    intro: [
      "Designers like to frame open problems as “How might we…?” questions. They’re deliberately wide enough to allow surprising answers and narrow enough to be useful.",
      "You don’t need to read all three or be an expert in any of them. Pick whichever one sparks something.",
    ],
    items: {
      1: {
        title: "From “I should” to “I will”",
        why: "Most people already have their reasons to train. The trouble lives between intending and doing, and other people might help close that gap.",
      },
      2: {
        title: "Am I doing this right?",
        why: "Information about exercise is everywhere. Knowing whether you’re applying it correctly is much harder to come by.",
      },
      3: {
        title: "Support, on your own terms",
        why: "Plenty of people train alone and like it that way. They might still welcome support, as long as it doesn’t take over their schedule.",
      },
    },
    hmwLabel: "The question",
    cta: "Answer this one",
    challengeWord: "Challenge",
  },

  categories: {
    "what-if": "What if",
    steal: "Steal like an artist",
    constraints: "Impossible constraints",
    "devils-advocate": "Devil’s advocate",
    remix: "Remix",
  },

  contribute: {
    heading: "Your turn",
    lede: "Write whatever comes to mind and send it over. Half-formed ideas are welcome, and so are odd ones. Some of the most useful ideas start as a slightly strange sentence.",
    challengeLegend: "Which challenge are you answering?",
    noChallenge: "Choose a challenge above and the question will appear here.",
    hmwLabel: "The question",
    ideaLabel: "Your idea",
    ideaHint:
      "A sentence is enough and a paragraph is fine. Please leave out names, contact details and anything else that could identify you or someone else.",
    counter: (n, max) => `${n.toLocaleString("en")} of ${max.toLocaleString("en")} characters`,
    nudge: "Give me a nudge",
    nudgeHint: "Optional. A creative prompt to look at the question from a different angle. Your text stays where it is.",
    another: "Another prompt",
    dismiss: "Put it away",
    newRound: "You’ve seen every prompt for this challenge, so I’ve shuffled them back in.",
    promptProgress: (seen, total) => `${seen} of ${total} prompts for this challenge seen`,
    promptFrom: "Creative prompt",
    beforeHeading: "Before you send it",
    beforeItems: [
      "Taking part is entirely voluntary.",
      "I’ll use ideas in my ongoing product design exploration, and they may shape findings I share in aggregate.",
      "Ideas are never shown publicly on this site.",
      "Please don’t include personal or identifying information.",
    ],
    privacyLink: "Read the full privacy notice",
    honeypot: "Leave this field empty",
    send: "Send my idea",
    sending: "Sending your idea…",
    successHeading: "Got it. Thank you.",
    successBody:
      "Your idea is safely stored. I’ll read it, along with everyone else’s, when I sit down to make sense of them all. That you spent a few minutes of your day on this genuinely helps.",
    writeAnother: "Write another idea",
    otherChallenge: "Try a different challenge",
    draftKept: "Your text is still here.",
  },

  errors: {
    empty: "Write your idea before sending it.",
    too_short: "That looks a little short to be an idea. Could you add a few words?",
    too_long: "That’s over 2,000 characters. Could you trim it a bit?",
    at_sign:
      "Please remove the @ symbol. To keep contributions anonymous, ideas can’t include email addresses or social media handles.",
    no_challenge: "Choose a challenge first, so I know which question your idea answers.",
    rate_limited:
      "A lot of ideas are arriving at once, so new ones are paused for a minute. Your text is still here; try again shortly.",
    closed: "Submissions aren’t open yet. Your text is still here.",
    network: "Your idea didn’t reach me. It might be your connection or mine. Your text is still here, so you can try again.",
    server: "Something went wrong on my side and your idea wasn’t saved. Your text is still here, so you can try again.",
    invalid_request: "Something in that submission didn’t look right, so it wasn’t saved. Reloading the page usually fixes it; copy your text first.",
    conflict: "Something didn’t match up, so your idea wasn’t saved. Your text is still here; try sending it again.",
  },

  privacy: {
    heading: "Privacy notice",
    intro: "The short version: I collect as little as possible and I don’t know who you are. The longer version:",
    sections: [
      {
        heading: "Who is responsible",
        body: "{owner} runs Brainstorm & Chill as part of a personal product design mentorship. You can reach me about privacy at {contact}.",
      },
      {
        heading: "What I store",
        body: "Your idea, the challenge you chose, the creative prompts you looked at (if any), the language you were using and the time it was sent. I don’t ask for your name, email or any profile, and the contribution database stores no IP addresses or device identifiers.",
      },
      {
        heading: "What I don’t control completely",
        body: "This site is hosted on Vercel and ideas are stored with Supabase. Like most hosting services, they may process technical information such as IP addresses in their own logs, independently of the form. So I can’t promise complete technical anonymity, only that I don’t collect identifying information myself.",
      },
      {
        heading: "Why",
        body: "To gather ideas for my design exploration on exercise consistency, confidence and autonomy. Ideas may be analysed, paraphrased and summarised in aggregate, for example in a project presentation or portfolio. They are never published on this site, and nothing here is used for marketing or tracking. Sending an idea is voluntary, and doing so is how you give consent for this use.",
      },
      {
        heading: "How long",
        body: "Contributions are kept for six months from when they’re sent, then deleted.",
      },
      {
        heading: "Your rights",
        body: "Because I don’t know who sent what, I can only find an idea if you tell me what it said and roughly when you sent it. Write to {contact} and I’ll delete it.",
      },
      {
        heading: "Your browser",
        body: "No cookies and no analytics. Your browser keeps your language choice and an unsent draft locally so you don’t lose them. Nothing from that is sent anywhere until you press send.",
      },
    ],
    unset: "[to be completed before launch]",
  },

  footer: {
    about:
      "Brainstorm & Chill is a design experiment by {owner}, made during a ten-week product design mentorship with Uzo. The ideas you send are ideation material, not proof of anything, and that’s exactly what I need right now.",
    method: "Research: a screening survey of 21 active respondents and 12 qualitative interviews. Exploratory, not representative.",
  },
};
