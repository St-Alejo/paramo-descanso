import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { Emblema } from "@/components/ui/Emblema";
import { ColeccionTabs } from "./ColeccionTabs";

/** Marquee + máscara de frailejón (F3) que revela la colección oscura. */
export function Coleccion({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const pista = t.coleccion.marquee.repeat(4);
  return (
    <section id="coleccion" data-testid="coleccion" className="coleccion relative">
      <div className="coleccion-mascara relative overflow-hidden bg-niebla py-16" data-mascara-tramo="">
        <div className="coleccion-marquee overflow-hidden whitespace-nowrap" aria-hidden="true" data-marquee="">
          <div className="marquee-pista inline-flex">
            {[0, 1].map((k) => (
              <span
                key={k}
                className="font-display pr-4 italic text-turba/85"
                style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1', fontWeight: 300 }}
              >
                {pista}
              </span>
            ))}
          </div>
        </div>
        <div className="mascara-emblema pointer-events-none absolute inset-0 hidden items-center justify-center" aria-hidden="true" data-mascara="">
          <Emblema className="w-40 text-musgo" trazo={1} />
        </div>
      </div>
      <div className="coleccion-galeria oscuro grano relative py-20 md:py-28" data-tema-seccion="oscuro" data-galeria="">
        <div className="contenedor">
          <Etiqueta className="mb-6 text-bruma">{t.coleccion.etiqueta}</Etiqueta>
          <h2 className="t-h2 mb-12" data-split="" aria-label={plano(t.coleccion.titulo)}>
            <Acento texto={t.coleccion.titulo} />
          </h2>
          <ColeccionTabs lang={lang} />
        </div>
      </div>
    </section>
  );
}
