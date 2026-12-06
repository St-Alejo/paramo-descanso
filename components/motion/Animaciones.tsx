"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  gsap,
  mq,
  registrarGsap,
  ScrollTrigger,
  SplitText,
} from "@/lib/motion";
import { escenas } from "./escenas";

/** Tema del navbar según la sección que tiene debajo (funciona también sin movimiento). */
function temaNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return () => {};
  // Se mide en cada cuadro con scroll: no depende de posiciones calculadas antes de que la página se asiente.
  let pendiente = false;
  const medir = () => {
    pendiente = false;
    const y = (nav.offsetHeight || 72) / 2;
    const oscuro = [
      ...document.querySelectorAll("[data-tema-seccion='oscuro']"),
    ].some((el) => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top <= y && r.bottom > y;
    });
    const tema = oscuro ? "oscuro" : "claro";
    if (nav.dataset.tema !== tema) nav.dataset.tema = tema;
  };
  const programar = () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(medir);
    }
  };
  medir();
  window.addEventListener("scroll", programar, { passive: true });
  window.addEventListener("resize", programar);
  ScrollTrigger.addEventListener("refresh", programar);
  return () => {
    window.removeEventListener("scroll", programar);
    window.removeEventListener("resize", programar);
    ScrollTrigger.removeEventListener("refresh", programar);
    nav.dataset.tema = "claro";
  };
}

/**
 * Reveals por pasos: cada titular partido y cada familia de efectos es un paso, para que la
 * inicialización no bloquee el hilo principal en una sola tarea larga (TBT).
 */
function pasosReveals(): (() => void)[] {
  const pasos: (() => void)[] = [];
  // Titulares: líneas con máscara.
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) =>
    pasos.push(() => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "linea",
        autoSplit: true,
        aria: "none",
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 1.4,
            stagger: 0.09,
            ease: "calma",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }),
      });
    }),
  );

  // Párrafo que se ilumina palabra a palabra con el scroll.
  document
    .querySelectorAll<HTMLElement>("[data-split-palabras]")
    .forEach((el) =>
      pasos.push(() => {
        SplitText.create(el, {
          type: "words",
          aria: "none",
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.18 },
              {
                opacity: 1,
                stagger: 0.1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 82%",
                  end: "bottom 55%",
                  scrub: 1,
                },
              },
            ),
        });
      }),
    );

  pasos.push(() =>
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        ease: "calma",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      });
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<HTMLElement>("[data-fade-grupo]").forEach((grupo) => {
      const items = grupo.querySelectorAll("[data-fade-item]");
      // En columnas estrechas el desplazamiento lateral sacaría los elementos del viewport.
      const lateral = window.matchMedia("(min-width: 1024px)").matches;
      gsap.from(items, {
        x: lateral ? 40 : 0,
        y: lateral ? 0 : 24,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "calma",
        scrollTrigger: {
          trigger: grupo,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 0 },
        {
          yPercent: Number(el.dataset.parallax) || -8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<HTMLElement>("[data-revelar-clip]").forEach((el) => {
      const img = el.querySelector("img");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center 55%",
          scrub: 1,
        },
      });
      tl.fromTo(
        el,
        { clipPath: "inset(12% 12% 12% 12%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
      );
      if (img) tl.fromTo(img, { scale: 1.1 }, { scale: 1, ease: "none" }, 0);
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<SVGElement>("[data-draw]").forEach((svg) => {
      const trazos = svg.querySelectorAll("path, circle");
      gsap.set(trazos, { strokeDasharray: 1 });
      gsap.fromTo(
        trazos,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          stagger: 0.02,
          ease: "none",
          scrollTrigger: {
            trigger: svg,
            start: "top 95%",
            end: "bottom 70%",
            scrub: 1.3,
          },
        },
      );
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<HTMLElement>("[data-linea-progreso]").forEach((el) => {
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 1.3,
          },
        },
      );
    }),
  );

  pasos.push(() =>
    gsap.utils.toArray<SVGElement>("[data-curvas]").forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 4 },
        {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }),
  );
  return pasos;
}

