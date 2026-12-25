// Contenido completo de las páginas dedicadas a cada categoría de servicio
// (/servicios/web, /servicios/apps, /servicios/sistemas). Separado de
// services.ts porque ese archivo alimenta la card corta del grid; este
// alimenta la página larga a la que esa card ahora enlaza.
// Cada característica lleva su propia ilustración animada (components/sections/ServiceArt.tsx).
export type ServiceArtId =
  | "web-corporate"
  | "web-landing"
  | "web-platform"
  | "web-interfaces"
  | "apps-mobile"
  | "apps-product"
  | "apps-connected"
  | "apps-mvp"
  | "sistemas-management"
  | "sistemas-automation"
  | "sistemas-tools"
  | "sistemas-integration"
  | "seg-protection"
  | "seg-audit"
  | "seg-monitoring"
  | "seg-access"
  | "auto-flows"
  | "auto-bots"
  | "auto-sync"
  | "auto-reports"
  | "ia-assistants"
  | "ia-docs"
  | "ia-analysis"
  | "ia-integration";

export interface ServiceFeature {
  title: string;
  description: string;
  art: ServiceArtId;
}

export interface ServiceDetail {
  id: "web" | "apps" | "sistemas" | "ciberseguridad" | "automatizaciones" | "ia";
  eyebrow: string;
  title: string;
  lead: string;
  // El texto de introducción va partido en tres piezas cortas (antes era un solo
  // párrafo de ~80 palabras): enunciado grande, desarrollo y nota destacada.
  statement: string;
  story: string;
  note: string;
  featuresLabel: string;
  features: ServiceFeature[];
  examplesLabel: string;
  examples: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
}

