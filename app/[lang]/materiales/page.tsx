import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { Acento, plano } from "@/components/ui/Acento";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { CorteColchon } from "@/components/ui/CorteColchon";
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
  const [funda, lana, latex, base] = t.anatomia.capas;
  const capas = [funda, p.capasExtra[0], lana, latex, p.capasExtra[1], base];
  return (
    <>
      <CabeceraPagina etiqueta={p.etiqueta} titulo={p.titulo} texto={p.texto} />
      <section data-tema-seccion="oscuro" className="materiales-anatomia oscuro grano py-20 md:py-28" data-testid="materiales-capas">
        <div className="contenedor grid gap-12 md:grid-cols-2 md:items-start">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <div className="rounded-[4px] bg-lana p-6 md:p-10">
              <CorteColchon firmeza="media" lana={0.45} className="w-full" titulo={t.anatomia.altEstatico} />
            </div>
          </div>
          <ol className="flex flex-col gap-4">
            {capas.map((c, i) => (
              <li key={c.nombre} className="rounded-[4px] border border-niebla/15 bg-niebla/5 p-6" data-reveal="">
                <span className="t-etiqueta text-frailejon">{String(i + 1).padStart(2, "0")} / 06</span>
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
