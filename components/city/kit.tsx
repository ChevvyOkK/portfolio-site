"use client";

import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { Color, DoubleSide, MeshBasicMaterial, type Texture } from "three";
import type { LandmarkId } from "@/lib/city/layout";

export type SignLabels = {
  name: string;
  role: string;
  server: string;
  depot: string;
  antenna: string;
  bank: string;
  construction: string;
  foundation: string;
  deadLetter: string;
  heroTag: string;
};

export type LandmarkProps = {
  labels: SignLabels;
  onSelect: (id: LandmarkId) => void;
};

/** rotation.y that turns a +z-facing plane at `from` towards `to` (both x, z). */
export function yawToward(from: readonly [number, number], to: readonly [number, number]) {
  return Math.atan2(to[0] - from[0], to[1] - from[1]);
}

/** Pointer handlers that make a landmark clickable from anywhere in the city. */
export function selectable(id: LandmarkId, onSelect: (id: LandmarkId) => void) {
  return {
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelect(id);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      document.body.style.cursor = "pointer";
    },
    onPointerOut: () => {
      document.body.style.cursor = "";
    },
  };
}

/** Emissive material; colours above 1 feed the bloom pass. */
export function glow(color: string, intensity = 1) {
  return new MeshBasicMaterial({ color: new Color(color).multiplyScalar(intensity) });
}

/** A flat neon sign. The texture is created by the caller and disposed here. */
export function Sign({
  texture,
  width,
  height,
  position,
  yaw = 0,
  intensity = 1.6,
}: {
  texture: Texture;
  width: number;
  height: number;
  position: [number, number, number];
  yaw?: number;
  intensity?: number;
}) {
  const material = useMemo(
    () =>
      new MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        color: new Color(1, 1, 1).multiplyScalar(intensity),
        fog: false,
      }),
    [texture, intensity],
  );
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={position} rotation-y={yaw} material={material}>
      <planeGeometry args={[width, height]} />
    </mesh>
  );
}
