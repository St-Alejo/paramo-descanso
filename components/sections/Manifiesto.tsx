import Image from "next/image";
import foto from "@/public/img/manifiesto-frailejones.jpg";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { Emblema } from "@/components/ui/Emblema";

/** Manifiesto: en escritorio la imagen crece hasta pantalla completa (Flip + pin, F3). */
export function Manifiesto({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="manifiesto" data-testid="manifiesto" className="manifiesto grano relative overflow-hidden bg-niebla">
      <div className="manifiesto-pin relative flex min-h-[100svh] flex-col justify-center py-24">
        <div className="contenedor relative z-10 grid gap-10 md:grid-cols-12 md:items-center">
          <div className="manifiesto-texto md:col-span-4 md:col-start-1" data-manifiesto-texto="">
            <Etiqueta className="secundario mb-6">{t.manifiesto.etiqueta}</Etiqueta>
            <h2 className="t-h2" data-split="" aria-label={plano(t.manifiesto.titulo)}>
              <Acento texto={t.manifiesto.titulo} />
            </h2>
          </div>
          <div className="manifiesto-origen relative aspect-[4/5] w-full md:col-span-4 md:col-start-5" data-flip-origen="">
            <div className="manifiesto-imagen absolute inset-0 overflow-hidden rounded-[4px]" data-flip-imagen="" data-testid="manifiesto-imagen">
              <Image
                src={foto}
                alt={t.manifiesto.alt}
                sizes="(min-width: 1024px) 100vw, 100vw"
                quality={70}
                placeholder="blur"
                className="size-full object-cover"
                data-parallax-movil=""
              />
            </div>
          </div>
          <div className="manifiesto-texto md:col-span-3 md:col-start-10" data-manifiesto-texto="">
            <Emblema className="mb-6 w-10 text-ocre" />
            <p className="t-lead secundario" data-split-palabras="">
              {t.manifiesto.texto}
            </p>
          </div>
        </div>
        <div className="manifiesto-destino pointer-events-none absolute inset-0" data-flip-destino="" aria-hidden="true" />
      </div>
    </section>
  );
}
