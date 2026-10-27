import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "coopenae",
    title: "Coopenae",
    client: "Coopenae",
    year: "2023", // Editable
    category: "WordPress & Headless",
    featured: true,
    order: 1,
    tagline: "Arquitectura desacoplada con Next.js y WordPress Headless para servicios financieros.",
    description:
      "Desarrollo frontend moderno para institución financiera utilizando Next.js como capa de presentación desacoplada y WordPress como gestor de contenidos Headless a través de API REST. Implementación de componentes dinámicos con ACF Pro, herramientas de búsqueda y un simulador de crédito interactivo.",
    role: "Full Stack & Frontend Developer",
    responsibilities: [
      "Implementación de arquitectura desacoplada (Headless CMS) con Next.js y consumo de API REST de WordPress.",
      "Desarrollo de componentes dinámicos modulares vinculados a campos personalizados de Advanced Custom Fields (ACF).",
      "Construcción de formularios interactivos, sistemas de filtrado y simulador de crédito para usuarios.",
      "Optimización de tiempos de respuesta, navegación fluida y renderizado eficiente.",
    ],
    technologies: ["Next.js", "WordPress Headless", "REST API", "ACF Pro", "TypeScript", "Tailwind CSS"],
    coverImage: "/projects/coopenae/cover.svg",
    gallery: [
      {
        url: "/projects/coopenae/preview-1.svg",
        caption: "Vista principal y arquitectura de componentes dinámicos",
        device: "desktop",
      },
      {
        url: "/projects/coopenae/preview-2.svg",
        caption: "Simulador interactivo de créditos y filtros financieros",
        device: "desktop",
      },
    ],
    challenge:
      "Desacoplar la experiencia de usuario del backend tradicional de WordPress para alcanzar tiempos de carga ultrarrápidos y una interfaz moderna e interactiva, manteniendo para el equipo de contenidos la facilidad de edición de WordPress con ACF.",
    solution:
      "Se diseñó una arquitectura Headless donde Next.js consume los endpoints REST de WordPress de manera tipada y segura. Se construyó un simulador de crédito con validaciones en tiempo real y una suite de componentes reutilizables guiados por el diseño corporativo.",
    technicalHighlights: [
      "Consumo estructurado y tipado de endpoints REST con Next.js.",
      "Mapeo declarativo de layouts flexibles de ACF a componentes React.",
      "Simulador de crédito del lado del cliente con cálculos financieros instantáneos.",
      "Estrategia de caché para contenido editorial dinámico.",
    ],
    accentColor: "#3B82F6",
  },
  {
    slug: "agrisoft",
    title: "Agrisoft",
    client: "Agrisoft",
    year: "2023", // Editable
    category: "Full Stack",
    featured: true,
    order: 2,
    tagline: "Plataforma web de gestión agrícola inteligente, trazabilidad con códigos QR y analítica en tiempo real.",
    description:
      "Plataforma integral de gestión agrícola desarrollada con Next.js, MySQL y base de datos alojada en AWS RDS. El sistema centraliza métricas críticas de cosecha, registro y control de trabajadores en terreno, trazabilidad de faenas agrícolas y generación y lectura de códigos QR.",
    role: "Full Stack Developer",
    responsibilities: [
      "Diseño y desarrollo de la arquitectura full stack con Next.js y base de datos relacional MySQL.",
      "Configuración, conexión y optimización de base de datos en AWS RDS.",
      "Construcción del módulo de métricas de cosecha, rendimiento por cuadrilla y faena en tiempo real.",
      "Implementación del sistema de generación y validación de códigos QR para trazabilidad operativa.",
    ],
    technologies: ["Next.js", "MySQL", "AWS RDS", "TypeScript", "REST APIs", "Tailwind CSS"],
    coverImage: "/projects/agrisoft/cover.svg",
    gallery: [
      {
        url: "/projects/agrisoft/preview-1.svg",
        caption: "Dashboard operacional con métricas de cosecha y cuadrillas",
        device: "desktop",
      },
      {
        url: "/projects/agrisoft/preview-2.svg",
        caption: "Módulo de trazabilidad y escaneo de códigos QR para terreno",
        device: "mobile",
      },
    ],
    challenge:
      "Construir una solución ágil y confiable que pudiera procesar registros de faenas agrícolas en terreno, gestionar datos de decenas de operarios simultáneamente y presentar paneles analíticos limpios para la toma de decisiones gerenciales.",
    solution:
      "Se implementó una aplicación con Next.js conectada a AWS RDS mediante consultas optimizadas. Se estructuró un sistema de control de asistencia y rendimiento basado en códigos QR rápidos de escanear y registrar.",
    technicalHighlights: [
      "Integración de AWS RDS MySQL con pooling de conexiones y queries optimizados.",
      "Módulo de lectura y generación de códigos QR para control de faenas.",
      "Dashboards con visualizaciones de datos y métricas agrícolas clave.",
      "Diseño de interfaz optimizada para uso en dispositivos móviles en terreno.",
    ],
    accentColor: "#10B981",
  },
  {
    slug: "delify",
    title: "Delify",
    client: "Delify",
    year: "2022", // Editable
    category: "eCommerce & CMS",
    featured: true,
    order: 3,
    tagline: "Supermercado digital y plataforma de comercio electrónico de alta velocidad.",
    description:
      "Desarrollo y personalización integral de plataforma de supermercado digital sobre WordPress y WooCommerce para Delify. Enfoque prioritario en la velocidad de navegación del catálogo de abarrotes y perecibles, experiencia de checkout sin fricción y gestión eficiente de inventario.",
    role: "Full Stack & eCommerce Developer",
    responsibilities: [
      "Desarrollo e integración de tienda WooCommerce personalizada para modelo de supermercado online.",
      "Optimización de la experiencia de compra, carrito flotante y checkout simplificado.",
      "Configuración de pasarelas de pago locales chilenas y cálculo dinámico de despachos.",
      "Optimización de rendimiento frontend y tiempos de carga para navegación fluida.",
    ],
    technologies: ["WordPress", "WooCommerce", "PHP", "JavaScript", "MySQL", "CSS3 / SASS"],
    liveUrl: "https://delify.cl",
    coverImage: "/projects/delify/cover.jpg",
    gallery: [
      {
        url: "/projects/delify/preview-1.jpg",
        caption: "Catálogo de supermercado digital con navegación por categorías",
        device: "desktop",
      },
      {
        url: "/projects/delify/preview-2.jpg",
        caption: "Experiencia de checkout móvil optimizada para conversión",
        device: "mobile",
      },
    ],
    challenge:
      "Los supermercados digitales manejan una alta densidad de productos por pantalla, múltiples variaciones y carritos con numerosos ítems, requiriendo una experiencia de compra extremadamente rápida y estable en dispositivos móviles.",
    solution:
      "Se desarrolló un tema WooCommerce a medida enfocado en performance, con carga asíncrona de productos, filtros instantáneos y un flujo de compra directo adaptado a hábitos de compra online chilenos.",
    technicalHighlights: [
      "Customización profunda de plantillas y hooks de WooCommerce.",
      "Flujo de carrito y checkout optimizados para reducir la tasa de abandono.",
      "Integración de medios de pago y zonas de cobertura de despacho.",
      "Dominio activo y producción verificada en https://delify.cl.",
    ],
    accentColor: "#F59E0B",
  },
  {
    slug: "coexca",
    title: "Coexca",
    client: "Coexca S.A.",
    year: "2023", // Editable
    category: "Frontend",
    featured: true,
    order: 4,
    tagline: "Sitio corporativo institucional para uno de los mayores exportadores agroindustriales de Chile.",
    description:
      "Desarrollo y optimización del portal web corporativo de Coexca en WordPress. Creación de componentes a medida, optimización integral de la experiencia visual y frontend, e integraciones corporativas para proyectar solidez y presencia internacional.",
    role: "Frontend Developer & WordPress Specialist",
    responsibilities: [
      "Construcción de componentes visuales modulares y maquetación fiel al sistema de diseño.",
      "Optimización de carga frontend, compresión de activos y Core Web Vitals.",
      "Integración de secciones corporativas, memorias institucionales y canales de contacto.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript", "CSS3 / SASS", "HTML5 Semántico"],
    coverImage: "/projects/coexca/cover.svg",
    gallery: [
      {
        url: "/projects/coexca/preview-1.svg",
        caption: "Home corporativa y presentación de estándares internacionales",
        device: "desktop",
      },
    ],
    challenge:
      "Representar la envergadura y calidad internacional de una compañía exportadora con presencia en múltiples continentes, asegurando una navegación intuitiva tanto para clientes corporativos como para socios y comunidad.",
    solution:
      "Desarrollo de una arquitectura de componentes limpios en WordPress con especial cuidado en tipografía corporativa, jerarquía de información y desempeño técnico de carga.",
    technicalHighlights: [
      "Maquetación modular libre de sobrecarga de plugins genéricos.",
      "Optimización de rendimiento frontend y estándares de accesibilidad.",
      "Estructura preparada para internacionalización multilingüe.",
    ],
    accentColor: "#DC2626",
  },
  {
    slug: "vasco-latam",
    title: "Vasco Latam",
    client: "Vasco Latam",
    year: "2022", // Editable
    category: "WordPress & Headless",
    featured: true,
    order: 5,
    tagline: "Rediseño y desarrollo corporativo para firma regional de servicios y marcas.",
    description:
      "Desarrollo y rediseño completo del sitio web corporativo de Vasco Latam en WordPress. Estructuración visual para exhibir el ecosistema de marcas, servicios corporativos y presencia regional en América Latina con estética minimalista y profesional.",
    role: "Full Stack Web Developer & UI Designer",
    responsibilities: [
      "Rediseño visual de la interfaz adaptado a la identidad corporativa contemporánea de la firma.",
      "Desarrollo de tema WordPress a medida para la presentación modular de marcas y servicios.",
      "Optimización multidispositivo con énfasis en experiencia fluida en smartphones y tablets.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript", "Tailwind CSS", "ACF Pro"],
    coverImage: "/projects/vasco-latam/cover.svg",
    gallery: [
      {
        url: "/projects/vasco-latam/preview-1.svg",
        caption: "Presentación del portafolio de marcas y divisiones corporativas",
        device: "desktop",
      },
    ],
    challenge:
      "Consolidar la identidad de una firma corporativa con múltiples unidades de negocio bajo una sola experiencia digital clara, sin perder la personalidad de cada marca.",
    solution:
      "Se estructuró una navegación jerárquica con componentes reutilizables y microinteracciones refinadas que comunican profesionalismo, confianza e innovación.",
    technicalHighlights: [
      "Diseño responsive con enfoque mobile-first.",
      "Arquitectura de plantillas WordPress optimizada.",
      "Sistema de gestión de marcas y casos de éxito mediante campos personalizados.",
    ],
    accentColor: "#6366F1",
  },
  {
    slug: "espacio-nuble",
    title: "Espacio Ñuble",
    client: "Espacio Ñuble",
    year: "2022", // Editable
    category: "Full Stack",
    featured: false,
    order: 6,
    tagline: "Portal inmobiliario con integración de cotizador externo vía API y sistema de caché.",
    description:
      "Sitio web corporativo e inmobiliario sobre WordPress con integración de motor de cotización externo en tiempo real mediante consumo de API REST. Incluye capas de almacenamiento en caché para respuestas ultrarrápidas y componentes interactivos para exploración de departamentos y tipologías.",
    role: "Full Stack Developer",
    responsibilities: [
      "Integración de API REST externa para el cotizador y calculador financiero inmobiliario.",
      "Implementación de capa de caché para evitar consultas redundantes y mitigar latencias de API.",
      "Desarrollo de componentes personalizados para visualización de tipologías y plantas arquitectónicas.",
    ],
    technologies: ["WordPress", "PHP", "REST APIs", "JavaScript", "MySQL", "CSS3"],
    coverImage: "/projects/espacio-nuble/cover.svg",
    gallery: [
      {
        url: "/projects/espacio-nuble/preview-1.svg",
        caption: "Explorador de proyectos inmobiliarios y cotizador integrado",
        device: "desktop",
      },
    ],
    challenge:
      "Conectar el cotizador externo de la matriz con el sitio WordPress sin ralentizar la experiencia de navegación del usuario y asegurando que las cotizaciones se registren fielmente.",
    solution:
      "Se desarrolló una integración asíncrona mediante JavaScript y endpoints intermedios en PHP con caché transitoria, garantizando cotizaciones instantáneas y alta tasa de captación de leads.",
    technicalHighlights: [
      "Capa de caché de API con WordPress Transients API.",
      "Interfaz de cotización reactiva del lado del cliente.",
      "Filtrado dinámico de tipologías y disponibilidad de unidades.",
    ],
    accentColor: "#0EA5E9",
  },
  {
    slug: "conecta-maule-alimenta",
    title: "Conecta Maule Alimenta",
    client: "Maule Alimenta / Corfo",
    year: "2021", // Editable
    category: "Plataforma Web",
    featured: false,
    order: 7,
    tagline: "Plataforma regional de oportunidades laborales y vinculación del sector agroalimentario.",
    description:
      "Plataforma web desarrollada en WordPress orientada a conectar a trabajadores, profesionales y empresas del sector agroalimentario de la Región del Maule. Cuenta con sistema de roles personalizados, publicación de vacantes, formularios avanzados de postulación y panel de administración.",
    role: "Full Stack Developer",
    responsibilities: [
      "Implementación de arquitectura con roles de usuario personalizados (empresas y postulantes).",
      "Desarrollo de formularios dinámicos de postulación con carga segura de currículums.",
      "Construcción del flujo de gestión y moderación de ofertas laborales para administradores.",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "Custom User Roles", "CSS3"],
    coverImage: "/projects/conecta-maule-alimenta/cover.svg",
    gallery: [
      {
        url: "/projects/conecta-maule-alimenta/preview-1.svg",
        caption: "Buscador de vacantes de empleo agroalimentario en la Región del Maule",
        device: "desktop",
      },
    ],
    challenge:
      "Crear una bolsa de empleo regional accesible para usuarios de distintos niveles digitales, manteniendo un flujo de validación y control riguroso para las instituciones promotoras.",
    solution:
      "Se diseñó una interfaz amigable con formularios paso a paso y un panel simplificado donde empresas y postulantes interactúan sin complejidad técnica.",
    technicalHighlights: [
      "Sistema de roles y capacidades de usuario customizado en WordPress.",
      "Módulo seguro de subida y almacenamiento de documentación de postulantes.",
      "Filtros de búsqueda geográfica y sectorial.",
    ],
    accentColor: "#16A34A",
  },
  {
    slug: "vida-school",
    title: "Vida School",
    client: "Vida School",
    year: "2021", // Editable
    category: "Plataforma Web",
    featured: false,
    order: 8,
    tagline: "Plataforma educativa digital e intranet para gestión de alumnos, cursos y procesos administrativos.",
    description:
      "Sistema web educativo e intranet institucional desarrollado sobre WordPress y PHP. Facilita la administración de cursos, seguimiento académico de alumnos, comunicación con apoderados y gestión de procesos administrativos internos del establecimiento educacional.",
    role: "Full Stack Developer",
    responsibilities: [
      "Desarrollo de módulos de intranet escolar con control de accesos por perfil de usuario.",
      "Construcción de áreas privadas para docentes, alumnos y apoderados.",
      "Automatización de procesos administrativos y descarga de circulares y documentación.",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "Bootstrap / CSS3"],
    coverImage: "/projects/vida-school/cover.svg",
    gallery: [
      {
        url: "/projects/vida-school/preview-1.svg",
        caption: "Portal educativo e intranet de gestión institucional",
        device: "desktop",
      },
    ],
    challenge:
      "Centralizar la comunicación institucional y la gestión académica en un entorno seguro y de fácil adopción para docentes, apoderados y personal administrativo.",
    solution:
      "Implementación de una plataforma modular con áreas protegidas, panel docente para actualización de contenidos y sistema de notificaciones escolares.",
    technicalHighlights: [
      "Autenticación segura y permisos granulares por perfil.",
      "Módulo de gestión de recursos pedagógicos por nivel educativo.",
      "Integración de calendarios institucionales y circulares digitales.",
    ],
    accentColor: "#8B5CF6",
  },
  {
    slug: "automotora-arauco",
    title: "Automotora Arauco",
    client: "Automotora Arauco",
    year: "2022", // Editable
    category: "WordPress & Headless",
    featured: false,
    order: 9,
    tagline: "Catálogo automotriz con filtros avanzados por marca, modelo, año y rango de precio.",
    description:
      "Sitio web comercial y catálogo interactivo de vehículos nuevos y usados desarrollado en WordPress. Incorpora taxonomías automotrices personalizadas, buscador facetado en tiempo real y fichas técnicas completas con llamadas a la acción directas para cotización y financiamiento.",
    role: "Frontend & WordPress Developer",
    responsibilities: [
      "Modelado de datos automotrices mediante Custom Post Types y taxonomías personalizadas.",
      "Desarrollo de sistema de filtros dinámicos (marca, modelo, año, kilometraje, transmisión, precio).",
      "Diseño de fichas de vehículos con galerías fotográficas optimizadas para carga rápida.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript", "Custom Post Types", "ACF Pro", "CSS3"],
    coverImage: "/projects/automotora-arauco/cover.svg",
    gallery: [
      {
        url: "/projects/automotora-arauco/preview-1.svg",
        caption: "Buscador facetado de vehículos y catálogo dinámico",
        device: "desktop",
      },
    ],
    challenge:
      "Permitir que compradores potenciales encuentren vehículos específicos en segundos a través de filtros combinados, sin recargas de página lentas.",
    solution:
      "Se estructuraron taxonomías jerárquicas y un filtrado frontend reactivo con AJAX que actualiza los resultados al instante junto a botones directos de contacto por WhatsApp.",
    technicalHighlights: [
      "Búsqueda facetada con filtrado dinámico.",
      "Optimización de galerías de imágenes para evitar consumo excesivo de datos móviles.",
      "Integración de botones de cotización y solicitud de financiamiento.",
    ],
    accentColor: "#EA580C",
  },
  {
    slug: "casa-de-adoracion-talca",
    title: "Casa de Adoración Talca",
    client: "Casa de Adoración Talca",
    year: "2021", // Editable
    category: "WordPress & Headless",
    featured: false,
    order: 10,
    tagline: "Sitio web institucional y comunitario con desarrollo de tema WordPress personalizado.",
    description:
      "Desarrollo de portal web institucional para la comunidad Casa de Adoración en Talca. Creación de tema exclusivo desde cero, adaptado para comunicar actividades, transmisiones, ministerios y recursos multimedia de manera cercana y moderna.",
    role: "Web Designer & WordPress Developer",
    responsibilities: [
      "Diseño de interfaz accesible, cálida e institucional.",
      "Desarrollo de tema WordPress a medida sin dependencias de constructores pesados.",
      "Sección de eventos y calendario comunitario autoadministrable.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript", "HTML5", "CSS3"],
    coverImage: "/projects/casa-de-adoracion-talca/cover.svg",
    gallery: [
      {
        url: "/projects/casa-de-adoracion-talca/preview-1.svg",
        caption: "Portal institucional y agenda de actividades comunitarias",
        device: "desktop",
      },
    ],
    challenge:
      "Entregar un sitio visualmente acogedor, muy liviano y de fácil actualización para el equipo pastoral y voluntario.",
    solution:
      "Construcción de un tema personalizado ligero con bloques personalizados de contenido para anuncios, transmisiones y eventos.",
    technicalHighlights: [
      "Tema desarrollado a medida con código limpio y sin bloatware.",
      "Módulo de eventos y agenda sincronizada.",
      "Diseño responsive con lectura óptima en smartphones.",
    ],
    accentColor: "#38BDF8",
  },
  {
    slug: "cda-pro-templo",
    title: "CDA Pro Templo",
    client: "CDA Talca",
    year: "2022", // Editable
    category: "Plataforma Web",
    featured: false,
    order: 11,
    tagline: "Plataforma de aportes comunitarios, gestión de tickets y recaudación pro fondos.",
    description:
      "Plataforma web para la gestión de aportes y contribuciones orientada a la campaña Pro Templo. Incluye emisión de tickets de aportes, registro de participantes y seguimiento del estado de aportes con pasarelas de recaudación.",
    role: "Full Stack Developer",
    responsibilities: [
      "Desarrollo de la plataforma de recaudación y registro de aportes.",
      "Implementación del sistema de tickets digitales y confirmaciones.",
      "Integración de pasarelas de pago y verificación de transacciones.",
    ],
    technologies: ["PHP", "WordPress", "JavaScript", "Pasarelas de Pago", "MySQL"],
    coverImage: "/projects/cda-pro-templo/cover.svg",
    gallery: [
      {
        url: "/projects/cda-pro-templo/preview-1.svg",
        caption: "Módulo de selección de aportes y emisión de tickets",
        device: "desktop",
      },
    ],
    challenge:
      "Diseñar un flujo transparente y seguro para que los miembros pudieran colaborar fácilmente desde sus teléfonos móviles, recibiendo comprobantes digitales inmediatos.",
    solution:
      "Se estructuró una plataforma ágil con validación de pagos, emisión de comprobantes digitales y un panel de control para contabilizar los avances de la meta.",
    technicalHighlights: [
      "Generador de comprobantes y tickets con identificador único.",
      "Integración con medios de pago para recaudación electrónica.",
      "Registro ordenado en base de datos para auditoría de fondos.",
    ],
    accentColor: "#64748B",
  },
  {
    slug: "sportmaster",
    title: "Sportmaster",
    client: "Sportmaster",
    year: "2023", // Editable
    category: "eCommerce & CMS",
    featured: false,
    order: 12,
    tagline: "Personalización y optimización de tienda Shopify de indumentaria y artículos deportivos.",
    description:
      "Desarrollo y personalización de tienda Shopify para la marca Sportmaster trabajando sobre la base del tema Kalles. Adaptación del diseño a la identidad de marca, optimización del catálogo de productos deportivos y mejoras en el embudo de conversión.",
    role: "Shopify Developer",
    responsibilities: [
      "Personalización avanzada de código Liquid, CSS y JavaScript sobre tema Kalles.",
      "Configuración y ajuste de filtros por talla, disciplina deportiva y marca.",
      "Optimización de la velocidad de carga de la tienda en mobile y desktop.",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS3", "Kalles Theme"],
    coverImage: "/projects/sportmaster/cover.svg",
    gallery: [
      {
        url: "/projects/sportmaster/preview-1.svg",
        caption: "Vitrina de indumentaria deportiva y filtros por categoría",
        device: "desktop",
      },
    ],
    challenge:
      "Ajustar el tema Kalles para cumplir con las exigencias visuales de la marca sin comprometer los tiempos de carga en dispositivos móviles.",
    solution:
      "Personalización directa a nivel de código Liquid eliminando scripts innecesarios y puliendo la experiencia de navegación del catálogo.",
    technicalHighlights: [
      "Customización de plantillas Liquid y secciones dinámicas de Shopify.",
      "Aceleración de renderizado y lazy-loading de imágenes de alta resolución.",
      "Integración con pasarelas de pago y logística de envíos.",
    ],
    accentColor: "#EF4444",
  },
  {
    slug: "encuentro-empresarial-iberoamericano",
    title: "Encuentro Empresarial Iberoamericano",
    client: "Comité Organizador",
    year: "2021", // Editable
    category: "WordPress & Headless",
    featured: false,
    order: 13,
    tagline: "Sitio web para cumbre internacional sobre WordPress en infraestructura AWS.",
    description:
      "Desarrollo de sitio web oficial para cumbre empresarial internacional montado sobre infraestructura de alta disponibilidad en AWS. Construcción con bloques Gutenberg personalizados, ACF Pro, Custom Post Types y taxonomías para speakers, ponencias y acreditación.",
    role: "Full Stack Developer & AWS SysAdmin",
    responsibilities: [
      "Configuración y despliegue del entorno en servidor AWS EC2 con optimización de caché.",
      "Desarrollo de tema personalizado con bloques modulares de Gutenberg y ACF Pro.",
      "Modelado de datos para agenda de conferencias, perfiles de conferencistas y registro de asistentes.",
    ],
    technologies: ["WordPress", "AWS EC2", "Gutenberg", "ACF Pro", "PHP", "MySQL"],
    coverImage: "/projects/encuentro-empresarial-iberoamericano/cover.svg",
    gallery: [
      {
        url: "/projects/encuentro-empresarial-iberoamericano/preview-1.svg",
        caption: "Agenda del congreso y paneles de conferencistas internacionales",
        device: "desktop",
      },
    ],
    challenge:
      "Garantizar que el sitio pudiera soportar picos masivos de tráfico concurrentes durante los días previos y de desarrollo de la cumbre empresarial internacional.",
    solution:
      "Se montó la solución en AWS con configuración de Nginx, caché de objetos y CDN, asegurando disponibilidad total y tiempos de respuesta bajo 500ms.",
    technicalHighlights: [
      "Infraestructura cloud en AWS con Nginx optimizado y caché FastCGI.",
      "Bloques Gutenberg personalizados para maquetación flexible del programa.",
      "Estructura CPT para conferencistas y cronograma de ponencias.",
    ],
    accentColor: "#0284C7",
  },
  {
    slug: "municipalidad-de-san-javier",
    title: "Municipalidad de San Javier",
    client: "Municipalidad de San Javier",
    year: "2022", // Editable
    category: "WordPress & Headless",
    featured: false,
    order: 14,
    tagline: "Mantención, seguridad y soporte web continuo para portal de gobierno local.",
    description:
      "Servicios de soporte técnico, mantenimiento preventivo, optimización de seguridad y actualización de módulos para el portal institucional de la Municipalidad de San Javier en WordPress. Garantiza acceso continuo de la ciudadanía a trámites y noticias comunales.",
    role: "Webmaster & Soporte Técnico",
    responsibilities: [
      "Auditoría de seguridad periódica, parches y actualización de WordPress y plugins.",
      "Optimización de bases de datos y respaldos automáticos programados.",
      "Resolución de incidencias técnicas y asistencia en publicación de contenidos de transparencia.",
    ],
    technologies: ["WordPress", "PHP", "MySQL", "Seguridad Web", "Linux / cPanel"],
    coverImage: "/projects/municipalidad-de-san-javier/cover.svg",
    gallery: [
      {
        url: "/projects/municipalidad-de-san-javier/preview-1.svg",
        caption: "Portal de servicios ciudadanos y transparencia municipal",
        device: "desktop",
      },
    ],
    challenge:
      "Mantener un portal de alto tráfico ciudadano estable, protegido contra vulnerabilidades y disponible 24/7 para trámites municipales.",
    solution:
      "Implementación de protocolos estrictos de respaldo, hardening de WordPress y optimización de base de datos MySQL.",
    technicalHighlights: [
      "Hardening de seguridad y mitigación de vectores de ataque.",
      "Políticas de respaldo automatizado y recuperación ante desastres.",
      "Monitoreo continuo de disponibilidad y rendimiento.",
    ],
    accentColor: "#0D9488",
  },
  // Espacio preparado para proyectos adicionales de trayectoria:
  {
    slug: "grounds",
    title: "Grounds",
    client: "Grounds",
    year: "", // Información por confirmar
    category: "Frontend",
    featured: false,
    order: 15,
    tagline: "Desarrollo web y presencia de marca digital.",
    description:
      "Proyecto de desarrollo frontend para la marca Grounds. Estructura y componentes preparados para actualización de datos y material visual.",
    role: "Frontend Developer",
    responsibilities: [
      "Desarrollo frontend e implementación de interfaz visual.",
      "Maquetación responsive y optimización de activos.",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3 / SASS"],
    coverImage: "/projects/grounds/cover.svg",
    gallery: [],
    challenge: "Desarrollo de presencia digital optimizada.",
    solution: "Implementación frontend limpia y modular.",
    technicalHighlights: ["Componentes reutilizables", "Diseño responsive"],
    accentColor: "#475569",
  },
  {
    slug: "aerogte",
    title: "Aerogte",
    client: "Aerogte",
    year: "", // Información por confirmar
    category: "Frontend",
    featured: false,
    order: 16,
    tagline: "Plataforma y sitio web corporativo de soluciones aeroespaciales / técnicas.",
    description:
      "Desarrollo web corporativo para Aerogte. Caso de estudio en fase de documentación y actualización de activos.",
    role: "Web Developer",
    responsibilities: [
      "Desarrollo e integración web corporativa.",
      "Optimización de rendimiento y presentación institucional.",
    ],
    technologies: ["WordPress", "PHP", "JavaScript"],
    coverImage: "/projects/aerogte/cover.svg",
    gallery: [],
    challenge: "Comunicación técnica y corporativa en entorno web.",
    solution: "Desarrollo de sitio web corporativo optimizado.",
    technicalHighlights: ["Arquitectura modular", "Desempeño técnico"],
    accentColor: "#0369A1",
  },
  {
    slug: "saffery",
    title: "Saffery",
    client: "Saffery",
    year: "", // Información por confirmar
    category: "WordPress & Headless",
    featured: false,
    order: 17,
    tagline: "Portal corporativo y servicios profesionales.",
    description:
      "Desarrollo web institucional para Saffery. Estructura de caso de estudio lista para incorporación de métricas y capturas.",
    role: "Full Stack Developer",
    responsibilities: [
      "Desarrollo de portal corporativo.",
      "Optimización SEO y accesibilidad.",
    ],
    technologies: ["WordPress", "PHP", "CSS3", "JavaScript"],
    coverImage: "/projects/saffery/cover.svg",
    gallery: [],
    challenge: "Estructuración de información corporativa y servicios de alta gama.",
    solution: "Implementación de arquitectura limpia y navegación ágil.",
    technicalHighlights: ["Maquetación semántica", "Optimización de carga"],
    accentColor: "#4338CA",
  },
  {
    slug: "rapuncel",
    title: "Rapuncel",
    client: "Rapuncel",
    year: "", // Información por confirmar
    category: "eCommerce & CMS",
    featured: false,
    order: 18,
    tagline: "Plataforma de comercio electrónico y catálogo de productos.",
    description:
      "Desarrollo de tienda online y catálogo para Rapuncel. Espacio preparado para incorporar información verificada del proyecto.",
    role: "eCommerce Developer",
    responsibilities: [
      "Configuración y personalización de tienda online.",
      "Integración de pasarelas de pago y catálogo.",
    ],
    technologies: ["WooCommerce", "WordPress", "PHP", "CSS3"],
    coverImage: "/projects/rapuncel/cover.svg",
    gallery: [],
    challenge: "Implementación de vitrina digital atractiva para comercio de productos.",
    solution: "Tienda online con catálogo interactivo y checkout confiable.",
    technicalHighlights: ["Pasarelas de pago locales", "Navegación por categorías"],
    accentColor: "#DB2777",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? all[index - 1] : all[all.length - 1];
  const next = index < all.length - 1 ? all[index + 1] : all[0];
  return { prev, next };
}
