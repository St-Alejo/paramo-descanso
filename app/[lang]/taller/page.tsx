import type { Metadata } from "next";
import Image from "next/image";
import cardado from "@/public/img/oficio-cardado.jpg";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { Acento, plano } from "@/components/ui/Acento";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { Emblema } from "@/components/ui/Emblema";

export async function generateMetadata({ params }: PageProps<"/[lang]/taller">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.taller;
  return metaPagina(lang, "taller", { titulo: p.t, descripcion: p.d });
}

export default async function Taller({ params }: PageProps<"/[lang]/taller">) {
  const lang = await leerLang(params);
  const t = getDict(lang);
  const p = t.paginas.taller;
  return (
    <>
      <CabeceraPagina etiqueta={p.etiqueta} titulo={p.titulo} texto={p.intro} />
      <figure className="contenedor">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] md:aspect-[21/9]" data-revelar-clip="">
          <Image src={cardado} alt={t.oficio.etapas[1].alt} sizes="100vw" quality={65} placeholder="blur" className="size-full object-cover object-[50%_40%]" />
        </div>
      </figure>

      <section className="contenedor grid gap-12 py-24 md:grid-cols-12 md:py-32" data-testid="linea-tiempo">
        <h2 className="t-h2 md:col-span-4">{p.diasTitulo}</h2>
        <ol className="linea-tiempo relative md:col-span-7 md:col-start-6">
          <span aria-hidden="true" className="absolute bottom-2 left-[0.3rem] top-2 w-px bg-turba/15" />
          <span aria-hidden="true" className="linea-progreso absolute bottom-2 left-[0.3rem] top-2 w-px origin-top bg-ocre" data-linea-progreso="" />
          {p.dias.map((d) => (
            <li key={d.d} className="relative grid gap-1 pb-10 pl-10 last:pb-0" data-reveal="">
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[0.65rem] rounded-full border border-ocre bg-niebla" />
              <span className="t-etiqueta text-ocre">{d.d}</span>
              <span className="t-lead">{d.t}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="grano bg-lana py-24 md:py-32">
        <div className="contenedor">
          <h2 className="t-h2 mb-12" data-split="" aria-label={plano(p.personasTitulo)}>
            <Acento texto={p.personasTitulo} />
          </h2>
          <ul className="grid gap-6 md:grid-cols-3" data-fade-grupo="">
            {p.personas.map((pe, i) => (
              <li key={pe.nombre} className="flex flex-col gap-5 rounded-[4px] bg-niebla p-7" data-fade-item="">
                <span className="flex aspect-square w-20 items-center justify-center rounded-full bg-musgo text-frailejon">
                  <Emblema className="w-12" trazo={1} />
                </span>
                <div>
                  <h3 className="t-h3">{pe.nombre}</h3>
                  <p className="secundario mt-1">{pe.rol}</p>
                </div>
                <span className="t-etiqueta secundario">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
