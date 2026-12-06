import type { MetadataRoute } from "next";
import { SITE_URL, ruta, rutas, type RutaKey } from "@/lib/i18n";
import { modelos } from "@/lib/productos";

const PRIORIDAD: Partial<Record<RutaKey, number>> = { inicio: 1, coleccion: 0.9, showroom: 0.8, materiales: 0.7, taller: 0.7 };

/** Una entrada por página en español con su alternativa en inglés (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const entrada = (key: RutaKey, slug?: string, prioridad = 0.5): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${ruta("es", key, slug)}`,
    changeFrequency: "monthly",
    priority: prioridad,
    alternates: {
      languages: {
        es: `${SITE_URL}${ruta("es", key, slug)}`,
        en: `${SITE_URL}${ruta("en", key, slug)}`,
      },
    },
  });
  const paginas = (Object.keys(rutas) as RutaKey[]).map((k) => entrada(k, undefined, PRIORIDAD[k] ?? 0.4));
  const fichas = modelos.map((m) => entrada("coleccion", m.slug, 0.8));
  return [...paginas, ...fichas];
}
