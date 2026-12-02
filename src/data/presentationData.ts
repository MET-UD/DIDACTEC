export type SlideType =
  | "cover"
  | "identification"
  | "identity"
  | "research"
  | "members"
  | "direction"
  | "projects"
  | "products"
  | "training";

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

export interface ResearchTopic {
  title: string;
  description: string;
}

export interface ResearchLineItem {
  code: string;
  title: string;
  description?: string;
  topics?: ResearchTopic[];
  videoUrl?: string;
}

export interface CurrentMember {
  name: string;
  startYear: string;
  status: string;
}

export interface HistoricalMember {
  name: string;
  startDate: string;
  status: string;
}

export interface ProjectItem {
  period: string;
  title: string;
  researchers: string;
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
    title: "Dirección académica",
    subtitle: "Formación reportada y líneas de trabajo articuladas",
    type: "direction",
  },
  {
    section: "6. Proyectos de investigación destacados",
    title: "Proyectos de investigación destacados",
    subtitle: "Ejemplos representativos por periodo",
    type: "projects",
  },
  {
    section: "7. Productos y producción académica destacada",
    title: "Productos y producción académica destacada",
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
    label: "Dirección académica",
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
    label: "Productos y producción académica destacada",
    slideIndex: 7,
    endSlideIndex: 7,
  },
  {
    code: "8.",
    label: "Formación investigativa y trabajos de grado",
    slideIndex: 8,
    endSlideIndex: 8,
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
      value: "A – convocatoria Minciencias 2024",
      wide: true,
    },
  ] satisfies IdentificationField[],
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
      title: "DIDÁCTICA DE LA TECNOLOGÍA",
      description:
        "La línea de investigación en Didáctica de la Tecnología tiene como objetivo ahondar en la teoría, formulación, aplicación, gestión y evaluación de estrategias didácticas diseñadas para facilitar los procesos de enseñanza y aprendizaje de la tecnología dentro del aula. Esta, se centra en el estudio de problemáticas vinculadas a los procesos, modelos, enfoques y tendencias de la pedagogía de la tecnología. El aspecto central es la reflexión sobre cómo gestionar la formación de un conocimiento tecnológico, el cual es entendido como un área sui generis de las ciencias de lo artificial.",
      topics: [
        {
          title: "Construcción de Actividades Tecnológicas Escolares (ATE)",
          description:
            "Se centra en el desarrollo de actividades que facilitan el aprendizaje de conceptos, actitudes y competencias o habilidades específicas relacionadas con la tecnología.",
        },
        {
          title:
            "Didácticas específicas para la enseñanza y el aprendizaje de la educación en tecnología",
          description:
            "Se enfoca en estrategias específicas como el diseño, la metodología proyectual y las estrategias de Ciencia, Tecnología y Sociedad (CTS).",
        },
        {
          title: "Desarrollo del pensamiento tecnológico y computacional",
          description:
            "Aborda el estudio y la aplicación de procesos de pensamiento estructurado desde una perspectiva técnica y funcional.",
        },
        {
          title: "Robótica educativa",
          description:
            "Involucra el diseño, construcción y programación de robots como herramientas mediadoras en el proceso de enseñanza.",
        },
        {
          title: "STEM",
          description:
            "Busca desarrollar el pensamiento crítico en los estudiantes mediante la integración de las áreas de ciencias, tecnología, ingeniería y matemáticas.",
        },
      ],
    },
    {
      code: "3.2",
      title: "EDUCACIÓN EN MEDIOS VIRTUALES",
      description:
        "La línea de investigación en Educación en medios virtuales tiene como objetivo ahondar en los procesos educativos realizados en y con tecnología, apoyándose específicamente en medios virtuales y sistemas de e-learning. Esta, busca plantear las problemáticas y retos que surgen en torno al uso de estas tecnologías, con el fin de proponer estrategias pedagógicas y didácticas pertinentes, desarrollar objetos virtuales para su implementación y evaluar el impacto que generan en el aprendizaje y la construcción del conocimiento. En esta, se reflexiona sobre la mediación de las tecnologías digitales en diversas áreas del conocimiento y niveles de formación, aprovechando su naturaleza interactiva, hipermedia y de conectividad.",
      topics: [
        {
          title: "Aprendizajes en red, educación en red y redes de conocimiento",
          description:
            "Se basa en el estudio de elementos pedagógicos y didácticas emergentes para favorecer la construcción de aprendizajes y la gestión del conocimiento (reproducción, creación e intercambio) dentro de comunidades que habitan redes humanas y tecnológicas.",
        },
        {
          title:
            "Diseño, desarrollo y evaluación de entornos tecnológicos innovadores",
          description:
            "Se enfoca en la creación y valoración de recursos educativos digitales, objetos y entornos virtuales de formación, así como ecosistemas y entornos personalizados de aprendizaje.",
        },
        {
          title: "Educación virtual, metodologías y gestión de calidad",
          description:
            "Aborda el diseño, la implementación y el estudio de impacto de propuestas metodológicas y didácticas para la educación virtual, analizando criterios de calidad desde dimensiones pedagógicas, comunicativas, técnicas, administrativas y de contenido.",
        },
        {
          title: "Integración de la Inteligencia Artificial (IA) en educación",
          description:
            "Busca transformar los procesos pedagógicos y curriculares mediante el uso de tecnologías de IA incluyendo el desarrollo de rutas de aprendizaje personalizadas, el diseño didáctico de materiales, recursos, evaluación, sistematización y apoyo a procesos de investigación.",
        },
        {
          title: "Inclusión, accesibilidad y equidad digital",
          description:
            "Promueve el cierre de brechas digitales y brindar apoyo a poblaciones vulnerables y personas con diversidad funcional, centrado en el estudio del aprendizaje inclusivo, la accesibilidad, la privacidad y la seguridad de datos en experiencias con comunidades diversas.",
        },
        {
          title: "Violencia en la red y seguridad",
          description:
            "Formula estrategias de prevención dentro del contexto escolar frente a los riesgos del entorno digital desde las problemáticas como el ciberbullying, grooming, sextorsión y violencia digital, además del impacto en la salud mental derivado del consumo excesivo de redes.",
        },
      ],
    },
    {
      code: "video",
      title: "EDUCAR EN Y CON TECNOLOGÍA",
      videoUrl:
        "https://www.youtube.com/embed/NJF5H8A_ydo?si=NuzUVk4TPAYMfpng",
    },
  ] satisfies ResearchLineItem[],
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
    { name: "Ruth Molina Vasquez", startDate: "1/08/03", status: "Director de grupo" },
    { name: "Antonio Quintana Ramirez", startDate: "1/01/15", status: "Rol de profesor" },
    { name: "Jhon Alexander Pulido Varela", startDate: "22/09/22", status: "Rol de profesor" },
    { name: "Jonh Jairo Paez Rodriguez", startDate: "1/08/11", status: "Rol de profesor" },
    { name: "Juan Camilo Cobos Caicedo", startDate: "17/02/21", status: "Rol de profesor" },
    { name: "Oscar Jardey Suarez", startDate: "4/02/19", status: "Rol de profesor" },
    { name: "Sergio Ramiro Briceño Castañeda", startDate: "3/01/05", status: "Rol de profesor" },
    { name: "Nelson Otalora Porras", startDate: "3/01/00", status: "Investigador invitado" },
    { name: "Lizeth Milena Cepeda Dueñas", startDate: "5/08/24", status: "Asesor Externo Internacional" },
    { name: "Doris Patricia Mora Marín", startDate: "1/07/25", status: "Invitado" },
    { name: "Andres Felipe Correa Espitia", startDate: "1/02/23", status: "Egresado" },
    { name: "Body Ericka Camargo Castiblanco", startDate: "3/08/20", status: "Egresado" },
    { name: "Carlos René Bernal Bernal", startDate: "1/02/23", status: "Egresado" },
    { name: "Cesar Miguel Guacaneme Sisa", startDate: "1/02/16", status: "Egresado" },
    { name: "Claudia Johanna Pinto Moreno", startDate: "1/02/23", status: "Egresado" },
    { name: "Cristian Arcangel Ardila Amado", startDate: "1/08/23", status: "Egresado" },
    { name: "David Orlando Aguirre Franco", startDate: "3/02/20", status: "Egresado" },
    { name: "Deisy Yulie Salazar Peña", startDate: "1/08/23", status: "Egresado" },
    { name: "Edwin Leonardo Poveda Villanueva", startDate: "1/02/22", status: "Egresado" },
    { name: "Gina Paola Bautista Dueñas", startDate: "1/02/23", status: "Egresado" },
    { name: "Ingrid Paola Cabezas Tenorio", startDate: "7/02/24", status: "Egresado" },
    { name: "Ivone Alexandra Castelblanco Montañez", startDate: "1/02/22", status: "Egresado" },
    { name: "Juan Camilo Garzón Cuevas", startDate: "7/01/25", status: "Egresado" },
    { name: "Juan Sebastian Luna Poloche", startDate: "2/02/23", status: "Egresado" },
    { name: "Lady Viviana Sánchez Herrera", startDate: "21/11/23", status: "Egresado" },
    { name: "Laura Carolina Parra Guerrero", startDate: "1/08/23", status: "Egresado" },
    { name: "Liliana Concepcion Cadena Montenegro", startDate: "1/07/10", status: "Egresado" },
    { name: "Luis Alfonso Arias Suarez", startDate: "1/08/23", status: "Egresado" },
    { name: "Miguel Angel Roncancio Herrera", startDate: "1/08/23", status: "Egresado" },
    { name: "Myriam Del Socorro Sepulveda Ruiz", startDate: "4/08/23", status: "Egresado" },
    { name: "Oscar Díaz Espitia", startDate: "1/02/23", status: "Egresado" },
    { name: "Patricia Tellez Lopez", startDate: "5/08/13", status: "Egresado" },
    { name: "Ruben Dario Giraldo Díaz", startDate: "1/02/23", status: "Egresado" },
    { name: "Sandra Catalina Sanchez Gutierrez", startDate: "1/02/23", status: "Egresado" },
    { name: "Sandra Jannethe Cárdenas Carrillo", startDate: "4/08/23", status: "Egresado" },
    { name: "Adriana Milena Patarroyo Castiblanco", startDate: "6/02/24", status: "Estudiante" },
    { name: "Alba Juliana Chacón Naranjo", startDate: "4/08/23", status: "Estudiante" },
    { name: "Alejandro Guerra Gonzalez", startDate: "5/08/24", status: "Estudiante" },
    { name: "Alexander Villamarin Gonzalez", startDate: "4/08/23", status: "Estudiante" },
    { name: "Alisson Jeraldinne Rodriguez Giraldo", startDate: "3/02/25", status: "Estudiante" },
    { name: "Ana Elizabeth Jimenez Gil", startDate: "3/02/25", status: "Estudiante" },
    { name: "Andrea Julyet Angarita Triana", startDate: "1/08/25", status: "Estudiante" },
    { name: "Andrea Katherine Nova Prieto", startDate: "5/08/24", status: "Estudiante" },
    { name: "Andrea Paola Beltran Arias", startDate: "5/08/24", status: "Estudiante" },
    { name: "Angela Maria Arias Omaña", startDate: "1/08/25", status: "Estudiante" },
    { name: "Angelica Maria Jimenez Gil", startDate: "3/02/25", status: "Estudiante" },
    { name: "Angie Paola Silva Castro", startDate: "1/08/25", status: "Estudiante" },
    { name: "Arley Santiago Rodriguez Fandiño", startDate: "5/08/24", status: "Estudiante" },
    { name: "Beisy Yurani Ende Roa", startDate: "4/08/23", status: "Estudiante" },
    { name: "Camila Andrea Gualdria Sandoval", startDate: "5/08/24", status: "Estudiante" },
    { name: "Carlos Alberto Mora Mata", startDate: "1/08/25", status: "Estudiante" },
    { name: "Carlos Javier Romero Arias", startDate: "3/02/25", status: "Estudiante" },
    { name: "Carol Jineth Moreno Muñoz", startDate: "5/08/24", status: "Estudiante" },
    { name: "Carol Ximena Bolanos Prieto", startDate: "3/02/25", status: "Estudiante" },
    { name: "Charles Humberto Quintero Castro", startDate: "1/08/25", status: "Estudiante" },
    { name: "Claudia Patricia Naranjo Tovar", startDate: "4/08/23", status: "Estudiante" },
    { name: "Cortés Edith", startDate: "6/02/24", status: "Estudiante" },
    { name: "Daniel Felipe Pulido Palomino", startDate: "5/08/24", status: "Estudiante" },
    { name: "Daniel Julian Rico Coca", startDate: "3/02/25", status: "Estudiante" },
    { name: "Daniela Lemus Ruiz", startDate: "1/08/25", status: "Estudiante" },
    { name: "David Sebastian Cardenas Buitrago", startDate: "7/01/25", status: "Estudiante" },
    { name: "Delia Esperanza Manrique Montenegro", startDate: "4/08/23", status: "Estudiante" },
    { name: "Dennys Jinelya García Ruiz", startDate: "4/08/23", status: "Estudiante" },
    { name: "Diana Carolina Acevedo Garzón", startDate: "4/08/23", status: "Estudiante" },
    { name: "Diana Isabel Naranjo Gómez", startDate: "4/08/23", status: "Estudiante" },
    { name: "Diego Alejandro Sanchez Ramirez", startDate: "3/02/25", status: "Estudiante" },
    { name: "Diego Fernando Escobar Salamanca", startDate: "3/02/25", status: "Estudiante" },
    { name: "Dilma Liz Ruiz Rojas", startDate: "5/08/24", status: "Estudiante" },
    { name: "Duver David Daza Salgado", startDate: "1/08/25", status: "Estudiante" },
    { name: "Edna Esperanza Quiñones Carranza", startDate: "4/08/23", status: "Estudiante" },
    { name: "Eduardo Sneyder Mendivelso Toledo", startDate: "6/02/24", status: "Estudiante" },
    { name: "Edwin Enrique Bohórquez Mejía", startDate: "1/08/25", status: "Estudiante" },
    { name: "Flor Angela Gamez Cercado", startDate: "4/08/23", status: "Estudiante" },
    { name: "Ingrid Carolina Sierra Guarin", startDate: "4/08/23", status: "Estudiante" },
    { name: "Jaider Sebastian Moreno Quintero", startDate: "14/05/26", status: "Estudiante" },
    { name: "Jairo Enrrique Tuta Diaz", startDate: "4/08/23", status: "Estudiante" },
    { name: "Janna Marcela Pushaina Ochoa", startDate: "1/08/25", status: "Estudiante" },
    { name: "Jose Daniel Monroy Serrano", startDate: "3/02/25", status: "Estudiante" },
    { name: "Juan David Lopez Baquero", startDate: "3/02/25", status: "Estudiante" },
    { name: "Juan Pablo Martinez Delgado", startDate: "6/02/24", status: "Estudiante" },
    { name: "Julián Danilo Rodríguez Pulido", startDate: "4/08/23", status: "Estudiante" },
    { name: "Julieth Daniela Vallejo Rincon", startDate: "6/02/24", status: "Estudiante" },
    { name: "Karen Daniela Tamayo Ibañez", startDate: "5/08/24", status: "Estudiante" },
    { name: "Lady Alexandra Tovar Altuzarra", startDate: "4/08/23", status: "Estudiante" },
    { name: "Laura Cristina Diaz Castillo", startDate: "4/08/23", status: "Estudiante" },
    { name: "Laura Fernanda Aguilera Mulfo", startDate: "4/08/23", status: "Estudiante" },
    { name: "Laura Nataly Villanueva Rojas", startDate: "1/08/25", status: "Estudiante" },
    { name: "Leandro Pimentel Escobar", startDate: "3/02/25", status: "Estudiante" },
    { name: "Leidy Marcela Martínez Bejarano", startDate: "5/08/24", status: "Estudiante" },
    { name: "Leydy Carolina Urrea Diaz", startDate: "4/08/23", status: "Estudiante" },
    { name: "Luz Esperanza Navarro Torres", startDate: "3/02/25", status: "Estudiante" },
    { name: "Luz Mayerly Amaya Romero", startDate: "4/08/23", status: "Estudiante" },
    { name: "Maria Alejandra Cuadros Cetina", startDate: "1/08/25", status: "Estudiante" },
    { name: "María Angélica Flórez Quito", startDate: "3/02/25", status: "Estudiante" },
    { name: "Maria Isabel Alfonso Sosa", startDate: "1/08/25", status: "Estudiante" },
    { name: "Mercedes Del Sol Becerra Santos", startDate: "5/08/24", status: "Estudiante" },
    { name: "Monica Adriana Barrera Guarin", startDate: "1/08/25", status: "Estudiante" },
    { name: "Neidy Yesenia Mancipe Cifuentes", startDate: "4/08/23", status: "Estudiante" },
    { name: "Nelson Martínez González", startDate: "4/08/23", status: "Estudiante" },
    { name: "Nestor Andres Paipa Castro", startDate: "5/08/24", status: "Estudiante" },
    { name: "Pardo Javier Mauricio Adames", startDate: "7/02/24", status: "Estudiante" },
    { name: "Raul Alfredo Salinas Perilla", startDate: "6/02/24", status: "Estudiante" },
    { name: "Sandra Milena Agudelo Gonzalez", startDate: "1/08/25", status: "Estudiante" },
    { name: "Senayda González Bello", startDate: "4/08/23", status: "Estudiante" },
    { name: "Sindy Lorena Gil Muñoz", startDate: "1/08/25", status: "Estudiante" },
    { name: "Tania Valentina Alarcon Camacho", startDate: "1/08/25", status: "Estudiante" },
    { name: "Victor Ardila Bayona", startDate: "1/08/25", status: "Estudiante" },
    { name: "Vivian Daniela Romero Arevalo", startDate: "1/08/25", status: "Estudiante" },
    { name: "Wendy Nicole Ascencio Leon", startDate: "1/08/25", status: "Estudiante" },
    { name: "William Camilo Rodriguez Mejia", startDate: "6/02/24", status: "Estudiante" },
    { name: "William Segundo Royet Lara", startDate: "4/08/23", status: "Estudiante" },
    { name: "Willian Andres Salcedo Espejo", startDate: "5/08/24", status: "Estudiante" },
    { name: "Yeimmy Gisel Lopez Silva", startDate: "5/08/24", status: "Estudiante" },
    { name: "Yeimy Paola Cuervo García", startDate: "4/08/23", status: "Estudiante" },
    { name: "Yenny Milena Fonseca Kreutis", startDate: "1/08/25", status: "Estudiante" },
    { name: "Yenny Paola Chacon Peña", startDate: "6/02/24", status: "Estudiante" },
    { name: "Yurem Daniela Galvis Robles", startDate: "1/08/25", status: "Estudiante" },
  ] satisfies HistoricalMember[],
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
      period: "2004",
      title:
        "Conformación de Redes Virtuales de Aprendizaje Entre Maestros de Educación Media y Básica",
      researchers: "Ruth Molina Vásquez",
    },
    {
      period: "2006",
      title:
        "Estrategias Metodológicas para la Consolidación de Redes Virtuales de Aprendizaje",
      researchers: "Ruth Molina Vásquez",
    },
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
      period: "2010",
      title:
        "Construcción de Conocimiento Escolar sobre el Concepto de Tecnología en una Red Virtual de Aprendizaje",
      researchers: "Ruth Molina Vásquez",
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
    {
      period: "2019",
      title:
        "Gestión de Calidad en la Educación Postgradual con Metodología Virtual",
      researchers: "Ruth Molina Vásquez",
    },
  ] satisfies ProjectItem[],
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
};
