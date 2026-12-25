// Las cuatro cosas que CTRLHACK construye — mismas categorías que la fila del
// Hero ("Web · Apps · Sistemas · Productos propios"). Fuente única para el
// resumen en Home, para /servicios y para el footer, evita que diverjan en
// texto o en el link al que apuntan.
import type { ServiceArtId } from "./serviceDetails";

export interface Service {
  id: string;
  name: string;
  hook: string;
  description: string;
  // Frase corta de la tarjeta (Home y /servicios): invita a entrar a la página.
  teaser: string;
  // Página propia de esta categoría — la card ya no redirige a /contacto,
  // cada una es puerta de entrada a su propia página (ver App.tsx).
  path: string;
  // Servicios sin imagen PNG de marca: la tarjeta dibuja esta escena SVG (ServiceArt).
  cardArt?: ServiceArtId;
}

export const services: Service[] = [
  {
    id: "web",
    name: "Web",
    hook: "Tu presencia digital.",
    description: "Sitios y plataformas web pensados para crecer.",
    teaser: "Descubre los diferentes tipos de páginas web que podemos hacer.",
    path: "/servicios/web",
  },
  {
    id: "apps",
    name: "Apps",
    hook: "Tu idea, convertida en producto.",
    description: "Aplicaciones diseñadas para tus usuarios.",
    teaser: "Descubre los diferentes tipos de aplicaciones que podemos crear.",
    path: "/servicios/apps",
  },
  {
    id: "sistemas",
    name: "Sistemas",
    hook: "Más control. Menos trabajo.",
    description: "Sistemas que organizan y automatizan tus procesos.",
    teaser: "Descubre los diferentes tipos de sistemas que podemos construir.",
    path: "/servicios/sistemas",
  },
  {
    id: "ciberseguridad",
    name: "Ciberseguridad",
    hook: "Protege lo que construyes.",
    description: "Revisión y protección de tus sitios, apps y sistemas.",
    teaser: "Descubre cómo protegemos tus sitios, aplicaciones y datos.",
    path: "/servicios/ciberseguridad",
    cardArt: "seg-protection",
  },
  {
    id: "automatizaciones",
    name: "Automatizaciones",
    hook: "Lo repetitivo, que lo haga una máquina.",
    description: "Automatizaciones puntuales, sin necesidad de un sistema completo.",
    teaser: "Descubre qué tareas podemos automatizar sin armar un sistema entero.",
    path: "/servicios/automatizaciones",
    cardArt: "auto-flows",
  },
  {
    id: "ia",
    name: "Inteligencia artificial",
    hook: "IA aplicada a tu negocio.",
    description: "Asistentes, análisis y procesos con IA, de forma independiente.",
    teaser: "Descubre cómo aplicamos inteligencia artificial a tu día a día.",
    path: "/servicios/ia",
    cardArt: "ia-assistants",
  },
  {
    id: "productos",
    name: "Productos propios",
    hook: "Nuestras ideas, hechas realidad.",
    description: "Productos y proyectos que nacen dentro de CTRLHACK.",
    teaser: "Descubre los productos que creamos dentro de CtrlHack.",
    path: "/productos",
  },
];
