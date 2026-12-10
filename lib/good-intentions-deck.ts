// Good Intentions — creative card deck (content only).
//
// Single typed source of truth for the ACTIVE public deck (Figma v2, page «Textos»).
// It replaces the 30 original workshop cards in lib/deck.ts (historical only).
//
// - Spanish text is verbatim from Figma «Textos». Do not edit it without approval.
// - English is a proposed adaptation for review (keeps humour and intent).
// - Situations are fictional, inspired by the research findings.
// - `hmw` is internal metadata for later analysis. It must never be shown to
//   players: use `toPlayerCard()` when passing a card to the interface.
// - Ids are stable. Never rename or reuse an id: stored ideas reference it.
//   v2 rewrote the content of gi-01…gi-10; stored rows keep the deck version
//   they were answered with via the submission date (v2 from 10 Dec 2026).

export type DeckLocale = "es" | "en";

/** Internal link to one of the three research-driven challenges. */
export type CardHmw = "consistency" | "knowledge" | "autonomy";

/** Stable identifier. Never rename or reuse an id. */
export type CardId = `gi-${string}`;

export type CardContent = {
  /** Card name. */
  title: string;
  /** Situation and question, one paragraph (Figma «Situación y pregunta»). */
  prompt: string;
  /** Creative subtitle: permission to think freely about the form of the idea. */
  freedom: string;
  /** Confirmation after sending an idea: small handwritten heading. */
  acceptHeading: string;
  /** Confirmation after sending an idea: headline. */
  acceptMessage: string;
  /** Label under the round counter on the confirmation card. */
  counterLabel: string;
};

export type GoodIntentionsCard = {
  id: CardId;
  /** Internal only — not for display. */
  hmw: CardHmw;
  content: Record<DeckLocale, CardContent>;
};

/** What the interface is allowed to see: no internal HMW. */
export type PlayerCard = { id: CardId } & CardContent;

export const GOOD_INTENTIONS_DECK_VERSION = "2026-12-10-v2";

