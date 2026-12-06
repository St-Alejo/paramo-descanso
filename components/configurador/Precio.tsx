"use client";

import { useEffect, useRef, useState } from "react";
import { formatoCOP } from "@/lib/precio";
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
    if (desde === valor || !document.documentElement.classList.contains("mov")) {
      el.textContent = formatoCOP(valor, lang);
      return;
    }
    // Conteo con rAF (ease-out, 0.5 s): no hace falta GSAP para esto.
    const inicio = performance.now();
    let raf = requestAnimationFrame(function paso(ahora) {
      const t = Math.min(1, (ahora - inicio) / 500);
      const v = desde + (valor - desde) * (1 - (1 - t) * (1 - t));
      el.textContent = formatoCOP(t < 1 ? Math.round(v / 1000) * 1000 : valor, lang);
      if (t < 1) raf = requestAnimationFrame(paso);
    });
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = formatoCOP(valor, lang);
    };
  }, [valor, lang]);
  return (
    <span ref={ref} className="t-cifra text-[clamp(1.75rem,3vw,2.5rem)]" data-testid="precio" data-valor={valor} aria-live="off" dangerouslySetInnerHTML={{ __html: inicial }} />
  );
}
