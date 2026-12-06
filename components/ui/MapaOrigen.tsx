import { CurvasNivel } from "./CurvasNivel";

// Esquema (no a escala) del recorrido de la lana: Sogamoso, Iza, Monguí → Bogotá.
const PUNTOS: Array<[number, number]> = [
  [372, 120], // Sogamoso
  [336, 168], // Iza
  [404, 92], // Monguí
  [150, 330], // Bogotá
];

export function MapaOrigen({ lugares, className }: { lugares: readonly string[]; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-[4px] bg-lana ${className ?? ""}`}>
      <CurvasNivel className="absolute inset-0 size-full text-turba/10" />
      <svg viewBox="0 0 520 420" className="relative w-full" role="img" aria-label={lugares.join(" → ")}>
        <path
          d={`M${PUNTOS[0].join(",")} C 330 200, 260 240, 220 270 S ${PUNTOS[3][0] + 30} ${PUNTOS[3][1] - 20}, ${PUNTOS[3].join(",")}`}
          fill="none"
          stroke="#8F4426"
          strokeWidth="1.6"
          strokeDasharray="5 6"
        />
        {PUNTOS.map(([x, y], i) => (
          <g key={lugares[i]}>
            <circle cx={x} cy={y} r={i === 3 ? 7 : 5} fill={i === 3 ? "#3D4D3A" : "#8A5A12"} />
            <text x={x + 12} y={y + 5} className="fill-current" style={{ fontSize: 15, fontWeight: 600 }}>
              {lugares[i]}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
