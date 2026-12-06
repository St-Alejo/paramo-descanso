import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { ColeccionTabs } from "./ColeccionTabs";

/** Los tres modelos: el colchón sobre un disco de su color y la lista de nombres que lo cambia. */
export function Coleccion({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="coleccion" data-testid="coleccion" className="coleccion relative bg-niebla py-24 md:py-32">
      <div className="contenedor">
        <h2 className="t-h2 mb-10" data-split="" aria-label={plano(t.coleccion.titulo)}>
          <Acento texto={t.coleccion.titulo} />
        </h2>
        <ColeccionTabs lang={lang} />
      </div>
    </section>
  );
}
