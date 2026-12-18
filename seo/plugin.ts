// Plugin de Vite que da a cada ruta pública su propio HTML con la cabecera SEO
// (title, description, canonical, Open Graph, Twitter y JSON-LD), y genera
// sitemap.xml, robots.txt y 404.html. No toca React: el contenido sigue siendo
// el mismo index.html con el mismo bundle; solo cambia el <head> de cada copia.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { BRAND, DEFAULT_SITE_URL, NOT_FOUND, ROUTES, SAME_AS, type SeoRoute } from "./site";

const START = "<!-- seo:start -->";
const END = "<!-- seo:end -->";

export function siteUrl(): string {
  return (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const abs = (base: string, path: string) => (path === "/" ? `${base}/` : `${base}${path}`);

/** Grafo JSON-LD: la empresa, el sitio y la página actual. */
export function jsonLd(base: string, route: SeoRoute | null) {
  const org = `${base}/#organization`;
  const website = `${base}/#website`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": org,
      name: BRAND.name,
      alternateName: [...BRAND.alternateNames],
      url: `${base}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${base}/#logo`,
        url: `${base}${BRAND.logo.path}`,
        width: BRAND.logo.width,
        height: BRAND.logo.height,
        caption: BRAND.name,
      },
      image: { "@id": `${base}/#logo` },
      description: BRAND.description,
      slogan: "¿Tienes una idea? Hagámosla realidad.",
      address: {
        "@type": "PostalAddress",
        addressLocality: BRAND.locality,
        addressCountry: BRAND.country,
      },
      areaServed: { "@type": "Country", name: BRAND.countryName },
      knowsAbout: ["Desarrollo de software", "Desarrollo web", "Aplicaciones móviles", "Sistemas a medida", "Arquitectura de software"],
      knowsLanguage: BRAND.language,
      sameAs: SAME_AS,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de desarrollo de software",
        itemListElement: ROUTES.filter((r) => r.service).map((r) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: r.service, url: abs(base, r.path), areaServed: { "@type": "Country", name: BRAND.countryName } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": website,
      url: `${base}/`,
      name: BRAND.name,
      alternateName: [...BRAND.alternateNames],
      description: BRAND.description,
      inLanguage: BRAND.language,
      publisher: { "@id": org },
    },
  ];
  if (route) {
    const url = abs(base, route.path);
    graph.push({
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      inLanguage: BRAND.language,
      isPartOf: { "@id": website },
      about: { "@id": org },
      primaryImageOfPage: { "@id": `${base}/#logo` },
    });
    if (route.service) {
      graph.push({
        "@type": "Service",
        "@id": `${url}#service`,
        name: route.service,
        serviceType: route.service,
        description: route.description,
        url,
        provider: { "@id": org },
        areaServed: { "@type": "Country", name: BRAND.countryName },
      });
    }
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Bloque de etiquetas que va antes de </head>, entre marcadores. */
export function headBlock(base: string, route: SeoRoute | null): string {
  const title = route?.title ?? NOT_FOUND.title;
  const description = route?.description ?? NOT_FOUND.description;
  const image = `${base}${BRAND.logo.path}`;
  const lines: string[] = [];
  if (route) {
    const url = abs(base, route.path);
    lines.push(
      `<link rel="canonical" href="${esc(url)}" />`,
      `<meta name="robots" content="index, follow, max-image-preview:large" />`,
      `<meta property="og:url" content="${esc(url)}" />`,
    );
  } else {
    lines.push(`<meta name="robots" content="noindex, follow" />`);
  }
  lines.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(BRAND.name)}" />`,
    `<meta property="og:locale" content="${BRAND.locale}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="${BRAND.logo.width}" />`,
    `<meta property="og:image:height" content="${BRAND.logo.height}" />`,
    `<meta property="og:image:alt" content="${esc(BRAND.logo.alt)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:site" content="${BRAND.twitter}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ...SAME_AS.map((u) => `<link rel="me" href="${esc(u)}" />`),
  );
  // "<" escapado para que ningún texto pueda cerrar el <script>.
  const ld = JSON.stringify(jsonLd(base, route)).replace(/</g, "\\u003c");
  lines.push(`<script type="application/ld+json">${ld}</script>`);
  return `${START}\n    ${lines.join("\n    ")}\n    ${END}`;
}

/** Aplica título, descripción y bloque SEO de una ruta a una copia del HTML. */
export function renderHead(html: string, base: string, route: SeoRoute | null): string {
  const title = route?.title ?? NOT_FOUND.title;
  const description = route?.description ?? NOT_FOUND.description;
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/,
    `<meta name="description" content="${esc(description)}" />`,
  );
  const block = headBlock(base, route);
  const s = out.indexOf(START);
  const e = out.indexOf(END);
  out = s >= 0 && e > s ? out.slice(0, s) + block + out.slice(e + END.length) : out.replace("</head>", `    ${block}\n  </head>`);
  if (!out.includes(`<title>${esc(title)}</title>`)) throw new Error(`[seo] no se pudo fijar el <title> de ${route?.path ?? "404"}`);
  return out;
}

export function sitemapXml(base: string): string {
  const urls = ROUTES.map(
    (r) => `  <url>\n    <loc>${esc(abs(base, r.path))}</loc>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(base: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

/** Ruta → archivo en dist/: "/" → index.html, "/servicios/web" → servicios/web/index.html. */
export const fileFor = (path: string) => (path === "/" ? "index.html" : join(path.slice(1), "index.html"));

export function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  const home = ROUTES.find((r) => r.path === "/")!;
  return {
    name: "ctrlhack-seo",
    configResolved(c) {
      config = c;
    },
    // Portada (y servidor de desarrollo): cabecera de "/".
    transformIndexHtml(html) {
      return renderHead(html, siteUrl(), home);
    },
    // Tras escribir dist/: una copia de index.html por ruta, más 404, sitemap y robots.
    closeBundle() {
      if (config.command !== "build") return;
      const out = resolve(config.root, config.build.outDir);
      const indexPath = join(out, "index.html");
      if (!existsSync(indexPath)) return; // build fallido: nada que hacer
      const base = siteUrl();
      const template = readFileSync(indexPath, "utf8");
      for (const route of ROUTES) {
        const file = join(out, fileFor(route.path));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, renderHead(template, base, route));
      }
      writeFileSync(join(out, "404.html"), renderHead(template, base, null));
      writeFileSync(join(out, "sitemap.xml"), sitemapXml(base));
      writeFileSync(join(out, "robots.txt"), robotsTxt(base));
      config.logger.info(`[seo] ${ROUTES.length} rutas + 404.html, sitemap.xml y robots.txt para ${base}`);
    },
  };
}
