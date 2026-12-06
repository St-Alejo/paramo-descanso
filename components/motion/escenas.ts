import { Flip, gsap, mq, ScrollTrigger, SplitText } from "@/lib/motion";
import { Secuencia } from "@/lib/secuencia";
import { LINEA, ONDA } from "@/lib/formas";

type MM = ReturnType<typeof gsap.matchMedia>;

const q = <T extends Element = HTMLElement>(sel: string, raiz: ParentNode = document) => raiz.querySelector<T>(sel);

/* ------------------------------------------------------------------ */
/* Origen: la foto pasa de tarjeta junto al texto a toda la pantalla.  */
/* ------------------------------------------------------------------ */
function origen() {
  const seccion = q("[data-testid='origen']");
  if (!seccion) return;
  const recorrido = q("[data-origen-recorrido]", seccion)!;
  const foto = q("[data-origen-foto]", seccion)!;
  const destino = q("[data-origen-destino]", seccion)!;
  const textos = gsap.utils.toArray<HTMLElement>("[data-origen-texto] > *", seccion);
  seccion.dataset.modo = "crece";

  let tl: gsap.core.Timeline | undefined;
  const crear = () => {
    const progreso = tl?.scrollTrigger?.progress ?? 0;
    tl?.scrollTrigger?.kill();
    tl?.kill();
    gsap.set([foto, ...textos], { clearProps: "all" });
    tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: recorrido, start: "top top", end: "bottom bottom", scrub: true },
    });
    tl.to(textos, { autoAlpha: 0, scale: 0.92, y: -24, duration: 0.35, stagger: 0.08 }, 0.05)
      .add(Flip.fit(foto, destino, { duration: 0.75, ease: "none", scale: false }) as gsap.core.Tween, 0.1)
      .to({}, { duration: 0.3 });
    tl.scrollTrigger?.scroll(tl.scrollTrigger.start + progreso * (tl.scrollTrigger.end - tl.scrollTrigger.start));
  };
  crear();
  // Como el original, se recalcula al cambiar el tamaño (con espera, para no rehacerlo a cada píxel).
  let espera = 0;
  const alCambiar = () => {
    clearTimeout(espera);
    espera = window.setTimeout(() => {
      crear();
      ScrollTrigger.refresh();
    }, 700);
  };
  window.addEventListener("resize", alCambiar);

  return () => {
    window.removeEventListener("resize", alCambiar);
    clearTimeout(espera);
    tl?.scrollTrigger?.kill();
    tl?.kill();
    gsap.set([foto, ...textos], { clearProps: "all" });
    delete seccion.dataset.modo;
  };
}

/* ------------------------------------------------------------------ */
/* Película: la toma avanza con el scroll; tarjetas y versos encima.   */
/* ------------------------------------------------------------------ */

/** Fracciones de la toma (0–1) donde se ve cada capa y donde empieza el macro del bordado. */
// Fotogramas revisados de la toma (0–239): coco ~78, lana ~104, látex ~150, bordado ~200.
const MARCAS = { coco: 78 / 239, lana: 104 / 239, latex: 150 / 239, bordado: 200 / 239 };

