import { Fragment } from "react";

/** Convierte "texto *acento* texto" en nodos con <em> para la palabra de acento. */
export function Acento({ texto }: { texto: string }) {
  const partes = texto.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i}>{p.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Texto plano sin asteriscos (para atributos, metadatos y aria-label). */
export const plano = (texto: string) => texto.replace(/\*/g, "");

/**
 * Como Acento, pero cada palabra en su propia máscara para que el CSS la haga subir
 * (portada). Partido en el servidor: el titular se pinta desde el primer cuadro sin esperar a JS.
 */
export function PalabrasEnMascara({ texto }: { texto: string }) {
  let n = 0;
  const palabras = (frase: string) =>
    frase
      .split(/(\s+)/)
      .filter(Boolean)
      .map((w, i) =>
        /^\s+$/.test(w) ? (
          <Fragment key={i}> </Fragment>
        ) : (
          <span key={i} className="mascara-palabra">
            <span style={{ "--i": n++ } as React.CSSProperties}>{w}</span>
          </span>
        ),
      );
  const partes = texto.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <span aria-hidden="true">
      {partes.map((p, i) =>
        p.startsWith("*") && p.endsWith("*") ? <em key={i}>{palabras(p.slice(1, -1))}</em> : <Fragment key={i}>{palabras(p)}</Fragment>,
      )}
    </span>
  );
}
