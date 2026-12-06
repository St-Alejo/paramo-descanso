import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";

export function Voces({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="voces" data-testid="voces" className="grano relative bg-lana py-24 md:py-36">
      <div className="contenedor">
        <Etiqueta className="secundario mb-6">{t.voces.etiqueta}</Etiqueta>
        <h2 className="t-h2 max-w-[18ch]" data-split="" aria-label={plano(t.voces.titulo)}>
          <Acento texto={t.voces.titulo} />
        </h2>
      </div>
      <ul
        className="voces-carril mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--pad)] pb-4 [scrollbar-width:none] md:mx-auto md:grid md:max-w-[96rem] md:grid-cols-3 md:gap-6 md:overflow-visible"
        data-fade-grupo=""
        tabIndex={0}
        aria-label={plano(t.voces.titulo)}
      >
        {t.voces.items.map((v) => (
          <li
            key={v.nombre}
            className="flex w-[82vw] max-w-[26rem] shrink-0 snap-center flex-col justify-between gap-10 rounded-[4px] border border-turba/12 bg-niebla p-7 md:w-auto md:max-w-none md:p-9"
            data-fade-item=""
          >
            <blockquote>
              <p className="font-display text-[1.35rem] leading-[1.3]" style={{ fontVariationSettings: '"opsz" 36, "SOFT" 100' }}>
                “{v.texto}”
              </p>
            </blockquote>
            <p className="flex flex-col">
              <span className="font-semibold">{v.nombre}</span>
              <span className="secundario text-sm">{v.lugar}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
