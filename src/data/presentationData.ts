export type SlideType =
  | "cover"
  | "identification"
  | "identity"
  | "research"
  | "members"
  | "direction"
  | "projects"
  | "products"
  | "training"
  | "portal"
  | "articulation"
  | "conclusions"
  | "sources";

export interface SlideMeta {
  section: string;
  title: string;
  subtitle: string;
  type: SlideType;
}

export interface MenuSection {
  code: string;
  label: string;
  slideIndex: number;
  endSlideIndex: number;
}

export interface IdentificationField {
  label: string;
  value: string;
  wide?: boolean;
}

export interface ResearchLineItem {
  code: string;
  title: string;
  description: string;
  topics: string[];
}

export interface CurrentMember {
  name: string;
  startYear: string;
  status: string;
}

export interface HistoricalMember {
  name: string;
  period: string;
}

export interface ProjectItem {
  period: string;
  title: string;
  researchers: string;
}

export interface ProjectStage {
  period: string;
  summary: string;
}

export interface ProductItem {
  title: string;
  year: string;
  type: string;
}

export interface BookItem {
  title: string;
  authors: string;
}

export interface ArticulationRow {
  component: string;
  contribution: string;
}

export interface SourceLink {
  title: string;
  url: string;
}

export const slides: SlideMeta[] = [
  {
    section: "Presentación",
    title: "Grupo de Investigación DIDACTEC",
    subtitle:
      "Misión, visión, líneas de investigación, integrantes, proyectos, productos y articulación con la Maestría",
    type: "cover",
  },
  {
    section: "1. Identificación del grupo",
    title: "Identificación del grupo",
    subtitle: "Registro institucional y datos de referencia consultados",
    type: "identification",
  },
  {
    section: "2. Misión, visión y objetivos",
    title: "Misión, visión y objetivos",
    subtitle: "Horizonte investigativo y propósitos identificados del grupo",
    type: "identity",
  },
  {
    section: "3. Líneas de investigación",
    title: "Líneas de investigación",
    subtitle: "Ejes temáticos principales y evolución de áreas de trabajo",
    type: "research",
  },
  {
    section: "4. Integrantes y vinculaciones registradas",
    title: "Integrantes y vinculaciones",
    subtitle: "Registro actual e histórico identificado en GrupLAC",
    type: "members",
  },
  {
    section: "5. Dirección académica",
    title: "Dirección académica: Ruth Molina Vásquez",
    subtitle: "Formación reportada y líneas de trabajo articuladas",
    type: "direction",
  },
  {
    section: "6. Proyectos de investigación destacados",
    title: "Proyectos de investigación destacados",
    subtitle: "Ejemplos representativos por periodo y lectura por etapas",
    type: "projects",
  },
  {
    section: "7. Productos y producción académica",
    title: "Productos y producción académica",
    subtitle: "Tipologías registradas y selección de resultados identificados",
    type: "products",
  },
  {
    section: "8. Formación investigativa y trabajos de grado",
    title: "Formación investigativa y trabajos de grado",
    subtitle:
      "Participación en Especialización y Maestría en Educación en Tecnología",
    type: "training",
  },
  {
    section: "9. Portal institucional",
    title: "Estado de la información de proyectos",
    subtitle: "Revisión del portal DIDACTEC y requerimientos de actualización",
    type: "portal",
  },
  {
    section: "10. Relación con la Maestría",
    title: "Relación con la Maestría en Educación en Tecnología",
    subtitle: "Articulación entre grupo de investigación, programa y comunidad",
    type: "articulation",
  },
  {
    section: "11. Conclusiones y recomendaciones",
    title: "Conclusiones y recomendaciones",
    subtitle: "Síntesis de trayectoria y acciones sugeridas de verificación",
    type: "conclusions",
  },
  {
    section: "Fuentes institucionales",
    title: "Fuentes institucionales y enlaces de consulta",
    subtitle: "Portales, fichas oficiales y registros públicos consultados",
    type: "sources",
  },
];

