import type { Metadata } from "next";
import { SITE_URL, getDict, ruta, type Locale, type RutaKey } from "./i18n";

/** Metadatos por página con canonical y hreflang ES/EN. */
export function metaPagina(
  lang: Locale,
  key: RutaKey,
  opts: { titulo?: string; descripcion?: string; slug?: string; imagen?: string } = {},
): Metadata {
  const t = getDict(lang);
  const titulo = opts.titulo;
  const descripcion = opts.descripcion ?? t.meta.descripcion;
  const url = ruta(lang, key, opts.slug);
  const imagen = opts.imagen ?? `/og/og-${lang}.jpg`;
  const tituloCompleto = titulo ? `${titulo} · Páramo` : t.meta.sitio;
  return {
    title: titulo ? `${titulo} · Páramo` : { absolute: t.meta.sitio },
    description: descripcion,
    alternates: {
      canonical: url,
      languages: {
        es: ruta("es", key, opts.slug),
        en: ruta("en", key, opts.slug),
        "x-default": ruta("es", key, opts.slug),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Páramo",
      locale: lang === "es" ? "es_CO" : "en_US",
      url: `${SITE_URL}${url}`,
      title: tituloCompleto,
      description: descripcion,
      images: [{ url: imagen, width: 1200, height: 630, alt: t.meta.sitio }],
    },
    twitter: { card: "summary_large_image", title: tituloCompleto, description: descripcion, images: [imagen] },
  };
}
