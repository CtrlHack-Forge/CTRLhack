// Verifica la salida SEO de dist/ (correr después de `npm run build`):
// cabeceras por ruta, JSON-LD, sitemap, robots, 404 y vercel.json.
// Luego levanta un servidor local que aplica las reglas de vercel.json y
// comprueba los códigos HTTP. Uso: npm run check:seo
import { readFileSync, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { join, extname } from "node:path";

const DIST = "dist";
const BASE = (process.env.SITE_URL || "https://ctrlhack-lac.vercel.app").replace(/\/+$/, "");
const ROUTES = ["/", "/servicios", "/servicios/web", "/servicios/apps", "/servicios/sistemas", "/productos", "/portafolio"];
const SOCIAL_HOSTS = ["instagram.com", "facebook.com", "tiktok.com", "youtube.com", "x.com"];

let fails = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? "  ✓" : "  ✗"} ${msg}`);
  if (!cond) fails++;
};
const fileFor = (p) => join(DIST, p === "/" ? "index.html" : `${p.slice(1)}/index.html`);
const urlFor = (p) => (p === "/" ? `${BASE}/` : `${BASE}${p}`);
const count = (s, re) => (s.match(re) || []).length;
const attr = (s, re) => (s.match(re) || [])[1];
const unesc = (s) => s?.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const body = (s) => s.slice(s.indexOf("</head>"));
const assets = (s) => (s.match(/\/assets\/[\w.-]+\.(js|css)/g) || []).sort().join(",");

const home = readFileSync(fileFor("/"), "utf8");
const titles = new Set();
const descriptions = new Set();

for (const p of ROUTES) {
  console.log(`\n${p}`);
  const f = fileFor(p);
  ok(existsSync(f), `existe ${f}`);
  if (!existsSync(f)) continue;
  const h = readFileSync(f, "utf8");
  const title = unesc(attr(h, /<title>([^<]*)<\/title>/));
  const desc = unesc(attr(h, /<meta name="description" content="([^"]*)"/));
  ok(count(h, /<title>/g) === 1 && title, `un <title>: "${title}" (${title?.length} car.)`);
  ok(title.length <= 60 && /CtrlHack/.test(title), "título ≤ 60 caracteres y con la marca");
  ok(count(h, /name="description"/g) === 1 && desc.length >= 70 && desc.length <= 160, `una descripción de ${desc?.length} caracteres (70–160)`);
  titles.add(title);
  descriptions.add(desc);
  ok(attr(h, /<link rel="canonical" href="([^"]*)"/) === urlFor(p) && count(h, /rel="canonical"/g) === 1, `canonical = ${urlFor(p)}`);
  ok(attr(h, /property="og:url" content="([^"]*)"/) === urlFor(p), "og:url coincide con canonical");
  ok(unesc(attr(h, /property="og:title" content="([^"]*)"/)) === title, "og:title = title");
  ok(/name="robots" content="index, follow/.test(h), "robots: index, follow");
  ok(/property="og:image" content="https:\/\/[^"]+\/icon-512\.png"/.test(h) && /name="twitter:card" content="summary"/.test(h), "og:image absoluta y Twitter Card");
  const me = [...h.matchAll(/<link rel="me" href="([^"]+)"/g)].map((m) => m[1]);
  ok(me.length === 5 && SOCIAL_HOSTS.every((d) => me.some((u) => u.includes(d))), "5 redes como <link rel=\"me\">");
  const ldRaw = attr(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let ld;
  try {
    ld = JSON.parse(ldRaw);
  } catch {
    ld = null;
  }
  ok(ld && ld["@context"] === "https://schema.org", "JSON-LD válido");
  if (ld) {
    const g = ld["@graph"];
    const org = g.find((n) => n["@type"] === "Organization");
    ok(org?.name === "CtrlHack" && org.address?.addressCountry === "BO" && org.address?.addressLocality === "La Paz", "Organization: CtrlHack, La Paz, BO");
    ok(org?.sameAs?.length === 5 && SOCIAL_HOSTS.every((d) => org.sameAs.some((u) => new URL(u).hostname.endsWith(d))), "Organization.sameAs con las 5 redes");
    ok(org?.logo?.url === `${BASE}/icon-512.png`, "Organization.logo absoluto");
    ok(g.some((n) => n["@type"] === "WebSite" && n.name === "CtrlHack"), "WebSite con nombre CtrlHack");
    const page = g.find((n) => n["@type"] === "WebPage");
    ok(page?.url === urlFor(p) && page.name === title, "WebPage de esta URL");
    if (p.startsWith("/servicios/")) ok(g.some((n) => n["@type"] === "Service" && n.provider?.["@id"]), "Service con proveedor");
  }
  // El contenido no cambia: mismo <body> y mismo bundle que la portada.
  ok(body(h) === body(home) && assets(h) === assets(home) && assets(h).length > 0, "mismo <body> y mismos JS/CSS que la portada");
}

console.log("\nTítulos y descripciones");
ok(titles.size === ROUTES.length, "títulos únicos");
ok(descriptions.size === ROUTES.length, "descripciones únicas");

console.log("\n404.html");
const nf = readFileSync(join(DIST, "404.html"), "utf8");
ok(/name="robots" content="noindex/.test(nf) && !/rel="canonical"/.test(nf), "noindex y sin canonical");
ok(body(nf) === body(home), "carga la misma app (muestra la vista 404 de React)");

console.log("\nsitemap.xml");
const sm = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok(sm.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && sm.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), "cabecera y namespace correctos");
ok(locs.length === ROUTES.length && ROUTES.every((p) => locs.includes(urlFor(p))), `${locs.length} URL, todas canónicas`);
ok(count(sm, /<url>/g) === count(sm, /<\/url>/g), "etiquetas balanceadas");

console.log("\nrobots.txt");
const rb = readFileSync(join(DIST, "robots.txt"), "utf8");
ok(/^User-agent: \*$/m.test(rb) && /^Allow: \/$/m.test(rb) && !/^Disallow: \/$/m.test(rb), "permite rastrear todo");
ok(rb.includes(`Sitemap: ${BASE}/sitemap.xml`), "declara el sitemap");

console.log("\nvercel.json");
const vc = JSON.parse(readFileSync("vercel.json", "utf8"));
for (const p of ROUTES.filter((r) => r !== "/")) {
  const rw = vc.rewrites?.find((r) => r.source === p);
  ok(rw && existsSync(join(DIST, rw.destination)), `rewrite ${p} → ${rw?.destination}`);
}
ok(existsSync(join(DIST, "googlea6133593c061a1fd.html")), "se conserva el archivo de verificación de Search Console");

// ---- Servidor local con las reglas de vercel.json -------------------------
// Orden de Vercel: redirects → trailingSlash → archivo exacto → rewrites → 404.html.
const TYPES = { ".html": "text/html; charset=utf-8", ".xml": "application/xml", ".txt": "text/plain", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp" };
const isFile = (p) => existsSync(p) && statSync(p).isFile();
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const red = vc.redirects?.find((r) => r.source === path);
  if (red) return res.writeHead(red.permanent ? 308 : 307, { Location: red.destination }).end();
  if (vc.trailingSlash === false && path.length > 1 && path.endsWith("/")) return res.writeHead(308, { Location: path.slice(0, -1) }).end();
  let file = join(DIST, path);
  if (!isFile(file)) {
    const rw = vc.rewrites?.find((r) => r.source === path);
    file = rw ? join(DIST, rw.destination) : null;
  }
  if (path === "/") file = join(DIST, "index.html");
  if (file && isFile(file)) return res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" }).end(readFileSync(file));
  res.writeHead(404, { "Content-Type": TYPES[".html"] }).end(readFileSync(join(DIST, "404.html")));
});

await new Promise((r) => server.listen(Number(process.env.SEO_SERVE) || 0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;
console.log(`\nHTTP (simulación de Vercel en ${origin})`);
const expect = [
  ...ROUTES.map((p) => [p, 200]),
  ["/sitemap.xml", 200], ["/robots.txt", 200], ["/googlea6133593c061a1fd.html", 200], ["/icon-512.png", 200],
  ["/contacto", 308, "/#contacto"], ["/servicios/", 308, "/servicios"], ["/no-existe", 404],
];
for (const [p, code, loc] of expect) {
  const r = await fetch(origin + p, { redirect: "manual" });
  const got = r.headers.get("location");
  const html = r.headers.get("content-type")?.startsWith("text/html") ? await r.text() : "";
  const extra = code === 200 && html ? ` · ${attr(html, /<title>([^<]*)<\/title>/)}` : "";
  ok(r.status === code && (!loc || got === loc), `${p} → ${r.status}${got ? ` ${got}` : ""}${extra}`);
}
if (process.env.SEO_SERVE) {
  // Deja el servidor abierto para check-seo-render.mjs (Ctrl+C para cerrar).
  console.log(`\nServidor abierto en ${origin} (SEO_SERVE)`);
  if (fails) process.exit(1);
} else {
  server.close();
}

console.log(fails ? `\n✗ ${fails} comprobaciones fallidas` : "\n✓ Todo correcto");
if (!process.env.SEO_SERVE) process.exit(fails ? 1 : 0);
