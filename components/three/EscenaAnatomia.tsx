"use client";

import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import type { Nivel } from "@/lib/capacidades";
import { Colchon, alturas, type EstadoColchon } from "./Colchon";

/** Estado compartido con la sección: el ScrollTrigger escribe, la escena lee. */
export type EstadoAnatomia = { progreso: number; invalidar?: () => void };

const suave = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Explosión: se abre entre 10 % y 30 % y se recompone entre 78 % y 94 %. */
export const explosionEn = (p: number) => suave(0.1, 0.3, p) * (1 - suave(0.78, 0.94, p));

const EXPLOTADO = alturas({ explosion: 1, latex: 0.16, lana: 0.04 });
type Clave = { p: number; pos: [number, number, number]; mira: [number, number, number] };
/** Cámara por tramos: entero → capa a capa de arriba abajo → explotado 3/4 → cenital sobre el capitoné. */
const CLAVES: Clave[] = [
  { p: 0, pos: [2.5, 1.45, 2.7], mira: [0, 0.18, 0] },
  { p: 0.12, pos: [2.3, 1.5, 2.4], mira: [0, 0.35, 0] },
  { p: 0.22, pos: [1.55, EXPLOTADO.funda + 0.55, 1.75], mira: [0, EXPLOTADO.funda, 0] },
  { p: 0.37, pos: [1.6, EXPLOTADO.lana + 0.5, 1.8], mira: [0, EXPLOTADO.lana, 0] },
  { p: 0.52, pos: [1.7, EXPLOTADO.latex + 0.5, 1.9], mira: [0, EXPLOTADO.latex, 0] },
  { p: 0.66, pos: [1.8, EXPLOTADO.base + 0.55, 2.0], mira: [0, EXPLOTADO.base + 0.05, 0] },
  { p: 0.78, pos: [2.9, 1.75, 3.0], mira: [0, 0.6, 0] },
  { p: 0.95, pos: [0.25, 3.9, 1.35], mira: [0, 0.2, 0.3] },
  { p: 1, pos: [0.25, 3.9, 1.35], mira: [0, 0.2, 0.3] },
];

function camaraEn(p: number, pos: THREE.Vector3, mira: THREE.Vector3) {
  let i = 0;
  while (i < CLAVES.length - 2 && p > CLAVES[i + 1].p) i++;
  const a = CLAVES[i];
  const b = CLAVES[i + 1];
  const t = suave(a.p, b.p, p);
  pos.set(...a.pos).lerp(new THREE.Vector3(...b.pos), t);
  mira.set(...a.mira).lerp(new THREE.Vector3(...b.mira), t);
}

function Coreografia({ estado, objetivo }: { estado: { current: EstadoAnatomia }; objetivo: { current: EstadoColchon } }) {
  const { camera, invalidate, size } = useThree();
  const p = useRef(estado.current.progreso);
  // Las claves están encuadradas para 16:10; en vertical la cámara se aleja para que el colchón quepa a lo ancho.
  const alejar = Math.max(1, Math.pow(1.45 / (size.width / size.height), 0.85));
  const pos = useMemo(() => new THREE.Vector3(), []);
  const mira = useMemo(() => new THREE.Vector3(), []);
  estado.current.invalidar = invalidate;
  useFrame((_, dt) => {
    const destino = estado.current.progreso;
    p.current = THREE.MathUtils.damp(p.current, destino, 5, Math.min(dt, 0.05));
    if (Math.abs(p.current - destino) < 1e-4) p.current = destino;
    objetivo.current.explosion = explosionEn(p.current);
    camaraEn(p.current, pos, mira);
    camera.position.copy(pos.sub(mira).multiplyScalar(alejar).add(mira));
    camera.lookAt(mira);
    if (p.current !== destino) invalidate();
  });
  return null;
}

class Barrera extends Component<{ onFallo: () => void; children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() {
    return { fallo: true };
  }
  componentDidCatch() {
    this.props.onFallo();
  }
  render() {
    return this.state.fallo ? null : this.props.children;
  }
}

type Props = {
  nivel: Exclude<Nivel, "estatico">;
  /** URL blob del GLB (ver cargarModelo). */
  url: string;
  estado: { current: EstadoAnatomia };
  onListo: () => void;
  onFallo: () => void;
};

export default function EscenaAnatomia({ nivel, url, estado, onListo, onFallo }: Props) {
  const objetivo = useRef<EstadoColchon>({ explosion: 0, latex: 0.16, lana: 0.04, firmeza: "media" });
  return (
    <Barrera onFallo={onFallo}>
      <Canvas
        frameloop="demand"
        dpr={nivel === "alto" ? [1, 1.75] : [1, 1.25]}
        camera={{ fov: 32, near: 0.05, far: 40, position: [2.5, 1.45, 2.7] }}
        gl={{ antialias: nivel === "alto", powerPreference: "high-performance", alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.AgXToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
        aria-hidden="true"
      >
        <hemisphereLight args={["#f2efe7", "#3d4d3a", 1.1]} />
        <directionalLight position={[3, 5, 2.5]} intensity={2.4} color="#fff6e8" />
        <directionalLight position={[-3, 2, -2.5]} intensity={0.7} color="#c8d0d8" />
        <Suspense fallback={null}>
          <Colchon url={url} objetivo={objetivo} onListo={onListo} rapidez={8} />
          {nivel === "alto" && (
            <ContactShadows position={[0, -0.001, 0]} scale={4.5} blur={2.6} opacity={0.55} far={1.6} resolution={512} color="#000000" />
          )}
        </Suspense>
        <Coreografia estado={estado} objetivo={objetivo} />
      </Canvas>
    </Barrera>
  );
}
