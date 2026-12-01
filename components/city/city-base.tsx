"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  InstancedBufferAttribute,
  InstancedMesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PlaneGeometry,
  ShaderMaterial,
} from "three";
import {
  createBuildingMaterial,
  createGlowMaterial,
  createGroundMaterial,
  createVehicleMaterial,
} from "@/components/city/materials";
import {
  ambientLanes,
  CITY_EXTENT,
  generateBuildings,
  mulberry32,
  streetLights,
  type Lane,
} from "@/lib/city/layout";

export type Detail = "full" | "lite";

/** Unit box with its base on y = 0, so instance scale.y is the building height. */
function baseBox() {
  const geometry = new BoxGeometry(1, 1, 1);
  geometry.translate(0, 0.5, 0);
  return geometry;
}

export function Sky() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            float h = vDir.y;
            vec3 zenith = vec3(0.012, 0.018, 0.03);
            vec3 mid = vec3(0.03, 0.045, 0.065);
            vec3 haze = vec3(0.16, 0.085, 0.04);
            vec3 col = mix(haze, mid, smoothstep(-0.02, 0.18, h));
            col = mix(col, zenith, smoothstep(0.18, 0.7, h));
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  );
  return (
    <mesh material={material} renderOrder={-1}>
      <sphereGeometry args={[1100, 32, 16]} />
    </mesh>
  );
}

export function Stars({ count }: { count: number }) {
  const geometry = useMemo(() => {
    const rand = mulberry32(42);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = rand() * Math.PI * 2;
      const y = 0.12 + rand() * 0.88;
      const r = Math.sqrt(1 - y * y);
      positions.set([Math.cos(theta) * r * 1000, y * 1000, Math.sin(theta) * r * 1000], i * 3);
      const b = 0.35 + rand() * 0.65;
      colors.set([b, b * 0.97, b * (0.9 + rand() * 0.2)], i * 3);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(positions, 3));
    g.setAttribute("color", new BufferAttribute(colors, 3));
    return g;
  }, [count]);
  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={1.6}
        sizeAttenuation={false}
        vertexColors
        fog={false}
        transparent
        opacity={0.8}
      />
    </points>
  );
}

export function Ground() {
  const material = useMemo(() => createGroundMaterial(), []);
  return (
    <mesh rotation-x={-Math.PI / 2} material={material} receiveShadow={false}>
      <planeGeometry args={[2400, 2400]} />
    </mesh>
  );
}

