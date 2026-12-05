// All the copy lives here, so rebranding is one file.
export const site = {
  brand: "DevFest Bogotá",
  footer: "© 2026 DevFest Bogotá · Aprendices ADSO",
};

export const nav = [
  ["#hook", "Experiencia"],
  ["#google", "Charlas"],
  ["#toolkit", "Aprendizajes"],
  ["#faq", "FAQ"],
];

export const typedWords = [
  "DevFest_Bogotá",
  "Google_Developers",
  "IA_&_Cloud",
  "Comunidad",
];

export const ribbonChunk =
  [
    "DevFest Bogotá",
    "Google Developers",
    "ADSO",
    "Desarrollo web",
    "Cloud",
    "IA",
    "Comunidad",
    "Talleres",
    "Conferencias",
    "Networking",
    "Innovación",
  ].join(" ✺ ") + " ✺ ";

export const horizontalQuery =
  "Tecnologías, ideas y experiencias que nos inspiran a crear";

const logoWords = [
  ["f3", "Inteligencia artificial"],
  ["f4", "Agentes"],
  ["f1", "Automatización"],
  ["f2", "Desarrollo"],
];
export const logos = [...logoWords, ...logoWords]; // doubled so one row is always wider than the screen

export const googleTabs = [
  "Todas",
  "IA",
  "Agentes",
  "Google Workspace",
  "Datos",
];

// Talks shown as "search results". tab = index of the active tab while this result is on screen.
export const googleAds = [
  {
    q: "¿Qué aprendimos en el DevFest Bogotá?",
    tab: 0,
    name: "DevFest Bogotá",
    sub: "Charlas · Experiencias · ADSO",
    title: "Build smarter AI with Gemini and Falco-Swift",
    body: "Cómo construir soluciones de IA más inteligentes con Gemini y Falco-Swift.",
    sticker: "GEMINI +\nFALCO-SWIFT",
  },
  {
    q: "¿Cómo trabajan los agentes en paralelo?",
    tab: 3,
    name: "DevFest Bogotá",
    sub: "Charlas · Experiencias · ADSO",
    title: "Agentes en paralelo con Google Workspace",
    body: "Automatización y colaboración con agentes, escalando tareas en tiempo real.",
    sticker: "AGENTES EN\nPARALELO",
  },
  {
    q: "agentes con ADK analista de datos",
    tab: 2,
    name: "DevFest Bogotá",
    sub: "Charlas · Experiencias · ADSO",
    title: "Agentes con ADK: construye tu analista de datos",
    body: "Construcción de un agente de IA (analista de datos) con el Agent Development Kit (ADK).",
    sticker: "AGENTES\nCON ADK",
  },
];

// [title, text, icon]
export const googleRows = [
  [
    "Gemini + Falco-Swift",
    "Cómo aprovechar modelos de IA más potentes para crear soluciones inteligentes.",
    "star",
  ],
  [
    "Agentes en paralelo",
    "Automatización y colaboración con agentes en Google Workspace, escalando tareas en tiempo real.",
    "grid",
  ],
  [
    "Agentes con ADK",
    "Construcción de un agente de IA (analista de datos) con el Agent Development Kit (ADK).",
    "cloud",
  ],
];

export const services = [
  [
    "Gemini",
    "Descubrimos nuevas posibilidades para llevar la inteligencia artificial a proyectos de software.",
  ],
  [
    "Agentes IA",
    "Una nueva perspectiva sobre cómo delegar tareas y coordinar procesos inteligentes.",
  ],
  [
    "Google ADK",
    "Conocimos herramientas para pasar de una idea a un agente funcional.",
  ],
  [
    "Data Analyst",
    "Exploramos cómo transformar información en resultados útiles para tomar decisiones.",
  ],
];

export const steps = [
  [
    "Audit.",
    "A free 30-minute look at what you run today and where money leaks.",
  ],
  ["Launch.", "Two weeks to a first set of campaigns and creative."],
  ["Tune.", "Weekly tests, monthly review, and we keep what works."],
];

