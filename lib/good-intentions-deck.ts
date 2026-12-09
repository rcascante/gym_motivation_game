// Good Intentions — creative card deck (content only).
//
// Single typed source of truth for the ACTIVE public deck. It fully replaces
// the 30 original workshop cards in lib/deck.ts, which are kept only as
// historical material and must not be used in the public game.
//
// Single typed source of truth for the deck. No UI, no game mechanics:
// components and game logic must read cards from here, never hardcode them.
//
// - Spanish text is the approved original. Do not edit it without approval.
// - English is an adaptation for review: it keeps the humour and intent rather
//   than translating word for word.
// - Situations are fictional, inspired by the research findings. They are not
//   participant testimonies.
// - `hmw` is internal metadata for later analysis. It must never be shown to
//   players: use `toPlayerCard()` when passing a card to the interface.
// - To add a card, append an entry with a new, never-reused `id`. Nothing else
//   needs to change.

export type DeckLocale = "es" | "en";

/** Internal link to one of the three research-driven challenges. */
export type CardHmw = "consistency" | "knowledge" | "autonomy";

/** Stable identifier. Never rename or reuse an id: stored ideas reference it. */
export type CardId = `gi-${string}`;

export type CardContent = {
  /** Short, memorable card name. */
  title: string;
  /** Fictional situation that sets the scene. */
  situation: string;
  /** The creative challenge the player answers. */
  challenge: string;
  /** Line that gives permission to think freely about the form of the idea. */
  freedom: string;
};

export type GoodIntentionsCard = {
  id: CardId;
  /** Internal only — not for display. */
  hmw: CardHmw;
  content: Record<DeckLocale, CardContent>;
};

/** What the interface is allowed to see: no internal HMW. */
export type PlayerCard = { id: CardId } & CardContent;

export const GOOD_INTENTIONS_DECK_VERSION = "2026-12-09-v1";