function pelicula(movil: boolean) {
  const seccion = q("[data-testid='pelicula']");
  if (!seccion?.dataset.secuencia) return;
  const recorrido = q("[data-pelicula-recorrido]", seccion)!;
  const lienzo = q<HTMLCanvasElement>("[data-pelicula-lienzo]", seccion)!;
  const poster = q("[data-pelicula-poster]", seccion)!;
  const cuadro = q(".pelicula-cuadro", seccion)!;
  const cabeza = q("[data-pelicula-cabeza]", seccion)!;
  const tarjetas = gsap.utils.toArray<HTMLElement>("[data-tarjeta]", seccion);
  const versos = gsap.utils.toArray<HTMLElement>("[data-verso]", seccion);
  const velo = q("[data-pelicula-velo]", seccion);
  seccion.dataset.modo = "pelicula";

  const motor = new Secuencia(lienzo, seccion.dataset.secuencia);
  const estado = { f: 0 };
  const pintar = () => {
    if (!motor.total) return;
    const real = motor.pintar(estado.f * (motor.total - 1));
    if (real >= 0) {
      seccion.dataset.fotograma = String(real);
      if (poster.style.visibility !== "hidden") gsap.set(poster, { autoAlpha: 0 });
    }
  };
  motor.onProgreso = (listos, total) => {
    seccion.dataset.cargados = `${listos}/${total}`;
    pintar();
  };

  const partidos: SplitText[] = [];
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: recorrido,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.05,
      onUpdate: (self) => (seccion.dataset.progreso = self.progress.toFixed(3)),
    },
  });
  const avance = (hasta: number, dur: number, en: number) => tl.to(estado, { f: hasta, duration: dur, onUpdate: pintar }, en);
  const tarjeta = (i: number, entra: number, sale: number) => {
    tl.fromTo(
      tarjetas[i],
      { autoAlpha: 0, yPercent: 10, filter: "blur(20px)" },
      { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 0.8, ease: "sf" },
      entra,
    ).to(tarjetas[i], { autoAlpha: 0, yPercent: -8, filter: "blur(12px)", duration: 0.6, ease: "sf" }, sale - 0.6);
  };
  const verso = (i: number, entra: number, sale?: number) => {
    const el = versos[i];
    if (!el) return;
    const s = SplitText.create(el, { type: "words", wordsClass: "palabra", aria: "none" });
    partidos.push(s);
    tl.fromTo(
      s.words,
      { autoAlpha: 0, yPercent: 40, filter: "blur(16px)" },
      { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 0.7, stagger: 0.12, ease: "sf" },
      entra,
    );
    if (sale !== undefined) tl.to(el, { autoAlpha: 0, scale: 1.03, filter: "blur(10px)", duration: 0.5 }, sale - 0.5);
  };

  // Duración virtual 20: avances de la toma con pausas de lectura mientras entra cada tarjeta.
  tl.to(cabeza, { autoAlpha: 0, y: -40, filter: "blur(12px)", duration: 1 }, 0.5);
  avance(MARCAS.coco, 3, 0);
  tarjeta(0, 2.4, 5);
  avance(MARCAS.lana, 2, 4.2);
  tarjeta(1, 5.6, 8.2);
  avance(MARCAS.latex, 2, 7.4);
  tarjeta(2, 8.8, 11.4);
  avance(MARCAS.bordado, 1.6, 10.6);
  avance(1, 6.8, 12.2);
  // El bordado es claro: en vez de oscurecer, un velo de lana sube por la izquierda y los versos van en turba.
  if (velo) tl.fromTo(velo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 12);
  verso(0, 12.6, 14.8);
  verso(1, 14.9, 17.1);
  verso(2, 17.2);
  tl.to({}, { duration: 0.6 }, 19.4);

  const caer = () => {
    // Sin fotogramas: póster quieto y todo en flujo normal.
    tl.scrollTrigger?.kill();
    tl.progress(0).kill();
    partidos.forEach((s) => s.revert());
    gsap.set([poster, cuadro, cabeza, ...tarjetas, ...versos, ...(velo ? [velo] : [])], { clearProps: "all" });
    delete seccion.dataset.modo;
    seccion.dataset.estado = "fallo";
    ScrollTrigger.refresh();
  };
  motor.onFallo = caer;

  const vigia = new ResizeObserver(() => motor.medir());
  vigia.observe(lienzo);

  // La carga empieza cuando faltan ~1,5 pantallas para llegar a la sección y, si la página sigue arriba,
  // tras el primer gesto de desplazamiento: quien no baja no descarga los fotogramas (ni compite con el LCP).
  const GESTOS = ["scroll", "wheel", "touchmove", "keydown"] as const;
  let iniciado = false;
  const iniciar = async () => {
    if (iniciado) return;
    iniciado = true;
    GESTOS.forEach((g) => removeEventListener(g, iniciar));
    if (await motor.preparar()) {
      pintar();
      void motor.cargar();
    }
  };
  const arranque = ScrollTrigger.create({
    trigger: seccion,
    start: "top 250%",
    once: true,
    onEnter: () => {
      if (scrollY > 0) void iniciar();
      else GESTOS.forEach((g) => addEventListener(g, iniciar, { once: true, passive: true }));
    },
  });

  void movil;
  return () => {
    arranque.kill();
    GESTOS.forEach((g) => removeEventListener(g, iniciar));
    vigia.disconnect();
    motor.destruir();
    tl.scrollTrigger?.kill();
    tl.kill();
    partidos.forEach((s) => s.revert());
    gsap.set([poster, cuadro, cabeza, ...tarjetas, ...versos, ...(velo ? [velo] : [])], { clearProps: "all" });
    delete seccion.dataset.modo;
    delete seccion.dataset.fotograma;
    delete seccion.dataset.progreso;
    delete seccion.dataset.cargados;
  };
}

