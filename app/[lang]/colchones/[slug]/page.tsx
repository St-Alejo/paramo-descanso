import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, locales, ruta } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { getModelo, modelos } from "@/lib/productos";
import { formatoCOP } from "@/lib/precio";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { Escala } from "@/components/ui/Escala";
import { DetalleProducto } from "@/components/configurador/DetalleProducto";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => modelos.map((m) => ({ lang, slug: m.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/colchones/[slug]">): Promise<Metadata> {
  const lang = await leerLang(params);
  const m = getModelo((await params).slug);
  if (!m) return {};
  return metaPagina(lang, "coleccion", {
    slug: m.slug,
    titulo: lang === "es" ? `Colchón ${m.nombre}` : `${m.nombre} mattress`,
    descripcion: `${m.lema[lang]} ${m.descripcion[lang]}`,
  });
}

export default async function Detalle({ params }: PageProps<"/[lang]/colchones/[slug]">) {
  const lang = await leerLang(params);
  const m = getModelo((await params).slug);
  if (!m) notFound();
  const t = getDict(lang);
  const d = t.paginas.detalle;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Páramo ${m.nombre}`,
    description: m.descripcion[lang],
    brand: { "@type": "Brand", name: "Páramo" },
    material: m.capas[lang].join(", "),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "COP",
      lowPrice: m.precios.sencillo,
      highPrice: m.precios.king,
      availability: "https://schema.org/MadeToOrder",
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="contenedor pt-[calc(var(--nav-h)+2.5rem)]">
        <Link href={ruta(lang, "coleccion")} className="t-etiqueta enlace secundario">
          ← {d.volver}
        </Link>
      </div>
      <header className="contenedor grid gap-6 pb-10 pt-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h1 className="t-display">{m.nombre}</h1>
          <p className="t-lead secundario mt-6 max-w-[44ch]">{m.lema[lang]} {m.descripcion[lang]}</p>
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 md:col-start-9 md:items-end">
          <Escala valor={m.escala} etiqueta={t.comun.firmeza} className="text-ocre" />
          <p className="flex items-baseline gap-3">
            <span className="t-etiqueta secundario">{t.comun.desde}</span>
            <span className="t-cifra text-3xl">{formatoCOP(m.precios.sencillo, lang)}</span>
          </p>
        </div>
      </header>

      <DetalleProducto lang={lang} slug={m.slug} />

      <section className="contenedor grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h2 className="t-h2 mb-8">{d.ficha}</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-8 border-t border-turba/15">
            {[
              [t.paginas.coleccion.capas, m.capas[lang].join(" · ")],
              [d.altura, `${m.altura} cm`],
              [d.peso, `${m.pesoQueen} kg`],
              [d.fabricacion, d.fabricacionValor],
              [d.garantia, d.garantiaValor],
              [d.prueba, d.pruebaValor],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="t-etiqueta secundario border-b border-turba/10 py-4">{k}</dt>
                <dd className="border-b border-turba/10 py-4">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="t-h2">{d.cuidados}</h2>
          <p className="t-lead secundario">{d.cuidadosTexto}</p>
          <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className="boton boton-borde self-start">
            {t.comun.escribenos}
          </a>
        </div>
      </section>
    </>
  );
}
