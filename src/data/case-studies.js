// Datos NO traducibles de cada caso. Los textos viven en messages/{es,en}.json → casos.<slug>
export const caseStudies = {
  asavirtual: {
    slug: "asavirtual",
    published: true,
    color: "#079BAB", // Bold Teal 1 de la guía de identidad ASAVirtual
    ink: "#06223F", // texto oscuro sobre el color del proyecto (el blanco no pasa AA)
    behance: "https://www.behance.net/gallery/188355743/Proyecto-ASAVirtual",
    figma: null, // enlace público de prototipo, si algún día lo hay
    live: null, // sitio publicado, si existe
    meta: ["rol", "agencia", "cliente", "periodo", "region", "herramientas"], // datos que se muestran en la portada
    next: "stryde", // slug del siguiente caso publicado
    // Pantalla grande que se desplaza dentro del MacBook
    mockup: { src: "/casos/asavirtual/paginaprincipalweb.png", w: 850, h: 726 },
    // Imágenes del slider del proceso (en el mismo orden que los pasos).
    // fit: "cover" llena la tarjeta · "contain" muestra la imagen completa · pos: qué parte se ve al recortar · ratio: forma de la tarjeta
    storyImages: [
      { src: "/casos/asavirtual/FlujoASA.svg", fit: "contain", bg: "#F4F6F8", ratio: "3 / 2" },
      { src: "/casos/asavirtual/Agricultor.jpg", fit: "cover", bg: "#16171B", pos: "72% center", ratio: "4 / 5" },
      { src: "/casos/asavirtual/Figma.png", fit: "cover", bg: "#16171B", pos: "58% center", ratio: "4 / 5" },
      { src: "/casos/asavirtual/code.png", fit: "cover", bg: "#16171B", pos: "30% center", ratio: "4 / 5" },
    ],
    images: [
      { src: "/casos/asavirtual/paginaprincipalweb.png", w: 850, h: 726, alt: "curso" },
      { src: "/casos/asavirtual/paginaleccionesM.png", w: 360, h: 1046, alt: "tutoriales" },
      { src: "/casos/asavirtual/paginalecciones.png", w: 850, h: 666, alt: "leccion" },
      { src: "/casos/asavirtual/paginaprincipalM.png", w: 362, h: 1078, alt: "orientacion" },
      { src: "/casos/asavirtual/paginafinmodulo.png", w: 850, h: 666, alt: "fin" },
    ],
  },

  stryde: {
    slug: "stryde",
    published: true,
    color: "#C8FF00", // Volt, el color de la marca
    ink: "#0A0A0A", // Stryde Black (sobre Volt: contraste 17.8, AAA)
    behance: null,
    figma: "https://www.figma.com/design/krv7lWNAT4CagaBowPigQ2/Stryde-Ecommerce?node-id=1-4&t=aANw4y7an9S9Gm7k-1",
    live: "https://ecommerce-stryde.vercel.app/",
    meta: ["rol", "cliente", "herramientas"],
    next: "bancolombia",
    screensLabel: "diseno", // usa el título "Pantallas y sistema de diseño"
    // Página de inicio completa: se desplaza dentro del MacBook
    mockup: { src: "/casos/stryde/Home.png", w: 1440, h: 4582 },
    storyImages: [
      { src: "/casos/stryde/Brand_Essence.png", fit: "contain", bg: "#0A0A0A", ratio: "4 / 3" },
      { src: "/casos/stryde/Logo_Version.png", fit: "contain", bg: "#0A0A0A", ratio: "4 / 3" },
      { src: "/casos/stryde/Components.png", fit: "cover", bg: "#FFFFFF", pos: "center top", ratio: "4 / 5" },
      { src: "/casos/stryde/Tagline.png", fit: "cover", bg: "#0A0A0A", pos: "72% center", ratio: "4 / 5" },
    ],
    // ratio / fit / pos recortan las páginas largas para que se vea su parte superior
    images: [
      { src: "/casos/stryde/Home.png", w: 1440, h: 4582, ratio: "4 / 5", fit: "cover", pos: "center top", alt: "inicio web" },
      { src: "/casos/stryde/HomeM.png", w: 390, h: 5972, ratio: "9 / 16", fit: "cover", pos: "center top", alt: "inicio móvil" },
      { src: "/casos/stryde/PDP.png", w: 1440, h: 3380, ratio: "4 / 5", fit: "cover", pos: "center top", alt: "ficha de producto" },
      { src: "/casos/stryde/Colors.png", w: 3011, h: 1517, ratio: "16 / 10", fit: "cover", pos: "42% 60%", alt: "paleta de color" },
      { src: "/casos/stryde/Target.png", w: 1920, h: 1080, ratio: "16 / 10", fit: "cover", pos: "center", alt: "público objetivo" },
    ],
  },

  bancolombia: {
    slug: "bancolombia",
    published: true,
    color: "#FDDB24", // amarillo de la paleta dinámica de la propuesta
    ink: "#2C2B29", // gris oscuro corporativo (sobre amarillo: contraste alto)
    behance: "https://www.behance.net/gallery/180569665/Bank-Design-2023-Bancolombia",
    figma: null,
    live: null,
    meta: ["rol", "cliente", "periodo", "herramientas"],
    next: "kognitiiv",
    mockup: { src: "/casos/bancolombia/Principal.png", w: 587, h: 503 },
    storyImages: [
      { src: "/casos/bancolombia/Investigacion.png", fit: "contain", bg: "#FFFFFF", ratio: "3 / 2" },
      { src: "/casos/bancolombia/Arquitectura.png", fit: "contain", bg: "#FFFFFF", ratio: "3 / 2" },
      { src: "/casos/bancolombia/Colores.png", fit: "contain", bg: "#FFFFFF", ratio: "3 / 2" },
      { src: "/casos/bancolombia/Componentes.png", fit: "cover", bg: "#FFFFFF", pos: "center top", ratio: "4 / 5" },
    ],
    images: [
      { src: "/casos/bancolombia/Principal.png", w: 587, h: 503, alt: "pantalla principal" },
      { src: "/casos/bancolombia/Prototipo.png", w: 1920, h: 2302, ratio: "4 / 5", fit: "cover", pos: "center top", alt: "prototipo" },
      { src: "/casos/bancolombia/Presentacion.png", w: 1920, h: 1080, ratio: "16 / 10", fit: "cover", pos: "center", alt: "presentación" },
    ],
  },

  kognitiiv: {
    slug: "kognitiiv",
    published: true,
    color: "#FFFFFF", // fondo blanco (elegido por Brayan)
    ink: "#0A0B14", // azul casi negro de la marca
    behance: null,
    figma: "https://www.figma.com/design/8i2iDmf3YPZlwjV21vyNjP/Kognitiiv-SaaS?node-id=0-1&t=BC7LlJrJuWLShXFx-1",
    live: "https://www.kognitiiv.ai/",
    meta: ["rol", "cliente", "herramientas"],
    next: "integrationsocial",
    mockup: { src: "/casos/kognitiiv/Home.png", w: 1440, h: 3390 },
    storyImages: [
      { src: "/casos/kognitiiv/Home.png", fit: "cover", bg: "#1B1B2E", pos: "center 38%", ratio: "4 / 5" },
      { src: "/casos/kognitiiv/UX.png", fit: "cover", bg: "#FFFFFF", pos: "center top", ratio: "4 / 5" },
      { src: "/casos/kognitiiv/Wireframe.png", fit: "cover", bg: "#FFFFFF", pos: "center", ratio: "3 / 2" },
      { src: "/casos/kognitiiv/KDashboard.png", fit: "cover", bg: "#FFFFFF", pos: "center", ratio: "3 / 2" },
    ],
    images: [
      { src: "/casos/kognitiiv/Login.png", w: 1440, h: 1024, alt: "inicio de sesión" },
      { src: "/casos/kognitiiv/KDashboardPayment.png", w: 1440, h: 1024, alt: "planes y facturación" },
      { src: "/casos/kognitiiv/KDashboardSecurity.png", w: 1440, h: 1619, alt: "seguridad" },
      { src: "/casos/kognitiiv/WireframeM.png", w: 430, h: 932, alt: "versión móvil" },
    ],
  },

  integrationsocial: {
    slug: "integrationsocial",
    published: true,
    color: "#FBB03B", // naranja de la marca
    ink: "#17202A", // azul oscuro casi negro (texto de los botones de la marca)
    behance: null,
    figma: null,
    live: "https://www.integrationsocial.com/",
    meta: ["rol", "cliente", "herramientas"],
    next: "fluity",
    mockup: { src: "/casos/integrationsocial/About.png", w: 1440, h: 5768 },
    storyImages: [
      { src: "/casos/integrationsocial/Home.png", fit: "cover", bg: "#FFFFFF", pos: "center 0%", ratio: "4 / 5" },
      { src: "/casos/integrationsocial/About.png", fit: "cover", bg: "#FFFFFF", pos: "center 22%", ratio: "4 / 5" },
      { src: "/casos/integrationsocial/ReputationScan.png", fit: "cover", bg: "#FFFFFF", pos: "center 40%", ratio: "4 / 5" },
      { src: "/casos/integrationsocial/ProductM.png", fit: "cover", bg: "#FFFFFF", pos: "center 0%", ratio: "9 / 16" },
    ],
    // páginas muy largas: se muestran recortadas desde arriba
    images: [
      { src: "/casos/integrationsocial/Home.png", w: 1193, h: 8000, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "inicio" },
      { src: "/casos/integrationsocial/About.png", w: 1440, h: 5768, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "acerca de" },
      { src: "/casos/integrationsocial/Contact.png", w: 1440, h: 2334, ratio: "4 / 5", fit: "cover", pos: "center 20%", alt: "contacto" },
      { src: "/casos/integrationsocial/Login.png", w: 1440, h: 1565, ratio: "4 / 5", fit: "cover", pos: "center 12%", alt: "inicio de sesión" },
      { src: "/casos/integrationsocial/ReputationScan.png", w: 1440, h: 2972, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "escaneo de reputación" },
      { src: "/casos/integrationsocial/ProductM.png", w: 391, h: 8000, ratio: "9 / 16", fit: "cover", pos: "center 0%", alt: "producto móvil" },
      { src: "/casos/integrationsocial/ProductM.png", w: 391, h: 8000, ratio: "9 / 16", fit: "cover", pos: "center 18%", alt: "producto móvil, funcionalidades" },
    ],
  },

  fluity: {
    slug: "fluity",
    published: true,
    color: "#00D8FF", // cian de la marca
    ink: "#0C0D1F", // azul noche de la app
    behance: "https://www.behance.net/gallery/218209629/Fluity-Fintech-App",
    figma: null,
    live: null,
    meta: ["rol", "cliente", "herramientas"],
    next: "statera",
    // App móvil: sin MacBook, se usa una franja de celulares
    phones: [
      { src: "/casos/fluity/Ahorro.png", w: 430, h: 932, alt: "ahorro y simulador de crédito" },
      { src: "/casos/fluity/Dashboard.png", w: 430, h: 932, alt: "dashboard" },
      { src: "/casos/fluity/Inversiones.png", w: 430, h: 932, alt: "inversiones" },
    ],
    storyImages: [
      { src: "/casos/fluity/Investigacion.png", fit: "contain", bg: "#0C0D1F", ratio: "16 / 9" },
      { src: "/casos/fluity/Arquitectura.png", fit: "contain", bg: "#0C0D1F", ratio: "16 / 9" },
      { src: "/casos/fluity/UX.png", fit: "contain", bg: "#0C0D1F", ratio: "16 / 9" },
      { src: "/casos/fluity/Colores.png", fit: "contain", bg: "#0C0D1F", ratio: "4 / 3" },
      { src: "/casos/fluity/Dashboard.png", fit: "cover", bg: "#0C0D1F", pos: "center top", ratio: "4 / 5" },
    ],
    images: [
      { src: "/casos/fluity/Componentes.png", w: 1652, h: 2227, ratio: "4 / 5", fit: "cover", pos: "center top", alt: "componentes" },
      { src: "/casos/fluity/Registro.png", w: 430, h: 932, alt: "registro" },
      { src: "/casos/fluity/Wireframe1.png", w: 430, h: 932, alt: "wireframe del dashboard" },
      { src: "/casos/fluity/Wireframe2.png", w: 430, h: 932, alt: "wireframe de conexión de cuenta" },
      { src: "/casos/fluity/Dashboard.png", w: 430, h: 932, alt: "dashboard" },
      { src: "/casos/fluity/Ahorro.png", w: 430, h: 932, alt: "ahorro" },
      { src: "/casos/fluity/Inversiones.png", w: 430, h: 932, alt: "inversiones" },
      { src: "/casos/fluity/DesignThinking.png", w: 1920, h: 1080, alt: "design thinking" },
    ],
  },

  statera: {
    slug: "statera",
    published: true,
    color: "#560A1D", // vino de la marca (portada)
    ink: "#FFFFFF", // texto blanco sobre el vino
    accent: "#E8758C", // vino claro: se usa sobre fondo oscuro (títulos activos, bordes)
    shade: "#2A0510", // vino muy oscuro para el degradado de las tarjetas del proceso
    behance: null,
    figma: null,
    live: "https://www.staterallc.com/",
    meta: ["rol", "cliente", "herramientas"],
    next: "nui",
    mockup: { src: "/casos/statera/Home.png", w: 1440, h: 6101 },
    storyImages: [
      { src: "/casos/statera/Home.png", fit: "cover", bg: "#560A1D", pos: "center 0%", ratio: "4 / 5" },
      { src: "/casos/statera/Solutions.png", fit: "cover", bg: "#FFFFFF", pos: "center 0%", ratio: "4 / 5" },
      { src: "/casos/statera/TrustedArchitecture.png", fit: "cover", bg: "#FFFFFF", pos: "center 0%", ratio: "4 / 5" },
      { src: "/casos/statera/LifeTriple-S.png", fit: "cover", bg: "#FFFFFF", pos: "center 0%", ratio: "4 / 5" },
    ],
    images: [
      { src: "/casos/statera/Home.png", w: 1440, h: 6101, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "inicio" },
      { src: "/casos/statera/Defense.png", w: 1440, h: 2240, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "defensa" },
      { src: "/casos/statera/Solutions.png", w: 1440, h: 2155, ratio: "4 / 5", fit: "cover", pos: "center 22%", alt: "soluciones" },
      { src: "/casos/statera/TrustedArchitecture.png", w: 1440, h: 4171, ratio: "4 / 5", fit: "cover", pos: "center 30%", alt: "arquitectura confiable" },
      { src: "/casos/statera/LifeTriple-S.png", w: 1441, h: 2808, ratio: "4 / 5", fit: "cover", pos: "center 30%", alt: "vida en Triple-S" },
    ],
  },
  nui: {
    slug: "nui",
    published: true,
    color: "#01353C", // verde azulado profundo de la marca (portada)
    ink: "#FFFFFF",
    accent: "#AFED01", // lima de la marca: títulos activos y bordes
    shade: "#00262B", // verde muy oscuro para el degradado de las tarjetas
    behance: null,
    figma: null,
    live: "https://nuiapp.netlify.app/",
    meta: ["rol", "cliente", "herramientas"],
    next: "asavirtual",
    mockup: { src: "/casos/nui/Home.png", w: 1440, h: 5515 },
    storyImages: [
      { src: "/casos/nui/Home.png", fit: "cover", bg: "#01353C", pos: "center 0%", ratio: "4 / 5" },
      { src: "/casos/nui/Restaurantes.png", fit: "contain", bg: "#00353D", ratio: "4 / 5" },
      { src: "/casos/nui/Indicadores.png", fit: "contain", bg: "#00353D", ratio: "4 / 5" },
      { src: "/casos/nui/Galeria.png", fit: "contain", bg: "#00353D", ratio: "4 / 5" },
    ],
    images: [
      { src: "/casos/nui/Home.png", w: 1440, h: 5515, ratio: "4 / 5", fit: "cover", pos: "center 0%", alt: "página de inicio" },
      { src: "/casos/nui/Restaurantes.png", w: 589, h: 519, ratio: "4 / 5", fit: "contain", alt: "lista de restaurantes" },
      { src: "/casos/nui/Indicadores.png", w: 642, h: 700, ratio: "4 / 5", fit: "contain", alt: "indicadores económicos" },
      { src: "/casos/nui/Galeria.png", w: 678, h: 512, ratio: "4 / 5", fit: "contain", alt: "galería del restaurante" },
    ],
  },
};

export const caseSlugs = Object.values(caseStudies)
  .filter((c) => c.published)
  .map((c) => c.slug);

export const getCase = (slug) => caseStudies[slug] ?? null;