import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { Hero } from "@/components/sections/Hero";
import { Origen } from "@/components/sections/Origen";
import { Pelicula } from "@/components/sections/Pelicula";
import { Oficio } from "@/components/sections/Oficio";
import { Coleccion } from "@/components/sections/Coleccion";
import { ConfiguradorBreve } from "@/components/sections/ConfiguradorBreve";
import { Voces } from "@/components/sections/Voces";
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
      <Origen lang={lang} />
      <Pelicula lang={lang} />
      <Oficio lang={lang} />
      <Coleccion lang={lang} />
      <ConfiguradorBreve lang={lang} />
      <Voces lang={lang} />
      <Showroom lang={lang} />
      <Faq lang={lang} />
    </>
  );
}
