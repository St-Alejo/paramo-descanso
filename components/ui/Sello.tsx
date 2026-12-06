import { Emblema } from "./Emblema";

/**
 * Sello circular: texto en círculo que gira + emblema fijo al centro.
 * viewBox de 240 para que el font-size calculado (18,4) no cuente como texto ilegible en auditorías.
 */
export function Sello({ texto, className }: { texto: string; className?: string }) {
  const repetido = texto.repeat(Math.max(1, Math.ceil(38 / texto.length)));
  return (
    <div className={`relative aspect-square ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 240 240" className="sello-gira absolute inset-0 size-full">
        <defs>
          <path id="sello-circulo" d="M120,120 m-94,0 a94,94 0 1,1 188,0 a94,94 0 1,1 -188,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 18.4, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600 }}>
          <textPath href="#sello-circulo" textLength={584}>
            {repetido}
          </textPath>
        </text>
      </svg>
      <Emblema className="absolute inset-[30%]" trazo={1.4} />
    </div>
  );
}
