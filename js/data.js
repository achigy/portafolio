/**
 * Datos editoriales del portafolio-revista.
 * Edita este archivo para personalizar tu nombre, ubicación, proyectos y contacto.
 */
window.PORTFOLIO_DATA = {
  profile: {
    masthead: "ANDREA",
    publicationName: "La Revista de Diseño",
    issueLabel: "VOL. IV · N° 12",
    editionYear: "2026",
    location: "Madrid, ES",
    tagline: "Directora de Arte Digital · Diseñadora Interactiva · Experiencias Editoriales",
    availability: "DISPONIBILIDAD — ABRIL 2026",
    email: "hola@andreastudio.es",
    introDropCap: "C",
    introLead:
      "omo artesana digital, concibo cada sitio web como una edición impresa viva: papel táctil, tipografía con carácter y movimiento que respira al ritmo de la lectura.",
    introSub:
      "Combinando dirección de arte editorial, interacción fluida y código a medida para marcas culturales, arquitectura y moda.",
    socials: [
      { label: "INSTAGRAM", url: "https://instagram.com" },
      { label: "BEHANCE", url: "https://behance.net" },
      { label: "DRIBBBLE", url: "https://dribbble.com" },
      { label: "LINKEDIN", url: "https://linkedin.com" },
    ],
  },

  topShowcase: {
    leftId: "atelier-rouge",
    rightId: "casa-valencia",
    centerTitle: "¡OBRA SELECTA!",
    centerSubtitle: "Una selección curada de los últimos trabajos — de los últimos años.",
    centerTip: "TIP · Haz clic en las portadas o abre el Archivo completo",
  },

  coverFeature: {
    kicker: "EDICIÓN DE PORTADA · N° 12",
    leftTitle: "ARTISTA",
    leftTitleItalic: "INTERACTIVA!",
    portraitImage: "assets/cover-portrait.jpg",
    portraitCaption: "Retrato editorial · Tinta sobre papel crema",
    pullQuote:
      "“El diseño digital recupera su alma cuando hereda la gravedad, el ritmo y la textura del papel impreso.”",
    manifestoHeadline: [
      "DIRECTORA DE ARTE",
      "DISEÑADORA DIGITAL",
      "CREATIVA DE MARCA",
      "DESARROLLO CREATIVO",
    ],
    ctaLabel: "EXPLORAR ARCHIVO",
  },

  stackedEditorialCards: [
    {
      id: "card-01",
      issue: "N° 01",
      tag: "DIRECCIÓN DE ARTE",
      title: "Tactilidad & Movimiento",
      excerpt: "Interfaces que se doblan, giran y respiran como pliegos recién salidos de imprenta.",
      year: "2026",
      accent: "red",
    },
    {
      id: "card-02",
      issue: "N° 02",
      tag: "SISTEMAS EDITORIALES",
      title: "Tipografía Monumental",
      excerpt: "Contrastes extremos entre titulares condensados y prosa serena en papel crema.",
      year: "2025",
      accent: "ink",
    },
    {
      id: "card-03",
      issue: "N° 03",
      tag: "EXPERIENCIAS WEB",
      title: "Narrativa Espacial",
      excerpt: "Lomos desplegables horizontales para explorar casos de estudio sin perder el hilo.",
      year: "2025",
      accent: "red",
    },
    {
      id: "card-04",
      issue: "N° 04",
      tag: "IDENTIDAD VISUAL",
      title: "Sellos & Pigmento",
      excerpt: "Toques precisos de rojo bermellón como marca de autor sobre crema orgánica.",
      year: "2024",
      accent: "ink",
    },
  ],

  projects: [
    {
      id: "atelier-rouge",
      title: "ATELIER ROUGE",
      year: "2026",
      isNew: true,
      categories: ["ARQUITECTURA", "DIRECCIÓN WEB"],
      client: "Atelier Rouge Galería",
      role: "Dirección de Arte & Desarrollo",
      shortDesc:
        "Atelier Rouge es una galería de diseño coleccionable que redefine el diálogo entre piedra travertino y pigmento bermellón.",
      fullDesc:
        "Diseñamos una experiencia editorial inmersiva que traduce la calma arquitectónica de su espacio físico en Madrid a un catálogo web interactivo. Cada pieza escultórica se presenta sobre pliegos crema con transiciones suaves y fichas técnicas tipo catálogo de exposición.",
      image: "assets/project-atelier-rouge.jpg",
      deliverables: ["Identidad Digital", "Catálogo Interactivo", "Animaciones a Medida"],
      liveUrl: "#atelier-rouge",
    },
    {
      id: "casa-valencia",
      title: "CASA VALENCIA",
      year: "2026",
      isNew: true,
      categories: ["ECOMMERCE", "MODA & ESPACIO"],
      client: "Casa Valencia Concept",
      role: "Diseño UX/UI & Motion",
      shortDesc:
        "Casa Valencia es la primera concept store mediterránea que une arquitectura brutalista cálida y compra editorial dinámica.",
      fullDesc:
        "Reimaginamos el comercio electrónico alejándolo de las cuadrículas genéricas. La navegación sigue la lógica de una revista trimestral: editoriales fotográficas, cápsulas numeradas y transiciones táctiles que invitan a recorrer cada colección sin prisa.",
      image: "assets/project-casa-valencia.jpg",
      deliverables: ["Concepto Editorial", "Sistema E-commerce", "Micro-interacciones"],
      liveUrl: "#casa-valencia",
    },
    {
      id: "kinetic-press",
      title: "KINETIC PRESS",
      year: "2025",
      isNew: true,
      categories: ["EDITORIAL", "TIPOGRAFÍA"],
      client: "Editorial Kinetic",
      role: "Diseño de Sistema & Web",
      shortDesc:
        "Archivo vivo para una editorial independiente dedicada a monografías de arte contemporáneo, fotografía y diseño gráfico.",
      fullDesc:
        "Construimos un archivo digital basado en lomos de libro y folletos impresos. Los lectores pueden desplegar cada publicación, inspeccionar la retícula real del libro y reservar ediciones numeradas directamente desde la web.",
      image: "assets/project-kinetic-press.jpg",
      deliverables: ["Archivo de Lomos", "Sistema Tipográfico", "Tienda Editorial"],
      liveUrl: "#kinetic-press",
    },
    {
      id: "velvet-monograph",
      title: "MONOGRAFÍA 09",
      year: "2025",
      isNew: false,
      categories: ["IDENTIDAD", "CULTURA"],
      client: "Fundación Trazo",
      role: "Dirección Creativa",
      shortDesc:
        "Edición digital conmemorativa que recopila nueve años de arquitectura efímera, pabellones y ensayos visuales.",
      fullDesc:
        "Una pieza web concebida como volumen de colección. Incluye índices cruzados, notas al margen interactivas en tinta roja y transiciones que simulan el paso de página de papel algodón.",
      image: "assets/project-atelier-rouge.jpg",
      deliverables: ["Dirección Creativa", "Maquetación Web", "Ensayo Interactivo"],
      liveUrl: "#monografia-09",
    },
    {
      id: "solsticio",
      title: "SOLSTICIO®",
      year: "2024",
      isNew: false,
      categories: ["EXPERIENCIA", "MARCA"],
      client: "Festival Solsticio",
      role: "Diseño & Prototipado",
      shortDesc:
        "Identidad cinética y programa interactivo para el encuentro anual de cine experimental y artes sonoras.",
      fullDesc:
        "El cartel del festival cobra vida en el navegador mediante tipografía elástica, sellos horarios y una línea de tiempo horizontal arrastrable que permite descubrir cada proyección.",
      image: "assets/project-casa-valencia.jpg",
      deliverables: ["Identidad Cinética", "Programa Interactivo", "Diseño Sonoro UI"],
      liveUrl: "#solsticio",
    },
    {
      id: "galeria-norte",
      title: "GALERÍA NORTE",
      year: "2024",
      isNew: false,
      categories: ["ARTE", "EXHIBICIÓN"],
      client: "Galería Norte Bilbao",
      role: "Diseño Web & Curaduría UI",
      shortDesc:
        "Sala de exposiciones virtuales con salas desplegables, notas curatoriales y archivo histórico de artistas.",
      fullDesc:
        "Plataforma minimalista en papel crema donde la obra plástica respira sin ruido visual, acompañada de fichas catalográficas precisas y lectura inmersiva.",
      image: "assets/project-kinetic-press.jpg",
      deliverables: ["Salas Virtuales", "Archivo Histórico", "Diseño Editorial"],
      liveUrl: "#galeria-norte",
    },
    {
      id: "aura-botanica",
      title: "AURA BOTÁNICA",
      year: "2023",
      isNew: false,
      categories: ["PACKAGING", "WEB"],
      client: "Aura Laboratorios",
      role: "Dirección de Arte",
      shortDesc:
        "Herbario contemporáneo y boutique botánica inspirada en los tratados ilustrados del siglo XIX con mirada actual.",
      fullDesc:
        "Combinamos grabados botánicos, tipografía serif de alto contraste y sellos en lacre rojo para construir una marca cálida, honesta y memorable.",
      image: "assets/project-atelier-rouge.jpg",
      deliverables: ["Packaging Impreso", "Boutique Web", "Ilustración Editorial"],
      liveUrl: "#aura-botanica",
    },
  ],

  upcomingFeature: {
    label: "PRÓXIMA EDICIÓN · OTOÑO 2026",
    title: "TIEMPO INESPERADO",
    dropCap: "E",
    description:
      "n un mundo saturado de plantillas idénticas, Tiempo Inesperado propone una exposición web narrativa que fusiona pintura clásica, luz carmesí e historia viva.",
    image: "assets/project-unexpected-time.jpg",
  },

  awards: [
    { year: "2026", org: "AWWWARDS", distinction: "Site of the Day · Nominación Portfolio", project: "Atelier Rouge" },
    { year: "2025", org: "TYPE DIRECTORS", distinction: "Certificado de Excelencia Editorial", project: "Kinetic Press" },
    { year: "2025", org: "FWA", distinction: "FWA of the Day · Mención Interactiva", project: "Casa Valencia" },
    { year: "2024", org: "LAUS", distinction: "Plata en Diseño Digital & Dirección de Arte", project: "Solsticio®" },
  ],

  capabilities: [
    {
      num: "01",
      title: "Dirección de Arte Editorial",
      desc: "Sistemas visuales con alma impresa: retículas asimétricas, paletas pigmentadas y jerarquías tipográficas memorables.",
    },
    {
      num: "02",
      title: "Diseño Web Interactivo",
      desc: "Portafolios, lanzamientos y revistas digitales con coreografías de movimiento fluidas y lectura intuitiva.",
    },
    {
      num: "03",
      title: "Identidad & Publicaciones",
      desc: "Construcción de marcas culturales, catálogos de exposición, monogramas, sellos y piezas de colección.",
    },
    {
      num: "04",
      title: "Desarrollo Front-End Creativo",
      desc: "Implementación limpia y veloz con animaciones físicas, transiciones en SVG y atención obsesiva al detalle.",
    },
  ],
};
