import Image from "next/image";
import paramo from "@/public/img/v2/paramo-dorado.webp";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";

/** De dónde viene la lana: el páramo a todo lo ancho y una columna estrecha de texto. */
export function Origen({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="origen" data-testid="origen" className="relative bg-niebla pt-24 md:pt-32">
      <div className="contenedor grid gap-10 md:grid-cols-12 md:items-end">
        <h2 className="t-h2 md:col-span-7" data-split="" aria-label={plano(t.origen.titulo)}>
          <Acento texto={t.origen.titulo} />
        </h2>
        <div className="flex max-w-[46ch] flex-col gap-6 md:col-span-5" data-reveal="">
          <p className="t-lead">{t.origen.texto}</p>
          <p className="font-semibold">{t.origen.dato}</p>
        </div>
      </div>
      <figure className="origen-foto relative mt-14 overflow-hidden md:mt-20" data-revelar-clip="">
        <Image
          src={paramo}
          alt={t.origen.alt}
          sizes="(max-width: 639px) 175vw, 100vw"
          quality={68}
          placeholder="blur"
          className="aspect-[4/3] w-full object-cover object-[30%_50%] sm:aspect-[21/9]"
        />
      </figure>
    </section>
  );
}
