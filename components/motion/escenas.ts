import { Flip, gsap, mq, ScrollTrigger } from "@/lib/motion";
import { MARCADOR_CURVA, MARCADOR_RECTO } from "@/components/sections/oficio-marcadores";

type MM = ReturnType<typeof gsap.matchMedia>;

/* ------------------------------------------------------------------ */
/* Manifiesto: la imagen crece hasta pantalla completa (Flip + pin).   */
/* ------------------------------------------------------------------ */
function manifiestoEscritorio() {
  const seccion = document.querySelector<HTMLElement>("[data-testid='manifiesto']");
  if (!seccion) return;
  const pin = seccion.querySelector<HTMLElement>(".manifiesto-pin")!;
  const imagen = seccion.querySelector<HTMLElement>("[data-flip-imagen]")!;
  const destino = seccion.querySelector<HTMLElement>("[data-flip-destino]")!;
  const textos = seccion.querySelectorAll("[data-manifiesto-texto]");
  seccion.dataset.modo = "anclado";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "+=160%",
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => (seccion.dataset.progreso = self.progress.toFixed(3)),
    },
  });
  tl.to(textos, { autoAlpha: 0, scale: 0.94, duration: 0.45, ease: "none" }, 0)
    .add(Flip.fit(imagen, destino, { duration: 1, ease: "none", absolute: true, scale: false }) as gsap.core.Tween, 0)
    .to(imagen, { borderRadius: 0, duration: 0.3, ease: "none" }, 0.7)
    .to({}, { duration: 0.25 });
  return () => {
    delete seccion.dataset.modo;
    delete seccion.dataset.progreso;
  };
}

function manifiestoMovil() {
  const img = document.querySelector<HTMLElement>("[data-testid='manifiesto'] [data-parallax-movil]");
  if (!img) return;
  gsap.fromTo(
    img,
    { yPercent: 0, scale: 1.12 },
    { yPercent: -6, scale: 1.12, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } },
  );
}

/* ------------------------------------------------------------------ */
/* Oficio en cuatro tiempos: tramo anclado con barridos de máscara.    */
/* ------------------------------------------------------------------ */
function oficio() {
  const seccion = document.querySelector<HTMLElement>("[data-testid='oficio']");
  if (!seccion) return;
  seccion.dataset.modo = "anclado";
  const recorrido = seccion.querySelector<HTMLElement>("[data-oficio-recorrido]")!;
  const sticky = seccion.querySelector<HTMLElement>("[data-oficio-sticky]")!;
  const etapas = gsap.utils.toArray<HTMLElement>(".oficio-etapa", seccion);
  const fondos = etapas.map((e) => e.querySelector<HTMLElement>("[data-oficio-fondo]")!);
  const textos = etapas.map((e) => e.querySelector<HTMLElement>("[data-oficio-texto]")!);
  const marcadores = gsap.utils.toArray<HTMLElement>(".oficio-marcador", seccion);
  const n = etapas.length;

  // Estado inicial: solo la primera etapa a la vista.
  etapas.forEach((e, i) => gsap.set(e, { zIndex: i + 1 }));
  gsap.set(fondos.slice(1), { "--b": 0 });
  gsap.set(textos.slice(1), { autoAlpha: 0, yPercent: 8 });
  gsap.set(textos[0], { autoAlpha: 1, yPercent: 0 });

  // Entrada: el texto llega desde el desenfoque.
  gsap.from(textos[0], {
    filter: "blur(16px)",
    autoAlpha: 0,
    duration: 1.2,
    ease: "calma",
    scrollTrigger: { trigger: recorrido, start: "top 70%", toggleActions: "play none none reverse" },
  });

  let actual = 1;
  const activar = (etapa: number) => {
    if (etapa === actual) return;
    const dir = etapa > actual ? 1 : -1;
    const sale = textos[actual - 1];
    const entra = textos[etapa - 1];
    gsap.to(sale, { yPercent: -8 * dir, autoAlpha: 0, duration: 0.6, ease: "calma", overwrite: true });
    gsap.fromTo(entra, { yPercent: 8 * dir, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: "calma", delay: 0.15, overwrite: true });
    // Los textos intermedios que se saltaron quedan ocultos.
    textos.forEach((t, i) => i + 1 !== etapa && i + 1 !== actual && gsap.set(t, { autoAlpha: 0 }));
    marcadores.forEach((m, i) => {
      const activo = i + 1 === etapa;
      m.dataset.activo = String(activo);
      gsap.to(m.querySelector("path"), { attr: { d: activo ? MARCADOR_CURVA : MARCADOR_RECTO }, duration: 0.8, ease: "calma", overwrite: true });
    });
    actual = etapa;
    sticky.dataset.etapa = String(etapa);
  };
  marcadores.forEach((m, i) => (m.dataset.activo = String(i === 0)));
  sticky.dataset.etapa = "1";

  // Barridos: cada fondo siguiente se revela de abajo arriba con máscara degradada.
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: recorrido,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        // La etapa cambia a mitad de cada barrido.
        activar(Math.min(n, Math.round(self.progress * (n - 0.6)) + 1));
        sticky.dataset.progreso = self.progress.toFixed(3);
      },
    },
  });
  for (let i = 1; i < n; i++) {
    const t = i - 1 + 0.1;
    tl.to(fondos[i], { "--b": 1, duration: 0.8, ease: "none" }, t);
    const img = fondos[i].querySelector("img");
    if (img) tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1, ease: "none" }, t);
  }
  tl.to({}, { duration: 0.4 });

  return () => {
    delete seccion.dataset.modo;
    delete sticky.dataset.progreso;
    gsap.set([...etapas, ...fondos, ...textos], { clearProps: "all" });
    marcadores.forEach((m) => delete m.dataset.activo);
  };
}

