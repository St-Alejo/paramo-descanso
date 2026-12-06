import Image from "next/image";
import Link from "next/link";
import frailejon from "@/public/img/editorial-frailejon.jpg";
import cuarto from "@/public/img/editorial-cuarto.jpg";
import niebla from "@/public/img/editorial-niebla.jpg";
import { getDict, ruta, type Locale } from "@/lib/i18n";

/** Composición editorial: palabra gigante que cruza fotos con parallax diferencial. */
export function Editorial({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const fotos = [frailejon, cuarto, niebla];
  return (
    <section id="editorial" data-testid="editorial" className="editorial relative overflow-hidden bg-niebla py-24 md:py-40">
      <div className="contenedor relative">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <figure className="img-reposo relative col-span-7 col-start-1 aspect-[3/4] overflow-hidden rounded-[4px] md:col-span-4 md:col-start-2" data-parallax="-4">
            <Image src={fotos[0]} alt={t.editorial.alts[0]} sizes="(min-width: 768px) 33vw, 60vw" quality={65} placeholder="blur" className="size-full object-cover" />
          </figure>
          <figure className="img-reposo relative col-span-5 col-start-8 mt-[30%] aspect-[3/4] overflow-hidden rounded-[4px] md:col-span-3 md:col-start-8 md:mt-[45%]" data-parallax="-10">
            <Image src={fotos[1]} alt={t.editorial.alts[1]} sizes="(min-width: 768px) 25vw, 40vw" quality={65} placeholder="blur" className="size-full object-cover" />
          </figure>
          <figure className="img-reposo relative col-span-6 col-start-4 -mt-[10%] aspect-[4/5] overflow-hidden rounded-[4px] md:col-span-3 md:col-start-6 md:-mt-[12%]" data-parallax="-16">
            <Image src={fotos[2]} alt={t.editorial.alts[2]} sizes="(min-width: 768px) 25vw, 50vw" quality={65} placeholder="blur" className="size-full object-cover" />
          </figure>
        </div>
        <p
          aria-hidden="true"
          className="editorial-palabra font-display pointer-events-none absolute inset-x-0 top-[28%] select-none text-center italic leading-none text-ocre mix-blend-multiply"
          style={{ fontSize: "clamp(6rem, 26vw, 26rem)", fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1', fontWeight: 300 }}
          data-palabra=""
        >
          {t.editorial.palabra}
        </p>
        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12">
          <h2 className="t-h3 md:col-span-5 md:col-start-2" data-split="">
            {t.editorial.titulo}
          </h2>
          <div className="flex flex-col items-start gap-7 md:col-span-4 md:col-start-8">
            <p className="secundario" data-reveal="">
              {t.editorial.texto}
            </p>
            <Link href={ruta(lang, "coleccion")} className="boton boton-primario" data-reveal="">
              {t.editorial.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
