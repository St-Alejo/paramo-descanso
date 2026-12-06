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
