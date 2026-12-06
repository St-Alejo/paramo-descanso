"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { modelos } from "@/lib/productos";
import { formatoCOP } from "@/lib/precio";
import Image from "next/image";
import recorte from "@/public/img/v2/colchon-recorte.webp";
import { Escala } from "@/components/ui/Escala";

/** Color del disco de cada modelo: firme sobre oliva, media sobre ruana, suave sobre frailejón. */
const DISCO: Record<string, string> = { oceta: "#55552f", chingaza: "#8f4426", sumapaz: "#d9a93a" };

/** Pestañas de modelos (role=tablist, flechas, Inicio/Fin). Sin JS se ven los tres paneles. */
export function ColeccionTabs({ lang }: { lang: Locale }) {
  const t = getDict(lang);
  const [activo, setActivo] = useState(1);
  const base = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const elegir = (i: number, foco = false) => {
    const n = (i + modelos.length) % modelos.length;
    setActivo(n);
    if (foco) tabs.current[n]?.focus();
  };

  return (
    <div className="coleccion-tabs" data-activo={modelos[activo].slug} data-testid="coleccion-tabs">
      <div
        role="tablist"
        aria-label={t.coleccion.tabsLabel}
        className="coleccion-lista mb-12 flex flex-wrap gap-x-6 gap-y-1 md:mb-16 md:gap-x-10"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") elegir(activo + 1, true);
          else if (e.key === "ArrowLeft") elegir(activo - 1, true);
          else if (e.key === "Home") elegir(0, true);
          else if (e.key === "End") elegir(modelos.length - 1, true);
          else return;
          e.preventDefault();
        }}
      >
        {modelos.map((m, i) => (
          <button
            key={m.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${m.slug}`}
            aria-selected={i === activo}
            aria-controls={`${base}-panel-${m.slug}`}
            tabIndex={i === activo ? 0 : -1}
            data-testid={`tab-${m.slug}`}
            onClick={() => elegir(i)}
            className="coleccion-tab flex min-h-12 shrink-0 items-center gap-3 font-display text-[clamp(1.5rem,3.4vw,3rem)] leading-none text-piedra transition-colors duration-500 hover:text-turba aria-selected:text-turba"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 100' }}
          >
            <span aria-hidden="true" className="coleccion-punto" style={{ background: DISCO[m.slug] }} />
            {m.nombre}
          </button>
        ))}
      </div>

      {modelos.map((m, i) => (
        <div
          key={m.slug}
          role="tabpanel"
          id={`${base}-panel-${m.slug}`}
          aria-labelledby={`${base}-tab-${m.slug}`}
          data-activo={i === activo ? "true" : "false"}
          data-testid={`panel-${m.slug}`}
          className="coleccion-panel grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center"
        >
          <div className="coleccion-visual" data-panel-imagen="" style={{ "--disco": DISCO[m.slug] } as React.CSSProperties}>
            <span aria-hidden="true" className="coleccion-disco" />
            <Image
              src={recorte}
              alt={`${m.nombre}: ${m.capas[lang].join(", ")}`}
              sizes="(min-width: 768px) 50vw, 100vw"
              quality={70}
              className="coleccion-colchon"
            />
          </div>
          <div className="flex flex-col gap-6" data-panel-texto="">
            <h3 className="t-h2">{m.nombre}</h3>
            <p className="t-lead">{m.lema[lang]}</p>
            <p className="secundario max-w-[48ch]">{m.descripcion[lang]}</p>
            <Escala valor={m.escala} etiqueta={t.comun.firmeza} className="text-ocre" />
            <p className="flex items-baseline gap-3">
              <span className="t-etiqueta secundario">{t.comun.desde}</span>
              <span className="t-cifra text-3xl" data-testid={`precio-desde-${m.slug}`}>
                {formatoCOP(m.precios.sencillo, lang)}
              </span>
            </p>
            <Link href={ruta(lang, "coleccion", m.slug)} className="boton boton-primario self-start">
              {t.comun.verYConfigurar}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