/* ------------------------------------------------------------------ */
/* Máscara de frailejón: la roseta crece y revela la colección oscura. */
/* ------------------------------------------------------------------ */
function mascara(movil: boolean) {
  const tramo = document.querySelector<HTMLElement>("[data-mascara-tramo]");
  if (!tramo) return;
  const capa = tramo.querySelector<HTMLElement>("[data-mascara]")!;
  const solido = tramo.querySelector<HTMLElement>("[data-mascara-solido]")!;
  const marquee = tramo.querySelector<HTMLElement>("[data-marquee]")!;
  tramo.dataset.modo = "anclado";
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: tramo,
      start: "top top",
      end: "+=120%",
      pin: true,
      scrub: 1.1,
      anticipatePin: 1,
      onUpdate: (self) => {
        tramo.dataset.progreso = self.progress.toFixed(3);
        // Cuando la roseta ya cubre la pantalla, el navbar pasa a tema oscuro.
        if (self.progress > 0.6) tramo.dataset.temaSeccion = "oscuro";
        else delete tramo.dataset.temaSeccion;
      },
    },
  });
  tl.fromTo(capa, { "--m": movil ? "34vmin" : "22vmin", rotate: 0 }, { "--m": movil ? "320vmax" : "360vmax", rotate: 30, duration: 1, ease: "power2.in" }, 0)
    .to(marquee, { autoAlpha: 0, duration: 0.5, ease: "none" }, 0.3)
    .fromTo(solido, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "none" }, 0.78)
    .to({}, { duration: 0.1 });
  return () => {
    delete tramo.dataset.modo;
    delete tramo.dataset.progreso;
    delete tramo.dataset.temaSeccion;
  };
}

/* Palabra editorial que cruza las fotos. */
function editorial() {
  const palabra = document.querySelector<HTMLElement>("[data-palabra]");
  if (!palabra) return;
  gsap.fromTo(
    palabra,
    { xPercent: 10 },
    { xPercent: -10, ease: "none", scrollTrigger: { trigger: palabra.closest("section"), start: "top bottom", end: "bottom top", scrub: 1 } },
  );
}

/** Registra todas las escenas en sus media queries. Se revierten con mm.revert(). */
export function escenas(mm: MM) {
  mm.add(mq.escritorio, () => manifiestoEscritorio());
  mm.add(mq.movil, () => manifiestoMovil());
  mm.add(mq.movimiento, () => {
    const fin = oficio();
    editorial();
    return fin;
  });
  mm.add(mq.escritorio, () => mascara(false));
  mm.add(mq.movil, () => mascara(true));
  ScrollTrigger.sort();
}
