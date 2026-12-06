"use client";

import dynamic from "next/dynamic";

// GSAP + Lenis (~75 KB gzip) fuera del bundle inicial: el contenido y la portada se pintan
// sin esperar a ese código, que llega justo después de hidratar.
const Movimiento = dynamic(() => import("./Movimiento"), { ssr: false });

export function MovimientoDiferido() {
  return <Movimiento />;
}
