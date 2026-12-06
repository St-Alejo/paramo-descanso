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

let cache: { q: string; n: Nivel } | null = null;
const nivelCliente = (): Nivel => {
  if (cache?.q !== location.search) cache = { q: location.search, n: detectarNivel() };
  return cache.n;
};
const sinSuscripcion = () => () => {};

/** Nivel 3D: "estatico" en el servidor y en la hidratación; el real después, sin efectos. */
export function useNivel(): Nivel {
  return useSyncExternalStore(sinSuscripcion, nivelCliente, () => "estatico");
}
