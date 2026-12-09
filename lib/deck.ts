// HISTORICAL MATERIAL — not part of the active public deck.
// These are the 30 original Brainstorm & Chill workshop cards, kept for the record.
// The public version of Good Intentions uses lib/good-intentions-deck.ts instead.
// Do not delete; do not use for new features.

// The 30 creative prompts from the original Brainstorm & Chill prototype.
// Spanish text is preserved verbatim from the original HTML.
// English text is an adaptation that keeps each card's intent, category and HMW links.
// IDs follow the original order and must never change: stored contributions reference them.

import type { HmwId } from "./challenges";

export type CategoryId = "what-if" | "steal" | "constraints" | "devils-advocate" | "remix";

export type Card = {
  id: string; // card-01 … card-30
  category: CategoryId;
  hmw: readonly HmwId[]; // "Todos" in the original maps to [1, 2, 3]
  es: { title: string; prompt: string };
  en: { title: string; prompt: string };
};

export const DECK_VERSION = "2026-12-original-30";

export const CATEGORY_NAMES: Record<CategoryId, string> = {
  "what-if": "What if",
  steal: "Steal like an artist",
  constraints: "Impossible constraints",
  "devils-advocate": "Devil’s advocate",
  remix: "Remix",
};

const ALL: readonly HmwId[] = [1, 2, 3];