// [question, answer, tags]
export const faq = [
  [
    "¿Puede una IA decidir antes de buscar información?",
    "Sí. Con Falco, un clasificador puede identificar la intención de una pregunta y dirigirla a la fuente adecuada antes de consultar un modelo generativo.",
    ["RAG", "FALCO", "GEMINI"],
  ],
  [
    "¿Cómo pueden trabajar varios agentes al mismo tiempo?",
    "Mediante tareas coordinadas, cada agente puede asumir responsabilidades específicas y colaborar dentro de un mismo flujo de trabajo.",
    ["GOOGLE WORKSPACE", "AGENTS"],
  ],
  [
    "¿Es posible crear agentes sin construir todo desde cero?",
    "Sí. Google ADK proporciona herramientas y componentes para desarrollar agentes capaces de interactuar con diferentes fuentes y servicios.",
    ["GOOGLE ADK", "AGENT DEVELOPMENT"],
  ],
  [
    "¿Podemos analizar datos usando lenguaje natural?",
    "Sí. Un agente puede interpretar preguntas y apoyarse en documentos, búsquedas web y BigQuery para construir respuestas.",
    ["BIGQUERY", "SQL", "DATA ANALYSIS"],
  ],
  [
    "¿Qué pasa cuando un modelo no está seguro de su respuesta?",
    "Puede utilizar umbrales de confianza y mecanismos de fallback para evitar decisiones automáticas cuando existe incertidumbre.",
    ["CONFIDENCE", "CALIBRATION", "FALLBACK"],
  ],
  [
    "¿Qué diferencia a un agente de IA de un chatbot tradicional?",
    "Un agente no solo responde preguntas: puede interpretar objetivos, utilizar herramientas, consultar fuentes de información y ejecutar tareas para alcanzar un resultado.",
    ["AI AGENTS", "TOOLS", "AUTOMATION", "ADK"],
  ],
];

