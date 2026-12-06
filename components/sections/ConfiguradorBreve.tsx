import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { Configurador } from "@/components/configurador/Configurador";

export function ConfiguradorBreve({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="configurador" data-testid="seccion-configurador" className="grano relative bg-niebla py-24 md:py-36">
      <div className="contenedor">
        <Etiqueta className="secundario mb-6">{t.configurador.etiqueta}</Etiqueta>
        <h2 className="t-h2 mb-14 max-w-[16ch]" data-split="" aria-label={plano(t.configurador.titulo)}>
          <Acento texto={t.configurador.titulo} />
        </h2>
        <Configurador lang={lang} idPrefijo="inicio" />
      </div>
    </section>
  );
}
