import type { Locale } from "./i18n";
import { SOBRECOSTO_DOS_LADOS, firmezas, tamanos, type Firmeza, type Modelo, type Tamano } from "./productos";

export interface Config {
  modelo: Modelo["slug"];
  tamano: Tamano;
  firmeza: Firmeza;
  dosLados: boolean;
  firmezaB: Firmeza;
}

export function calcularPrecio(modelo: Modelo, tamano: Tamano, dosLados: boolean): number {
  return modelo.precios[tamano] + (dosLados ? SOBRECOSTO_DOS_LADOS : 0);
}

const fmtEs = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const fmtEn = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** ES: "$ 6.400.000" · EN: "COP 6,400,000" (sin depender de los datos ICU del entorno). */
export function formatoCOP(valor: number, lang: Locale): string {
  if (lang === "en") return `COP ${fmtEn.format(valor)}`;
  return fmtEs.format(valor).replace(/ /g, " ");
}

/** Lee y valida una configuración desde parámetros de búsqueda. */
export function leerConfig(params: URLSearchParams, defecto: Config): Config {
  const f = params.get("f");
  const fb = params.get("fb");
  const t = params.get("t");
  const m = params.get("m");
  return {
    modelo: m === "oceta" || m === "chingaza" || m === "sumapaz" ? m : defecto.modelo,
    tamano: (tamanos as string[]).includes(t ?? "") ? (t as Tamano) : defecto.tamano,
    firmeza: (firmezas as string[]).includes(f ?? "") ? (f as Firmeza) : defecto.firmeza,
    firmezaB: (firmezas as string[]).includes(fb ?? "") ? (fb as Firmeza) : defecto.firmezaB,
    dosLados: params.get("d") === "1" ? true : params.get("d") === "0" ? false : defecto.dosLados,
  };
}

export function configAQuery(c: Config): string {
  const p = new URLSearchParams({ m: c.modelo, t: c.tamano, f: c.firmeza, d: c.dosLados ? "1" : "0" });
  if (c.dosLados) p.set("fb", c.firmezaB);
  return p.toString();
}
