import Image, { type StaticImageData } from "next/image";
import funda from "@/public/img/v2/capa-1-funda.webp";
import coco from "@/public/img/v2/capa-2-coco.webp";
import lana from "@/public/img/v2/capa-3-lana.webp";
import latex from "@/public/img/v2/capa-4-latex.webp";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";

const capas: StaticImageData[] = [funda, coco, lana, latex];

/**
 * La firma de la portada: el colchón que se desarma en sus cuatro capas y se vuelve a armar.
 * Las cuatro imágenes comparten lienzo y ya están alineadas en su posición separada: sin JS o con
 * reduced-motion se ve así, con la lista al lado. Con movimiento, escenas.ts las junta y las separa.
 */
export function Capas({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="capas" data-testid="capas" className="capas relative bg-lana">
      <div className="capas-recorrido" data-capas-recorrido="">
        <div className="capas-escenario contenedor" data-capas-escenario="">
          <div className="capas-texto">
            <h2 className="t-h2 max-w-[14ch]" data-split="" aria-label={plano(t.capas.titulo)}>
              <Acento texto={t.capas.titulo} />
            </h2>
            <p className="t-lead secundario mt-6 max-w-[36ch]" data-reveal="">
              {t.capas.texto}
            </p>
            <ol className="capas-lista" data-testid="capas-lista">
              {t.capas.items.map((c, i) => (
                <li key={c.nombre} className="capas-item" data-capa-item={i} data-activa="false">
                  <span className="capas-num t-cifra" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="capas-nombre">{c.nombre}</h3>
                    <p className="capas-frase secundario">
                      <span>{c.texto}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="capas-objeto" role="img" aria-label={t.capas.alt} data-capas-objeto="">
            {capas.map((src, i) => (
              <Image
                key={src.src}
                src={src}
                alt=""
                sizes="(min-width: 1024px) 58vw, 100vw"
                quality={70}
                className="capas-capa"
                data-capa={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
