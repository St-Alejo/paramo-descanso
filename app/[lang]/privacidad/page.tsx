import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { metaPagina } from "@/lib/meta";
import { leerLang } from "@/lib/pagina";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacidad">): Promise<Metadata> {
  const lang = await leerLang(params);
  const p = getDict(lang).meta.paginas.privacidad;
  return metaPagina(lang, "privacidad", { titulo: p.t, descripcion: p.d });
}

export default async function Pagina({ params }: PageProps<"/[lang]/privacidad">) {
  const lang = await leerLang(params);
  const p = getDict(lang).paginas.privacidad;
  return (
    <article className="contenedor max-w-[52rem] pb-28 pt-[calc(var(--nav-h)+5rem)]">
      <h1 className="t-h2 mb-10">{p.titulo}</h1>
      <div className="flex flex-col gap-5 t-lead secundario">
        {p.parrafos.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </div>
    </article>
  );
}
