import type React from "react";
import { EMBLEMA_PATHS } from "@/components/ui/Emblema";

/**
 * Telón de entrada: solo en la primera visita de la sesión y solo si el script de cabecera
 * añadió html.telon (hay JS y movimiento). Dura ≤ 1.2 s y no espera recursos.
 * El marcado sale del servidor para cubrir desde el primer pintado y la animación es CSS
 * (globals.css); el script de cabecera lo retira al terminar.
 */
export function Telon({ texto }: { texto: string }) {
  return (
    <div
      id="telon"
      aria-hidden="true"
      data-testid="telon"
      className="grano fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 bg-niebla text-musgo"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <svg viewBox="-50 -50 100 100" className="w-20" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
        {EMBLEMA_PATHS.map((p, i) => (
          <path key={i} d={p.d} transform={`rotate(${p.r})`} pathLength={1} strokeDasharray="1" style={{ "--i": i } as React.CSSProperties} />
        ))}
        <circle r="4" pathLength={1} strokeDasharray="1" />
      </svg>
      <p data-telon-texto="" className="t-etiqueta text-turba">
        {texto}
      </p>
    </div>
  );
}