export const contentMenu: MenuSection[] = [
  {
    code: "1.",
    label: "Identificación del grupo",
    slideIndex: 1,
    endSlideIndex: 1,
  },
  {
    code: "2.",
    label: "Misión, visión y objetivos",
    slideIndex: 2,
    endSlideIndex: 2,
  },
  {
    code: "3.",
    label: "Líneas de investigación",
    slideIndex: 3,
    endSlideIndex: 3,
  },
  {
    code: "4.",
    label: "Integrantes y vinculaciones registradas",
    slideIndex: 4,
    endSlideIndex: 4,
  },
  {
    code: "5.",
    label: "Dirección académica: Ruth Molina Vásquez",
    slideIndex: 5,
    endSlideIndex: 5,
  },
  {
    code: "6.",
    label: "Proyectos de investigación destacados",
    slideIndex: 6,
    endSlideIndex: 6,
  },
  {
    code: "7.",
    label: "Productos y producción académica",
    slideIndex: 7,
    endSlideIndex: 7,
  },
  {
    code: "8.",
    label: "Formación investigativa y trabajos de grado",
    slideIndex: 8,
    endSlideIndex: 8,
  },
  {
    code: "9.",
    label: "Portal institucional: estado de la información",
    slideIndex: 9,
    endSlideIndex: 9,
  },
  {
    code: "10.",
    label: "Relación con la Maestría en Educación en Tecnología",
    slideIndex: 10,
    endSlideIndex: 10,
  },
  {
    code: "11.",
    label: "Conclusiones y recomendaciones",
    slideIndex: 11,
    endSlideIndex: 11,
  },
  {
    code: "12.",
    label: "Fuentes institucionales y enlaces de consulta",
    slideIndex: 12,
    endSlideIndex: 12,
  },
];

export const coverData = {
  kicker: "Informe institucional y académico",
  title: "Grupo de Investigación DIDACTEC",
  subtitle:
    "Misión, visión, líneas de investigación, integrantes, proyectos, productos y articulación con la Maestría",
  institution: "Universidad Distrital Francisco José de Caldas",
  cutoffDate: "Fecha de corte: 28 de noviembre de 2026",
  scope:
    "Alcance: informe basado en el portal institucional, registros públicos de investigación y referencias de GrupLAC. Los listados de personas y productos son los identificados en las fuentes consultadas, no una certificación administrativa.",
  disclaimer:
    "Documento de consulta y sistematización. Las fechas, cifras y vinculaciones deben contrastarse con las publicaciones oficiales vigentes antes de su uso administrativo.",
};

export const identificationData = {
  intro:
    "DIDACTEC – Didáctica de la Tecnología es un grupo de investigación de la Universidad Distrital Francisco José de Caldas orientado al estudio de la educación en y con tecnología, la didáctica, la educación virtual y las relaciones entre tecnología, sociedad y cultura.",
  fields: [
    { label: "Nombre", value: "Didáctica de la Tecnología" },
    { label: "Acrónimo", value: "DIDACTEC" },
    { label: "Código de grupo", value: "COL0003525" },
    { label: "Código GrupLAC", value: "00000000000935" },
    { label: "Año de formación en GrupLAC", value: "2002" },
    { label: "Conformación histórica citada por la Maestría", value: "1999" },
    { label: "Responsable identificada", value: "Ruth Molina Vásquez" },
    { label: "Área", value: "Ciencias Sociales" },
    { label: "Gran área", value: "Ciencias de la Educación" },
    {
      label: "Categoría reportada",
      value: "A – convocatoria Minciencias 2024, según la página de la Maestría",
      wide: true,
    },
  ] satisfies IdentificationField[],
  note: "La fecha de conformación institucional (1999) y la fecha de formación registrada en GrupLAC (2002) se conservan como referencias diferentes. La categoría A se atribuye a la convocatoria 2024 según la información institucional consultada; para una certificación formal debe descargarse el resultado oficial de Minciencias.",
};

export const identityData = {
  mission:
    "Realizar procesos de investigación formativa e investigación de punta en temas relacionados con la educación en y con tecnología.",
  vision:
    "Constituirse en un grupo líder a nivel nacional, con vínculos internacionales, en la generación de conocimiento y propuestas relacionadas con el currículo en Educación en Tecnología, la formación de docentes y el uso de TIC en educación.",
  objectives: [
    "Ampliar la base de conocimiento de la educación en y con tecnología.",
    "Definir estados del arte en las temáticas de las líneas de investigación.",
    "Estructurar propuestas para formar docentes investigadores en educación en y con tecnología.",
    "Organizar eventos de divulgación de resultados y fortalecimiento de redes académicas.",
    "Promover la participación en redes nacionales e internacionales.",
  ],
};

