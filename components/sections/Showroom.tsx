import Image from "next/image";
import Link from "next/link";
import foto from "@/public/img/editorial-cuarto.jpg";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { MAPA } from "@/lib/whatsapp";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { CurvasNivel } from "@/components/ui/CurvasNivel";

export function Showroom({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="showroom" data-testid="showroom" className="showroom relative overflow-hidden bg-lana py-24 md:py-36">
      <CurvasNivel className="absolute inset-0 size-full text-turba/10" />
      <div className="contenedor relative grid gap-12 md:grid-cols-12 md:items-center">
        <figure className="showroom-imagen relative aspect-[4/5] overflow-hidden rounded-[4px] md:col-span-5" data-revelar-clip="">
          <Image src={foto} alt={t.showroom.alt} sizes="(min-width: 768px) 40vw, 100vw" quality={65} placeholder="blur" className="size-full object-cover" />
        </figure>
        <div className="flex flex-col gap-7 md:col-span-6 md:col-start-7">
          <Etiqueta className="secundario">{t.showroom.etiqueta}</Etiqueta>
          <h2 className="t-h2" data-split="" aria-label={plano(t.showroom.titulo)}>
            <Acento texto={t.showroom.titulo} />
          </h2>
          <p className="t-lead secundario max-w-[44ch]" data-reveal="">
            {t.showroom.texto}
          </p>
          <address className="flex flex-col gap-1 not-italic" data-reveal="">
            <span className="font-semibold">{t.showroom.direccion}</span>
            <span className="secundario">{t.showroom.horario}</span>
          </address>
          <div className="flex flex-wrap gap-3" data-reveal="">
            <Link href={ruta(lang, "showroom")} className="boton boton-primario">
              {t.hero.cta}
            </Link>
            <a href={MAPA} target="_blank" rel="noopener noreferrer" className="boton boton-borde">
              {t.comun.comoLlegar} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
