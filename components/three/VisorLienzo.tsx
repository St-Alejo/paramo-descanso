"use client";

import { Component, Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Nivel } from "@/lib/capacidades";
import { Colchon } from "./Colchon";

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
  url: string;
  /** Azimut en grados al girar. */
  onRotar: (grados: number) => void;
  onListo: () => void;
  onFallo: () => void;
};

export default function VisorLienzo({ nivel, url, onRotar, onListo, onFallo }: Props) {
  return (
    <Barrera onFallo={onFallo}>
      <Canvas
        frameloop="demand"
        shadows
        dpr={nivel === "alto" ? [1, 1.75] : [1, 1.25]}
        camera={{ fov: 28, near: 0.05, far: 40, position: [2.7, 1.45, 3.1] }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.AgXToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
        aria-hidden="true"
      >
        {/* Entorno cálido hecho de paneles de luz (sin HDR externo): ventana de tarde y rebote de madera. */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.4} color="#ffe1b0" position={[2.5, 3, 3]} scale={[4, 2.5, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={0.9} color="#f2d7b4" position={[-3.5, 1.5, -1]} scale={[3, 2, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={0.5} color="#8a5a32" position={[0, -1, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
        </Environment>
        <directionalLight position={[3, 5, 2.5]} intensity={1.6} color="#ffe9c8" />
        <Suspense fallback={null}>
          <Colchon url={url} onListo={onListo} />
          <ContactShadows position={[0, -0.001, 0]} scale={5} blur={2.2} opacity={0.5} far={1.2} resolution={512} color="#2b2119" />
        </Suspense>
        <OrbitControls
          makeDefault
          target={[0, 0.12, 0]}
          enablePan={false}
          enableZoom={false}
          enableDamping
          minPolarAngle={0.35}
          maxPolarAngle={1.35}
          onChange={(e) => {
            const c = e?.target as unknown as { getAzimuthalAngle(): number } | undefined;
            if (c) onRotar(THREE.MathUtils.radToDeg(c.getAzimuthalAngle()));
          }}
        />
      </Canvas>
    </Barrera>
  );
}