export const researchData = {
  lines: [
    {
      code: "3.1",
      title: "Didáctica de la Tecnología",
      description:
        "Estudia los procesos de enseñanza y aprendizaje de la tecnología, las estrategias didácticas, los modelos pedagógicos y el desarrollo de actividades tecnológicas escolares.",
      topics: [
        "Diseño de actividades tecnológicas escolares.",
        "Modelos pedagógicos y materiales didácticos.",
        "Ambientes de aprendizaje.",
        "Formación de docentes de tecnología.",
      ],
    },
    {
      code: "3.2",
      title: "Educación en Tecnología en Medios Virtuales",
      description:
        "Se enfoca en procesos educativos mediados por tecnologías digitales y ambientes virtuales.",
      topics: [
        "Redes y entornos virtuales de aprendizaje.",
        "Objetos virtuales de aprendizaje y recursos digitales.",
        "E-learning y formación docente virtual.",
        "Aprendizaje colaborativo y mediación tecnológica.",
      ],
    },
    {
      code: "3.3",
      title: "Educación y Tecnología",
      description:
        "Aborda las relaciones entre tecnología, sociedad, cultura y educación.",
      topics: [
        "Cultura y apropiación social de las tecnologías.",
        "Currículo para la Educación en Tecnología.",
        "Políticas educativas y tecnológicas.",
        "Relaciones entre ciencia, tecnología y sociedad.",
      ],
    },
  ] satisfies ResearchLineItem[],
  historicalNote:
    "En documentos históricos aparecen también áreas de trabajo como diseño de materiales didácticos, diseño de ambientes de aprendizaje, actividades tecnológicas escolares y formación docente. Estas ayudan a comprender la evolución temática, pero no deben confundirse con la denominación de las tres líneas principales.",
};

export const membersData = {
  intro:
    "El registro GrupLAC consultado permite distinguir integrantes marcados como actuales de personas con vinculaciones históricas. La condición “actual” se refiere al estado de vinculación registrado en la plataforma, no constituye una certificación de relación laboral o contractual vigente.",
  current: [
    { name: "Ruth Molina Vásquez", startYear: "2003", status: "Actual" },
    {
      name: "Sergio Ramiro Briceño Castañeda",
      startYear: "2004",
      status: "Actual",
    },
    { name: "Antonio Quintana Ramírez", startYear: "2002", status: "Actual" },
    {
      name: "David Orlando Aguirre Franco",
      startYear: "2025",
      status: "Actual",
    },
    {
      name: "John Alexander Pulido Varela",
      startYear: "2022",
      status: "Actual",
    },
    { name: "John Jairo Páez Rodríguez", startYear: "2019", status: "Actual" },
    { name: "Oscar Jardey Suárez", startYear: "2019", status: "Actual" },
    {
      name: "Sandra Milena Agudelo González",
      startYear: "2025",
      status: "Actual",
    },
  ] satisfies CurrentMember[],
  historical: [
    { name: "Alexandra Sashenka Pérez Santos", period: "2013–2015" },
    { name: "Álvaro Vergara Pinilla", period: "2013–2014" },
    { name: "Andrés Castellanos Melo", period: "2009–2012" },
    { name: "Carlos Eduardo Sánchez Muñoz", period: "2014" },
    { name: "Elkin Adolfo Vera Rey", period: "2012–2015" },
    { name: "Johanna Andrea Ruiz Anzola", period: "2009–2012" },
    { name: "Juan Gabriel Sepúlveda Sánchez", period: "2019" },
    { name: "Liliana Cadena Montenegro", period: "2017–2018" },
    { name: "Lucero Muñoz Garzón", period: "2009–2011" },
    { name: "Lugdy Patricia Álvarez Reyes", period: "2017–2019" },
    { name: "Myriam Varón Garzón", period: "2008–2010" },
    { name: "Nelson Otálora Porras", period: "2002–2013" },
    { name: "Paula Bravo Neira", period: "2017–2019" },
    { name: "Ricardo Lugo Larrotta", period: "2008–2012" },
    { name: "Widman Said Valbuena Buitrago", period: "2008–2010" },
    { name: "Yaneth Patricia Caviativa Castro", period: "2012–2014" },
    { name: "Patricia Téllez López", period: "2017–2019" },
  ] satisfies HistoricalMember[],
  footerNote:
    "El listado se limita a los nombres visibles en los registros consultados y no debe presentarse como nómina completa ni como directorio oficial actualizado. La coordinación puede confirmar altas, retiros y adscripciones recientes.",
};

