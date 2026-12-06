import { Acento, plano } from "./Acento";
import { Etiqueta } from "./Etiqueta";

export function CabeceraPagina({
  etiqueta,
  titulo,
  texto,
  children,
}: {
  etiqueta?: string;
  titulo: string;
  texto?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="contenedor pb-14 pt-[calc(var(--nav-h)+4rem)] md:pb-20 md:pt-[calc(var(--nav-h)+7rem)]">
      {etiqueta && <Etiqueta className="secundario mb-6">{etiqueta}</Etiqueta>}
      <h1 className="t-display max-w-[14ch]" data-split="" aria-label={plano(titulo)}>
        <Acento texto={titulo} />
      </h1>
      {texto && (
        <p className="t-lead secundario mt-8 max-w-[52ch]" data-reveal="">
          {texto}
        </p>
      )}
      {children}
    </header>
  );
}