// Selected work: one entry per card on the 3D spiral. All names and numbers are demo content.
// Speakers DevFest Bogotá 2026. Cada foto vive en public/speakers/NN.webp
export const work = [
  {
    name: "Cesar Camilo Lopez Deaza",
    org: "Ministerio de Transporte de Colombia",
    type: "Taller",
    talk: "Automatiza Google Workspace con AI Studio y Apps Script, sin gastar IA en cada uso",
    img: "speakers/01.webp",
  },
  {
    name: "Pablo Ardila Parra",
    org: "Universidad de los Andes",
    type: "Taller",
    talk: "Automatiza Google Workspace con AI Studio y Apps Script, sin gastar IA en cada uso",
    img: "speakers/02.webp",
  },
  {
    name: "Ana Milena Alonso Cantor",
    org: "AMAC Consultoría Integral",
    type: "Taller",
    talk: "Agentes en paralelo en Google Workspace: el público pone la carga",
    img: "speakers/03.webp",
  },
  {
    name: "Alfonso Andrés López Molina",
    org: "Slalom",
    type: "Ponencia",
    talk: "More Autonomy, Less Micromanagement: Engineering for AI Agents",
    img: "speakers/04.webp",
  },
  {
    name: "Alexandra Paola Gordillo Villalba",
    org: "Lexgra Consulting SAS",
    type: "Ponencia",
    talk: "La abogada que construye con IA: lo que hice con Claude y cómo blindarlo legalmente",
    img: "speakers/05.webp",
  },
  {
    name: "Zaid Pantoja",
    org: "Salto Ángel",
    type: "Taller",
    talk: "Build smarter AI with Gemini and Falco-Swift",
    img: "speakers/06.webp",
  },
  {
    name: "Sebastián Gómez",
    org: "Twilio",
    type: "Ponencia",
    talk: "Más allá del scraping del DOM: herramientas tipadas para agentes del navegador con WebMCP",
    img: "speakers/07.webp",
  },
  {
    name: "Luis Aviles",
    org: "ArionTalk",
    type: "Ponencia",
    talk: "Talk to the Web: Building Hybrid Voice Agents with Gemini and Antigravity CLI",
    img: "speakers/08.webp",
  },
  {
    name: "Leonardo Del Valle",
    org: "eSource Capital",
    type: "Taller",
    talk: "Granja de Agentes: ¡La IA también necesita un equipo!",
    img: "speakers/09.webp",
  },
  {
    name: "Julián Darío Luna Patiño",
    org: "Rena Ware",
    type: "Ponencia",
    talk: "Cuando los agentes de IA olvidan: cómo implementar Knowledge-Driven Development",
    img: "speakers/10.webp",
  },
  {
    name: "Juan Pablo Guerra",
    org: "NVIDIA",
    type: "Ponencia",
    talk: "Tu agente, de tu laptop a la nube: herramientas para crearlo y dónde ejecutarlo",
    img: "speakers/11.webp",
  },
  {
    name: "Jose Luis Cortes",
    org: "Z Digital Lab",
    type: "Taller",
    talk: "Diseño Nivel Plastilina: Agentes de IA y Telemetría Pasiva sin Fricción",
    img: "speakers/12.webp",
  },
  {
    name: "Fabián Varela Bonett",
    org: "FlutterConf Latam",
    type: "Taller",
    talk: "Flutter Full-Stack + IA: construye con Genkit en Dart",
    img: "speakers/13.webp",
  },
  {
    name: "Daniel Esteban López Hernández",
    org: "Productos Ramo",
    type: "Taller",
    talk: "Cómo se optimizan operaciones empresariales y se define política pública",
    img: "speakers/14.webp",
  },
  {
    name: "Cristian Moreno",
    org: "Honest Networks",
    type: "Ponencia",
    talk: "Dale manos a tu IA: interfaces web accionables con WebMCP",
    img: "speakers/15.webp",
  },
  {
    name: "Carlos Arturo Prieto Rodríguez",
    org: "Huge",
    type: "Ponencia",
    talk: "Anatomía de un agente fuera de control: seguridad, observabilidad y FinOps en Gemini Enterprise",
    img: "speakers/16.webp",
  },
  {
    name: "Carlos Daniel Munoz Idarraga",
    org: "Kamina",
    type: "Ponencia",
    talk: "La terminal como escuela Jujutsu: un clan de agentes para tu SDLC, en cualquier stack",
    img: "speakers/17.webp",
  },
  {
    name: "Andrés Gómez Pimiento",
    org: "Grupo Verytel",
    type: "Ponencia",
    talk: "Innovación rápida, seguridad ausente: los riesgos ocultos de las apps creadas con IA",
    img: "speakers/18.webp",
  },
  {
    name: "Andrés García",
    org: "Slalom",
    type: "Ponencia",
    talk: "Del prototipo con IA a producción: el criterio que no se automatiza",
    img: "speakers/19.webp",
  },
  {
    name: "Ana Maria Rincon",
    org: "Provectus",
    type: "Ponencia",
    talk: "El juez también se equivoca: lo que aprendimos evaluando agentes en producción con GEval y Claude",
    img: "speakers/20.webp",
  },
  {
    name: "Alejandro Cuba Ruiz",
    org: "World Kinect",
    type: "Ponencia",
    talk: "Lo que nos revelan los Agent Skills de Angular",
    img: "speakers/21.webp",
  },
  {
    name: "Adriana Fernanda Moya",
    org: "Globant",
    type: "Taller",
    talk: "Construyendo agentes de IA con ADK: Agente Analista de Datos",
    img: "speakers/22.webp",
  },
  {
    name: "Agustin Barrientos",
    org: "Uncanny Owl",
    type: "Ponencia",
    talk: "Interfaces que entienden lo que queremos hacer",
    img: "speakers/23.webp",
  },
];