/* ------------------------------------------------------------------ */
/* Oficio: etapas fijadas con fondos que se revelan de abajo arriba.   */
/* ------------------------------------------------------------------ */
function etapas() {
  const seccion = q("[data-testid='oficio']");
  if (!seccion) return;
  const recorrido = q("[data-oficio-recorrido]", seccion)!;
  const paneles = gsap.utils.toArray<HTMLElement>(".oficio-panel", seccion);
  const marcas = gsap.utils.toArray<HTMLElement>("[data-marca]", seccion);
  const ondas = gsap.utils.toArray<SVGPathElement>("[data-onda]", seccion);
  seccion.dataset.modo = "etapas";

  let activa = -1;
  const activar = (i: number) => {
    if (i === activa) return;
    activa = i;
    seccion.dataset.etapa = String(i);
    paneles.forEach((p, j) => (p.dataset.activa = String(j === i)));
    marcas.forEach((m, j) => (m.dataset.activa = String(j === i)));
    ondas.forEach((o, j) => gsap.to(o, { attr: { d: j === i ? ONDA : LINEA }, duration: 0.9, ease: "sf", overwrite: "auto" }));
  };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: recorrido,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.05,
      onUpdate: (self) => {
        const t = self.progress * tl.duration();
        activar(t < 0.95 ? 0 : t < 1.95 ? 1 : t < 2.95 ? 2 : 3);
      },
    },
  });
  paneles.forEach((panel, i) => {
    const foto = q(".oficio-foto", panel);
    if (i > 0) tl.fromTo(panel, { "--m": "-20%" }, { "--m": "100%", duration: 0.9 }, i - 1 + 0.3);
    if (foto) tl.fromTo(foto, { scale: 1.1, y: 10 }, { scale: 1, y: -10, duration: 1.4 }, Math.max(0, i - 1 + 0.2));
  });
  tl.to({}, { duration: 0.3 });
  activar(0);

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set([...paneles, ...paneles.map((p) => q(".oficio-foto", p))], { clearProps: "all" });
    ondas.forEach((o) => o.setAttribute("d", LINEA));
    paneles.forEach((p) => delete p.dataset.activa);
    marcas.forEach((m) => delete m.dataset.activa);
    delete seccion.dataset.modo;
    delete seccion.dataset.etapa;
  };
}

/* ------------------------------------------------------------------ */
/* Cierre: el frailejón crece ×15 y gira 35° hasta comerse la pantalla. */
/* ------------------------------------------------------------------ */
function cierre() {
  const seccion = q("[data-testid='showroom']");
  if (!seccion) return;
  const recorrido = q("[data-showroom-recorrido]", seccion)!;
  const escena = q("[data-showroom-escena]", seccion)!;
  const roseta = q<SVGClipPathElement>("[data-roseta]", seccion)!;
  const lema = q("[data-showroom-lema]", seccion)!;
  const contenido = q("[data-showroom-contenido]", seccion)!;
  seccion.dataset.modo = "cierre";

  // Radio de la roseta en sus unidades (viewBox -50..50): 44. Al final el círculo central (r 16) cubre la pantalla.
  const geo = { w: 0, h: 0, s0: 0, s1: 0 };
  const medir = () => {
    geo.w = escena.clientWidth;
    geo.h = escena.clientHeight;
    geo.s0 = (0.2 * Math.min(geo.w, geo.h)) / 44;
    geo.s1 = Math.max(geo.s0 * 15, (Math.hypot(geo.w, geo.h) / 2 / 16) * 1.05);
  };
  const estado = { a: 0, g: 0, r: 0 };
  const aplicar = () => {
    const s = geo.s0 * estado.a + (geo.s1 - geo.s0) * estado.g;
    roseta.setAttribute("transform", `translate(${geo.w / 2} ${geo.h / 2}) rotate(${estado.r}) scale(${Math.max(s, 0.0001)})`);
    seccion.dataset.escala = (s / (geo.s0 || 1)).toFixed(2);
  };
  medir();
  aplicar();

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: recorrido,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.1,
      onRefresh: () => {
        medir();
        aplicar();
      },
    },
  });
  tl.fromTo(estado, { a: 0, r: -12 }, { a: 1, r: 0, duration: 0.6, ease: "sf", onUpdate: aplicar }, 0)
    .to(estado, { g: 1, r: 35, duration: 2.4, ease: "power2.in", onUpdate: aplicar }, 0.7)
    .to(lema, { autoAlpha: 0, scale: 0.86, filter: "blur(12px)", duration: 1.2 }, 1.3)
    .fromTo(contenido, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "sf" }, 3)
    .to({}, { duration: 0.5 });

  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
    roseta.removeAttribute("transform");
    gsap.set([lema, contenido], { clearProps: "all" });
    delete seccion.dataset.modo;
    delete seccion.dataset.escala;
  };
}

/** Registra todas las escenas en sus media queries. Se revierten con mm.revert(). */
export function escenas(mm: MM) {
  mm.add(mq.escritorio, () => origen());
  mm.add(mq.escritorio, () => pelicula(false));
  mm.add(mq.movil, () => pelicula(true));
  mm.add(mq.movimiento, () => etapas());
  mm.add(mq.movimiento, () => cierre());
  ScrollTrigger.sort();
}