export const CARDS: readonly Card[] = [
  // What if (7)
  { id: "card-01", category: "what-if", hmw: [1, 3],
    es: { title: "El compañero invisible", prompt: "¿Cómo conseguir los beneficios de entrenar acompañado sin otra persona físicamente presente?" },
    en: { title: "The invisible training partner", prompt: "How could you get the benefits of training with someone, without another person physically being there?" } },
  { id: "card-02", category: "what-if", hmw: [3],
    es: { title: "El gimnasio sin horarios", prompt: "¿Cómo podrían apoyarse dos personas que nunca coinciden entrenando?" },
    en: { title: "The gym with no timetable", prompt: "How could two people support each other if they never train at the same time?" } },
  { id: "card-03", category: "what-if", hmw: [2, 3],
    es: { title: "El último día", prompt: "¿Cómo sería un producto cuyo mayor éxito fuera dejar de ser necesario?" },
    en: { title: "The last day", prompt: "What would a product look like if its greatest success were no longer being needed?" } },
  { id: "card-04", category: "what-if", hmw: [1],
    es: { title: "El día de mierda", prompt: "Alguien está a punto de cancelar su entrenamiento tras un día horrible. ¿Qué le ayudaría sin generar culpa?" },
    en: { title: "The day from hell", prompt: "Someone is about to cancel their workout after a horrible day. What would help them without making them feel guilty?" } },
  { id: "card-05", category: "what-if", hmw: [2],
    es: { title: "La máquina desconocida", prompt: "¿Cómo aprender a utilizar una máquina y comprobar la técnica sin sentirse observado?" },
    en: { title: "The mystery machine", prompt: "How could someone learn to use a machine and check their technique without feeling watched?" } },
  { id: "card-06", category: "what-if", hmw: [1, 3],
    es: { title: "El compañero desaparecido", prompt: "Tu compañero habitual deja de entrenar. ¿Qué te ayudaría a mantener la rutina sin buscar otro?" },
    en: { title: "The vanishing partner", prompt: "Your usual training partner stops showing up. What would help you keep your routine without finding a replacement?" } },
  { id: "card-07", category: "what-if", hmw: [2, 3],
    es: { title: "Confianza prestada", prompt: "¿Cómo aprovechar la experiencia de otra persona sin entrenar con ella?" },
    en: { title: "Borrowed confidence", prompt: "How could you draw on someone else’s experience without training with them?" } },

  // Steal like an artist (5)
  { id: "card-08", category: "steal", hmw: [2],
    es: { title: "Duolingo", prompt: "¿Qué mecanismo del aprendizaje de idiomas trasladaríais al entrenamiento de fuerza?" },
    en: { title: "Duolingo", prompt: "Which mechanism from language learning would you bring to strength training?" } },
  { id: "card-09", category: "steal", hmw: [2],
    es: { title: "La autoescuela", prompt: "¿Cómo sería aprender a entrenar siguiendo un modelo parecido al de aprender a conducir?" },
    en: { title: "Driving school", prompt: "What would learning to train look like if it followed the model of learning to drive?" } },
  { id: "card-10", category: "steal", hmw: [1, 3],
    es: { title: "Videojuegos cooperativos", prompt: "¿Cómo colaborar para alcanzar objetivos individuales sin realizar las mismas actividades?" },
    en: { title: "Co-op video games", prompt: "How could people work together towards individual goals without doing the same activities?" } },
  { id: "card-11", category: "steal", hmw: [1],
    es: { title: "El club de lectura", prompt: "¿Qué aprenderíais de un club de lectura para mantener una rutina de ejercicio?" },
    en: { title: "The book club", prompt: "What would you borrow from a book club to keep up an exercise routine?" } },
  { id: "card-12", category: "steal", hmw: [2, 3],
    es: { title: "El copiloto", prompt: "¿Cómo sería un copiloto que ayuda cuando lo necesitas pero nunca toma el control?" },
    en: { title: "The co-pilot", prompt: "What would a co-pilot look like if it helped when you needed it but never took the wheel?" } },

  // Impossible constraints (6)
  { id: "card-13", category: "constraints", hmw: ALL,
    es: { title: "Sin tecnología", prompt: "Sin aplicaciones, pantallas ni dispositivos electrónicos: resolved uno de los retos." },
    en: { title: "No technology", prompt: "No apps, no screens, no electronic devices. Solve one of the challenges anyway." } },
  { id: "card-14", category: "constraints", hmw: [1, 3],
    es: { title: "Sin desconocidos", prompt: "No podéis conectar a personas que no se conocen. ¿Cómo generar apoyo social?" },
    en: { title: "No strangers", prompt: "You can’t connect people who don’t already know each other. How do you create social support?" } },
  { id: "card-15", category: "constraints", hmw: [2],
    es: { title: "Sin tutoriales", prompt: "Sin vídeos ni instrucciones adicionales, ¿cómo ayudar a mejorar la técnica?" },
    en: { title: "No tutorials", prompt: "With no videos and no extra instructions, how do you help someone improve their technique?" } },
  { id: "card-16", category: "constraints", hmw: [1],
    es: { title: "Sin motivación", prompt: "No podéis aumentar las ganas de entrenar. ¿Cómo facilitar que se cumpla la intención?" },
    en: { title: "No motivation", prompt: "You can’t make anyone want to train more. How do you make it easier to follow through on the intention they already have?" } },
  { id: "card-17", category: "constraints", hmw: ALL,
    es: { title: "Solo cinco minutos", prompt: "El usuario solo dispone de cinco minutos para recibir apoyo. ¿Qué diseñaríais?" },
    en: { title: "Only five minutes", prompt: "The person has just five minutes to receive support. What would you design?" } },
  { id: "card-18", category: "constraints", hmw: [1],
    es: { title: "Sin notificaciones", prompt: "Sin recordatorios ni alertas, ¿cómo facilitar la constancia?" },
    en: { title: "No notifications", prompt: "No reminders, no alerts. How do you make consistency easier?" } },

  // Devil's advocate (6)
  { id: "card-19", category: "devils-advocate", hmw: [1, 3],
    es: { title: "La trampa del compromiso", prompt: "¿Cuándo podría un compromiso compartido convertirse en una barrera? ¿Cómo evitarlo?" },
    en: { title: "The commitment trap", prompt: "When could a shared commitment turn into a barrier? How would you avoid that?" } },
  { id: "card-20", category: "devils-advocate", hmw: [2],
    es: { title: "El falso experto", prompt: "¿Cómo reducir el riesgo de recibir consejos de alguien que parece experto pero no lo es?" },
    en: { title: "The fake expert", prompt: "How do you reduce the risk of taking advice from someone who seems like an expert but isn’t?" } },
  { id: "card-21", category: "devils-advocate", hmw: [3],
    es: { title: "Sin ganas de socializar", prompt: "Alguien no quiere conversar ni compartir progresos. ¿Puede beneficiarse del apoyo de otros?" },
    en: { title: "Not in a social mood", prompt: "Someone doesn’t want to chat or share their progress. Can they still benefit from other people’s support?" } },
  { id: "card-22", category: "devils-advocate", hmw: [1],
    es: { title: "El problema equivocado", prompt: "¿Y si la inconsistencia no fuera un problema de motivación ni apoyo social?" },
    en: { title: "The wrong problem", prompt: "What if inconsistency had nothing to do with motivation or social support?" } },
  { id: "card-23", category: "devils-advocate", hmw: ALL,
    es: { title: "El producto innecesario", prompt: "¿Qué podría hacer un gimnasio con sus recursos actuales sin crear un producto nuevo?" },
    en: { title: "The unnecessary product", prompt: "What could a gym do with the resources it already has, without creating a new product?" } },
  { id: "card-24", category: "devils-advocate", hmw: [2],
    es: { title: "Confianza sin competencia", prompt: "¿Qué pasaría si alguien se sintiera más seguro sin mejorar realmente su técnica?" },
    en: { title: "Confidence without competence", prompt: "What would happen if someone felt more confident without their technique actually improving?" } },

  // Remix (6)
  { id: "card-25", category: "remix", hmw: ALL,
    es: { title: "Frankenstein", prompt: "Combinad dos ideas anteriores en una experiencia completamente nueva." },
    en: { title: "Frankenstein", prompt: "Stitch two earlier ideas together into a completely new experience." } },
  { id: "card-26", category: "remix", hmw: ALL,
    es: { title: "Menos es más", prompt: "Eliminad la mitad de los elementos de una idea. ¿Cómo podría seguir funcionando?" },
    en: { title: "Less is more", prompt: "Remove half the parts of an idea. How could it still work?" } },
  { id: "card-27", category: "remix", hmw: ALL,
    es: { title: "Universo paralelo", prompt: "Transformad una idea digital en un servicio físico o viceversa." },
    en: { title: "Parallel universe", prompt: "Turn a digital idea into a physical service, or the other way round." } },
  { id: "card-28", category: "remix", hmw: ALL,
    es: { title: "Cambio de protagonista", prompt: "¿Cómo cambiaría una idea si el usuario principal fuera el entrenador o el gimnasio?" },
    en: { title: "Change of protagonist", prompt: "How would an idea change if its main user were the trainer, or the gym itself?" } },
  { id: "card-29", category: "remix", hmw: [1, 2],
    es: { title: "Dos problemas, una experiencia", prompt: "Combinad una idea de constancia con otra de competencia técnica. ¿Existe una propuesta coherente?" },
    en: { title: "Two problems, one experience", prompt: "Combine an idea about consistency with one about technical competence. Is there a coherent proposal in there?" } },
  { id: "card-30", category: "remix", hmw: ALL,
    es: { title: "La versión radical", prompt: "Transformad vuestra idea más convencional en algo que ninguno habría imaginado al principio." },
    en: { title: "The radical version", prompt: "Take your most conventional idea and turn it into something you’d never have imagined at the start." } },
];

const CARD_IDS = new Set(CARDS.map((c) => c.id));

export function isCardId(id: unknown): id is string {
  return typeof id === "string" && CARD_IDS.has(id);
}

export function getCard(id: string): Card | undefined {
  return CARDS.find((c) => c.id === id);
}

export function cardsForChallenge(hmw: HmwId): Card[] {
  return CARDS.filter((c) => c.hmw.includes(hmw));
}

/**
 * Picks a random relevant card, avoiding the current one and anything already
 * seen in this draft. When every relevant card has been seen, starts a new round
 * (still avoiding an immediate repeat).
 */
export function drawCard(
  hmw: HmwId,
  seen: readonly string[],
  currentId: string | null,
  random: () => number = Math.random,
): { card: Card; newRound: boolean } {
  const pool = cardsForChallenge(hmw).filter((c) => c.id !== currentId);
  const unseen = pool.filter((c) => !seen.includes(c.id));
  const newRound = unseen.length === 0;
  const source = newRound ? pool : unseen;
  const card = source[Math.floor(random() * source.length)] ?? cardsForChallenge(hmw)[0];
  return { card, newRound };
}