export function Buildings({ detail }: { detail: Detail }) {
  const ref = useRef<InstancedMesh>(null);
  const buildings = useMemo(() => generateBuildings(detail), [detail]);
  const geometry = useMemo(() => {
    const g = baseBox();
    const params = new Float32Array(buildings.length * 4);
    buildings.forEach((b, i) => params.set([b.warmth, b.lit, b.seed, b.far ? 1 : 0], i * 4));
    g.setAttribute("aParams", new InstancedBufferAttribute(params, 4));
    return g;
  }, [buildings]);
  const material = useMemo(() => createBuildingMaterial(), []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new Object3D();
    buildings.forEach((b, i) => {
      o.position.set(b.x, 0, b.z);
      o.scale.set(b.w, b.h, b.d);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [buildings]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <instancedMesh ref={ref} args={[geometry, material, buildings.length]} frustumCulled={false} />
  );
}

export function StreetLights({ detail }: { detail: Detail }) {
  const points = useMemo(() => streetLights(detail === "full" ? 18 : 36), [detail]);
  const poles = useRef<InstancedMesh>(null);
  const heads = useRef<InstancedMesh>(null);
  const poleGeo = useMemo(() => baseBox(), []);
  const headGeo = useMemo(() => new BoxGeometry(0.9, 0.16, 0.42), []);
  const poleMat = useMemo(() => new MeshLambertMaterial({ color: "#2a2e35" }), []);
  const headMat = useMemo(
    () => new MeshBasicMaterial({ color: new Color("#ffa040").multiplyScalar(3.2) }),
    [],
  );

  useLayoutEffect(() => {
    const o = new Object3D();
    points.forEach(([x, z], i) => {
      o.position.set(x, 0, z);
      o.scale.set(0.22, 6.2, 0.22);
      o.rotation.set(0, 0, 0);
      o.updateMatrix();
      poles.current?.setMatrixAt(i, o.matrix);
      o.position.set(x, 6.2, z);
      o.scale.set(1, 1, 1);
      o.updateMatrix();
      heads.current?.setMatrixAt(i, o.matrix);
    });
    if (poles.current) poles.current.instanceMatrix.needsUpdate = true;
    if (heads.current) heads.current.instanceMatrix.needsUpdate = true;
  }, [points]);

  return (
    <>
      <instancedMesh ref={poles} args={[poleGeo, poleMat, points.length]} frustumCulled={false} />
      <instancedMesh ref={heads} args={[headGeo, headMat, points.length]} frustumCulled={false} />
    </>
  );
}

type Car = { lane: Lane; offset: number; speed: number; length: number };

/** Background traffic: white headlights one way, red tail lights the other. */
export function AmbientTraffic({ detail }: { detail: Detail }) {
  const cars = useMemo<Car[]>(() => {
    const rand = mulberry32(7);
    const list: Car[] = [];
    for (const lane of ambientLanes()) {
      const n = detail === "full" ? 2 + Math.floor(rand() * 3) : rand() < 0.5 ? 1 : 0;
      const speed = 9 + rand() * 7;
      for (let k = 0; k < n; k += 1) {
        list.push({
          lane,
          offset: rand() * CITY_EXTENT * 2,
          speed,
          length: rand() < 0.15 ? 6.5 : 4.2,
        });
      }
    }
    return list;
  }, [detail]);
  const body = useRef<InstancedMesh>(null);
  const glow = useRef<InstancedMesh>(null);
  const bodyGeo = useMemo(() => {
    const g = new BoxGeometry(1, 1, 1);
    g.setAttribute("aStatus", new InstancedBufferAttribute(new Float32Array(cars.length * 3), 3));
    return g;
  }, [cars.length]);
  const glowGeo = useMemo(() => {
    const g = new PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    const status = new Float32Array(cars.length * 3);
    for (let i = 0; i < cars.length; i += 1) status.set([0.5, 0.45, 0.36], i * 3);
    g.setAttribute("aStatus", new InstancedBufferAttribute(status, 3));
    return g;
  }, [cars.length]);
  const bodyMat = useMemo(() => createVehicleMaterial(), []);
  const glowMat = useMemo(() => createGlowMaterial(), []);
  const o = useMemo(() => new Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const span = CITY_EXTENT * 2;
    cars.forEach((car, i) => {
      const travel = ((car.offset + t * car.speed) % span) - CITY_EXTENT;
      const along = travel * car.lane.dir;
      const heading =
        car.lane.axis === "x"
          ? car.lane.dir === 1
            ? 0
            : Math.PI
          : car.lane.dir === 1
            ? Math.PI / 2
            : -Math.PI / 2;
      const x = car.lane.axis === "x" ? along : car.lane.at;
      const z = car.lane.axis === "x" ? car.lane.at : along;
      o.position.set(x, 0.75, z);
      o.rotation.set(0, -heading, 0);
      o.scale.set(car.length, 1.3, 1.9);
      o.updateMatrix();
      body.current?.setMatrixAt(i, o.matrix);
      o.position.set(
        x + Math.cos(heading) * (car.length / 2 + 4),
        0.06,
        z + Math.sin(heading) * (car.length / 2 + 4),
      );
      o.scale.set(9, 1, 4.5);
      o.updateMatrix();
      glow.current?.setMatrixAt(i, o.matrix);
    });
    if (body.current) body.current.instanceMatrix.needsUpdate = true;
    if (glow.current) glow.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={body} args={[bodyGeo, bodyMat, cars.length]} frustumCulled={false} />
      <instancedMesh ref={glow} args={[glowGeo, glowMat, cars.length]} frustumCulled={false} />
    </>
  );
}
