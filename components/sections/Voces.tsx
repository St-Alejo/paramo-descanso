import Image from "next/image";
import ropa from "@/public/img/v2/ropa-cama.webp";
import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";

/** Tres citas grandes junto a la ropa de cama del taller; sin tarjetas. */
export function Voces({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="voces" data-testid="voces" className="relative bg-niebla py-24 md:py-32">
      <div className="contenedor grid gap-14 md:grid-cols-12 md:gap-10">
        <figure className="relative aspect-[4/5] overflow-hidden md:sticky md:top-[calc(var(--nav-h)+2rem)] md:col-span-5 md:self-start" data-revelar-clip="">
          <Image src={ropa} alt={t.voces.alt} sizes="(min-width: 768px) 40vw, 100vw" quality={66} placeholder="blur" className="size-full object-cover" />
        </figure>
        <div className="md:col-span-6 md:col-start-7">
          <h2 className="t-h2 max-w-[14ch]" data-split="" aria-label={plano(t.voces.titulo)}>
            <Acento texto={t.voces.titulo} />
          </h2>
          <ul className="mt-14 flex flex-col gap-14 md:mt-20 md:gap-20" data-fade-grupo="">
            {t.voces.items.map((v) => (
              <li key={v.nombre} data-fade-item="">
                <blockquote>
                  <p className="voces-cita">“{v.texto}”</p>
                </blockquote>
                <p className="mt-5">
                  <span className="font-semibold">{v.nombre}</span>
                  <span className="secundario">, {v.lugar}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