export const directionData = {
  name: "Ruth Molina Vásquez",
  roles: [
    "Responsable del grupo DIDACTEC",
    "Coordinadora de la Maestría en Educación en Tecnología",
  ],
  bio: "Ruth Molina Vásquez aparece como responsable del grupo y coordinadora de la Maestría en Educación en Tecnología en los perfiles institucionales consultados. Su formación reportada incluye Doctorado en Educación, Maestría en Tecnologías de la Información Aplicadas a la Educación y Licenciatura en Psicología y Pedagogía.",
  education: [
    "Doctorado en Educación",
    "Maestría en Tecnologías de la Información Aplicadas a la Educación",
    "Licenciatura en Psicología y Pedagogía",
  ],
  highlights: [
    "Gestión de Calidad en la Educación Posgradual con Metodología Virtual.",
    "Pensamiento político de los adolescentes a través de las narrativas transmedia.",
    "Construcción del concepto de tecnología en una red virtual de aprendizaje.",
  ],
  closing:
    "Su trayectoria conecta la dirección de investigación con la formación de estudiantes de posgrado y la reflexión sobre los ambientes virtuales de aprendizaje.",
};

export const projectsData = {
  intro:
    "Los registros históricos de GrupLAC permiten identificar proyectos de diferentes periodos. La tabla presenta ejemplos representativos, no un inventario exhaustivo ni una certificación de que todos continúen activos.",
  projects: [
    {
      period: "2007–2008",
      title:
        "Computador portátil en el espacio escolar: experiencia en Castilla la Nueva",
      researchers:
        "Antonio Quintana, Ruth Molina, Sergio Briceño, Andrés Castellanos y Johanna Ruiz",
    },
    {
      period: "2007",
      title: "Alfabetización digital en la escuela: narrativas hipermediales",
      researchers:
        "Proyecto con participación interinstitucional y referencia a la Universidad de Dundee",
    },
    {
      period: "2007",
      title:
        "Diseño de un ambiente virtual para la Red de Tecnología e Informática de la Provincia de Ubaté",
      researchers: "Ruth Molina y Luz Mariela Rodríguez",
    },
    {
      period: "2009",
      title:
        "Observatorio Nacional de uso y apropiación de tecnologías móviles en la escuela",
      researchers: "Ruth Molina y Sergio Briceño",
    },
    {
      period: "2010–2011",
      title:
        "Estados del arte sobre Educación en Tecnología y ambientes virtuales de aprendizaje",
      researchers: "Ruth Molina y Sergio Briceño",
    },
    {
      period: "2011",
      title: "Educación tecnológica y estructura curricular desde el enfoque CTS",
      researchers: "Ruth Molina y Eileen Bernal",
    },
    {
      period: "2013",
      title:
        "Robots cooperativos para el desarrollo de habilidades de trabajo cooperativo",
      researchers: "John Jairo Páez",
    },
    {
      period: "2014–2015",
      title:
        "Construcción del conocimiento escolar sobre el concepto de tecnología en una red virtual de aprendizaje",
      researchers: "Ruth Molina",
    },
    {
      period: "2014–2017",
      title:
        "Conocimiento tecnológico-didáctico del contenido para el diseño de ambientes virtuales de aprendizaje (PAET)",
      researchers: "Sergio Ramiro Briceño",
    },
    {
      period: "2015",
      title:
        "Desarrollo didáctico y tecnológico de escenarios que acogen la diversidad para la formación de profesores",
      researchers: "Ruth Molina",
    },
    {
      period: "2016",
      title:
        "Estrategia pedagógica para promover una cultura de las energías renovables en el sistema educativo colombiano",
      researchers:
        "Antonio Quintana, Patricia Téllez y John Jairo Páez, entre otros",
    },
  ] satisfies ProjectItem[],
  stages: [
    {
      period: "2002–2009",
      summary:
        "incorporación de computadores, internet y tecnologías móviles en la escuela; redes virtuales y formación docente.",
    },
    {
      period: "2010–2014",
      summary:
        "educación virtual, estados del arte, currículo, apropiación tecnológica y construcción del conocimiento sobre tecnología.",
    },
    {
      period: "2015–2019",
      summary:
        "conocimiento tecnológico-didáctico, diversidad, robótica educativa, sostenibilidad y formación de profesores.",
    },
    {
      period: "Etapa reciente",
      summary:
        "se identifican como campos de interés la mediación digital y las nuevas perspectivas tecnológicas; cada iniciativa debe verificarse en una ficha de proyecto vigente antes de atribuirla formalmente al grupo.",
    },
  ] satisfies ProjectStage[],
};

