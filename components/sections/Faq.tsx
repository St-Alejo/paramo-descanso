import Link from "next/link";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Acordeon } from "@/components/ui/Acordeon";

export function Faq({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="preguntas" data-testid="faq" className="relative bg-niebla py-24 md:py-32">
      <div className="contenedor grid gap-10 md:grid-cols-12 md:gap-y-14">
        <h2 className="t-h2 md:col-span-8" data-split="" aria-label={plano(t.faq.titulo)}>
          <Acento texto={t.faq.titulo} />
        </h2>
        <div className="md:col-span-8 md:col-start-5">
          <Acordeon items={t.faq.items} nombre="faq-inicio" />
          <Link href={ruta(lang, "preguntas")} className="enlace mt-8 inline-flex min-h-12 items-center font-semibold">
            {t.faq.verTodas} →
          </Link>
        </div>
      </div>
    </section>
  );
}
