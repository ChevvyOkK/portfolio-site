"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  BoxGeometry,
  InstancedBufferAttribute,
  InstancedMesh,
  Object3D,
  PlaneGeometry,
  Sprite,
} from "three";
import { createGlowMaterial, createVehicleMaterial } from "@/components/city/materials";
import { MONO_FONT, drawTexture } from "@/components/city/signs";
import { cityState } from "@/lib/city/store";
import { pointAt, type Vehicle } from "@/lib/city/traffic";

const CAPACITY = 90;

const COLORS = {
  pending: [2.4, 1.15, 0.3],
  hero: [0.7, 2.2, 2.8],
  acked: [0.35, 2.6, 0.9],
  dead: [2.8, 0.2, 0.12],
  tow: [2.6, 1.6, 0.2],
  gate: [2.6, 2.4, 2.0],
} as const;

function statusOf(v: Vehicle, t: number): readonly number[] {
  if (v.phase === "acked") return COLORS.acked;
  if (v.phase === "towed") return Math.sin(t * 9) > 0 ? COLORS.dead : [0.4, 0.03, 0.02];
  if (v.phase === "parked")
    return Math.sin(t * 2.4 + v.slot) > -0.3 ? COLORS.dead : [0.5, 0.04, 0.03];
  if (v.phase === "gate") return Math.sin(t * 14) > 0 ? COLORS.gate : COLORS.pending;
  return v.hero ? COLORS.hero : COLORS.pending;
}

/** Messages as vehicles: the depot simulation drawn with two instanced meshes. */
export function DepotTraffic({ tag }: { tag: string }) {
  const body = useRef<InstancedMesh>(null);
  const halo = useRef<InstancedMesh>(null);
  const label = useRef<Sprite>(null);
  const bodyGeo = useMemo(() => {
    const g = new BoxGeometry(1, 1, 1);
    g.setAttribute("aStatus", new InstancedBufferAttribute(new Float32Array(CAPACITY * 3), 3));
    return g;
  }, []);
  const haloGeo = useMemo(() => {
    const g = new PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    g.setAttribute("aStatus", new InstancedBufferAttribute(new Float32Array(CAPACITY * 3), 3));
    return g;
  }, []);
  const bodyMat = useMemo(() => createVehicleMaterial(), []);
  const haloMat = useMemo(() => createGlowMaterial(), []);
  const tagTexture = useMemo(
    () =>
      drawTexture(512, 128, (ctx) => {
        ctx.fillStyle = "#efe7d4";
        ctx.fillRect(8, 16, 496, 96);
        ctx.fillStyle = "#15120d";
        ctx.fillRect(8, 16, 18, 96);
        ctx.font = `600 44px ${MONO_FONT}, monospace`;
        ctx.textBaseline = "middle";
        ctx.fillText(tag, 44, 66);
      }),
    [tag],
  );
  const o = useMemo(() => new Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const { vehicles } = cityState.depot;
    const bodies = body.current;
    const halos = halo.current;
    if (!bodies || !halos) return;
    const status = bodyGeo.getAttribute("aStatus") as InstancedBufferAttribute;
    const haloStatus = haloGeo.getAttribute("aStatus") as InstancedBufferAttribute;
    let n = 0;
    let heroShown = false;

    const put = (
      x: number,
      z: number,
      heading: number,
      truck: boolean,
      color: readonly number[],
    ) => {
      if (n >= CAPACITY) return;
      const length = truck ? 7 : 4.4;
      const height = truck ? 2.6 : 1.5;
      o.position.set(x, height / 2 + 0.15, z);
      o.rotation.set(0, -heading, 0);
      o.scale.set(length, height, 2.1);
      o.updateMatrix();
      bodies.setMatrixAt(n, o.matrix);
      status.setXYZ(n, color[0], color[1], color[2]);
      o.position.set(x, 0.07, z);
      o.scale.set(length + 7, 1, 7);
      o.updateMatrix();
      halos.setMatrixAt(n, o.matrix);
      haloStatus.setXYZ(n, color[0] * 0.3, color[1] * 0.3, color[2] * 0.3);
      n += 1;
    };

    for (const v of vehicles) {
      const p = pointAt(v.path, v.s);
      put(p.x, p.z, p.heading, v.truck, statusOf(v, t));
      if (v.phase === "towed") {
        // the tow truck rides just ahead on the same path
        const ahead = pointAt(v.path, v.s + 7.5);
        const beacon = Math.sin(t * 12) > 0 ? COLORS.tow : [0.5, 0.3, 0.05];
        put(ahead.x, ahead.z, ahead.heading, false, beacon);
      }
      if (v.hero && label.current) {
        label.current.position.set(p.x, 5.6, p.z);
        heroShown = true;
      }
    }
    bodies.count = n;
    halos.count = n;
    bodies.instanceMatrix.needsUpdate = true;
    halos.instanceMatrix.needsUpdate = true;
    status.needsUpdate = true;
    haloStatus.needsUpdate = true;
    if (label.current) label.current.visible = heroShown;
  });

  return (
    <>
      <instancedMesh ref={body} args={[bodyGeo, bodyMat, CAPACITY]} frustumCulled={false} />
      <instancedMesh ref={halo} args={[haloGeo, haloMat, CAPACITY]} frustumCulled={false} />
      <sprite ref={label} scale={[6.4, 1.6, 1]} visible={false}>
        <spriteMaterial map={tagTexture} depthTest={false} transparent fog={false} />
      </sprite>
    </>
  );
}
