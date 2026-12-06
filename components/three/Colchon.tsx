"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { Firmeza } from "@/lib/productos";

/** Capas de abajo arriba, con el nombre de nodo del GLB. */
export const CAPAS = ["base", "yute", "latex", "lana", "funda"] as const;
const ALTO_GLB = { base: 0.08, yute: 0.006, latex: 0.16, lana: 0.04, funda: 0.05 };
export const SEPARACION = 0.2;

/** Estado mutable que se anima por cuadro (sin re-render de React). */
export type EstadoColchon = {
  explosion: number;
  latex: number;
  lana: number;
  firmeza: Firmeza;
};


const TINTE: Record<Firmeza, THREE.Color> = {
  suave: new THREE.Color(1, 1, 1),
  media: new THREE.Color(0.94, 0.9, 0.82),
  firme: new THREE.Color(0.82, 0.76, 0.62),
};

/** Altura del centro de cada capa para un estado dado. */
export function alturas(e: Pick<EstadoColchon, "explosion" | "latex" | "lana">) {
  const h = { ...ALTO_GLB, latex: e.latex, lana: e.lana };
  let y = 0;
  const centros: Record<(typeof CAPAS)[number], number> = { base: 0, yute: 0, latex: 0, lana: 0, funda: 0 };
  CAPAS.forEach((c, i) => {
    centros[c] = y + h[c] / 2 + i * SEPARACION * e.explosion;
    y += h[c];
  });
  return centros;
}

type Props = {
  url: string;
  objetivo: { current: EstadoColchon };
  /** Rapidez del amortiguado (mayor = más rápido). */
  rapidez?: number;
  onListo?: () => void;
};

export function Colchon({ url, objetivo, rapidez = 6, onListo }: Props) {
  const { scene } = useGLTF(url);
  const invalidate = useThree((s) => s.invalidate);
  const modelo = useMemo(() => {
    const copia = scene.clone(true);
    copia.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = (m.material as THREE.Material).clone();
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    return copia;
  }, [scene]);

  const nodos = useMemo(() => {
    const n = {} as Record<(typeof CAPAS)[number], THREE.Object3D>;
    CAPAS.forEach((c) => (n[c] = modelo.getObjectByName(c)!));
    return n;
  }, [modelo]);
  const matLatex = useMemo(() => {
    const m = nodos.latex as THREE.Mesh;
    return (m.isMesh ? m.material : (m.children[0] as THREE.Mesh)?.material) as THREE.MeshStandardMaterial;
  }, [nodos]);

  const actual = useMemo<EstadoColchon>(() => ({ ...objetivo.current }), [objetivo]);
  const tinte = useMemo(() => TINTE[objetivo.current.firmeza].clone(), [objetivo]);

  useEffect(() => {
    onListo?.();
    invalidate();
  }, [onListo, invalidate]);

  useFrame((_, dt) => {
    const o = objetivo.current;
    const k = Math.min(dt, 0.05);
    actual.explosion = THREE.MathUtils.damp(actual.explosion, o.explosion, rapidez, k);
    actual.latex = THREE.MathUtils.damp(actual.latex, o.latex, rapidez, k);
    actual.lana = THREE.MathUtils.damp(actual.lana, o.lana, rapidez, k);
    tinte.lerp(TINTE[o.firmeza], 1 - Math.exp(-rapidez * k));
    const c = alturas(actual);
    CAPAS.forEach((n) => (nodos[n].position.y = c[n]));
    nodos.latex.scale.y = actual.latex / ALTO_GLB.latex;
    nodos.lana.scale.y = actual.lana / ALTO_GLB.lana;
    if (matLatex) matLatex.color.copy(tinte);
    const resta =
      Math.abs(actual.explosion - o.explosion) + Math.abs(actual.latex - o.latex) + Math.abs(actual.lana - o.lana) +
      Math.abs(tinte.r - TINTE[o.firmeza].r);
    if (resta > 1e-4) invalidate();
  });

  return <primitive object={modelo} />;
}