export const serviceDetails: Record<ServiceDetail["id"], ServiceDetail> = {
  web: {
    id: "web",
    eyebrow: "Servicios · Web",
    title: "Sitios y experiencias web que sí funcionan",
    lead: "Desde una página corporativa hasta una plataforma web completa — construimos lo que tu proyecto necesita, no una plantilla genérica.",
    statement: "En Ctrlhack Web trabajamos el sitio como lo que es: la primera prueba real de que tu proyecto funciona.",
    story:
      "Eso puede ser una página corporativa que transmita confianza, una landing pensada para convertir, o una plataforma con lógica propia — paneles, contenido dinámico, autenticación.",
    note: 'El problema que resolvemos no es "no tener página web": es tener una que no representa lo que estás construyendo, o que no hace nada por ti más allá de existir.',
    featuresLabel: "Qué construimos",
    features: [
      {
        title: "Sitios corporativos",
        description: "Presencia digital seria y rápida, pensada para generar confianza desde el primer segundo.",
        art: "web-corporate",
      },
      {
        title: "Landing pages",
        description: "Páginas de una sola pantalla, optimizadas para convertir en cada campaña o lanzamiento.",
        art: "web-landing",
      },
      {
        title: "Plataformas web",
        description: "Productos completos con lógica propia: paneles, contenido dinámico, autenticación, roles.",
        art: "web-platform",
      },
      {
        title: "Interfaces y experiencias digitales",
        description: "Diseño de interacción cuidado y responsive de verdad, no una adaptación forzada de escritorio.",
        art: "web-interfaces",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["Sitio institucional", "Landing de producto o campaña", "Portal de clientes", "Sistema web a medida"],
    ctaTitle: "¿Tienes un proyecto web en mente?",
    ctaDescription: "Cuéntanos qué necesitas mostrar o resolver — nosotros vemos cómo construirlo.",
    ctaLabel: "Hablemos de tu proyecto",
  },
  apps: {
    id: "apps",
    eyebrow: "Servicios · Apps",
    title: "Aplicaciones que resuelven problemas reales",
    lead: "Construimos productos digitales pensados desde la experiencia de quien los usa, no desde una lista de funciones.",
    statement: "Una app no vale por la tecnología que usa, sino por el problema que le resuelve a quien la abre.",
    story:
      "En Ctrlhack Apps partimos de ahí: entendemos qué necesita lograr tu usuario y diseñamos la aplicación — móvil, con backend propio, conectada a otros sistemas — alrededor de eso.",
    note: "Cuando la idea todavía no está del todo probada, empezamos por un prototipo o un MVP: lo justo para validarla antes de invertir en construir de más.",
    featuresLabel: "Qué construimos",
    features: [
      {
        title: "Aplicaciones móviles",
        description: "Para iOS y Android, con una experiencia que se siente nativa y fluida.",
        art: "apps-mobile",
      },
      {
        title: "Productos digitales",
        description: "De la idea al producto usable, con foco en resolver un problema concreto para tu usuario.",
        art: "apps-product",
      },
      {
        title: "Funcionalidades y sistemas conectados",
        description: "Integraciones, notificaciones, pagos, datos en tiempo real — la app hablando con lo que ya usas.",
        art: "apps-connected",
      },
      {
        title: "Prototipos y MVP",
        description: "Validamos la idea rápido, con lo esencial, antes de construir la versión completa.",
        art: "apps-mvp",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["App para usuarios finales", "App interna de gestión", "MVP para validar una idea", "Producto con backend propio"],
    ctaTitle: "¿Tienes una idea de app?",
    ctaDescription: "No necesita estar completa. Cuéntanos qué problema quieres resolver.",
    ctaLabel: "Cuéntanos tu idea",
  },
  sistemas: {
    id: "sistemas",
    eyebrow: "Servicios · Sistemas",
    title: "Menos trabajo. Más control.",
    lead: "Sistemas que organizan, automatizan y ponen en orden los procesos que hoy dependen de hojas de cálculo, mensajes sueltos o memoria.",
    statement:
      "Sistemas es distinto a Web y a Apps: acá el objetivo no es un sitio público ni un producto para el usuario final, sino una herramienta para que tu operación funcione mejor.",
    story: "Construimos software que organiza información, automatiza tareas repetitivas y conecta procesos que hoy están sueltos.",
    note: "Para que dejes de depender de que una persona recuerde hacer algo, y empieces a depender de un sistema que lo hace por ti.",
    featuresLabel: "Qué construimos",
    features: [
      {
        title: "Sistemas de gestión",
        description: "Centralizan información que hoy vive repartida entre planillas, chats y memoria.",
        art: "sistemas-management",
      },
      {
        title: "Automatización de procesos",
        description: "Tareas repetitivas que dejan de depender de que alguien las haga a mano cada vez.",
        art: "sistemas-automation",
      },
      {
        title: "Herramientas internas",
        description: "Paneles y flujos hechos a la medida de cómo trabaja tu equipo, no al revés.",
        art: "sistemas-tools",
      },
      {
        title: "Integración de procesos",
        description: "Conectamos lo que ya usas en vez de reemplazarlo todo desde cero.",
        art: "sistemas-integration",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["Sistema de reservas o accesos", "Panel de control interno", "Automatización de tareas", "Integración entre herramientas"],
    ctaTitle: "¿Qué proceso te está quitando tiempo?",
    ctaDescription: "Cuéntanos cómo trabajas hoy — nosotros te decimos qué se puede automatizar.",
    ctaLabel: "Cuéntanos qué necesitas",
  },
  ciberseguridad: {
    id: "ciberseguridad",
    eyebrow: "Servicios · Ciberseguridad",
    title: "Protege lo que ya construiste",
    lead: "Revisamos y reforzamos la seguridad de tus sitios, aplicaciones y sistemas antes de que un problema te lo cobre caro.",
    statement: "La seguridad no se nota cuando funciona, y se nota muchísimo cuando falla.",
    story:
      "En Ctrlhack Ciberseguridad buscamos los puntos débiles de tu proyecto — accesos, datos, configuraciones — y los cerramos, con un plan claro de qué se encontró y qué se hizo.",
    note: "Sirve tanto para proyectos que ya están en producción como para los que apenas se están construyendo y quieren nacer bien protegidos.",
    featuresLabel: "Qué hacemos",
    features: [
      {
        title: "Protección de sitios y apps",
        description: "Configuración segura, HTTPS, protección contra ataques comunes y manejo correcto de datos de usuarios.",
        art: "seg-protection",
      },
      {
        title: "Auditorías y revisión",
        description: "Revisamos tu código, configuración e infraestructura y te entregamos un informe claro, sin jerga innecesaria.",
        art: "seg-audit",
      },
      {
        title: "Monitoreo y alertas",
        description: "Vigilamos actividad sospechosa para que te enteres a tiempo, no cuando ya es tarde.",
        art: "seg-monitoring",
      },
      {
        title: "Accesos y permisos",
        description: "Quién puede entrar a qué: contraseñas, doble factor, roles y respaldos bien resueltos.",
        art: "seg-access",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["Revisión de seguridad de un sitio", "Auditoría de una aplicación", "Plan de respaldos y accesos", "Protección tras un incidente"],
    ctaTitle: "¿Tu proyecto está realmente protegido?",
    ctaDescription: "Cuéntanos qué tienes en línea — te decimos dónde están los riesgos.",
    ctaLabel: "Pide una revisión",
  },
  automatizaciones: {
    id: "automatizaciones",
    eyebrow: "Servicios · Automatizaciones",
    title: "Que lo repetitivo se haga solo",
    lead: "Automatizamos tareas concretas de tu día a día, sin que necesites un sistema completo para lograrlo.",
    statement: "No todo problema necesita un sistema nuevo. A veces basta con que dos cosas que ya usas empiecen a hablarse.",
    story:
      "En Ctrlhack Automatizaciones tomamos esas tareas manuales — copiar datos, enviar avisos, generar reportes — y las convertimos en flujos que corren solos, rápidos de montar.",
    note: "Si más adelante lo que automatizamos crece, puede evolucionar a un sistema completo. Pero no tienes que empezar por ahí.",
    featuresLabel: "Qué construimos",
    features: [
      {
        title: "Flujos automáticos",
        description: "Cuando pasa A, se hace B: de un formulario a tu hoja de cálculo, de una venta a una factura.",
        art: "auto-flows",
      },
      {
        title: "Bots y notificaciones",
        description: "Mensajes y avisos automáticos por WhatsApp, correo o Telegram, justo cuando hacen falta.",
        art: "auto-bots",
      },
      {
        title: "Sincronización de herramientas",
        description: "Tus datos al día en todos lados, sin copiar y pegar entre aplicaciones.",
        art: "auto-sync",
      },
      {
        title: "Reportes automáticos",
        description: "La información que necesitas, recopilada y enviada sola con la frecuencia que elijas.",
        art: "auto-reports",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["Avisos automáticos a clientes", "Carga de datos entre herramientas", "Reportes semanales automáticos", "Respuestas automáticas por chat"],
    ctaTitle: "¿Qué tarea te gustaría no volver a hacer a mano?",
    ctaDescription: "Cuéntanos cuál es y vemos si se puede automatizar.",
    ctaLabel: "Cuéntanos qué automatizar",
  },
  ia: {
    id: "ia",
    eyebrow: "Servicios · Inteligencia artificial",
    title: "Inteligencia artificial que sí te sirve",
    lead: "Aplicamos IA a problemas concretos de tu negocio, como solución propia, sin que tengas que construir un sistema alrededor.",
    statement: "La IA no es una moda que hay que tener: es una herramienta, y vale lo que el problema que resuelve.",
    story:
      "En Ctrlhack IA identificamos dónde puede ahorrarte tiempo o mejorar decisiones — atención al cliente, lectura de documentos, análisis de datos — y la ponemos a trabajar con tu información.",
    note: "Probamos primero en chico, medimos si funciona de verdad y recién ahí lo hacemos crecer.",
    featuresLabel: "Qué construimos",
    features: [
      {
        title: "Asistentes y chatbots",
        description: "Atención y consultas 24/7, entrenados con la información de tu negocio.",
        art: "ia-assistants",
      },
      {
        title: "Lectura de documentos",
        description: "Extraemos y ordenamos datos de facturas, contratos y formularios sin escribirlos a mano.",
        art: "ia-docs",
      },
      {
        title: "Análisis y predicción",
        description: "Encontramos patrones en tus datos para decidir con más claridad.",
        art: "ia-analysis",
      },
      {
        title: "IA dentro de tus herramientas",
        description: "La conectamos a lo que ya usas, para que ayude donde trabajas hoy.",
        art: "ia-integration",
      },
    ],
    examplesLabel: "Tipos de proyectos",
    examples: ["Chatbot de atención", "Lectura automática de documentos", "Resúmenes y reportes con IA", "Asistente interno para tu equipo"],
    ctaTitle: "¿Cómo podría ayudarte la IA?",
    ctaDescription: "Cuéntanos tu caso — te decimos con honestidad si vale la pena y por dónde empezar.",
    ctaLabel: "Hablemos de IA",
  },
};
