import type { Copy } from "./types";

// Copia literal del Figma «Good Intentions — mobile» (variables «Idioma» y frames de Investigación).
export const es: Copy = {
  meta: {
    title: "Las buenas intenciones",
    description: "Un pequeño juego de brainstorming colectivo sobre deporte, constancia y otros humanos.",
  },
  brand: "Las buenas intenciones",
  skipLink: "Saltar al contenido",
  nav: { label: "Navegación principal", home: "Inicio", research: "Investigación", switchLanguage: "English" },
  home: {
    letter: [
      "Hola, amig@.",
      "Cuando se trata de hacer deporte, me sobran las buenas intenciones y me faltan acciones.",
      "Me obsesioné con encontrar el ingrediente secreto para entrenar sin depender de la fuerza de voluntad ni de la culpa.",
      "12 entrevistas después, tengo hallazgos y un lienzo en blanco.",
      "Así que para dar el primer trazo, he creado un pequeño juego de brainstorming colectivo. A ver si varios cerebros humanos dan para más que el mío.",
    ],
    signature: "— Rita",
    play: "¡Juguemos!",
    keepPlaying: "Continuar jugando",
    meta: "Una carta, una situación, una idea.",
  },
  game: {
    yourTurn: "Tu turno.",
    ideas: "Ideas",
    progress: (n) => `${n} de 5 ideas aportadas`,
    anotherCard: "Otra carta",
    haveIdea: "Tengo una idea",
    imagine: "Imagina...",
    yourIdea: "Tu idea",
    hint: "Con una frase basta.",
    send: "Enviar mi idea",
    sending: "Enviando tu idea…",
    privacyLink: "Aviso de privacidad",
    nextCard: "Siguiente carta",
    enoughForToday: "Por hoy, suficiente",
    closingTitle: "Continuará…",
    closingMessage: "Gracias por compartir un poquito de tu tiempo y tu imaginación conmigo.",
    playAgain: "Jugar otra ronda",
    cardNumber: (n) => `Carta ${n}`,
    savedAnnouncement: (n) => `Idea guardada. Llevas ${n} de 5.`,
  },
  pause: {
    label: "Investigación",
    title: "Detrás del juego",
    context: "12 entrevistas exploratorias. Pistas, no verdades universales.",
    findings: [
      "El compromiso con otras personas podría ayudarnos a pasar de la intención a la acción.",
      "Tener acceso al conocimiento no significa saber aplicarlo correctamente.",
      "Entrenar solo no significa querer hacerlo todo solo.",
    ],
    back: "Volver a la partida",
    openResearch: "Detrás del juego",
  },
  research: {
    title: "Detrás del juego",
    intro: "De una obsesión personal a una investigación colectiva.",
    chapters: [
      { number: "01", title: "El origen", description: "De una inquietud personal a una pregunta.", slug: "origen" },
      { number: "02", title: "La investigación", description: "Menos suposiciones, más conversaciones.", slug: "investigacion" },
      { number: "03", title: "De los datos al juego", description: "Lo que descubrí y lo que queda por inventar.", slug: "datos" },
    ],
    backToIndex: "Volver al índice",
    nextChapter: (n, title) => `${n}. ${title}`,
    origin: {
      title: "25 años de deporte y todavía negociando con el sofá.",
      paragraphs: [
        "Tengo 37 años, hago deporte desde los 12 y entreno unas tres veces por semana. Pero tarde o temprano me aburro.",
        "Cuando varío mis entrenamientos y los comparto con otras personas, me divierto más, soy más constante y veo resultados.",
        "Con esa premisa, intenté crear una funcionalidad para conectar a mujeres que quisieran entrenar fuerza juntas. Incluso salí a las calles del barrio a buscar participantes.",
      ],
      photoAlt: "Dos carteles pegados con cinta verde en una pared con grafitis. Uno pregunta «¿Cómo llevas la operación bikini 2026? ¿Fatal?»; el otro invita a mujeres del barrio a empezar a entrenar fuerza juntas.",
      photoCaption: "Mi primera incursión en el recruiting de guerrilla. Cinta adhesiva, papel y mucha fe.",
      turningPoint: "Fracasé estrepitosamente.",
      after: [
        "Resulta que juntar a dos desconocidas no garantiza que quieran entrenar juntas. Mucho menos cuando existen diferencias de nivel, necesidades o expectativas.",
        "Había diseñado desde mis propias necesidades, dando por hecho que eran las de los demás.",
        "Así que decidí dejar de inventar soluciones y empezar a hacer preguntas.",
      ],
      question: "¿Qué papel desempeñan realmente los demás en nuestra relación con el deporte?",
    },
    method: {
      title: "Menos ego, más evidencia.",
      hypothesesTitle: "Tres hipótesis bajo sospecha.",
      hypotheses: [
        "El apoyo social puede favorecer la motivación y la constancia.",
        "La ayuda de otros puede aumentar nuestra confianza al entrenar.",
        "Quienes entrenan solos pueden tener sus propios mecanismos para mantener el hábito.",
      ],
      cards: [
        {
          tab: "Casting",
          figure: "21",
          title: "Respuestas",
          body: "a una encuesta sobre hábitos deportivos y dificultades, que me permitió seleccionar perfiles para las entrevistas.",
          artefact: "Screening survey",
          access: "Ver encuesta",
          artefactKey: "screening",
          imageAlt: "Vista anonimizada del árbol de preguntas del screening survey.",
        },
        {
          tab: "Entrevistas",
          figure: "12",
          title: "Entrevistas",
          body: "para entender qué nos mueve, qué nos frena y qué nos hace volver a entrenar.",
          artefact: "Guion de entrevistas",
          access: "Ver guion de entrevistas",
          artefactKey: "guion",
          imageAlt: "Vista anonimizada del guion de entrevistas.",
        },
        {
          tab: "Caos",
          figure: "5",
          title: "Matrices",
          body: "para agrupar patrones, contradicciones y necesidades.",
          artefact: "Matrices",
          access: "Explorar matrices",
          artefactKey: "matrices",
          imageAlt: "Vista anonimizada de las matrices temáticas.",
        },
      ],
      closing: "Resulta que los humanos somos bastante más complicados que nuestras rutinas de gimnasio.",
      tabsLabel: "Etapas de la investigación",
    },
    data: {
      title: "Querer no siempre es poder.",
      lede: "Buscaba una receta contra mi inconstancia deportiva.\nLas entrevistas me llevaron a replantear mis tres hipótesis y a formular nuevas preguntas.",
      discoveries: [
        {
          tab: "Constancia",
          title: "Es más fácil saltarse un entrenamiento cuando nadie te espera.",
          interpretation:
            "Pensaba que entrenar con otros nos ayudaba a mantener la motivación. Descubrí que, para algunos, lo importante no era tanto la motivación como el compromiso adquirido con otra persona.",
          question: "¿Cómo podríamos transformar las buenas intenciones en compromisos compartidos que favorezcan la constancia?",
        },
        {
          tab: "Confianza",
          title: "Saber qué ejercicio hacer no significa saber hacerlo bien.",
          interpretation:
            "Pensaba que la ayuda de otros podía aumentar nuestra confianza. Descubrí que una dificultad concreta era no saber evaluar ni corregir nuestra propia técnica, incluso teniendo experiencia.",
          question: "¿Cómo podríamos aprovechar el conocimiento y el feedback de otros para entrenar correctamente y con confianza?",
        },
        {
          tab: "Autonomía",
          title: "Entrenar solo no significa querer hacerlo todo solo.",
          interpretation:
            "Pensaba que quienes entrenaban solos dependían principalmente de sus propias estrategias. Descubrí que también se habían beneficiado de la ayuda de otros, sin renunciar a su independencia.",
          question: "¿Cómo podríamos recibir apoyo sin renunciar a decidir cuándo, cómo y a qué ritmo entrenamos?",
        },
      ],
      closingTitle: "Tengo preguntas. Me faltan cerebros.",
      closing: [
        "Esta vez quiero explorar las alternativas antes de enamorarme de una solución.",
        "Así nace este pequeño experimento de creatividad colectiva.",
      ],
      invitation: "Aquí entra tu cerebro.",
      signature: "— Rita",
      play: "¡Juguemos!",
      note: "Investigación exploratoria. Pistas, no verdades universales",
      tabsLabel: "Descubrimientos",
    },
    viewer: {
      close: "Cerrar",
      message: "Material anonimizado. Para verlo completo, pídeme acceso.",
      requestAccess: "Solicitar acceso",
      newTab: "(se abre en una pestaña nueva)",
    },
  },
  errors: {
    empty: "Escribe tu idea antes de enviarla.",
    too_short: "Parece un poco corta para ser una idea. ¿Le añades unas palabras?",
    too_long: "Pasa de 2.000 caracteres. ¿Puedes recortarla un poco?",
    at_sign:
      "Quita el símbolo @, por favor. Para que las aportaciones sean anónimas, las ideas no pueden incluir emails ni usuarios de redes sociales.",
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
        body: "{owner} gestiona Las buenas intenciones como proyecto personal de diseño de producto. Para cualquier tema de privacidad, puedes escribirme a {contact}.",
      },
      {
        heading: "Qué guardo",
        body: "Tu idea, la carta a la que responde, las cartas que viste en la ronda, el idioma que usabas y el momento del envío. No pido tu nombre, tu email ni ningún perfil, y la base de datos de aportaciones no guarda direcciones IP ni identificadores de dispositivo.",
      },
      {
        heading: "Lo que no controlo del todo",
        body: "Esta web está alojada en Vercel y las ideas se guardan en Supabase. Como la mayoría de servicios de alojamiento, pueden tratar información técnica, como direcciones IP, en sus propios registros, al margen del formulario. Por eso no puedo prometer un anonimato técnico completo, solo que yo no recojo información que te identifique.",
      },
      {
        heading: "Para qué",
        body: "Para reunir ideas para mi exploración de diseño sobre constancia, confianza y autonomía en el ejercicio. Las ideas pueden analizarse, parafrasearse y resumirse de forma agregada, por ejemplo en una presentación del proyecto o en mi portfolio. Nunca se publican en esta web y nada de esto se usa para marketing ni seguimiento. Enviar una idea es voluntario, y al hacerlo das tu consentimiento para este uso.",
      },
      { heading: "Durante cuánto tiempo", body: "Las aportaciones se conservan seis meses desde su envío y después se eliminan." },
      {
        heading: "Tus derechos",
        body: "Como no sé quién envió qué, solo puedo localizar una idea si me dices qué decía y, más o menos, cuándo la enviaste. Escríbeme a {contact} y la borraré.",
      },
      {
        heading: "Tu navegador",
        body: "Sin cookies y sin analítica. Tu navegador guarda localmente el idioma que elegiste, la ronda en curso y los borradores sin enviar para que no los pierdas. Nada de eso sale de tu dispositivo hasta que pulsas enviar.",
      },
    ],
    unset: "[pendiente de completar antes del lanzamiento]",
    close: "Cerrar",
  },
};
