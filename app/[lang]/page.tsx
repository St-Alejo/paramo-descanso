import type { Metadata } from "next";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { Acento } from "@/components/ui/Acento";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? metaPagina(lang, "inicio") : {};
}

export default async function Inicio({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const t = getDict(lang);
  return (
    <section className="contenedor flex min-h-svh flex-col justify-end pb-16 pt-32">
      <p className="t-etiqueta secundario mb-6">{t.hero.etiqueta}</p>
      <h1 className="t-display max-w-[12ch]">
        <Acento texto={t.hero.titulo} />
      </h1>
      <p className="t-lead secundario mt-8 max-w-[44ch]">{t.hero.texto}</p>
    </section>
  );
}
