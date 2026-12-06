import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";
import { CabeceraPagina } from "@/components/ui/CabeceraPagina";
import { Acordeon } from "@/components/ui/Acordeon";

export async function generateMetadata({ params }: PageProps<"/[lang]/preguntas">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.preguntas;
  return metaPagina(lang, "preguntas", { titulo: p.t, descripcion: p.d });
}

export default async function Preguntas({ params }: PageProps<"/[lang]/preguntas">) {
  const lang = await leerLang(params);
  const t = getDict(lang);
  const p = t.paginas.preguntas;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CabeceraPagina etiqueta={p.etiqueta} titulo={p.titulo} />
      <div className="contenedor grid gap-12 pb-24 md:grid-cols-12 md:pb-32">
        <nav aria-label={p.indice} className="md:col-span-3">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <p className="t-etiqueta secundario mb-4">{p.indice}</p>
            <ol className="flex flex-col gap-1">
              {t.faq.grupos.map((g, i) => (
                <li key={g.titulo}>
                  <a href={`#tema-${i + 1}`} className="indice-enlace enlace inline-flex min-h-10 items-center gap-3" data-indice={i + 1}>
                    <span className="t-etiqueta secundario">{String(i + 1).padStart(2, "0")}</span>
                    {g.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="flex flex-col gap-16 md:col-span-8 md:col-start-5">
          {t.faq.grupos.map((g, i) => (
            <section key={g.titulo} id={`tema-${i + 1}`} aria-labelledby={`tema-${i + 1}-t`} className="scroll-mt-28" data-tema-bloque={i + 1}>
              <h2 id={`tema-${i + 1}-t`} className="t-h3 mb-6">
                {g.titulo}
              </h2>
              <Acordeon items={t.faq.items.slice(g.desde, g.hasta)} nombre={`faq-${i + 1}`} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
