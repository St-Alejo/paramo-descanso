import Image, { type StaticImageData } from "next/image";
import esquila from "@/public/img/v2/oficio-esquila.webp";
import cardado from "@/public/img/v2/lana.webp";
import capitone from "@/public/img/v2/taller-manos.webp";
import reposo from "@/public/img/v2/oficio-reposo.webp";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { LINEA } from "@/lib/formas";

const fotos: StaticImageData[] = [esquila, cardado, capitone, reposo];

/**
 * El oficio en cuatro paneles a pantalla completa, uno tras otro y sin pin: igual sin JS y con
 * reduced-motion. El verbo grande es lo que se lee al pasar.
 */
export function Oficio({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="oficio" data-tema-seccion="oscuro" data-testid="oficio" className="oficio oscuro relative">
      <div className="contenedor pb-16 pt-24 md:pb-20 md:pt-32">
        <h2 className="t-h2 max-w-[16ch]" data-split="" aria-label={plano(t.oficio.titulo)}>
          <Acento texto={t.oficio.titulo} />
        </h2>
      </div>
      <div className="oficio-recorrido" data-oficio-recorrido="">
      <div className="oficio-escena" data-oficio-escena="">
      <ol className="oficio-paneles">
        {t.oficio.etapas.map((e, i) => (
          <li key={e.nombre} className="oficio-panel" data-etapa-i={i + 1}>
            <Image
              src={fotos[i]}
              alt={e.alt}
              sizes="(max-aspect-ratio: 4/5) 80vh, 100vw"
              quality={66}
              placeholder="blur"
              className="oficio-foto"
            />
            <div aria-hidden="true" className="oficio-velo" />
            <div className="oficio-texto contenedor">
              <h3 className="oficio-verbo">{e.nombre}</h3>
              <p className="t-lead max-w-[34ch] text-niebla">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      {/* Índice lateral: solo con las etapas fijadas; la línea del tiempo activo se vuelve onda. */}
      <ol className="oficio-indice" aria-hidden="true" data-oficio-indice="">
        {t.oficio.etapas.map((e, i) => (
          <li key={e.nombre} className="oficio-marca" data-marca={i}>
            <span className="oficio-marca-num">{String(i + 1).padStart(2, "0")}</span>
            <svg viewBox="0 0 60 12" className="oficio-onda" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d={LINEA} data-onda="" />
            </svg>
            <span>{e.nombre}</span>
          </li>
        ))}
      </ol>
      </div>
      </div>
    </section>
  );
}