// "Beyond the ads" toolkit accordion. [title, text, chips, background, text colour]
// [title, text, chips, bg, fg, label, topic]
export const toolkit = [
  [
    "Gemini",
    "De las búsquedas tradicionales a sistemas capaces de identificar qué información necesita realmente cada pregunta.",
    ["RAG", "EMBEDDINGS", "GEMINI", "KNOWLEDGE BASES"],
    "#ff4f1f",
    "#121110",
    "INTELIGENCIA ARTIFICIAL",
    "RAG Intelligent Routing",
  ],
  [
    "Falco Classifier",
    "Un modelo pequeño aprende de uno grande para clasificar preguntas, medir su confianza y decidir cuándo actuar.",
    ["DISTILLATION", "CONFIDENCE", "FALLBACK", "ZERO-SHOT"],
    "#ff8fcf",
    "#121110",
    "CLASIFICACIÓN INTELIGENTE",
    "",
  ],
  [
    "Google Workspace Agents",
    "La colaboración entre agentes y herramientas de productividad para coordinar tareas y automatizar procesos.",
    ["GOOGLE WORKSPACE", "APPS SCRIPT", "SHEETS", "AUTOMATION"],
    "#ffc22e",
    "#121110",
    "PRODUCTIVIDAD",
    "",
  ],
  [
    "Google ADK",
    "Descubrimos cómo construir agentes capaces de interpretar instrucciones y utilizar herramientas para resolver tareas.",
    ["AGENT DEVELOPMENT KIT", "TOOLS", "AI AGENTS"],
    "#c8f53c",
    "#0b3a22",
    "DESARROLLO DE AGENTES",
    "",
  ],
  [
    "Data Analyst Agent",
    "Una experiencia de análisis donde documentos, búsquedas web y datos empresariales pueden trabajar en conjunto.",
    ["BIGQUERY", "SQL", "DOCUMENTS", "LIVE SEARCH"],
    "#2e3bff",
    "#f2eee3",
    "INTELIGENCIA DE DATOS",
    "",
  ],
  [
    "Beyond the code",
    "Conectar los conocimientos adquiridos con nuestra formación ADSO y las posibilidades que tenemos para desarrollar nuevos proyectos.",
    ["ADSO", "SOFTWARE ENGINEERING", "INNOVATION"],
    "#f2eee3",
    "#121110",
    "FORMACIÓN PROFESIONAL",
    "",
  ],
];

// Process: five cards that stack on scroll. [word, subtitle, text, chips, colour]
// [title, category, headline, text, chips, colour]
export const process = [
  [
    "Smarter projects",
    "Academic",
    "Nuestros proyectos pueden ir mucho más allá.",
    "Los proyectos de grado pueden convertirse en soluciones inteligentes: plataformas que comprenden preguntas, consultan información propia y ofrecen respuestas contextualizadas, en lugar de limitarse a guardar y mostrar datos.",
    ["GEMINI", "FALCO", "RAG", "ADK"],
    "#ff4f1f",
  ],
  [
    "Smarter work",
    "Productivity",
    "El trabajo repetitivo puede dejar de ocupar nuestro tiempo.",
    "La gestión de archivos, los reportes, las hojas de cálculo y las solicitudes pueden convertirse en procesos conectados, donde varios agentes colaboran para mantener la información organizada y actualizada.",
    ["GOOGLE WORKSPACE", "APPS SCRIPT", "AGENTS"],
    "#2e3bff",
  ],
  [
    "Data that speaks",
    "Business",
    "Los datos pueden convertirse en respuestas.",
    "Ventas, inventarios, clientes y documentos dejan de ser información aislada. Un agente analista puede relacionarlos y responder preguntas que facilitan entender qué sucede en un negocio y dónde están las oportunidades.",
    ["ADK", "BIGQUERY", "SQL", "DATA ANALYSIS"],
    "#ff8fcf",
  ],
  [
    "Intelligent systems",
    "Development",
    "Cada solicitud puede encontrar el camino correcto.",
    "Los sistemas pueden reconocer la intención de un mensaje, clasificar solicitudes y dirigirlas al servicio adecuado. Incluso pueden reconocer cuándo no tienen suficiente certeza y necesitan apoyo humano.",
    ["FALCO", "CLASSIFICATION", "ROUTING", "AI"],
    "#ffc22e",
  ],
  [
    "Ideas into products",
    "Entrepreneurship",
    "Una necesidad puede convertirse en una oportunidad.",
    "Las herramientas de inteligencia artificial permiten imaginar nuevos productos, asistentes especializados y servicios digitales. Lo que comienza como una idea o un proyecto académico puede convertirse en una solución útil para personas y empresas.",
    ["GEMINI", "APIS", "OPEN SOURCE", "INNOVATION"],
    "#c8f53c",
  ],
];
