import Image from "next/image";
import Link from "next/link";
import foto from "@/public/img/v2/showroom.webp";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { MAPA } from "@/lib/whatsapp";
import { Acento, plano } from "@/components/ui/Acento";

/** La casa de Quinta Camacho a sangre, con la tarjeta de visita encima. */
export function Showroom({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="showroom" data-testid="showroom" className="showroom relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <Image src={foto} alt={t.showroom.alt} sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" quality={66} placeholder="blur" className="absolute inset-0 size-full object-cover object-[45%_50%]" />
      <div className="contenedor relative z-10 py-10 md:py-16">
        <div className="showroom-tarjeta flex max-w-[34rem] flex-col gap-6 bg-niebla p-7 md:p-12" data-reveal="">
          <h2 className="t-h2" data-split="" aria-label={plano(t.showroom.titulo)}>
            <Acento texto={t.showroom.titulo} />
          </h2>
          <p className="secundario">{t.showroom.texto}</p>
          <address className="flex flex-col gap-1 not-italic">
            <span className="font-semibold">{t.showroom.direccion}</span>
            <span className="secundario">{t.showroom.horario}</span>
          </address>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={ruta(lang, "showroom")} className="boton boton-primario">
              {t.hero.cta}
            </Link>
            <a href={MAPA} target="_blank" rel="noopener noreferrer" className="enlace inline-flex min-h-12 items-center font-semibold">
              {t.comun.comoLlegar} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
