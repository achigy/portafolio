export const PORTFOLIO_DATA = {
  profile: {
    masthead: "ANDREA",
    publicationName: "Revista & Estudio",
    issueLabel: "N° 01 · EDICIÓN IV",
    editionYear: "2026",
    location: "MADRID, ES",
    tagline: "Dirección de Arte Editorial · Diseño Interactivo · Zine Digital",
    availability: "DISPONIBILIDAD — ABRIL 2026",
    email: "hola@andreastudio.es",
    introDropCap: "C",
    introLead:
      "omo directora creativa, trato la web como un pliego recién impreso: papel crema táctil, tinta carmesí de alto contraste y secuencias visuales con pulso editorial.",
    introSub:
      "Fusionando gráfica urbana contemporánea, tipografía monumental y coreografías fluidas en React para marcas culturales, moda y arquitectura.",
    socials: [
      { label: "INSTAGRAM", url: "https://instagram.com" },
      { label: "BEHANCE", url: "https://behance.net" },
      { label: "DRIBBBLE", url: "https://dribbble.com" },
      { label: "LINKEDIN", url: "https://linkedin.com" },
    ],
  },

  topShowcase: {
    leftId: "street-vibe",
    rightId: "atelier-rouge",
    centerTitle: "¡OBRA SELECTA!",
    centerSubtitle: "Selección editorial de piezas gráficas y digitales — edición 2026.",
    centerTip: "TIP · Pulsa cualquier portada o explora los lomos del Archivo",
  },

  coverFeature: {
    kicker: "EDICIÓN DE PORTADA · N° 01 / 2026",
    subManifesto: "PERO HAZLO EDITORIAL",
    leftTitle: "VISIÓN",
    leftTitleCrimson: "CROMÁTICA!",
    portraitImage: "assets/cover-portrait.jpg",
    portraitCaption: "RETRATO DE AUTOR · ALTO CONTRASTE & CARMESÍ",
    pullQuote:
      "“Un susurro editorial bien compuesto resuena más fuerte que mil plantillas idénticas.”",
    manifestoHeadline: [
      "DIRECCIÓN DE ARTE",
      "CULTURA VISUAL",
      "SISTEMAS DE REVISTA",
      "CÓDIGO CREATIVO",
    ],
    ctaLabel: "EXPLORAR ARCHIVO",
  },

  stackedEditorialCards: [
    {
      id: "card-01",
      issue: "04",
      tag: "PORTADA & PRENSA",
      title: "Salida de Imprenta",
      excerpt:
        "Pliegos que emergen de la bandeja de impresión antes de estallar a pantalla completa.",
      year: "2026",
      accent: "crimson",
    },
    {
      id: "card-02",
      issue: "08",
      tag: "COLLAGE ZINE",
      title: "Tipografía Gigante",
      excerpt:
        "Letras monumentales tras la retícula, estrellas rojas y códigos de barras impresos.",
      year: "2026",
      accent: "ink",
    },
    {
      id: "card-03",
      issue: "10",
      tag: "MODA & CALLE",
      title: "Bloques Carmesí",
      excerpt:
        "Contraste directo entre papel crema orgánico, tinta negra y láminas en rojo vivo.",
      year: "2025",
      accent: "crimson",
    },
    {
      id: "card-04",
      issue: "12",
      tag: "ARCHIVO VIVO",
      title: "Lomos Desplegables",
      excerpt:
        "Acordeón horizontal fluido con física de resorte para abrir cada edición como un libro.",
      year: "2025",
      accent: "ink",
    },
  ],

  projects: [
    {
      id: "street-vibe",
      title: "STREET VIBE 26",
      year: "2026",
      isNew: true,
      categories: ["MODA URBANA", "REVISTA DIGITAL"],
      client: "Street Vibe Editorial",
      role: "Dirección de Arte & Front-end",
      shortDesc:
        "Publicación de moda urbana que enfrenta bloques rojo carmesí con papel crema, cuadrículas de calzado y tipografía apilada 20/26.",
      fullDesc:
        "Inspirada en la cultura streetwear contemporánea, esta edición combina fotografía de estudio de alto contraste, retículas de cuadrícula roja y micro-columnas editoriales. Cada pliego se recorre con transiciones ágiles que replican el ritmo frenético de un fanzine de colección.",
      image: "assets/project-street-vibe.jpg",
      deliverables: ["Revista Interactiva", "Dirección Fotográfica", "Sistema 20/26"],
      bgGlyph: "S",
    },
    {
      id: "atelier-rouge",
      title: "ATELIER ROUGE",
      year: "2026",
      isNew: true,
      categories: ["ARQUITECTURA", "DIRECCIÓN WEB"],
      client: "Atelier Rouge Galería",
      role: "Dirección Creativa & Motion",
      shortDesc:
        "Galería de diseño coleccionable donde la piedra travertino en tonos crema dialoga con piezas escultóricas rojo bermellón.",
      fullDesc:
        "Traducimos la atmósfera silenciosa de su galería en Madrid a un catálogo web editorial. Se integran sellos curatoriales, fichas numeradas con código de barras y una lectura horizontal inmersiva sin fricción.",
      image: "assets/project-atelier-rouge.jpg",
      deliverables: ["Identidad Digital", "Catálogo Editorial", "Animaciones Spring"],
      bgGlyph: "P",
    },
    {
      id: "casa-valencia",
      title: "CASA VALENCIA",
      year: "2026",
      isNew: true,
      categories: ["CONCEPT STORE", "BRUTALISMO CÁLIDO"],
      client: "Casa Valencia",
      role: "Diseño UX/UI & Dirección Gráfica",
      shortDesc:
        "Concept store mediterránea articulada como revista trimestral de arquitectura, objetos de diseño y moda independiente.",
      fullDesc:
        "Abandonamos la tienda tradicional para construir un índice editorial vivo (`MỤC LỤC / ÍNDICE`): portadas temáticas, fichas técnicas sobre papel crema y acentos carmesí que destacan cada edición limitada.",
      image: "assets/project-casa-valencia.jpg",
      deliverables: ["Arquitectura Editorial", "E-commerce Zine", "Sistema Tipográfico"],
      bgGlyph: "E",
    },
    {
      id: "kinetic-press",
      title: "KINETIC PRESS",
      year: "2025",
      isNew: false,
      categories: ["IMPRENTA", "MONOGRAFÍAS"],
      client: "Editorial Kinetic",
      role: "Diseño de Sistema & Web",
      shortDesc:
        "Archivo de libros y revistas independientes con lomos verticales interactivos, cintas rojas y retículas suizas.",
      fullDesc:
        "Cada publicación cuenta con su propio lomo tipográfico en el archivo horizontal. Al desplegarlo, el lector inspecciona la maqueta real, el gramaje del papel y los créditos de edición.",
      image: "assets/project-kinetic-press.jpg",
      deliverables: ["Archivo de Lomos", "Sistema Editorial", "Tienda Impresa"],
      bgGlyph: "A",
    },
    {
      id: "speak-issue",
      title: "SPEAK ZINE",
      year: "2025",
      isNew: false,
      categories: ["FANZINE", "CULTURA VISUAL"],
      client: "Colectivo Speak",
      role: "Maquetación & Collage Digital",
      shortDesc:
        "Edición visual sobre comunicación y voz contemporánea: retratos B&N con destellos rojos y letras gigantes de fondo.",
      fullDesc:
        "Un manifiesto visual donde las palabras cobran peso físico. Superponemos titulares monumentales tras columnas estrechas de ensayo, polígonos rojos en estrella y sellos de registro tipográfico.",
      image: "assets/cover-portrait.jpg",
      deliverables: ["Collage Tipográfico", "Edición Impresa + Web", "Dirección Visual"],
      bgGlyph: "K",
    },
    {
      id: "solsticio",
      title: "SOLSTICIO®",
      year: "2024",
      isNew: false,
      categories: ["FESTIVAL", "IDENTIDAD"],
      client: "Festival Solsticio",
      role: "Identidad Cinética",
      shortDesc:
        "Programa interactivo y cartel cinético para encuentro anual de cine experimental y artes sonoras.",
      fullDesc:
        "El cartel impreso evoluciona en pantalla mediante marcas de corte, tipografía condensada y una línea de tiempo arrastrable pensada para explorar proyecciones en un solo vistazo.",
      image: "assets/project-street-vibe.jpg",
      deliverables: ["Cartel Cinético", "Programa Web", "Señalética"],
      bgGlyph: "R",
    },
  ],

  upcomingFeature: {
    label: "PRÓXIMA EDICIÓN · OTOÑO 2026",
    title: "TIEMPO INESPERADO",
    dropCap: "E",
    description:
      "n un mundo de interfaces clónicas, Tiempo Inesperado cruza pintura clásica, luz carmesí y narrativa interactiva en papel crema.",
    image: "assets/project-unexpected-time.jpg",
  },

  awards: [
    { year: "2026", org: "AWWWARDS", distinction: "Site of the Day · Mención Editorial", project: "Street Vibe 26" },
    { year: "2025", org: "TYPE DIRECTORS", distinction: "Excelencia en Tipografía Zine", project: "Speak Zine" },
    { year: "2025", org: "FWA", distinction: "FWA of the Day · Interacción Táctil", project: "Atelier Rouge" },
    { year: "2024", org: "LAUS", distinction: "Plata en Dirección de Arte Digital", project: "Kinetic Press" },
  ],

  capabilities: [
    {
      num: "01",
      title: "Dirección de Arte & Zine",
      desc: "Gráfica de alto contraste inspirada en revistas independientes: papel crema, bloques carmesí y collage tipográfico.",
    },
    {
      num: "02",
      title: "Coreografía Web en React",
      desc: "Transiciones fluidas a 60fps con Framer Motion, física de papel impreso, lomos desplegables y carga instantánea.",
    },
    {
      num: "03",
      title: "Sistemas Tipográficos",
      desc: "Combinación de serif editorial monumental, titulares condensados de impacto y micro-datos técnicos con códigos de barras.",
    },
    {
      num: "04",
      title: "Identidad de Marca Cultural",
      desc: "Universos visuales memorables para moda urbana, galerías de arte, festivales y estudios creativos.",
    },
  ],
};
