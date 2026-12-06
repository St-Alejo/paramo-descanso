import { useSyncExternalStore } from "react";

export type Nivel = "alto" | "medio" | "estatico";

function hayWebGL2(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    const ok = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

/**
 * Nivel de la experiencia 3D:
 * - estatico: reduced-motion, sin WebGL2, ahorro de datos o `?estatico=1` → renders y SVG.
 * - medio: equipos modestos o pantallas estrechas → LOD, sin sombras.
 * - alto: 3D completo.
 */
export function detectarNivel(): Nivel {
  if (typeof window === "undefined") return "estatico";
  const params = new URLSearchParams(location.search);
  if (params.get("estatico") === "1") return "estatico";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "estatico";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return "estatico";
  if (!hayWebGL2()) return "estatico";
  if (params.get("nivel") === "medio") return "medio";
  const modesto = (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4 || innerWidth < 768;
  return modesto ? "medio" : "alto";
}

// Crear un contexto WebGL2 cuesta decenas de ms: se mide en un momento ocioso, fuera de la
// hidratación (TBT), y mientras tanto el nivel es "estatico" (el mismo que pinta el servidor).
let medido: { q: string; n: Nivel } | null = null;
let programado = false;
const oyentes = new Set<() => void>();

function programarDeteccion() {
  if (programado) return;
  programado = true;
  const medir = () => {
    programado = false;
    medido = { q: location.search, n: detectarNivel() };
    oyentes.forEach((avisar) => avisar());
  };
  if ("requestIdleCallback" in window) requestIdleCallback(medir, { timeout: 1500 });
  else setTimeout(medir, 200);
}

function suscribir(avisar: () => void) {
  oyentes.add(avisar);
  if (medido?.q !== location.search) programarDeteccion();
  return () => {
    oyentes.delete(avisar);
  };
}

const nivelCliente = (): Nivel => {
  if (medido?.q === location.search) return medido.n;
  programarDeteccion();
  return "estatico";
};

/** Nivel 3D: "estatico" en el servidor, en la hidratación y hasta medir en un momento ocioso. */
export function useNivel(): Nivel {
  return useSyncExternalStore(suscribir, nivelCliente, () => "estatico");
}
