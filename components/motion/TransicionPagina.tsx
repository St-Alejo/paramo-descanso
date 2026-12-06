"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, hayMovimiento, registrarGsap, ScrollTrigger } from "@/lib/motion";

const CUBIERTO = "inset(0% 0% 0% 0%)";
const ABAJO = "inset(100% 0% 0% 0%)";
const ARRIBA = "inset(0% 0% 100% 0%)";

/**
 * Cortina musgo entre páginas: intercepta los enlaces internos (delegación en document),
 * cubre (0.7 s), navega y descubre al cambiar la ruta (0.9 s). Sin movimiento: navegación normal.
 */
export function TransicionPagina() {
  const router = useRouter();
  const pathname = usePathname();
  const cortina = useRef<HTMLDivElement>(null);
  const estado = useRef<"libre" | "cubriendo" | "cubierto">("libre");
  const destino = useRef<string | null>(null);
  const respaldo = useRef<ReturnType<typeof setTimeout> | null>(null);

  const descubrir = () => {
    const el = cortina.current;
    if (!el || estado.current === "libre") return;
    if (respaldo.current) clearTimeout(respaldo.current);
    const lenis = window.__lenis;
    const hash = destino.current?.split("#")[1];
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    if (hash) {
      requestAnimationFrame(() => {
        const objetivo = document.getElementById(hash);
        if (objetivo) (lenis ? lenis.scrollTo(objetivo, { immediate: true, force: true }) : objetivo.scrollIntoView());
      });
    }
    destino.current = null;
    gsap.to(el, {
      clipPath: ARRIBA,
      duration: 0.9,
      ease: "telon",
      delay: 0.05,
      onComplete: () => {
        gsap.set(el, { clipPath: ABAJO, visibility: "hidden" });
        estado.current = "libre";
        el.dataset.estado = "libre";
      },
    });
  };

  useEffect(() => {
    registrarGsap();
    const onClick = (e: MouseEvent) => {
      if (!hayMovimiento() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target || a.hasAttribute("download") || a.dataset.sinCortina !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const mismaRuta = url.pathname === location.pathname;
      if (mismaRuta) {
        // Ancla en la misma página: desplazamiento suave con Lenis.
        if (url.hash && window.__lenis) {
          e.preventDefault();
          const objetivo = document.querySelector<HTMLElement>(url.hash);
          if (objetivo) {
            window.__lenis.scrollTo(objetivo, { duration: 1.6 });
            // Mantiene el comportamiento accesible del ancla: el foco pasa al destino.
            if (objetivo.tabIndex < 0 && !objetivo.hasAttribute("tabindex")) objetivo.setAttribute("tabindex", "-1");
            objetivo.focus({ preventScroll: true });
            history.pushState(history.state, "", url.hash);
          }
        }
        return;
      }
      e.preventDefault();
      const href = url.pathname + url.search + url.hash;
      destino.current = href;
      const el = cortina.current!;
      if (estado.current === "cubierto") {
        router.push(href, { scroll: false });
        return;
      }
      if (estado.current === "cubriendo") return; // se navega al terminar, al último destino
      estado.current = "cubriendo";
      el.dataset.estado = "cubriendo";
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { clipPath: ABAJO, visibility: "visible" },
        {
          clipPath: CUBIERTO,
          duration: 0.7,
          ease: "telon",
          onComplete: () => {
            estado.current = "cubierto";
            el.dataset.estado = "cubierto";
            if (destino.current) router.push(destino.current, { scroll: false });
            respaldo.current = setTimeout(descubrir, 2500);
          },
        },
      );
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  useEffect(() => {
    if (estado.current === "cubierto") descubrir();
    else if (estado.current === "cubriendo") {
      // La ruta cambió antes de cubrir del todo (p. ej. atrás/adelante): termina y descubre.
      const el = cortina.current;
      if (el) gsap.delayedCall(0.75, descubrir);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      ref={cortina}
      aria-hidden="true"
      data-testid="cortina-pagina"
      data-estado="libre"
      className="grano pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-musgo"
      style={{ clipPath: ABAJO, visibility: "hidden" }}
    />
  );
}
