import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { seoPlugin } from "./seo/plugin";

// El proyecto no usa src/: las capas (views/, components/, data/, styles/)
// viven en la raíz, tal como describe ESTRUCTURA.md. Vite lo soporta sin más
// que dejar index.html en la raíz apuntando a /main.tsx.
export default defineConfig({
  // seoPlugin: HTML por ruta con su cabecera SEO, sitemap.xml, robots.txt y 404.html (ver seo/).
  plugins: [react(), seoPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
});
