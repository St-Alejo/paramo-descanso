import { Emblema } from "./Emblema";

/** Sello circular: texto en círculo que gira + emblema fijo al centro. */
export function Sello({ texto, className }: { texto: string; className?: string }) {
  const repetido = texto.repeat(Math.max(1, Math.ceil(38 / texto.length)));
  return (
    <div className={`relative aspect-square ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="sello-gira absolute inset-0 size-full">
        <defs>
          <path id="sello-circulo" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 9.2, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600 }}>
          <textPath href="#sello-circulo" textLength={292}>
            {repetido}
          </textPath>
        </text>
      </svg>
      <Emblema className="absolute inset-[30%]" trazo={1.4} />
    </div>
  );
}
