// Emblema de Páramo: roseta de frailejón vista desde arriba, en línea fina.
const hoja = (largo: number, ancho: number, base: number) =>
  `M0,${-base} C${ancho},${-base - largo * 0.3} ${ancho * 0.8},${-base - largo * 0.75} 0,${-base - largo} C${-ancho * 0.8},${-base - largo * 0.75} ${-ancho},${-base - largo * 0.3} 0,${-base}`;

const exteriores = Array.from({ length: 12 }, (_, i) => i * 30);
const interiores = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
const HOJA_EXT = hoja(34, 9, 10);
const HOJA_INT = hoja(18, 6, 5);

export const EMBLEMA_PATHS = [
  ...exteriores.map((r) => ({ d: HOJA_EXT, r })),
  ...interiores.map((r) => ({ d: HOJA_INT, r })),
];

export function Emblema({
  className,
  trazo = 1.25,
  titulo,
  dibujable = false,
}: {
  className?: string;
  trazo?: number;
  titulo?: string;
  dibujable?: boolean;
}) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={trazo}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      role={titulo ? "img" : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
      data-draw={dibujable ? "" : undefined}
    >
      {EMBLEMA_PATHS.map((p, i) => (
        <path key={i} d={p.d} transform={`rotate(${p.r})`} pathLength={1} />
      ))}
      <circle r="4" pathLength={1} />
    </svg>
  );
}

/** Logotipo: emblema + palabra. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Emblema className="size-7" trazo={1.6} />
      <span
        className="font-display text-[1.65rem] leading-none tracking-[-0.02em]"
        style={{ fontVariationSettings: '"opsz" 72, "SOFT" 100', fontWeight: 400 }}
      >
        Páramo
      </span>
    </span>
  );
}
