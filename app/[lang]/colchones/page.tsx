import type { Metadata } from "next";
import Link from "next/link";
import { getDict, ruta } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { complementos, medidas, modelos, tamanos } from "@/lib/productos";
import { formatoCOP } from "@/lib/precio";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { CorteColchon } from "@/components/ui/CorteColchon";
import { Escala } from "@/components/ui/Escala";

export async function generateMetadata({ params }: PageProps<"/[lang]/colchones">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.coleccion;
  return metaPagina(lang, "coleccion", { titulo: p.t, descripcion: p.d });
}

export default async function Colchones({ params }: PageProps<"/[lang]/colchones">) {
  const lang = await leerLang(params);
  const t = getDict(lang);
  const p = t.paginas.coleccion;
  return (
    <>
      <CabeceraPagina etiqueta={p.etiqueta} titulo={p.titulo} texto={p.texto} />
      <section className="contenedor pb-24" aria-label={t.nav.coleccion}>
        <ul className="grid gap-6 md:grid-cols-3" data-fade-grupo="">
          {modelos.map((m) => (
            <li key={m.slug} data-fade-item="">
              <Link href={ruta(lang, "coleccion", m.slug)} className="group flex h-full flex-col gap-6 rounded-[4px] border border-turba/12 bg-lana/60 p-6 transition-colors duration-700 hover:bg-lana" data-testid={`tarjeta-${m.slug}`}>
                <div className="img-reposo overflow-hidden rounded-[2px] bg-niebla p-5">
                  <CorteColchon firmeza={m.firmezaBase} lana={m.lana} className="w-full" titulo={`${m.nombre}: ${m.capas[lang].join(", ")}`} />
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <h2 className="t-h3">{m.nombre}</h2>
                  <p className="secundario">{m.lema[lang]}</p>
                  <Escala valor={m.escala} etiqueta={t.comun.firmeza} className="text-ocre" />
                  <p className="mt-auto flex items-baseline gap-3 pt-4">
                    <span className="t-etiqueta secundario">{t.comun.desde}</span>
                    <span className="t-cifra text-2xl">{formatoCOP(m.precios.sencillo, lang)}</span>
                  </p>
                  <span className="t-etiqueta enlace self-start">{t.comun.verYConfigurar} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="contenedor pb-24">
        <h2 className="t-h2 mb-10">{p.medidas}</h2>
        <div className="overflow-x-auto" tabIndex={0} aria-label={p.medidas}>
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-turba/20">
                <th scope="col" className="t-etiqueta py-4 pr-4 secundario">{t.configurador.tamano}</th>
                {modelos.map((m) => (
                  <th key={m.slug} scope="col" className="t-etiqueta py-4 pr-4">{m.nombre}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tamanos.map((tm) => (
                <tr key={tm} className="border-b border-turba/10">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <span className="font-semibold">{t.comun.tamanos[tm]}</span>{" "}
                    <span className="secundario text-sm">{medidas[tm]}</span>
                  </th>
                  {modelos.map((m) => (
                    <td key={m.slug} className="t-cifra py-4 pr-4 text-lg">{formatoCOP(m.precios[tm], lang)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grano bg-lana py-20 md:py-28">
        <div className="contenedor">
          <h2 className="t-h2 mb-10">{p.complementos}</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {complementos.map((c) => (
              <li key={c.id} className="flex flex-col gap-2 border-t border-turba/20 pt-5">
                <h3 className="t-h3">{c.nombre[lang]}</h3>
                <p className="secundario">{c.nota[lang]}</p>
                <p className="t-cifra mt-2 text-xl">{formatoCOP(c.precio, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
