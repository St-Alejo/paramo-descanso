"use client";

import { useEffect, useRef } from "react";
import { gsap, registrarGsap } from "@/lib/motion";
import { EMBLEMA_PATHS } from "@/components/ui/Emblema";

/**
 * Telón de entrada: solo en la primera visita de la sesión y solo si el script de cabecera
 * añadió html.telon (hay JS y movimiento). Dura ≤ 1.2 s y no espera recursos.
 */
export function Telon({ texto }: { texto: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("telon") || !ref.current) return;
    registrarGsap();
    const el = ref.current;
    const paths = el.querySelectorAll("path, circle");
    const inicio = performance.now();
    html.dataset.telon = "activo";
    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.remove("telon");
        html.dataset.telon = String(Math.round(performance.now() - inicio));
        try {
          sessionStorage.setItem("paramo-telon", "1");
        } catch {}
        window.dispatchEvent(new Event("paramo:telon-fuera"));
      },
    });
    tl.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.012, ease: "calma" })
      .fromTo(el.querySelector("[data-telon-texto]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.1)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "telon" }, 0.45);
    // Avisa a la portada para que arranque su entrada mientras el telón sube.
    tl.call(() => window.dispatchEvent(new Event("paramo:telon-sube")), [], 0.5);
    return () => {
      tl.kill();
    };
  }, []);
  return (
    <div
      id="telon"
      ref={ref}
      aria-hidden="true"
      data-testid="telon"
      className="grano fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 bg-niebla text-musgo"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <svg viewBox="-50 -50 100 100" className="w-20" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
        {EMBLEMA_PATHS.map((p, i) => (
          <path key={i} d={p.d} transform={`rotate(${p.r})`} pathLength={1} strokeDasharray="1" />
        ))}
        <circle r="4" pathLength={1} strokeDasharray="1" />
      </svg>
      <p data-telon-texto="" className="t-etiqueta text-turba">
        {texto}
      </p>
    </div>
  );
}
