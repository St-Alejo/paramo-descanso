"use client";

import { Component, Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Nivel } from "@/lib/capacidades";
import { Colchon, type EstadoColchon } from "./Colchon";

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
  objetivo: { current: EstadoColchon };
  /** Azimut en grados al girar. */
  onRotar: (grados: number) => void;
  onListo: () => void;
  onFallo: () => void;
  registrarInvalidar: (f: () => void) => void;
};

export default function VisorLienzo({ nivel, url, objetivo, onRotar, onListo, onFallo, registrarInvalidar }: Props) {
  return (
    <Barrera onFallo={onFallo}>
      <Canvas
        frameloop="demand"
        dpr={nivel === "alto" ? [1, 1.75] : [1, 1.25]}
        camera={{ fov: 30, near: 0.05, far: 40, position: [2.6, 1.5, 2.9] }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl, invalidate }) => {
          gl.toneMapping = THREE.AgXToneMapping;
          gl.toneMappingExposure = 1.05;
          registrarInvalidar(invalidate);
        }}
        aria-hidden="true"
      >
        <hemisphereLight args={["#ffffff", "#8a7b66", 1.2]} />
        <directionalLight position={[3, 5, 2.5]} intensity={2.2} color="#fff6e8" />
        <directionalLight position={[-3, 2, -2.5]} intensity={0.6} color="#c8d0d8" />
        <Suspense fallback={null}>
          <Colchon url={url} objetivo={objetivo} onListo={onListo} />
          <ContactShadows position={[0, -0.001, 0]} scale={4.5} blur={2.4} opacity={0.4} far={1.8} resolution={512} />
        </Suspense>
        <OrbitControls
          makeDefault
          target={[0, 0.3, 0]}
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
