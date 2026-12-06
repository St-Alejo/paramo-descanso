import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { Hero } from "@/components/sections/Hero";
import { Manifiesto } from "@/components/sections/Manifiesto";
import { Oficio } from "@/components/sections/Oficio";
import { Voces } from "@/components/sections/Voces";
import { Editorial } from "@/components/sections/Editorial";
import { Anatomia } from "@/components/sections/Anatomia";
import { Coleccion } from "@/components/sections/Coleccion";
import { ConfiguradorBreve } from "@/components/sections/ConfiguradorBreve";
import { Showroom } from "@/components/sections/Showroom";
import { Faq } from "@/components/sections/Faq";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? metaPagina(lang, "inicio") : {};
}

export default async function Inicio({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  return (
    <>
      <Hero lang={lang} />
      <Manifiesto lang={lang} />
      <Oficio lang={lang} />
      <Voces lang={lang} />
      <Editorial lang={lang} />
      <Anatomia lang={lang} />
      <Coleccion lang={lang} />
      <ConfiguradorBreve lang={lang} />
      <Showroom lang={lang} />
      <Faq lang={lang} />
    </>
  );
}
