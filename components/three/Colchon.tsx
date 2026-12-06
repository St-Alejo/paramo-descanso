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

/**
 * Lleva las capas del GLB hacia el estado objetivo con amortiguado. Vive fuera de React:
 * muta objetos de three por cuadro sin provocar renders.
 */
class AnimadorColchon {
  private nodos: Record<(typeof CAPAS)[number], THREE.Object3D>;
  private matLatex: THREE.MeshStandardMaterial | undefined;
  private actual: EstadoColchon | null = null;
  private tinte = new THREE.Color();

  constructor(modelo: THREE.Object3D) {
    this.nodos = {} as Record<(typeof CAPAS)[number], THREE.Object3D>;
    CAPAS.forEach((c) => (this.nodos[c] = modelo.getObjectByName(c)!));
    const m = this.nodos.latex as THREE.Mesh;
    this.matLatex = (m.isMesh ? m.material : (m.children[0] as THREE.Mesh)?.material) as THREE.MeshStandardMaterial;
  }

  /** Avanza un cuadro; devuelve true mientras no haya llegado al objetivo. */
  paso(o: EstadoColchon, dt: number, rapidez: number): boolean {
    if (!this.actual) {
      this.actual = { ...o };
      this.tinte.copy(TINTE[o.firmeza]);
    }
    const a = this.actual;
    const k = Math.min(dt, 0.05);
    a.explosion = THREE.MathUtils.damp(a.explosion, o.explosion, rapidez, k);
    a.latex = THREE.MathUtils.damp(a.latex, o.latex, rapidez, k);
    a.lana = THREE.MathUtils.damp(a.lana, o.lana, rapidez, k);
    this.tinte.lerp(TINTE[o.firmeza], 1 - Math.exp(-rapidez * k));
    const c = alturas(a);
    CAPAS.forEach((n) => (this.nodos[n].position.y = c[n]));
    this.nodos.latex.scale.y = a.latex / ALTO_GLB.latex;
    this.nodos.lana.scale.y = a.lana / ALTO_GLB.lana;
    this.matLatex?.color.copy(this.tinte);
    const resta =
      Math.abs(a.explosion - o.explosion) + Math.abs(a.latex - o.latex) + Math.abs(a.lana - o.lana) +
      Math.abs(this.tinte.r - TINTE[o.firmeza].r);
    return resta > 1e-4;
  }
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

  const animador = useMemo(() => new AnimadorColchon(modelo), [modelo]);

  useEffect(() => {
    onListo?.();
    invalidate();
  }, [onListo, invalidate]);

  useFrame((_, dt) => {
    if (animador.paso(objetivo.current, dt, rapidez)) invalidate();
  });

  return <primitive object={modelo} />;
}
