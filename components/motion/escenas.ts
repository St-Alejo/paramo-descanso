import { gsap, mq, ScrollTrigger } from "@/lib/motion";

type MM = ReturnType<typeof gsap.matchMedia>;

/** Desplazamiento vertical (en % de la altura del lienzo) que lleva cada capa a su sitio en el colchón armado. */
const ARMADO = [33, 20, 13, 0];
/** Con el colchón armado el bloque baja: se recentra subiendo el conjunto. */
const RECENTRAR = -16;

/* ------------------------------------------------------------------ */
/* Capas: el colchón armado se desarma, nombra cada capa y se rearma.  */
/* ------------------------------------------------------------------ */
function capas(movil: boolean) {
  const seccion = document.querySelector<HTMLElement>("[data-testid='capas']");
  if (!seccion) return;
  const recorrido = seccion.querySelector<HTMLElement>("[data-capas-recorrido]")!;
  const objeto = seccion.querySelector<HTMLElement>("[data-capas-objeto]")!;
  const imgs = gsap.utils.toArray<HTMLElement>("[data-capa]", seccion);
  const items = gsap.utils.toArray<HTMLElement>("[data-capa-item]", seccion);
  seccion.dataset.modo = "anclado";

  let activa = -2;
  const activar = (i: number) => {
    if (i === activa) return;
    activa = i;
    seccion.dataset.capa = String(i);
    items.forEach((it, j) => (it.dataset.activa = String(j === i)));
    gsap.to(imgs, { opacity: (j: number) => (i < 0 || j === i ? 1 : 0.4), duration: 0.5, ease: "calma", overwrite: "auto" });
  };

  gsap.set(imgs, { yPercent: (i: number) => ARMADO[i] });
  gsap.set(objeto, { yPercent: RECENTRAR });

  // 0–0.3 se desarma · 0.3–0.82 nombra cada capa · 0.82–1 se rearma.
  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    scrollTrigger: {
      trigger: recorrido,
      start: "top top",
      end: "bottom bottom",
      scrub: movil ? 0.6 : 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        seccion.dataset.progreso = p.toFixed(3);
        activar(p < 0.3 || p > 0.84 ? -1 : Math.min(3, Math.floor((p - 0.3) / 0.13)));
      },
    },
  });
  tl.to(imgs, { yPercent: 0, duration: 0.3, stagger: { each: 0.02, from: "start" } }, 0)
    .to(objeto, { yPercent: 0, duration: 0.3 }, 0)
    .to(imgs, { yPercent: (i: number) => ARMADO[i], duration: 0.16, stagger: { each: 0.01, from: "end" } }, 0.82)
    .to(objeto, { yPercent: RECENTRAR, duration: 0.16 }, 0.82)
    .to({}, { duration: 0.02 });
  activar(-1);

  return () => {
    delete seccion.dataset.modo;
    delete seccion.dataset.progreso;
    delete seccion.dataset.capa;
    items.forEach((it) => (it.dataset.activa = "false"));
    gsap.set([...imgs, objeto], { clearProps: "all" });
  };
}

/* Oficio: cada foto se asienta (escala) mientras su panel entra; el apilado es CSS. */
function oficio() {
  gsap.utils.toArray<HTMLElement>(".oficio-panel").forEach((panel) => {
    const img = panel.querySelector(".oficio-foto");
    if (!img) return;
    gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } });
  });
}

/** Registra todas las escenas en sus media queries. Se revierten con mm.revert(). */
export function escenas(mm: MM) {
  mm.add(mq.escritorio, () => capas(false));
  mm.add(mq.movil, () => capas(true));
  mm.add(mq.movimiento, () => oficio());
  ScrollTrigger.sort();
}
