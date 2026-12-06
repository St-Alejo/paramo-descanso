import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { AnatomiaEstatica } from "./AnatomiaEstatica";

/** Anatomía del colchón. F5 añade la escena R3F anclada; aquí, el respaldo estático. */
export function Anatomia({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="anatomia" data-tema-seccion="oscuro" data-testid="anatomia" className="anatomia oscuro grano relative py-24 md:py-32">
      <div className="contenedor">
        <Etiqueta className="mb-6 text-bruma">{t.anatomia.etiqueta}</Etiqueta>
        <h2 className="t-h2" data-split="" aria-label={plano(t.anatomia.titulo)}>
          <Acento texto={t.anatomia.titulo} />
        </h2>
      </div>
      <AnatomiaEstatica lang={lang} />
    </section>
  );
}
