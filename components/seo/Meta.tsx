import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ROUTES } from "../../seo/site";

// Mantiene la cabecera del documento en sintonía con seo/site.ts, la misma
// fuente que usa el build (seo/plugin.ts) para generar el HTML de cada ruta.
// Así React no reemplaza los metadatos del servidor por otros distintos.
//
// - Ruta pública conocida: título y descripción salen de seo/site.ts, y
//   canonical, og:* y twitter:* se ajustan a esa URL (útil tras navegar dentro
//   de la SPA, donde el HTML inicial era el de otra ruta).
// - Cualquier otra ruta (p. ej. la vista 404): se usan las props de la vista.
interface MetaProps {
  title: string;
  description?: string;
}

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

function setAttr(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function Meta({ title, description }: MetaProps) {
  const { pathname } = useLocation();
  const route = ROUTES.find((r) => r.path === normalize(pathname));
  const finalTitle = route?.title ?? title;
  const finalDescription = route?.description ?? description;

  useEffect(() => {
    document.title = finalTitle;
    setAttr('meta[property="og:title"]', "content", finalTitle);
    setAttr('meta[name="twitter:title"]', "content", finalTitle);

    if (finalDescription) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = finalDescription;
      setAttr('meta[property="og:description"]', "content", finalDescription);
      setAttr('meta[name="twitter:description"]', "content", finalDescription);
    }

    if (route) {
      // El canonical del HTML inicial ya trae el dominio público: se conserva
      // el origen y solo se cambia la ruta.
      const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonical) {
        const url = new URL(route.path, canonical.href).href;
        canonical.href = url;
        setAttr('meta[property="og:url"]', "content", url);
      }
    }
  }, [finalTitle, finalDescription, route]);

  return null;
}