/** Entrada de la portada: espera al telón si lo hay. */
function entradaHero() {
  const hero = document.querySelector<HTMLElement>("[data-testid='hero']");
  if (!hero) return;
  // Titular y textos entran por CSS (globals.css); aquí solo la imagen y la salida con scroll.
  const img = hero.querySelector("[data-hero-imagen] img");
  const texto = hero.querySelector("[data-hero-texto]");
  const tl = gsap.timeline({ paused: true });
  if (img)
    tl.fromTo(
      img,
      { scale: 1.08 },
      { scale: 1, duration: 2.4, ease: "calma" },
      0,
    );
  hero.dataset.entrada = "lista";

  const arrancar = () => {
    if (tl.progress() === 0 && !tl.isActive()) tl.play();
  };
  if (document.documentElement.classList.contains("telon")) {
    window.addEventListener("paramo:telon-sube", arrancar, { once: true });
    window.addEventListener("paramo:telon-fuera", arrancar, { once: true });
  } else arrancar();

  // Salida suave al irse de la portada.
  if (texto)
    gsap.to(texto, {
      yPercent: -12,
      autoAlpha: 0.15,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom 20%",
        scrub: true,
      },
    });
  const capa = hero.querySelector("[data-hero-imagen]");
  if (capa)
    gsap.to(capa, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
}

let primeraCarga = true;

/** Devuelve el hilo principal al navegador entre pasos de inicialización. */
const ceder = () => {
  const sch = (
    globalThis as unknown as { scheduler?: { yield?: () => Promise<void> } }
  ).scheduler;
  return sch?.yield ? sch.yield() : new Promise<void>((r) => setTimeout(r, 0));
};

/** Al entrar con #ancla el navegador salta antes de que los pins alarguen la página: se repite al final. */
function irAlAncla() {
  const id = decodeURIComponent(location.hash.slice(1));
  const destino = id ? document.getElementById(id) : null;
  if (!destino) return;
  const lenis = (
    window as unknown as {
      __lenis?: { resize(): void; scrollTo(t: HTMLElement, o: object): void };
    }
  ).__lenis;
  // La anatomía 3D y los pins alargan la página después de hidratar: Lenis debe recalcular su límite.
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(destino, { immediate: true, force: true });
  } else destino.scrollIntoView();
}

/** Orquestador por ruta: crea y revierte todas las animaciones de la página activa. */
export function Animaciones() {
  const pathname = usePathname();
  useEffect(() => {
    registrarGsap();
    // Ayuda para pruebas: número de ScrollTriggers vivos.
    (window as unknown as { __st?: () => number }).__st = () =>
      ScrollTrigger.getAll().length;
    const mm = gsap.matchMedia();
    let quitarTema = () => {};
    let vivo = true;
    const raf = requestAnimationFrame(async () => {
      quitarTema = temaNavbar();
      mm.add(mq.movimiento, entradaHero);
      escenas(mm);
      for (const paso of pasosReveals()) {
        await ceder();
        if (!vivo) return;
        mm.add(mq.movimiento, paso);
      }
      await ceder();
      if (!vivo) return;
      ScrollTrigger.refresh();
      if (primeraCarga && location.hash) {
        // Se repite tras cada refresh (fuentes, load) hasta que el usuario mueva la página.
        const soltar = () => {
          ScrollTrigger.removeEventListener("refresh", irAlAncla);
          ["wheel", "touchstart", "keydown", "pointerdown"].forEach((e) =>
            removeEventListener(e, soltar),
          );
        };
        ["wheel", "touchstart", "keydown", "pointerdown"].forEach((e) =>
          addEventListener(e, soltar, { passive: true }),
        );
        ScrollTrigger.addEventListener("refresh", irAlAncla);
        setTimeout(soltar, 4000);
        irAlAncla();
      }
      primeraCarga = false;
      document.documentElement.dataset.animaciones = "listas";
    });
    document.fonts?.ready.then(() => vivo && ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      quitarTema();
      mm.revert();
      delete document.documentElement.dataset.animaciones;
    };
  }, [pathname]);
  return null;
}
