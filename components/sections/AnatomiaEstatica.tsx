import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { CorteColchon } from "@/components/ui/CorteColchon";

/** Respaldo de la anatomía: mismas tarjetas y versos en flujo normal, con ilustración estática. */
export function AnatomiaEstatica({ lang, imagen }: { lang: Locale; imagen?: React.ReactNode }) {
  const t = getDict(lang);
  return (
    <div className="anatomia-estatica contenedor grid gap-12 py-12 md:grid-cols-2 md:items-start md:gap-16" data-testid="anatomia-estatica">
      <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
        {imagen ?? (
          <div className="rounded-[4px] bg-lana p-6 md:p-10">
            <CorteColchon firmeza="media" lana={0.45} className="w-full" titulo={t.anatomia.altEstatico} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-6">
        <ol className="flex flex-col gap-4">
          {t.anatomia.capas.map((c, i) => (
            <li key={c.nombre} className="anatomia-tarjeta rounded-[4px] border border-niebla/15 bg-niebla/5 p-6" data-capa={i + 1}>
              <span className="t-etiqueta text-frailejon">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-2">{c.nombre}</h3>
              <p className="mt-2 text-niebla/80">{c.texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-2">
          {t.anatomia.versos.map((v) => (
            <p key={v} className="t-h3" aria-label={plano(v)}>
              <Acento texto={v} />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
