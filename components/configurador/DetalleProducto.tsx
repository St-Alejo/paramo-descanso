"use client";

import type { Locale } from "@/lib/i18n";
import type { ModeloSlug } from "@/lib/productos";
import { Configurador } from "./Configurador";

/** Ficha: visor (F5 añade el 3D) + configurador con el modelo fijo. */
export function DetalleProducto({ lang, slug }: { lang: Locale; slug: ModeloSlug }) {
  return (
    <section className="contenedor" data-testid="detalle-producto">
      <Configurador lang={lang} modeloFijo={slug} idPrefijo={`detalle-${slug}`} />
    </section>
  );
}
