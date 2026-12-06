import Image, { type StaticImageData } from "next/image";
import esquila from "@/public/img/oficio-esquila.jpg";
import cardado from "@/public/img/oficio-cardado.jpg";
import capitone from "@/public/img/oficio-capitone.jpg";
import reposo from "@/public/img/oficio-reposo.jpg";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";

const fotos: StaticImageData[] = [esquila, cardado, capitone, reposo];

/** Línea recta (reposo) y curva de nivel (activa) con el mismo número de comandos. */
export const MARCADOR_RECTO = "M0,8 C10,8 20,8 30,8 C40,8 50,8 60,8 C70,8 80,8 90,8";
export const MARCADOR_CURVA = "M0,8 C10,1 20,1 30,6 C40,11 50,15 60,9 C70,3 80,3 90,8";

/**
 * El oficio en cuatro tiempos. Sin JS o con reduced-motion: cuatro bloques en flujo.
 * Con movimiento (F3): tramo anclado de 400vh con barridos de máscara.
 */
export function Oficio({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="oficio" data-tema-seccion="oscuro" data-testid="oficio" className="oficio oscuro relative">
      <div className="contenedor pb-12 pt-24 md:pt-32">
        <Etiqueta className="mb-6 text-bruma">{t.oficio.etiqueta}</Etiqueta>
        <h2 className="t-h2 max-w-[16ch]" data-split="" aria-label={plano(t.oficio.titulo)}>
          <Acento texto={t.oficio.titulo} />
        </h2>
      </div>

      <div className="oficio-recorrido" data-oficio-recorrido="">
        <div className="oficio-sticky" data-oficio-sticky="" data-etapa="1" data-testid="oficio-sticky">
          <ol className="oficio-etapas">
            {t.oficio.etapas.map((e, i) => (
              <li key={e.nombre} className="oficio-etapa" data-etapa-i={i + 1}>
                <div className="oficio-fondo" data-oficio-fondo="">
                  <Image
                    src={fotos[i]}
                    alt={e.alt}
                    sizes="100vw"
                    quality={65}
                    placeholder="blur"
                    className="size-full object-cover"
                  />
                  <div aria-hidden="true" className="oficio-velo" />
                </div>
                <div className="oficio-texto" data-oficio-texto="">
                  <span className="t-etiqueta text-frailejon">
                    {String(i + 1).padStart(2, "0")} / 04
                  </span>
                  <h3 className="t-h2 mt-4">{e.nombre}</h3>
                  <p className="t-lead mt-5 max-w-[34ch] text-niebla/85">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <ol className="oficio-marcadores" aria-hidden="true">
            {t.oficio.etapas.map((e, i) => (
              <li key={e.nombre} className="oficio-marcador" data-marcador-i={i + 1}>
                <span className="t-etiqueta">{e.nombre}</span>
                <svg viewBox="0 0 90 16" className="h-4 w-[5.5rem]" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d={i === 0 ? MARCADOR_CURVA : MARCADOR_RECTO} data-marcador-path="" />
                </svg>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