export const GOOD_INTENTIONS_DECK: readonly GoodIntentionsCard[] = [
  {
    id: "gi-01",
    hmw: "consistency",
    content: {
      es: {
        title: "El día de mierda",
        situation:
          "Son las 19:00. Tu jefe ha conseguido absorber tus últimas ganas de vivir y tu sofá te espera con los brazos abiertos.",
        challenge: "Inventa algo que, con ayuda de otros humanos, consiga que acabes entrenando.",
        freedom: "Una app, un objeto, un servicio o un invento digno de una patente absurda.",
      },
      en: {
        title: "The day from hell",
        situation:
          "It’s 7 p.m. Your boss has drained the last of your will to live, and your sofa is waiting for you with open arms.",
        challenge: "Invent something that, with a little help from other humans, gets you to actually train.",
        freedom: "An app, an object, a service or an invention worthy of a ridiculous patent.",
      },
    },
  },
  {
    id: "gi-02",
    hmw: "knowledge",
    content: {
      es: {
        title: "La ruleta rusa lumbar",
        situation:
          "Estás haciendo peso muerto. Según YouTube, tu técnica es perfecta. Según tu espalda, estás cometiendo un crimen.",
        challenge: "Inventa una forma de recibir correcciones antes de convertirte en un caso clínico.",
        freedom: "Puede ser algo físico, digital o tecnológicamente sospechoso.",
      },
      en: {
        title: "Lower-back roulette",
        situation:
          "You’re deadlifting. According to YouTube, your form is perfect. According to your lower back, you’re committing a crime.",
        challenge: "Invent a way to get corrected before you become a medical case study.",
        freedom: "It can be physical, digital or technologically suspicious.",
      },
    },
  },
  {
    id: "gi-03",
    hmw: "autonomy",
    content: {
      es: {
        title: "El divorcio deportivo",
        situation:
          "Tu compañero de entrenamiento quiere ir a las seis de la mañana. A esa hora tú todavía no reconoces la existencia de Dios ni de la sociedad.",
        challenge: "Inventa una forma de seguir apoyándoos sin tener que coincidir.",
        freedom: "Una app, un dispositivo, un servicio… No hace falta que respetes las leyes de la física.",
      },
      en: {
        title: "The workout divorce",
        situation:
          "Your training partner wants to go at six in the morning. At that hour, you don’t yet acknowledge the existence of God or society.",
        challenge: "Invent a way to keep supporting each other without having to be there at the same time.",
        freedom: "An app, a device, a service… The laws of physics are optional.",
      },
    },
  },
  {
    id: "gi-04",
    hmw: "consistency",
    content: {
      es: {
        title: "Mecenas del gimnasio",
        situation:
          "Llevas seis meses pagando el gimnasio sin pisarlo. A estas alturas eres más un patrocinador que un deportista.",
        challenge: "Inventa algo que permita a los socios fantasma ayudarse a volver al mundo de los vivos.",
        freedom: "Desde un objeto ridículamente sencillo hasta una tecnología del año 3026.",
      },
      en: {
        title: "Patron of the gym",
        situation:
          "You’ve been paying for the gym for six months without setting foot in it. At this point you’re less of an athlete and more of a sponsor.",
        challenge: "Invent something that helps ghost members bring each other back to the land of the living.",
        freedom: "Anything from a ridiculously simple object to technology from the year 3026.",
      },
    },
  },
  {
    id: "gi-05",
    hmw: "knowledge",
    content: {
      es: {
        title: "El oráculo del bíceps",
        situation:
          "Preguntas a cinco personas cómo entrenar. Recibes siete respuestas, tres teorías conspirativas y una recomendación de comer pollo.",
        challenge: "Inventa una forma de aprovechar la experiencia ajena sin acabar todavía más confundido.",
        freedom: "Un producto, una app, un servicio o algo para lo que todavía no tenemos nombre.",
      },
      en: {
        title: "The bicep oracle",
        situation:
          "You ask five people how to train. You get seven answers, three conspiracy theories and a recommendation to eat chicken.",
        challenge: "Invent a way to tap into other people’s experience without ending up even more confused.",
        freedom: "A product, an app, a service or something we don’t have a name for yet.",
      },
    },
  },
  {
    id: "gi-06",
    hmw: "consistency",
    content: {
      es: {
        title: "El funeral de las buenas intenciones",
        situation:
          "El lunes empezaste una nueva vida. El miércoles ya había fallecido. Es tu séptima resurrección deportiva del año.",
        challenge:
          "Inventa algo que nos permita ayudarnos mutuamente a sobrevivir a la primera semana de entusiasmo.",
        freedom:
          "Físico, digital, futurista o completamente delirante. Aquí no hay inversores a los que convencer.",
      },
      en: {
        title: "The funeral of good intentions",
        situation:
          "On Monday you started a new life. By Wednesday it had passed away. This is your seventh fitness resurrection this year.",
        challenge: "Invent something that helps us help each other survive the first week of enthusiasm.",
        freedom: "Physical, digital, futuristic or completely unhinged. There are no investors to impress here.",
      },
    },
  },
  {
    id: "gi-07",
    hmw: "autonomy",
    content: {
      es: {
        title: "El apareamiento de las agendas",
        situation:
          "Intentas quedar para entrenar con tres amigos. Tras 47 mensajes de WhatsApp, habéis conseguido organizar absolutamente nada.",
        challenge: "Inventa una forma de apoyaros sin tener que sincronizar vuestras vidas.",
        freedom: "Una app, un cacharro, un servicio o un invento que haría llorar a Google Calendar.",
      },
      en: {
        title: "The mating dance of calendars",
        situation:
          "You try to plan a workout with three friends. Forty-seven WhatsApp messages later, you’ve managed to organise absolutely nothing.",
        challenge: "Invent a way to support each other without having to sync your lives.",
        freedom: "An app, a gadget, a service or an invention that would make Google Calendar cry.",
      },
    },
  },
  {
    id: "gi-08",
    hmw: "knowledge",
    content: {
      es: {
        title: "Arqueología muscular",
        situation:
          "Llevas tres meses entrenando. No sabes si estás progresando, perdiendo el tiempo o desarrollando un músculo desconocido para la ciencia.",
        challenge:
          "Inventa una forma de aprovechar la experiencia de otros para entender si tu entrenamiento está funcionando.",
        freedom:
          "Puede ser un objeto, una solución digital o un invento que todavía pertenece a la ciencia ficción.",
      },
      en: {
        title: "Muscle archaeology",
        situation:
          "You’ve been training for three months. You don’t know whether you’re making progress, wasting your time or growing a muscle unknown to science.",
        challenge: "Invent a way to use other people’s experience to work out whether your training is actually working.",
        freedom: "It can be an object, a digital solution or an invention that still belongs to science fiction.",
      },
    },
  },
  {
    id: "gi-09",
    hmw: "autonomy",
    content: {
      es: {
        title: "El secuestro de los martes",
        situation:
          "Tu compañero de entrenamiento ha decidido que ahora sois corredores. Tú solo querías hacer un poco de ejercicio, no protagonizar un documental de superación personal.",
        challenge:
          "Inventa una forma de compartir el apoyo deportivo sin tener que compartir las mismas ambiciones.",
        freedom: "Un producto, un servicio, una app… El departamento de viabilidad está de vacaciones.",
      },
      en: {
        title: "The Tuesday hijacking",
        situation:
          "Your training partner has decided you’re both runners now. You just wanted a bit of exercise, not to star in a documentary about overcoming adversity.",
        challenge: "Invent a way to share workout support without having to share the same ambitions.",
        freedom: "A product, a service, an app… The feasibility department is on holiday.",
      },
    },
  },
  {
    id: "gi-10",
    hmw: "knowledge",
    content: {
      es: {
        title: "Testigo protegido del gimnasio",
        situation:
          "No sabes utilizar una máquina. Prefieres fingir que estás descansando antes que admitir públicamente que no tienes ni puta idea.",
        challenge: "Inventa una forma de recibir ayuda de otros sin pasar por el pequeño infierno de pedirla.",
        freedom: "Una app, un objeto, un servicio, un invento absurdo… Todo vale.",
      },
      en: {
        title: "Gym witness protection",
        situation:
          "You don’t know how to use a machine. You’d rather pretend you’re resting than admit in public that you have no fucking idea.",
        challenge: "Invent a way to get help from others without going through the small hell of asking for it.",
        freedom: "An app, an object, a service, an absurd invention… Anything goes.",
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
