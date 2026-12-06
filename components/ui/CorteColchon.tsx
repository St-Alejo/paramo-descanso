import type { Firmeza } from "@/lib/productos";

const tonoLatex: Record<Firmeza, string> = { suave: "#EBCB7E", media: "#D9A93A", firme: "#A97B22" };
const altoLatex: Record<Firmeza, number> = { suave: 52, media: 48, firme: 42 };

/**
 * Corte transversal del colchón en SVG (respaldo estático y vista del configurador).
 * lana: 0–1 grosor relativo de la lana. Con dosLados, el látex se divide en dos mitades.
 */
export function CorteColchon({
  firmeza,
  firmezaB,
  dosLados = false,
  lana = 0.45,
  className,
  titulo,
}: {
  firmeza: Firmeza;
  firmezaB?: Firmeza;
  dosLados?: boolean;
  lana?: number;
  className?: string;
  titulo?: string;
}) {
  const W = 400;
  const altoLana = 14 + lana * 22;
  const yFunda = 18;
  const yLana = yFunda + 8;
  const yLatex = yLana + altoLana;
  const hA = altoLatex[firmeza];
  const hB = altoLatex[firmezaB ?? firmeza];
  const hMax = Math.max(hA, dosLados ? hB : hA);
  const yBase = yLatex + hMax + 4;
  const alto = yBase + 30;
  const ondas = Array.from({ length: 8 }, (_, i) => 8 + i * 48);
  return (
    <svg
      viewBox={`0 0 ${W} ${alto}`}
      className={className}
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      data-firmeza={firmeza}
      data-dos-lados={dosLados ? "1" : "0"}
    >
      {/* base de pino con listones */}
      <rect x="8" y={yBase} width={W - 16} height="22" rx="2" fill="#3D4D3A" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={18 + i * 31.5} y={yBase + 4} width="20" height="14" rx="1" fill="#566B52" />
      ))}
      {/* látex */}
      {dosLados ? (
        <>
          <rect x="12" y={yLatex} width={W / 2 - 13} height={hA} rx="3" fill={tonoLatex[firmeza]} style={{ transition: "all .6s var(--ease-calma)" }} />
          <rect x={W / 2 + 1} y={yLatex} width={W / 2 - 13} height={hB} rx="3" fill={tonoLatex[firmezaB ?? firmeza]} style={{ transition: "all .6s var(--ease-calma)" }} />
          <line x1={W / 2} x2={W / 2} y1={yLatex - 2} y2={yLatex + hMax + 2} stroke="#1B211D" strokeDasharray="3 3" strokeWidth="1" />
        </>
      ) : (
        <rect x="12" y={yLatex} width={W - 24} height={hA} rx="3" fill={tonoLatex[firmeza]} style={{ transition: "all .6s var(--ease-calma)" }} />
      )}
      {/* perforaciones del látex */}
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={i} cx={24 + i * 16.8} cy={yLatex + Math.min(hA, hB) / 2} r="2.4" fill="#1B211D" opacity="0.18" />
      ))}
      {/* lana */}
      <path
        d={`M8 ${yLana + 6} ${ondas.map((x) => `Q ${x + 24} ${yLana - 2} ${x + 48} ${yLana + 6}`).join(" ")} L ${W - 8} ${yLatex} L 8 ${yLatex} Z`}
        fill="#F2EFE7"
        stroke="#C8C5B6"
        strokeWidth="1"
      />
      {Array.from({ length: 30 }, (_, i) => (
        <path
          key={i}
          d={`M${18 + i * 12.6} ${yLana + 8 + (i % 3) * 3} q4 -4 8 0`}
          fill="none"
          stroke="#C8C5B6"
          strokeWidth="1"
          strokeLinecap="round"
          opacity={yLatex - yLana > 22 || i % 2 === 0 ? 1 : 0}
        />
      ))}
      {/* funda acolchada con capitoné */}
      <path
        d={`M8 ${yFunda + 8} ${ondas.map((x) => `Q ${x + 24} ${yFunda - 6} ${x + 48} ${yFunda + 8}`).join(" ")} L ${W - 8} ${yFunda + 8}`}
        fill="none"
        stroke="#1B211D"
        strokeWidth="1.3"
      />
      {ondas.map((x) => (
        <circle key={x} cx={x + 48} cy={yFunda + 8} r="2.6" fill="#8F4426" />
      ))}
      <rect x="8" y={yFunda + 8} width={W - 16} height={yBase - yFunda - 10} rx="4" fill="none" stroke="#1B211D" strokeWidth="1.3" />
    </svg>
  );
}
