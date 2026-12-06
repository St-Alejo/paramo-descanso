import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";

export async function leerLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