export const GOOD_INTENTIONS_DECK: readonly GoodIntentionsCard[] = [
  {
    id: "gi-01",
    hmw: "consistency",
    content: {
      es: {
        title: "El sofá contraataca",
        prompt:
          "Son las 19:00. Tu jefe ha agotado tus ganas de vivir y el sofá te espera con los brazos abiertos. ¿Qué se te ocurre para escapar de las garras del sofá y acabar entrenando?",
        freedom: "Una app, un objeto, un ritual o un invento digno de una patente absurda.",
        acceptHeading: "¡Maravilloso!",
        acceptMessage: "¡Adiós, sofacito!",
        counterLabel: "Grandiosas ideas para el bote de Rita",
      },
      en: {
        title: "The sofa strikes back",
        prompt:
          "It’s 7 pm. Your boss has drained your will to live and the sofa is waiting with open arms. How could you escape the sofa’s clutches and end up working out?",
        freedom: "An app, an object, a ritual or an invention worthy of an absurd patent.",
        acceptHeading: "Marvellous!",
        acceptMessage: "Bye-bye, sofa!",
        counterLabel: "Great ideas for Rita’s jar",
      },
    },
  },
  {
    id: "gi-02",
    hmw: "knowledge",
    content: {
      es: {
        title: "La ruleta rusa lumbar",
        prompt:
          "Según YouTube, haces las sentadillas perfectamente. Según tu espalda, estás cometiendo un crimen. ¿Cómo podrías saber si tu técnica es correcta?",
        freedom: "Algo físico, digital o tecnológicamente sospechoso.",
        acceptHeading: "¡Estupendo!",
        acceptMessage: "¡Vivan las lumbares!",
        counterLabel: "Aportaciones para salvar nuestras espaldas",
      },
      en: {
        title: "Lower-back roulette",
        prompt:
          "According to YouTube, your squats are perfect. According to your back, you’re committing a crime. How could you tell whether your technique is right?",
        freedom: "Something physical, digital or technologically suspicious.",
        acceptHeading: "Superb!",
        acceptMessage: "Long live lower backs!",
        counterLabel: "Contributions to save our backs",
      },
    },
  },
  {
    id: "gi-03",
    hmw: "autonomy",
    content: {
      es: {
        title: "El matrimonio deportivo",
        prompt:
          "Te gustaría entrenar en compañía, pero comprometerte con los horarios de otra persona te da más pereza que entrenar. ¿Cómo podrías disfrutar de la compañía sin perder tu libertad?",
        freedom: "Todo vale. Menos firmar un contrato matrimonial.",
        acceptHeading: "¡Fantástico!",
        acceptMessage: "¡Sin anillo ni horarios!",
        counterLabel: "Ideas para entrenar en libertad",
      },
      en: {
        title: "The workout marriage",
        prompt:
          "You’d like to train with company, but committing to someone else’s schedule feels like more effort than the workout. How could you enjoy the company without losing your freedom?",
        freedom: "Anything goes. Except signing a marriage contract.",
        acceptHeading: "Fantastic!",
        acceptMessage: "No ring, no schedule!",
        counterLabel: "Ideas for training freely",
      },
    },
  },
  {
    id: "gi-04",
    hmw: "consistency",
    content: {
      es: {
        title: "Mecenas del gimnasio",
        prompt:
          "Llevas seis meses pagando el gimnasio sin pisarlo. Eres más patrocinador que deportista. ¿Qué te ayudaría a retomar el entrenamiento?",
        freedom: "Desde algo ridículamente sencillo hasta una tecnología del año 3026.",
        acceptHeading: "¡Magnífico!",
        acceptMessage: "¡Se acabó el mecenazgo!",
        counterLabel: "Propuestas para volver a la acción",
      },
      en: {
        title: "Gym patron",
        prompt:
          "You’ve been paying for the gym for six months without setting foot in it. You’re more sponsor than athlete. What would help you get back to training?",
        freedom: "From something ridiculously simple to technology from the year 3026.",
        acceptHeading: "Magnificent!",
        acceptMessage: "No more sponsoring!",
        counterLabel: "Proposals for getting back in action",
      },
    },
  },
  {
    id: "gi-05",
    hmw: "knowledge",
    content: {
      es: {
        title: "El oráculo del bíceps",
        prompt:
          "Buscas cómo empezar a entrenar y acabas con 27 pestañas abiertas y más dudas que al principio. ¿Cómo podrías descubrir qué entrenamiento necesitas realmente?",
        freedom: "Un producto, un servicio o algo para lo que todavía no tenemos nombre.",
        acceptHeading: "¡Brillante!",
        acceptMessage: "¡Menos gurús, por favor!",
        counterLabel: "Ideas para despejar el caos",
      },
      en: {
        title: "The bicep oracle",
        prompt:
          "You look up how to start training and end up with 27 open tabs and more doubts than when you began. How could you find out what training you actually need?",
        freedom: "A product, a service or something we don’t have a name for yet.",
        acceptHeading: "Brilliant!",
        acceptMessage: "Fewer gurus, please!",
        counterLabel: "Ideas to clear the chaos",
      },
    },
  },
  {
    id: "gi-06",
    hmw: "consistency",
    content: {
      es: {
        title: "El funeral de las buenas intenciones",
        prompt:
          "El lunes empezaste una nueva vida. El miércoles ya había fallecido. ¿Qué te ayudaría a seguir entrenando cuando desaparece el entusiasmo inicial?",
        freedom: "Físico, digital o completamente delirante. Aquí no hay inversores a los que convencer.",
        acceptHeading: "¡Aleluya!",
        acceptMessage: "¡Milagro, ha resucitado!",
        counterLabel: "Aportaciones contra el abandono",
      },
      en: {
        title: "The funeral of good intentions",
        prompt:
          "On Monday you started a new life. By Wednesday it had passed away. What would help you keep training once the initial enthusiasm is gone?",
        freedom: "Physical, digital or completely delirious. There are no investors to convince here.",
        acceptHeading: "Hallelujah!",
        acceptMessage: "A miracle — it’s risen!",
        counterLabel: "Contributions against giving up",
      },
    },
  },
  {
    id: "gi-07",
    hmw: "consistency",
    content: {
      es: {
        title: "El Tetris existencial",
        prompt:
          "Entre el trabajo, los recados y tus obligaciones, encontrar tiempo para entrenar parece un deporte olímpico. ¿Cómo podrías encajar el ejercicio en una vida imprevisible?",
        freedom: "Un sistema, un cacharro o un invento que haría llorar a Google Calendar.",
        acceptHeading: "¡Genial!",
        acceptMessage: "¡Que encajen las piezas!",
        counterLabel: "Ideas para sobrevivir a la agenda",
      },
      en: {
        title: "Existential Tetris",
        prompt:
          "Between work, errands and everything else, finding time to train feels like an Olympic sport. How could you fit exercise into an unpredictable life?",
        freedom: "A system, a gadget or an invention that would make Google Calendar cry.",
        acceptHeading: "Great!",
        acceptMessage: "Let the pieces fit!",
        counterLabel: "Ideas for surviving the calendar",
      },
    },
  },
  {
    id: "gi-08",
    hmw: "knowledge",
    content: {
      es: {
        title: "Arqueología muscular",
        prompt:
          "Llevas tres meses entrenando. No sabes si estás progresando, perdiendo el tiempo o desarrollando un músculo desconocido para la ciencia. ¿Cómo podrías saber si tu entrenamiento está funcionando?",
        freedom: "Un objeto, una solución digital o algo que todavía pertenece a la ciencia ficción.",
        acceptHeading: "¡Fabuloso!",
        acceptMessage: "¡Eureka, hay músculo!",
        counterLabel: "Hallazgos para el bote de Rita",
      },
      en: {
        title: "Muscle archaeology",
        prompt:
          "You’ve been training for three months. You don’t know if you’re making progress, wasting your time or developing a muscle unknown to science. How could you tell whether your training is working?",
        freedom: "An object, a digital solution or something that still belongs to science fiction.",
        acceptHeading: "Fabulous!",
        acceptMessage: "Eureka, there’s muscle!",
        counterLabel: "Finds for Rita’s jar",
      },
    },
  },
  {
    id: "gi-09",
    hmw: "autonomy",
    content: {
      es: {
        title: "El secuestro de los martes",
        prompt:
          "Tu compañero de entrenamiento quiere correr una maratón. Tú solo querías hacer un poco de ejercicio. ¿Cómo podrías seguir entrenando a tu ritmo sin renunciar a la compañía?",
        freedom: "Un producto, un servicio, una app… El departamento de viabilidad está de vacaciones.",
        acceptHeading: "¡Espléndido!",
        acceptMessage: "¡Viva el libre albedrío!",
        counterLabel: "Propuestas para entrenar a nuestro aire",
      },
      en: {
        title: "The Tuesday hijacking",
        prompt:
          "Your training partner wants to run a marathon. You just wanted a bit of exercise. How could you keep training at your own pace without giving up the company?",
        freedom: "A product, a service, an app… The feasibility department is on holiday.",
        acceptHeading: "Splendid!",
        acceptMessage: "Long live free will!",
        counterLabel: "Proposals for training our own way",
      },
    },
  },
  {
    id: "gi-10",
    hmw: "knowledge",
    content: {
      es: {
        title: "Testigo protegido del gimnasio",
        prompt:
          "Finges estar descansando porque no tienes ni puta idea de cómo funciona una máquina. ¿Qué te ayudaría a utilizarla con confianza?",
        freedom: "Una app, un objeto, un servicio, un invento absurdo… Todo vale.",
        acceptHeading: "¡Excelente!",
        acceptMessage: "¡Aquí no ha pasado nada!",
        counterLabel: "Ideas para entrenar sin miedo",
      },
      en: {
        title: "Gym witness protection",
        prompt:
          "You pretend to be resting because you have no fucking idea how a machine works. What would help you use it with confidence?",
        freedom: "An app, an object, a service, an absurd invention… Anything goes.",
        acceptHeading: "Excellent!",
        acceptMessage: "Nothing to see here!",
        counterLabel: "Ideas for training without fear",
      },
    },
  },
];

const BY_ID = new Map(GOOD_INTENTIONS_DECK.map((card) => [card.id, card]));

export function isGoodIntentionsCardId(id: unknown): id is CardId {
  return typeof id === "string" && BY_ID.has(id as CardId);
}

export function getGoodIntentionsCard(id: CardId): GoodIntentionsCard | undefined {
  return BY_ID.get(id);
}

/** The only shape the interface should receive: localised text, no internal HMW. */
export function toPlayerCard(card: GoodIntentionsCard, locale: DeckLocale): PlayerCard {
  return { id: card.id, ...card.content[locale] };
}
