"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { getDict, ruta, type Locale } from "@/lib/i18n";
import { modelos } from "@/lib/productos";
import { formatoCOP } from "@/lib/precio";
import { CorteColchon } from "@/components/ui/CorteColchon";
import { Escala } from "@/components/ui/Escala";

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
        className="coleccion-lista mb-10 flex gap-2 overflow-x-auto border-b border-niebla/15 [scrollbar-width:none]"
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
            className="relative min-h-12 shrink-0 px-4 pb-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-none text-niebla/45 transition-colors duration-500 aria-selected:text-niebla"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 100' }}
          >
            {m.nombre}
            <span
              aria-hidden="true"
              className={`absolute inset-x-4 -bottom-px h-px origin-left bg-frailejon transition-transform duration-700 ease-[var(--ease-calma)] ${i === activo ? "scale-x-100" : "scale-x-0"}`}
            />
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
          <div className="coleccion-visual relative overflow-hidden rounded-[4px] bg-lana p-6 md:p-12" data-panel-imagen="">
            <CorteColchon firmeza={m.firmezaBase} lana={m.lana} className="w-full" titulo={`${m.nombre}: ${m.capas[lang].join(", ")}`} />
          </div>
          <div className="flex flex-col gap-6" data-panel-texto="">
            <h3 className="t-h2">{m.nombre}</h3>
            <p className="t-lead text-niebla/85">{m.lema[lang]}</p>
            <p className="text-niebla/75">{m.descripcion[lang]}</p>
            <Escala valor={m.escala} etiqueta={t.comun.firmeza} className="text-frailejon" />
            <p className="flex items-baseline gap-3">
              <span className="t-etiqueta text-bruma">{t.comun.desde}</span>
              <span className="t-cifra text-3xl" data-testid={`precio-desde-${m.slug}`}>
                {formatoCOP(m.precios.sencillo, lang)}
              </span>
            </p>
            <Link href={ruta(lang, "coleccion", m.slug)} className="boton boton-claro self-start">
              {t.comun.verYConfigurar}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