export const productsData = {
  intro:
    "La producción de DIDACTEC incluye resultados científicos, tecnológicos, pedagógicos y de apropiación social del conocimiento. Las categorías registradas comprenden artículos, libros, capítulos, documentos de trabajo, informes técnicos, software, prototipos, material multimedia, objetos virtuales de aprendizaje y formación de estudiantes.",
  categories: [
    "Artículos",
    "Libros",
    "Capítulos",
    "Documentos de trabajo",
    "Informes técnicos",
    "Software",
    "Prototipos",
    "Material multimedia",
    "Objetos virtuales de aprendizaje",
    "Formación de estudiantes",
  ],
  items: [
    {
      title:
        "Construcción del concepto de tecnología en una red virtual de aprendizaje",
      year: "2015",
      type: "Artículo de investigación",
    },
    {
      title:
        "Relación entre entornos virtuales de aprendizaje y estilos de aprendizaje en la formación de magísteres con metodología virtual",
      year: "2017",
      type: "Artículo de investigación",
    },
    {
      title:
        "La vivencia de comunidades de práctica: un aprendizaje colectivo",
      year: "2019",
      type: "Capítulo de libro",
    },
    {
      title: "Prácticas e investigación en Educación en Tecnología",
      year: "2015",
      type: "Material multimedia",
    },
    {
      title: "Redes de conocimiento",
      year: "2015",
      type: "Material multimedia",
    },
    {
      title: "Tipos de aprendizajes en red",
      year: "2015",
      type: "Material multimedia",
    },
    {
      title: "Estilos de aprendizaje",
      year: "2015",
      type: "Material multimedia",
    },
    {
      title: "Menú flotante de navegación en seminarios de la Maestría",
      year: "2014",
      type: "Desarrollo de software",
    },
    {
      title: "Seminario Pedagogía y Tecnología",
      year: "2014",
      type: "Recurso educativo digital",
    },
    {
      title: "OVA: Educación, Pedagogía y Didáctica",
      year: "2014",
      type: "Objeto virtual de aprendizaje",
    },
    {
      title: "OVA: Relaciones entre Pedagogía y Tecnología",
      year: "2014",
      type: "Objeto virtual de aprendizaje",
    },
    {
      title: "OVA: Aspectos pedagógicos de la Educación en Tecnología",
      year: "2014",
      type: "Objeto virtual de aprendizaje",
    },
  ] satisfies ProductItem[],
  books: [
    {
      title: "Ellos vienen con el chip incorporado",
      authors: "Rocío Rueda Ortiz y Antonio Quintana Ramírez",
    },
    {
      title: "Las aulas in://visibles a través de las pantallas",
      authors:
        "Adriana Ruíz Anzola, Antonio Quintana Ramírez, Ruth Molina-Vásquez y Sergio Briceño-Castañeda",
    },
    {
      title: "Tejiendo aprendizajes en red",
      authors: "Ruth Molina Vásquez",
    },
    {
      title: "Hacia la construcción de la calidad de la educación virtual",
      authors: "Ruth Molina Vásquez",
    },
  ] satisfies BookItem[],
  note: "Los ejemplos anteriores son una selección de productos identificados en los registros consultados. Para publicar métricas de producción, cuartiles, citaciones o conteos totales, se requiere descargar la ficha vigente de GrupLAC y aplicar una fecha de corte explícita.",
};

export const trainingData = {
  intro:
    "Una contribución del grupo es su participación en la formación de investigadores y en el acompañamiento de trabajos académicos de la Especialización y la Maestría. Los temas identificados incluyen:",
  topics: [
    "Ambientes virtuales para orientación educativa.",
    "Ambientes virtuales para fortalecer la escritura en inglés.",
    "Ambientes virtuales para fomentar participación democrática.",
    "Robótica educativa para estimular creatividad y trabajo cooperativo.",
    "Diseño de materiales didácticos y recursos TIC.",
    "Construcción del concepto de tecnología.",
    "Recursos y estrategias para apoyar el aprendizaje.",
  ],
  closing:
    "Esta actividad conecta la investigación del grupo con problemas concretos de instituciones educativas y con la formación de docentes capaces de diseñar y evaluar propuestas.",
};

