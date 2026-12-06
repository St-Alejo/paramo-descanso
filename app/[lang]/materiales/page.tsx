import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { Acento, plano } from "@/components/ui/Acento";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import Image from "next/image";
import capasFoto from "@/public/img/v2/capas-foto.webp";
import { MapaOrigen } from "@/components/ui/MapaOrigen";

export async function generateMetadata({ params }: PageProps<"/[lang]/materiales">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.materiales;
  return metaPagina(lang, "materiales", { titulo: p.t, descripcion: p.d });
}

export default async function Materiales({ params }: PageProps<"/[lang]/materiales">) {
  const lang = await leerLang(params);
  const t = getDict(lang);
  const p = t.paginas.materiales;
  return (
    <>
      <CabeceraPagina etiqueta={p.etiqueta} titulo={p.titulo} texto={p.texto} />
      <section data-tema-seccion="oscuro" className="materiales-anatomia oscuro grano py-20 md:py-28" data-testid="materiales-capas">
        <div className="contenedor grid gap-12 md:grid-cols-2 md:items-start">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <Image src={capasFoto} alt={t.capas.alt} sizes="(min-width: 768px) 48vw, 100vw" quality={70} placeholder="blur" className="w-full rounded-md" />
          </div>
          <ol className="flex flex-col gap-4">
            {t.capas.items.map((c, i) => (
              <li key={c.nombre} className="rounded-md bg-niebla/[0.06] p-6" data-reveal="">
                <span className="t-cifra text-2xl text-frailejon">{i + 1}</span>
                <h2 className="t-h3 mt-2">{c.nombre}</h2>
                <p className="mt-2 text-niebla/80">{c.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="contenedor mt-16 flex flex-col gap-2">
          {t.anatomia.versos.map((v) => (
            <p key={v} className="t-h3" aria-label={plano(v)}>
              <Acento texto={v} />
            </p>
          ))}
        </div>
      </section>
      <section className="contenedor grid gap-12 py-24 md:grid-cols-12 md:items-center md:py-32">
        <div className="md:col-span-5">
          <h2 className="t-h2" data-split="" aria-label={plano(p.origenTitulo)}>
            <Acento texto={p.origenTitulo} />
          </h2>
          <p className="t-lead secundario mt-6" data-reveal="">
            {p.origenTexto}
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <MapaOrigen lugares={p.lugares} className="w-full text-turba" />
        </div>
      </section>
    </>
  );
}
