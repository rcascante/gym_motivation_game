// The three research-driven design challenges.
// HMW wording is a research instrument: English is preserved exactly from
// Research-to-Design Handoff v2; Spanish is a faithful translation.
// Do not restyle these strings to match the brand voice.

export type HmwId = 1 | 2 | 3;

export const HMW_IDS: readonly HmwId[] = [1, 2, 3];

export const HMW: Record<HmwId, { en: string; es: string }> = {
  1: {
    en: "How might we help people turn their intention to exercise into a shared commitment that supports training consistency?",
    es: "¿Cómo podríamos ayudar a las personas a convertir su intención de hacer ejercicio en un compromiso compartido que favorezca la constancia en el entrenamiento?",
  },
  2: {
    en: "How might we help people benefit from the knowledge and feedback of others to train correctly and confidently?",
    es: "¿Cómo podríamos ayudar a las personas a beneficiarse del conocimiento y el feedback de otros para entrenar de forma correcta y con confianza?",
  },
  3: {
    en: "How might we enable people to access social support while maintaining control over when, how and at what pace they train?",
    es: "¿Cómo podríamos permitir que las personas accedan al apoyo social manteniendo el control sobre cuándo, cómo y a qué ritmo entrenan?",
  },
};

export function isHmwId(value: unknown): value is HmwId {
  return value === 1 || value === 2 || value === 3;
}
