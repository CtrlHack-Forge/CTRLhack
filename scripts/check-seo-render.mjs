// Comprueba en un navegador real que, después de ejecutar React, la cabecera
// sigue siendo la que envió el servidor (título, descripción, canonical, og:url).
// Uso: node scripts/check-seo-render.mjs <url-base> [query extra, p. ej. token de acceso]
//   npm run preview -- --port 4173 & node scripts/check-seo-render.mjs http://localhost:4173
import { chromium } from "playwright-core";

const base = (process.argv[2] || "http://localhost:4173").replace(/\/+$/, "");
const query = process.argv[3] ? `?${process.argv[3].replace(/^\?/, "")}` : "";
const ROUTES = ["/", "/servicios", "/servicios/web", "/servicios/apps", "/servicios/sistemas", "/productos", "/portafolio"];

let fails = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? "  ✓" : "  ✗"} ${msg}`);
  if (!cond) fails++;
};

const head = () => ({
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.getAttribute("content"),
  canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
  ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute("content"),
  ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
  ld: document.querySelectorAll('script[type="application/ld+json"]').length,
  h1: document.querySelector("h1")?.textContent?.trim().replace(/\s+/g, " "),
});

const browser = await chromium.launch();
// Viewport de escritorio y sin reduced-motion: el caso más exigente (intro + 3D).
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

const expected = {};
for (const p of ROUTES) {
  // Lo que manda el servidor, antes de JavaScript.
  const res = await page.request.get(base + p + query);
  const raw = await res.text();
  const pick = (re) => (raw.match(re) || [])[1]?.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const server = {
    title: pick(/<title>([^<]*)<\/title>/),
    description: pick(/<meta name="description" content="([^"]*)"/),
    canonical: pick(/<link rel="canonical" href="([^"]*)"/),
  };
  expected[p] = server;

  await page.goto(base + p + query, { waitUntil: "networkidle" });
  // La intro de la portada dura ~4 s: se espera a que React monte la vista.
  await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const after = await page.evaluate(head);
  console.log(`\n${p}  (HTTP ${res.status()})`);
  ok(res.status() === 200, "responde 200");
  ok(after.title === server.title, `título tras React: "${after.title}"`);
  ok(after.description === server.description, "descripción tras React = la del servidor");
  ok(after.canonical === server.canonical && after.ogUrl === server.canonical, `canonical y og:url: ${after.canonical}`);
  ok(after.ogTitle === server.title && after.ld === 1, "og:title coherente y un bloque JSON-LD");
  ok(Boolean(after.h1), `h1 renderizado: "${after.h1?.slice(0, 60)}"`);
}

// Navegación interna (sin recargar): la cabecera debe seguir a la ruta nueva.
console.log("\nNavegación dentro de la SPA: / → /portafolio");
await page.goto(base + "/" + query, { waitUntil: "networkidle" });
await page.waitForSelector('a[href="/portafolio"]', { timeout: 20000 });
await page.click('a[href="/portafolio"]');
await page.waitForURL(/\/portafolio/, { timeout: 10000 });
await page.waitForTimeout(1500);
const nav = await page.evaluate(head);
ok(nav.title === expected["/portafolio"].title, `título: "${nav.title}"`);
ok(nav.canonical === expected["/portafolio"].canonical && nav.ogUrl === nav.canonical, `canonical: ${nav.canonical}`);

console.log("\nRuta inexistente");
const nf = await page.goto(base + "/no-existe" + query, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const nfHead = await page.evaluate(() => ({
  robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
  canonical: document.querySelector('link[rel="canonical"]'),
  text: document.body.innerText.includes("404"),
}));
ok(nf.status() === 404, `/no-existe → ${nf.status()}`);
ok(nfHead.robots?.startsWith("noindex") && !nfHead.canonical && nfHead.text, "noindex, sin canonical y muestra la vista 404");

ok(errors.length === 0, `sin errores de JavaScript${errors.length ? `: ${errors.join(" | ")}` : ""}`);
await browser.close();
console.log(fails ? `\n✗ ${fails} comprobaciones fallidas` : "\n✓ Todo correcto");
process.exit(fails ? 1 : 0);
