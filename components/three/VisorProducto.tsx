"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDict, type Locale } from "@/lib/i18n";
import { useNivel, type Nivel } from "@/lib/capacidades";
import { getModelo, type ModeloSlug } from "@/lib/productos";
import type { Config } from "@/lib/precio";
import capasFoto from "@/public/img/v2/capas-foto.webp";
import { URL_MODELO, cargarModelo } from "./datos";

const VisorLienzo = dynamic(() => import("./VisorLienzo"), { ssr: false });

type Props = { lang: Locale; slug: ModeloSlug; config: Config | null };

/**
 * Visor 3D orbitable. «Ver por dentro» funde a la foto de las cuatro capas separadas (el modelo es
 * una sola malla escaneada). Sin 3D muestra el render del modelo.
 */
export function VisorProducto({ lang, slug, config }: Props) {
  const t = getDict(lang).paginas.detalle;
  const modelo = getModelo(slug)!;
  const detectado = useNivel();
  const [fallo, setFallo] = useState(false);
  const nivel: Nivel = fallo ? "estatico" : detectado;
  const [montar, setMontar] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [explotado, setExplotado] = useState(false);
  const [listo, setListo] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  // three (~250 KB gzip) se pide cuando el visor está cerca y la persona ya interactuó con la
  // página: la carga inicial no paga ese coste y, mientras tanto, se ve el render como póster.
  useEffect(() => {
    if (nivel === "estatico" || !caja.current) return;
    let visible = false;
    let interaccion = false;
    const eventos = ["scroll", "pointermove", "pointerdown", "touchstart", "keydown", "wheel"] as const;
    const probar = () => {
      if (!visible || !interaccion) return;
      setMontar(true);
      limpiar();
    };
    const alInteractuar = () => {
      interaccion = true;
      probar();
    };
    const io = new IntersectionObserver((e) => {
      visible = e.some((x) => x.isIntersecting);
      probar();
    }, { rootMargin: "100% 0px" });
    const limpiar = () => {
      io.disconnect();
      eventos.forEach((ev) => removeEventListener(ev, alInteractuar));
    };
    eventos.forEach((ev) => addEventListener(ev, alInteractuar, { passive: true, once: true }));
    io.observe(caja.current);
    return limpiar;
  }, [nivel]);

  const onRotar = useCallback((g: number) => {
    if (caja.current) caja.current.dataset.rotacion = g.toFixed(1);
  }, []);
  const onFallo = useCallback(() => {
    setMontar(false);
    setFallo(true);
  }, []);

  useEffect(() => {
    if (!montar || nivel === "estatico") return;
    let vivo = true;
    cargarModelo(URL_MODELO[nivel]).then((u) => vivo && setUrl(u), () => vivo && onFallo());
    return () => {
      vivo = false;
    };
  }, [montar, nivel, onFallo]);

  const tresD = nivel !== "estatico";
  return (
    <div
      ref={caja}
      className="visor relative overflow-hidden rounded-md bg-lana"
      data-testid="visor"
      data-modo={tresD ? "3d" : "estatico"}
      data-explotado={explotado ? "true" : "false"}
      data-listo={listo ? "true" : "false"}
      data-firmeza={config?.firmeza ?? modelo.firmezaBase}
    >
      <div className="aspect-[4/3] w-full md:aspect-[16/8]">
        {tresD ? (
          <div className="absolute inset-0 cursor-grab active:cursor-grabbing" role="img" aria-label={`${t.visorAlt} ${modelo.nombre}`}>
            {!listo && (
              <Image src={modelo.imagen} alt="" fill sizes="(min-width: 768px) 90vw, 100vw" quality={70} className="object-cover" data-testid="visor-poster" />
            )}
            {montar && url && (
              <VisorLienzo
                nivel={nivel}
                url={url}
                onRotar={onRotar}
                onListo={() => setListo(true)}
                onFallo={onFallo}
              />
            )}
            <Image
              src={capasFoto}
              alt=""
              fill
              sizes="(min-width: 768px) 90vw, 100vw"
              quality={70}
              className={`visor-capas bg-[#d2bda4] object-contain transition-opacity duration-700 ease-[var(--ease-calma)] ${explotado ? "opacity-100" : "pointer-events-none opacity-0"}`}
              data-testid="visor-capas"
            />
          </div>
        ) : (
          <Image
            src={modelo.imagen}
            alt={`${t.visorAlt} ${modelo.nombre}`}
            fill
            sizes="(min-width: 768px) 90vw, 100vw"
            quality={75}
            className="object-cover"
            data-testid="visor-render"
          />
        )}
      </div>
      {tresD && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:items-center md:p-6">
          <span className="t-etiqueta secundario max-w-[9rem] md:max-w-none">{t.arrastra}</span>
          <button
            type="button"
            className="boton boton-primario pointer-events-auto"
            aria-pressed={explotado}
            onClick={() => setExplotado((v) => !v)}
            data-testid="ver-por-dentro"
          >
            {explotado ? t.verEntero : t.verPorDentro}
          </button>
        </div>
      )}
    </div>
  );
}
