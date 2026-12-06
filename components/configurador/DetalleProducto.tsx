"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { ModeloSlug } from "@/lib/productos";
import type { Config } from "@/lib/precio";
import { VisorProducto } from "@/components/three/VisorProducto";
import { Configurador } from "./Configurador";

/** Ficha: visor 3D (o render) + configurador con el modelo fijo; la firmeza elegida se ve en el 3D. */
export function DetalleProducto({ lang, slug }: { lang: Locale; slug: ModeloSlug }) {
  const [config, setConfig] = useState<Config | null>(null);
  return (
    <section className="contenedor flex flex-col gap-12" data-testid="detalle-producto">
      <VisorProducto lang={lang} slug={slug} config={config} />
      <Configurador lang={lang} modeloFijo={slug} idPrefijo={`detalle-${slug}`} onCambio={setConfig} />
    </section>
  );
}
