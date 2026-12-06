import Image from "next/image";
import paramo from "@/public/img/v2/paramo-dorado.webp";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";

/**
 * De dónde viene la lana. Sin JS: texto y el páramo a todo lo ancho. En pantallas anchas con
 * movimiento, la sección se fija y la foto pasa de tarjeta junto al texto a ocupar la pantalla (Flip).
 */
export function Origen({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="origen" data-testid="origen" className="origen relative bg-niebla">
      <div className="origen-recorrido" data-origen-recorrido="">
        <div className="origen-escena" data-origen-escena="">
          <div className="contenedor origen-rejilla">
            <div className="origen-texto" data-origen-texto="">
              <h2 className="t-h2" data-split="" aria-label={plano(t.origen.titulo)}>
                <Acento texto={t.origen.titulo} />
              </h2>
              <p className="t-lead mt-8 max-w-[44ch]" data-reveal="">
                {t.origen.texto}
              </p>
              <p className="mt-6 max-w-[44ch] font-semibold" data-reveal="">
                {t.origen.dato}
              </p>
            </div>
            <figure className="origen-foto relative overflow-hidden" data-origen-foto="" data-revelar-clip="">
              <Image
                src={paramo}
                alt={t.origen.alt}
                sizes="(max-width: 639px) 175vw, 100vw"
                quality={68}
                placeholder="blur"
                className="size-full object-cover object-[30%_50%]"
              />
            </figure>
          </div>
          {/* Caja de destino del Flip: la pantalla entera. */}
          <div aria-hidden="true" className="origen-destino" data-origen-destino="" />
        </div>
      </div>
    </section>
  );
}
