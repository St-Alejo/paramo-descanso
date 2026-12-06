// Patrón de curvas de nivel (isolíneas) dibujado en código, determinista.
function isolinea(cx: number, cy: number, r: number, semilla: number) {
  const n = 48;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const ruido = Math.sin(a * 3 + semilla) * 0.08 + Math.sin(a * 5 + semilla * 1.7) * 0.05 + Math.cos(a * 2 - semilla) * 0.06;
    const rr = r * (1 + ruido);
    return [cx + Math.cos(a) * rr * 1.35, cy + Math.sin(a) * rr];
  });
  return `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" L")} Z`;
}

const CURVAS = [
  ...Array.from({ length: 9 }, (_, i) => isolinea(260, 220, 40 + i * 34, 1.3)),
  ...Array.from({ length: 7 }, (_, i) => isolinea(880, 520, 30 + i * 38, 4.1)),
];

export function CurvasNivel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" data-curvas="">
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {CURVAS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
