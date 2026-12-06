import { getDict, type Locale } from "@/lib/i18n";
import { Acento, plano } from "@/components/ui/Acento";
import { Configurador } from "@/components/configurador/Configurador";

export function ConfiguradorBreve({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  return (
    <section id="configurador" data-testid="seccion-configurador" className="relative bg-lana py-24 md:py-32">
      <div className="contenedor">
        <h2 className="t-h2 mb-14 max-w-[16ch]" data-split="" aria-label={plano(t.configurador.titulo)}>
          <Acento texto={t.configurador.titulo} />
        </h2>
        <Configurador lang={lang} idPrefijo="inicio" />
      </div>
    </section>
  );
}
