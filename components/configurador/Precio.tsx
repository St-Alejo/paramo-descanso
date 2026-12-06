"use client";

import { useEffect, useRef, useState } from "react";
import { formatoCOP } from "@/lib/precio";
import { gsap, hayMovimiento } from "@/lib/motion";
import type { Locale } from "@/lib/i18n";

/** Precio con conteo suave (0.5 s) al cambiar; el texto final siempre es exacto. */
export function Precio({ valor, lang }: { valor: number; lang: Locale }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previo = useRef(valor);
  // React solo pinta el valor inicial; las actualizaciones las escribe el efecto (sin conflicto de nodos).
  const [inicial] = useState(() => formatoCOP(valor, lang));
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const desde = previo.current;
    previo.current = valor;
    if (desde === valor || !hayMovimiento()) {
      el.textContent = formatoCOP(valor, lang);
      return;
    }
    const obj = { v: desde };
    const tw = gsap.to(obj, {
      v: valor,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = formatoCOP(Math.round(obj.v / 1000) * 1000, lang);
      },
      onComplete: () => {
        el.textContent = formatoCOP(valor, lang);
      },
    });
    return () => {
      tw.kill();
      el.textContent = formatoCOP(valor, lang);
    };
  }, [valor, lang]);
  return (
    <span ref={ref} className="t-cifra text-[clamp(1.75rem,3vw,2.5rem)]" data-testid="precio" data-valor={valor} aria-live="off" dangerouslySetInnerHTML={{ __html: inicial }} />
  );
}
