"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";
import { useNivel, type Nivel } from "@/lib/capacidades";
import { Acento, plano } from "@/components/ui/Acento";
import type { EstadoAnatomia } from "@/components/three/EscenaAnatomia";
import { URL_MODELO, cargarModelo } from "@/components/three/datos";

const EscenaAnatomia = dynamic(() => import("@/components/three/EscenaAnatomia"), { ssr: false });

/** Tramos de progreso: cuatro tarjetas de capa y luego tres versos. */
const TARJETAS: [number, number][] = [
  [0.15, 0.3],
  [0.3, 0.45],
  [0.45, 0.6],
  [0.6, 0.73],
];
const VERSOS: [number, number][] = [
  [0.76, 0.84],
  [0.84, 0.92],
  [0.92, 1.01],
];
/** GSAP llega en el chunk de movimiento diferido; aquí se pide bajo demanda (misma instancia). */
const motion = () => import("@/lib/motion");
const refrescar = () => void motion().then((m) => m.ScrollTrigger.refresh());

const activo = (tramos: [number, number][], p: number) => tramos.findIndex(([a, b]) => p >= a && p < b);

/**
 * Anatomía 3D: tramo de 500svh con lienzo sticky. Solo existe si el nivel no es estático;
 * si no, la sección muestra el respaldo (renders/SVG) que ya viene en el HTML.
 */
export function AnatomiaEscena({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const detectado = useNivel();
  const [fallo, setFallo] = useState(false);
  const nivel: Nivel = fallo ? "estatico" : detectado;
  const [montar, setMontar] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const recorrido = useRef<HTMLDivElement>(null);
  const estado = useRef<EstadoAnatomia>({ progreso: 0 });

  const seccion = () => recorrido.current?.closest<HTMLElement>("[data-testid='anatomia']") ?? null;

  // Modo 3D en la sección (el CSS oculta el respaldo) y refresco de posiciones.
  useEffect(() => {
    const s = seccion();
    if (!s) return;
    if (nivel === "estatico") {
      delete s.dataset.modo;
      return;
    }
    s.dataset.modo = "3d";
    s.dataset.nivel = nivel;
    const raf = requestAnimationFrame(refrescar);
    return () => {
      cancelAnimationFrame(raf);
      delete s.dataset.modo;
      delete s.dataset.nivel;
    };
  }, [nivel]);

  // Montaje diferido: el chunk de three se pide a 1,5 pantallas de distancia.
  useEffect(() => {
    if (nivel === "estatico" || !recorrido.current) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setMontar(true);
          io.disconnect();
        }
      },
      { rootMargin: "150% 0px 150% 0px" },
    );
    io.observe(recorrido.current);
    return () => io.disconnect();
  }, [nivel]);

  // Un solo ScrollTrigger escribe el progreso; tarjetas y versos se activan por tramos.
  useEffect(() => {
    if (nivel === "estatico" || !recorrido.current) return;
    const el = recorrido.current;
    const s = seccion()!;
    const tarjetas = [...el.querySelectorAll<HTMLElement>("[data-tarjeta]")];
    const versos = [...el.querySelectorAll<HTMLElement>("[data-verso]")];
    const aplicar = (p: number) => {
      estado.current.progreso = p;
      estado.current.invalidar?.();
      s.dataset.progreso = p.toFixed(3);
      const ti = activo(TARJETAS, p);
      const vi = activo(VERSOS, p);
      tarjetas.forEach((c, i) => (c.dataset.activa = String(i === ti)));
      versos.forEach((c, i) => (c.dataset.activa = String(i === vi)));
    };
    let vivo = true;
    let st: { kill(): void } | null = null;
    motion().then(({ registrarGsap, ScrollTrigger }) => {
      if (!vivo) return;
      registrarGsap();
      const t = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => aplicar(self.progress),
        onRefresh: (self) => aplicar(self.progress),
      });
      st = t;
      aplicar(t.progress);
    });
    return () => {
      vivo = false;
      st?.kill();
      delete s.dataset.progreso;
    };
  }, [nivel]);

  const onListo = useCallback(() => {
    const s = seccion();
    if (s) s.dataset.listo = "true";
  }, []);
  const onFallo = useCallback(() => {
    setMontar(false);
    setFallo(true);
    requestAnimationFrame(refrescar);
  }, []);

  useEffect(() => {
    if (!montar || nivel === "estatico") return;
    let vivo = true;
    cargarModelo(URL_MODELO[nivel]).then((u) => vivo && setUrl(u), () => vivo && onFallo());
    return () => {
      vivo = false;
    };
  }, [montar, nivel, onFallo]);

  if (nivel === "estatico") return null;

  return (
    <div ref={recorrido} className="anatomia-recorrido" data-anatomia-recorrido="">
      <div className="anatomia-sticky">
        <div className="anatomia-lienzo" data-testid="anatomia-lienzo">
          {montar && url && <EscenaAnatomia nivel={nivel} url={url} estado={estado} onListo={onListo} onFallo={onFallo} />}
        </div>
        <ol className="anatomia-tarjetas" aria-label={plano(t.anatomia.titulo)}>
          {t.anatomia.capas.map((c, i) => (
            <li key={c.nombre} className="anatomia-flotante" data-tarjeta={i + 1} data-activa="false">
              <span className="t-etiqueta text-frailejon">{String(i + 1).padStart(2, "0")} / 04</span>
              <h3 className="t-h3 mt-2">{c.nombre}</h3>
              <p className="mt-2 text-niebla/80">{c.texto}</p>
            </li>
          ))}
        </ol>
        <div className="anatomia-versos">
          {t.anatomia.versos.map((v, i) => (
            <p key={v} className="t-h2" data-verso={i + 1} data-activa="false" aria-label={plano(v)}>
              <Acento texto={v} />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
