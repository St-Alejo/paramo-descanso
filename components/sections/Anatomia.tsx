import Image from "next/image";
import explotado from "@/public/img/render-explotado.jpg";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { AnatomiaEstatica } from "./AnatomiaEstatica";
import { AnatomiaEscena } from "./AnatomiaEscena";

/**
 * Anatomía del colchón. El HTML trae el respaldo (render + tarjetas en flujo);
 * en el cliente, si el equipo lo permite, se monta la escena 3D anclada y el respaldo se oculta.
 */
export function Anatomia({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="anatomia" data-tema-seccion="oscuro" data-testid="anatomia" className="anatomia oscuro grano relative">
      <div className="contenedor pb-4 pt-24 md:pt-32">
        <Etiqueta className="mb-6 text-bruma">{t.anatomia.etiqueta}</Etiqueta>
        <h2 className="t-h2" data-split="" aria-label={plano(t.anatomia.titulo)}>
          <Acento texto={t.anatomia.titulo} />
        </h2>
      </div>
      <AnatomiaEscena lang={lang} />
      <div className="anatomia-respaldo pb-24 md:pb-32" data-anatomia-estatica="">
        <AnatomiaEstatica
          lang={lang}
          imagen={
            <Image
              src={explotado}
              alt={t.anatomia.altEstatico}
              sizes="(min-width: 768px) 45vw, 100vw"
              quality={70}
              placeholder="blur"
              className="w-full rounded-[4px]"
              data-testid="anatomia-render"
            />
          }
        />
      </div>
    </section>
  );
}
