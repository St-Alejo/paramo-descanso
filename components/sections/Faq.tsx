import Link from "next/link";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { Acordeon } from "@/components/ui/Acordeon";

export function Faq({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="preguntas" data-testid="faq" className="relative bg-niebla py-24 md:py-36">
      <div className="contenedor grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Etiqueta className="secundario mb-6">{t.faq.etiqueta}</Etiqueta>
          <h2 className="t-h2" data-split="" aria-label={plano(t.faq.titulo)}>
            <Acento texto={t.faq.titulo} />
          </h2>
          <Link href={ruta(lang, "preguntas")} className="boton boton-borde mt-8">
            {t.faq.verTodas}
          </Link>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Acordeon items={t.faq.items} nombre="faq-inicio" />
        </div>
      </div>
    </section>
  );
}
