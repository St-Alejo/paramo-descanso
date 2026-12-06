"use client";

import { Animaciones } from "./Animaciones";
import { SmoothScroll } from "./SmoothScroll";
import { TransicionPagina } from "./TransicionPagina";

/** Todo lo que depende de GSAP y Lenis, en un solo chunk que se carga después de hidratar. */
export default function Movimiento() {
  return (
    <>
      <TransicionPagina />
      <SmoothScroll />
      <Animaciones />
    </>
  );
}