export const portalStatusData = {
  paragraphs: [
    "El portal DIDACTEC compartido contiene una sección de proyectos, pero las fichas visibles presentan textos genéricos o de ejemplo, con referencias de años 2023 y 2024. Por ello, no es adecuado utilizar esas descripciones como fichas oficiales ni como evidencia suficiente de proyectos vigentes.",
    "Para reconstruir el portafolio histórico se utilizaron los registros de GrupLAC y las referencias institucionales disponibles. Se recomienda solicitar a la coordinación del grupo un listado actualizado con nombre del proyecto, código, investigador principal, vigencia, financiación, productos y estado.",
  ],
  requiredFields: [
    "Nombre del proyecto",
    "Código",
    "Investigador principal",
    "Vigencia",
    "Financiación",
    "Productos",
    "Estado",
  ],
};

export const articulationData = {
  intro:
    "DIDACTEC aporta el componente de investigación y producción de conocimiento que se articula con la Maestría. El programa proporciona formación avanzada, seminarios, profundización y tesis; el grupo aporta líneas, proyectos, experiencia investigativa y espacios de formación.",
  rows: [
    {
      component: "DIDACTEC",
      contribution:
        "Investigación, proyectos, producción científica, redes académicas y formación investigativa.",
    },
    {
      component: "Maestría",
      contribution:
        "Formación de magísteres, seminarios, profundización, tesis y participación en comunidades académicas.",
    },
    {
      component: "Comunidad educativa",
      contribution:
        "Docentes, investigadores, estudiantes, egresados e instituciones que pueden beneficiarse de propuestas y resultados.",
    },
  ] satisfies ArticulationRow[],
  closing:
    "Esta articulación fortalece la investigación formativa, la innovación curricular, el diseño de estrategias didácticas, la mediación digital y la divulgación académica.",
};

export const conclusionsData = {
  summary:
    "DIDACTEC presenta una trayectoria relacionada con la consolidación del campo de Educación en Tecnología en la Universidad Distrital. Sus líneas abarcan la didáctica, la educación en medios virtuales y las relaciones entre educación y tecnología. Los proyectos históricos evidencian un tránsito desde la incorporación de computadores y redes hacia ambientes virtuales, conocimiento tecnológico-didáctico, robótica educativa, diversidad y sostenibilidad.",
  recommendations: [
    "Solicitar al grupo el listado certificado de integrantes actuales y sus roles.",
    "Solicitar fichas técnicas de proyectos vigentes y finalizados, con códigos y fechas.",
    "Descargar la producción GrupLAC actualizada para reportar cifras verificables.",
    "Confirmar formalmente la categoría Minciencias y la fecha de corte del reconocimiento.",
    "Diferenciar los proyectos históricos de las iniciativas actuales y de los temas de interés emergentes.",
    "Conservar la distinción entre la fecha histórica de conformación y la fecha de registro en GrupLAC.",
  ],
};

export const sourcesData: SourceLink[] = [
  {
    title: "Portal institucional DIDACTEC",
    url: "https://pi.udistrital.edu.co/DIDACTEC/",
  },
  {
    title: "Sección de proyectos DIDACTEC",
    url: "https://pi.udistrital.edu.co/DIDACTEC/Proyectos",
  },
  {
    title: "Producción GrupLAC en el portal DIDACTEC",
    url: "https://pi.udistrital.edu.co/DIDACTEC/Produccion-gruplac",
  },
  {
    title: "Ficha institucional SIGIIP – Grupo DIDACTEC",
    url: "https://siciud.udistrital.edu.co/PGrupos/Ver/79",
  },
  {
    title: "Registro GrupLAC – Minciencias",
    url: "https://scienti.minciencias.gov.co/gruplac/jsp/visualiza/visualizagr.jsp?nro=00000000000935",
  },
  {
    title: "Maestría en Educación en Tecnología – grupos de investigación",
    url: "https://fciencias.udistrital.edu.co/maestria-educacion-en-tecnologia/index.php/investigacion/grupos",
  },
  {
    title: "Portal de la Maestría en Educación en Tecnología",
    url: "https://fciencias.udistrital.edu.co/maestria-educacion-en-tecnologia/index.php/",
  },
  {
    title: "Línea de tiempo MET–EET compartida",
    url: "https://linea-de-tiempo-met-eet-6tsw.vercel.app/",
  },
];
