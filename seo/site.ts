// Datos SEO del sitio: rutas públicas, títulos, descripciones y la ficha de la
// empresa para JSON-LD. Lo usa solo el build (seo/plugin.ts), nunca el cliente.
// Las redes salen de data/socials.ts, la misma fuente que pinta el Footer.
import { socials } from "../data/socials";

/** Dominio público sin barra final. Se puede cambiar con SITE_URL al construir. */
export const DEFAULT_SITE_URL = "https://ctrlhack-lac.vercel.app";

export const BRAND = {
  name: "CtrlHack",
  alternateNames: ["CTRLHACK", "Ctrl Hack"],
  description:
    "CtrlHack es una empresa boliviana de desarrollo de software con base en La Paz: páginas web, aplicaciones y sistemas a medida para emprendedores y empresas.",
  locality: "La Paz",
  country: "BO",
  countryName: "Bolivia",
  /** Imagen cuadrada de marca (logo para Google y vista previa al compartir). */
  logo: { path: "/icon-512.png", width: 512, height: 512, alt: "Logotipo de CtrlHack" },
  twitter: "@CTRLHACK_DEV",
  locale: "es_BO",
  language: "es",
} as const;

// En data/socials.ts Facebook es un enlace "share/…" que redirige al perfil.
// Para sameAs Google necesita la URL final del perfil, así que aquí se usa esa;
// el Footer sigue usando el enlace de socials.ts.
const CANONICAL_PROFILE: Record<string, string> = {
  facebook: "https://www.facebook.com/people/Ctrlhack-Dev/61594694207723/",
};

export const SAME_AS: string[] = socials.map((s) => CANONICAL_PROFILE[s.id] ?? s.url);

export interface SeoRoute {
  /** Ruta sin barra final ("/" para la portada). */
  path: string;
  title: string;
  description: string;
  /** Prioridad relativa en el sitemap (0–1). */
  priority: number;
  /** Si la página describe un servicio, se declara también como Service. */
  service?: string;
}

// Títulos ≤ 60 caracteres y descripciones ≤ 160: lo que Google suele mostrar completo.
export const ROUTES: SeoRoute[] = [
  {
    path: "/",
    title: "CtrlHack | Desarrollo de software en La Paz, Bolivia",
    description:
      "CtrlHack es una empresa boliviana de desarrollo de software: páginas web, aplicaciones y sistemas a medida para emprendedores y empresas.",
    priority: 1,
  },
  {
    path: "/servicios",
    title: "Servicios: desarrollo web, apps y sistemas | CtrlHack",
    description:
      "Desarrollo de páginas web, aplicaciones y sistemas a medida en Bolivia. Conoce qué construye CtrlHack y cómo trabajamos contigo, de la idea al resultado.",
    priority: 0.9,
  },
  {
    path: "/servicios/web",
    title: "Desarrollo de páginas web a medida en Bolivia | CtrlHack",
    description:
      "Sitios corporativos, landing pages y plataformas web hechas a medida, no plantillas genéricas. Desarrollo web profesional en La Paz, Bolivia.",
    priority: 0.8,
    service: "Desarrollo web",
  },
  {
    path: "/servicios/apps",
    title: "Desarrollo de aplicaciones móviles y web | CtrlHack",
    description:
      "Aplicaciones móviles y web pensadas desde la experiencia de quien las usa. CtrlHack diseña y desarrolla apps a medida en Bolivia.",
    priority: 0.8,
    service: "Desarrollo de aplicaciones",
  },
  {
    path: "/servicios/sistemas",
    title: "Sistemas a medida para empresas en Bolivia | CtrlHack",
    description:
      "Sistemas que organizan y automatizan los procesos que hoy dependen de hojas de cálculo o mensajes sueltos. Software de gestión a medida en Bolivia.",
    priority: 0.8,
    service: "Sistemas de gestión a medida",
  },
  {
    path: "/productos",
    title: "Productos propios de software | CtrlHack",
    description:
      "Los productos digitales que nacen dentro de CtrlHack, estudio boliviano de desarrollo de software, y no por encargo de un cliente.",
    priority: 0.6,
  },
  {
    path: "/portafolio",
    title: "Portafolio de proyectos de software | CtrlHack",
    description:
      "Proyectos reales de CtrlHack: productos propios y trabajos para clientes. Caso destacado: CHECK, control de acceso para vida nocturna en La Paz.",
    priority: 0.7,
  },
];

export const NOT_FOUND = {
  title: "Página no encontrada | CtrlHack",
  description: "Esta página no existe o se movió de lugar.",
};
