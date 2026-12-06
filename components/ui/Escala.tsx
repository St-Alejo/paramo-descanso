/** Escala de firmeza de 5 puntos (1 suave · 5 firme). */
export function Escala({ valor, etiqueta, className }: { valor: number; etiqueta: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <span className="t-etiqueta">{etiqueta}</span>
      <span role="img" aria-label={`${etiqueta}: ${valor}/5`} className="flex gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`block size-2 rounded-full border border-current ${i < valor ? "bg-current" : "opacity-40"}`}
          />
        ))}
      </span>
    </span>
  );
}
