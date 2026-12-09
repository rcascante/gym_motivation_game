import type { Copy } from "./types";

export const es: Copy = {
  meta: {
    title: "Brainstorm & Chill — un experimento de diseño abierto sobre el ejercicio",
    description:
      "Entrevisté a doce personas sobre ejercicio, constancia y confianza, y me he quedado con tres preguntas abiertas. Lee lo que encontré y préstame una idea.",
    ogAlt: "Brainstorm & Chill: un experimento de diseño abierto sobre ejercicio, constancia y apoyo.",
  },
  skipLink: "Ir directamente a los retos",
  langGroup: "Idioma",
  langSwitchTo: { en: "Read in English", es: "Leer en español" },

  intro: {
    headline: "Doce personas me contaron por qué hacen ejercicio. Once, lo difícil que es sacar tiempo.",
    chartTitle: "Las doce personas que entrevisté",
    rows: [
      { label: "Entrenan por su bienestar físico y emocional", value: 12, total: 12 },
      { label: "Dicen que el tiempo y otras obligaciones se interponen", value: 11, total: 12 },
    ],
    paragraphs: [
      "Hola, soy Rita, diseñadora de producto. Llevo unas semanas preguntando a la gente por su relación con el ejercicio, sobre todo con el entrenamiento de fuerza: máquinas, discos y esa hoja plastificada de instrucciones que nunca responde justo a la duda que tienes.",
      "A nadie de los que entrevisté le faltaban motivos para entrenar. Lo que les faltaba era tiempo, la seguridad de estar haciéndolo bien y, algunos días, la energía para cruzar la puerta. Ese hueco entre querer y hacer es lo que intento entender.",
      "Esto forma parte de una mentoría de diseño de producto de diez semanas con Uzo. La investigación ya está hecha y ahora toca la fase en la que, en teoría, aparecen las ideas. Prefiero no esperarlas sola, así que te lo pregunto a ti. Elige uno de los tres retos y escríbeme una idea. No necesitas cuenta ni email, y nadie te va a poner nota.",
    ],
    ctaChallenges: "Ir a los retos",
    ctaResearch: "Antes, ver lo que encontré",
  },

  research: {
    heading: "Lo que encontré y lo que no",
    lede: "Un paseo breve por la investigación, con los números contados con honestidad y las suposiciones marcadas como tales.",
    methodHeading: "Cómo lo hice",
    method: [
      "Empecé con una encuesta corta de selección. Veintiuna personas activas en ese momento me contaron cómo entrenan, con qué frecuencia y con quién.",
      "Después entrevisté en profundidad a doce personas: siete que entrenan por su cuenta, dos que entrenan acompañadas, dos que combinan ambas cosas y una que entonces no entrenaba. Codifiqué las conversaciones, agrupé lo que se repetía y lo comparé entre personas.",
      "La encuesta y las entrevistas son grupos distintos, así que no mezclo sus números.",
    ],
    caveatHeading: "Antes de mirar los números",
    caveat:
      "Es una muestra pequeña y autoseleccionada. Las cifras describen a las personas con las que hablé, no a la población, y no demuestran relaciones de causa y efecto. Que algo aparezca más veces tampoco significa que sea más importante. Tómate todo lo que sigue como una intuición bien informada, no como una ley de la naturaleza.",
    labels: {
      observed: "Lo que observé",
      interpretation: "Cómo lo interpreto",
      open: "Sigue siendo una pregunta abierta",
    },
    chapters: [
      {
        hmw: 1,
        title: "Querer casi nunca es lo difícil",
        chartTitle: "De las entrevistas",
        rows: [
          { label: "De las doce: se topan con la falta de tiempo y otras obligaciones", value: 11, total: 12 },
          { label: "De las once que entrenaban entonces: se apoyan en rutinas y estrategias propias", value: 11, total: 11 },
        ],
        observed: [
          "Las doce mencionaron el bienestar físico y emocional como motivo para hacer ejercicio. Once describieron el tiempo y las obligaciones como un obstáculo. Y las once que entrenaban en ese momento se apoyaban en rutinas y estrategias propias para mantenerse.",
          "Algunas me contaron que les resultaba más fácil saltarse una sesión cuando nadie las esperaba, o que empezaron a ir menos cuando su compañero de entrenamiento dejó de venir.",
        ],
        interpretation:
          "Una sesión que has quedado con alguien parece más difícil de aplazar en silencio. En ese sentido, un compromiso compartido puede ayudar a actuar sobre motivos que ya existen. Complementa los hábitos de cada uno en lugar de sustituirlos, y no añade ni una hora al día.",
        open:
          "Que el apoyo social mejore de verdad la constancia sigue siendo una hipótesis. Doce conversaciones pueden sugerirlo, pero no demostrarlo.",
      },
      {
        hmw: 2,
        title: "Saberse las instrucciones no es lo mismo que saber que lo haces bien",
        chartTitle: "De las doce personas entrevistadas",
        rows: [
          { label: "Tienen dudas actuales sobre técnica o confianza", value: 10, total: 12 },
          { label: "Les cuesta ejecutar bien los ejercicios", value: 8, total: 12 },
          { label: "Les cuesta elegir ejercicios o máquinas", value: 5, total: 12 },
          { label: "Les cuesta evaluar y corregir su propia técnica", value: 4, total: 12 },
          { label: "Temen lesionarse o hacerlo mal", value: 3, total: 12 },
        ],
        observed: [
          "Diez de las doce describieron dudas sobre la técnica o sobre su propia confianza, y eran dudas actuales, no algo superado. La dificultad más frecuente era la ejecución: la mencionaron ocho personas, a veces pese a tener experiencia previa.",
          "Las instrucciones no siempre resolvían la duda. Algunas personas hablaron de compañeros con experiencia o de monitores que podían explicar un ejercicio y corregir un error en el momento.",
        ],
        interpretation:
          "Tener la información y aplicarla bien parecen dos habilidades distintas. Alguien que sabe puede ofrecer lo que un vídeo no puede: feedback sobre lo que tú estás haciendo. Hay dos matices que me tomo en serio: la compañía por sí sola no garantiza una buena orientación, y sentirse seguro no es lo mismo que ser competente.",
        open:
          "La idea de que el apoyo ayuda a ganar confianza con ejercicios y máquinas desconocidos sigue siendo una hipótesis exploratoria, igual que cualquier afirmación sobre qué tipo de apoyo funciona mejor.",
      },
      {
        hmw: 3,
        title: "Entrenar solo no significa querer estar solo",
        chartTitle: "De las siete personas entrevistadas que entrenan por su cuenta",
        rows: [
          { label: "Se han apoyado en ayuda social o técnica en algún momento", value: 7, total: 7 },
          { label: "Se mantienen gracias a decidir su horario y su ritmo", value: 6, total: 7 },
          { label: "Querrían más orientación o confianza", value: 4, total: 7 },
        ],
        observed: [
          "En la encuesta de selección, 14 de las 21 personas activas dijeron que entrenan solas. Entre las siete entrevistadas que entrenan por su cuenta, las siete se habían apoyado en ayuda social o técnica en algún momento, ahora o en el pasado.",
          "Seis contaron que la libertad para elegir su horario, su rutina y su ritmo es parte de lo que les permite seguir. Cuatro dijeron que querrían más orientación o más confianza.",
        ],
        interpretation:
          "Independencia y apoyo no parecen opuestos. Un compañero fijo trae consigo horarios y preferencias que negociar, y hay quien prefiere conservar el control. Aun así, haber recibido ayuda en el pasado no implica necesitarla ahora.",
        open:
          "Todavía no he decidido si la autonomía es un reto en sí mismo o un principio que debería atravesar los otros dos. De momento es las dos cosas, lo cual, lo sé, es una respuesta muy de diseñadora.",
      },
    ],
    bridge: "Y todo esto me deja con tres preguntas que prefiero no responder sola.",
  },

  chart: {
    of: "de",
    summary: (rows) => rows.map((r) => `${r.label}: ${r.value} de ${r.total}.`).join(" "),
  },

  challenges: {
    heading: "Tres preguntas que no puedo responder sola",
    intro: [
      "En diseño solemos plantear los problemas abiertos como preguntas que empiezan por «¿Cómo podríamos…?». Son lo bastante amplias para admitir respuestas inesperadas y lo bastante concretas para ser útiles.",
      "No hace falta leer las tres ni saber del tema. Elige la que te despierte algo.",
    ],
    items: {
      1: {
        title: "Del «debería» al «voy»",
        why: "Casi todo el mundo tiene ya sus motivos para entrenar. El problema vive entre la intención y la acción, y quizá otras personas puedan ayudar a cerrar ese hueco.",
      },
      2: {
        title: "¿Lo estoy haciendo bien?",
        why: "Hay información sobre ejercicio por todas partes. Saber si la estás aplicando bien es bastante más difícil de conseguir.",
      },
      3: {
        title: "Apoyo, pero a mi manera",
        why: "Mucha gente entrena sola y le gusta así. Aun así, quizá agradecería algo de apoyo, siempre que no le organice la agenda.",
      },
    },
    hmwLabel: "La pregunta",
    cta: "Responder a esta",
    challengeWord: "Reto",
  },

  categories: {
    "what-if": "What if",
    steal: "Steal like an artist",
    constraints: "Impossible constraints",
    "devils-advocate": "Devil’s advocate",
    remix: "Remix",
  },

  contribute: {
    heading: "Te toca",
    lede: "Escribe lo que se te ocurra y envíamelo. Las ideas a medio hacer son bienvenidas, y las raras también. Muchas de las útiles empiezan siendo una frase un poco extraña.",
    challengeLegend: "¿A qué reto respondes?",
    noChallenge: "Elige un reto y aquí aparecerá la pregunta.",
    hmwLabel: "La pregunta",
    ideaLabel: "Tu idea",
    ideaHint:
      "Basta con una frase, y un párrafo también vale. No incluyas nombres, datos de contacto ni nada que pueda identificarte a ti o a otra persona.",
    counter: (n, max) => `${n.toLocaleString("es")} de ${max.toLocaleString("es")} caracteres`,
    nudge: "Dame un empujón",
    nudgeHint: "Opcional. Una carta creativa para mirar la pregunta desde otro ángulo. Tu texto se queda donde está.",
    another: "Otra carta",
    dismiss: "Guardar la carta",
    newRound: "Ya has visto todas las cartas de este reto, así que las he vuelto a barajar.",
    promptProgress: (seen, total) => `Has visto ${seen} de ${total} cartas de este reto`,
    promptFrom: "Carta creativa",
    beforeHeading: "Antes de enviarla",
    beforeItems: [
      "Participar es totalmente voluntario.",
      "Usaré las ideas en mi exploración de diseño de producto y podrán influir en conclusiones que comparta de forma agregada.",
      "Las ideas nunca se muestran públicamente en esta web.",
      "Por favor, no incluyas información personal ni que te identifique.",
    ],
    privacyLink: "Leer el aviso de privacidad completo",
    honeypot: "Deja este campo vacío",
    send: "Enviar mi idea",
    sending: "Enviando tu idea…",
    successHeading: "Recibida. Gracias.",
    successBody:
      "Tu idea está guardada. La leeré, junto con las demás, cuando me siente a darles sentido a todas. Que hayas dedicado unos minutos de tu día a esto me ayuda de verdad.",
    writeAnother: "Escribir otra idea",
    otherChallenge: "Probar otro reto",
    draftKept: "Tu texto sigue aquí.",
  },

  errors: {
    empty: "Escribe tu idea antes de enviarla.",
    too_short: "Parece un poco corta para ser una idea. ¿Le añades unas palabras?",
    too_long: "Pasa de 2.000 caracteres. ¿Puedes recortarla un poco?",
    at_sign:
      "Quita el símbolo @, por favor. Para que las aportaciones sean anónimas, las ideas no pueden incluir emails ni usuarios de redes sociales.",
    no_challenge: "Elige primero un reto, así sabré a qué pregunta responde tu idea.",
    rate_limited:
      "Están llegando muchas ideas a la vez, así que he pausado las nuevas durante un minuto. Tu texto sigue aquí; prueba de nuevo en un momento.",
    closed: "Todavía no se pueden enviar ideas. Tu texto sigue aquí.",
    network: "Tu idea no me ha llegado. Puede ser tu conexión o la mía. Tu texto sigue aquí, así que puedes volver a intentarlo.",
    server: "Algo ha fallado por mi parte y tu idea no se ha guardado. Tu texto sigue aquí, así que puedes volver a intentarlo.",
    invalid_request: "Algo en el envío no cuadraba, así que no se ha guardado. Recargar la página suele arreglarlo; copia antes tu texto.",
    conflict: "Algo no coincidía, así que tu idea no se ha guardado. Tu texto sigue aquí; prueba a enviarla otra vez.",
  },

  privacy: {
    heading: "Aviso de privacidad",
    intro: "La versión corta: recojo lo mínimo posible y no sé quién eres. La versión larga:",
    sections: [
      {
        heading: "Quién es responsable",
        body: "{owner} gestiona Brainstorm & Chill como parte de una mentoría personal de diseño de producto. Para cualquier tema de privacidad, puedes escribirme a {contact}.",
      },
      {
        heading: "Qué guardo",
        body: "Tu idea, el reto que elegiste, las cartas creativas que miraste (si miraste alguna), el idioma que usabas y el momento del envío. No pido tu nombre, tu email ni ningún perfil, y la base de datos de aportaciones no guarda direcciones IP ni identificadores de dispositivo.",
      },
      {
        heading: "Lo que no controlo del todo",
        body: "Esta web está alojada en Vercel y las ideas se guardan en Supabase. Como la mayoría de servicios de alojamiento, pueden tratar información técnica, como direcciones IP, en sus propios registros, al margen del formulario. Por eso no puedo prometer un anonimato técnico completo, solo que yo no recojo información que te identifique.",
      },
      {
        heading: "Para qué",
        body: "Para reunir ideas para mi exploración de diseño sobre constancia, confianza y autonomía en el ejercicio. Las ideas pueden analizarse, parafrasearse y resumirse de forma agregada, por ejemplo en una presentación del proyecto o en mi portfolio. Nunca se publican en esta web y nada de esto se usa para marketing ni seguimiento. Enviar una idea es voluntario, y al hacerlo das tu consentimiento para este uso.",
      },
      {
        heading: "Durante cuánto tiempo",
        body: "Las aportaciones se conservan seis meses desde su envío y después se eliminan.",
      },
      {
        heading: "Tus derechos",
        body: "Como no sé quién envió qué, solo puedo localizar una idea si me dices qué decía y, más o menos, cuándo la enviaste. Escríbeme a {contact} y la borraré.",
      },
      {
        heading: "Tu navegador",
        body: "Sin cookies y sin analítica. Tu navegador guarda localmente el idioma que elegiste y el borrador sin enviar para que no los pierdas. Nada de eso sale de tu dispositivo hasta que pulsas enviar.",
      },
    ],
    unset: "[pendiente de completar antes del lanzamiento]",
  },

  footer: {
    about:
      "Brainstorm & Chill es un experimento de diseño de {owner}, hecho durante una mentoría de diseño de producto de diez semanas con Uzo. Las ideas que envías son material de ideación, no prueba de nada, y eso es justo lo que necesito ahora.",
    method: "Investigación: una encuesta de selección con 21 personas activas y 12 entrevistas cualitativas. Exploratoria, no representativa.",
  },
};
