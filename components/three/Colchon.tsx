"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

/** Medidas de destino (m): largo × alto × ancho de un Queen con su zócalo. */
const DESTINO = new THREE.Vector3(2, 0.34, 1.6);

type Props = { url: string; onListo?: () => void };

/**
 * El colchón escaneado (una sola malla con textura). El GLB llega con otras proporciones:
 * se lleva a las de un Queen y se apoya en el suelo, centrado.
 */
export function Colchon({ url, onListo }: Props) {
  const { scene } = useGLTF(url);
  const invalidate = useThree((s) => s.invalidate);
  const modelo = useMemo(() => {
    const copia = scene.clone(true);
    copia.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat.isMeshStandardMaterial) {
          mat.roughness = 0.92;
          mat.metalness = 0;
        }
      }
    });
    const caja = new THREE.Box3().setFromObject(copia);
    const tam = caja.getSize(new THREE.Vector3());
    copia.scale.set(DESTINO.x / tam.x, DESTINO.y / tam.y, DESTINO.z / tam.z);
    const ajustada = new THREE.Box3().setFromObject(copia);
    const centro = ajustada.getCenter(new THREE.Vector3());
    copia.position.set(-centro.x, -ajustada.min.y, -centro.z);
    return copia;
  }, [scene]);

  useEffect(() => {
    onListo?.();
    invalidate();
  }, [onListo, invalidate]);

  return <primitive object={modelo} />;
}
