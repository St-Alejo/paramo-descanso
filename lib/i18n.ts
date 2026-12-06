import { es } from "@/messages/es";
import { en } from "@/messages/en";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export type Dict = typeof es;
const dicts: Record<Locale, Dict> = { es, en };
export const getDict = (l: Locale): Dict => dicts[l];

export const rutas = {
  inicio: { es: "", en: "" },
  coleccion: { es: "colchones", en: "mattresses" },
  materiales: { es: "materiales", en: "materials" },
  taller: { es: "taller", en: "workshop" },
  showroom: { es: "showroom", en: "showroom" },
  preguntas: { es: "preguntas", en: "faq" },
  garantia: { es: "garantia", en: "warranty" },
  privacidad: { es: "privacidad", en: "privacy" },
} as const;
export type RutaKey = keyof typeof rutas;

export function ruta(lang: Locale, key: RutaKey, slug?: string): string {
  const seg = rutas[key][lang];
  return `/${lang}${seg ? `/${seg}` : ""}${slug ? `/${slug}` : ""}`;
}

/** Devuelve la ruta equivalente en el otro idioma (conserva slug, query y hash). */
export function traducirRuta(pathname: string, to: Locale): string {
  const [path, ...restQ] = pathname.split(/(?=[?#])/);
  const parts = path.split("/").filter(Boolean);
  const from = parts[0] && isLocale(parts[0]) ? parts[0] : defaultLocale;
  const seg = parts[1];
  const slug = parts[2];
  let key: RutaKey = "inicio";
  if (seg) {
    // Acepta el segmento del idioma de origen o el físico en español (rewrites).
    const found = (Object.keys(rutas) as RutaKey[]).find(
      (k) => rutas[k][from] === seg || rutas[k].es === seg,
    );
    if (found) key = found;
  }
  return ruta(to, key, slug) + restQ.join("");
}

export const otroIdioma = (l: Locale): Locale => (l === "es" ? "en" : "es");

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://paramo-descanso.vercel.app").replace(/\/$/, "");
