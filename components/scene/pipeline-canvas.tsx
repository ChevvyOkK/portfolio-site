"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A procedural city of data: four racks (game server, RabbitMQ, Discord, MariaDB) on a grid
 * of dark towers. Packets travel along arcs between racks. Scroll progress drives a camera
 * that flies a spline through the racks. Everything is generated here: no models, no textures.
 */

const AMBER = "#ffb224";
const TEAL = "#4fd1c5";
const DIM = "#4a5560";
const BG = "#0a0d10";

type NodeDef = { pos: THREE.Vector3; color: string };

const NODES: NodeDef[] = [
  { pos: new THREE.Vector3(-6, 0, 0), color: AMBER }, // game server
  { pos: new THREE.Vector3(-1, 0, -4), color: AMBER }, // RabbitMQ
  { pos: new THREE.Vector3(5, 0, -1), color: TEAL }, // Discord
  { pos: new THREE.Vector3(-3, 0, 5), color: TEAL }, // MariaDB
];

/** [from, to] pairs: server-queue, queue-discord, server-db */
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
];

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [v(3, 8, 15), v(-9, 3.6, 5), v(3, 3.8, 1), v(9, 3.6, 5), v(2, 3.8, 11), v(0, 12, 17)],
  false,
  "catmullrom",
  0.5,
);
const LOOK_PATH = new THREE.CatmullRomCurve3(
  [v(-1, 0, -1), v(-6, 1, 0), v(-1, 1, -4), v(5, 1, -1), v(-3, 1, 5), v(0, 0, 0)],
  false,
  "catmullrom",
  0.5,
);

/** Chapters start after the hero: p in [0.2, 1] is split between the four racks. */
function activeNode(p: number): number {
  if (p < 0.18) return -1;
  return Math.min(3, Math.floor((p - 0.18) / 0.205));
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Towers({ lite }: { lite: boolean }) {
  const { matrices, count } = useMemo(() => {
    const rand = mulberry32(7);
    const step = lite ? 3.4 : 2.3;
    const extent = lite ? 20 : 26;
    const list: THREE.Matrix4[] = [];
    const m = new THREE.Matrix4();
    for (let x = -extent; x <= extent; x += step) {
      for (let z = -extent; z <= extent; z += step) {
        const jx = x + (rand() - 0.5) * 0.5;
        const jz = z + (rand() - 0.5) * 0.5;
        const nearNode = NODES.some((n) => Math.hypot(n.pos.x - jx, n.pos.z - jz) < 3.4);
        const centerLane = Math.abs(jx) < 1.1 || Math.abs(jz) < 1.1;
        if (nearNode || centerLane || rand() < 0.28) continue;
        const dist = Math.hypot(jx, jz);
        const h = 0.4 + rand() * 1.8 + Math.min(dist / 9, 2.6) * rand();
        const w = 0.8 + rand() * 0.7;
        m.compose(
          new THREE.Vector3(jx, h / 2, jz),
          new THREE.Quaternion(),
          new THREE.Vector3(w, h, w),
        );
        list.push(m.clone());
      }
    }
    return { matrices: list, count: list.length };
  }, [lite]);

  return (
    <instancedMesh
      ref={(mesh) => {
        if (!mesh) return;
        matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
        mesh.instanceMatrix.needsUpdate = true;
      }}
      args={[undefined, undefined, count]}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#26323f" roughness={0.85} metalness={0.1} />
    </instancedMesh>
  );
}

function Rack({
  def,
  index,
  activeRef,
}: {
  def: NodeDef;
  index: number;
  activeRef: React.RefObject<number>;
}) {
  const lines = useRef<THREE.LineBasicMaterial>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);
  const geo = useMemo(() => new THREE.BoxGeometry(2.2, 0.5, 1.5), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);
  const color = useMemo(() => new THREE.Color(def.color), [def.color]);
  const dim = useMemo(() => new THREE.Color(DIM), []);

  useFrame((_, dt) => {
    const on = activeRef.current === index;
    if (lines.current) lines.current.color.lerp(on ? color : dim, 1 - Math.exp(-dt * 6));
    if (glow.current)
      glow.current.opacity += ((on ? 0.9 : 0.15) - glow.current.opacity) * (1 - Math.exp(-dt * 6));
  });

  return (
    <group position={def.pos}>
      {[0.3, 0.95, 1.6].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh geometry={geo}>
            <meshStandardMaterial color="#2a3846" roughness={0.7} metalness={0} />
          </mesh>
          <lineSegments geometry={edges}>
            <lineBasicMaterial ref={y === 0.3 ? lines : undefined} color={DIM} />
          </lineSegments>
          <mesh position={[-0.7, 0, 0.76]}>
            <boxGeometry args={[0.5, 0.06, 0.02]} />
            <meshBasicMaterial
              ref={y === 0.3 ? glow : undefined}
              color={def.color}
              transparent
              opacity={0.15}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const PER_EDGE = 9;

function Packets({ activeRef, lite }: { activeRef: React.RefObject<number>; lite: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const per = lite ? 5 : PER_EDGE;

  const curves = useMemo(
    () =>
      EDGES.map(([a, b]) => {
        const from = NODES[a].pos.clone().setY(1.6);
        const to = NODES[b].pos.clone().setY(1.6);
        const mid = from.clone().lerp(to, 0.5).setY(4.2);
        return new THREE.QuadraticBezierCurve3(from, mid, to);
      }),
    [],
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const point = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    const active = activeRef.current;
    curves.forEach((curve, e) => {
      const [a, b] = EDGES[e];
      const hot = active === a || active === b;
      const speed = hot ? 0.28 : 0.1;
      for (let i = 0; i < per; i++) {
        const idx = e * per + i;
        const back = i % 3 === 2; // every third packet is an ack travelling the other way
        let u = (i / per + t * speed) % 1;
        if (back) u = 1 - u;
        curve.getPoint(u, point);
        dummy.position.copy(point);
        const s = hot ? 1.4 : 0.8;
        dummy.scale.setScalar(s);
        dummy.rotation.set(t * 2 + i, t * 1.5, 0);
        dummy.updateMatrix();
        m.setMatrixAt(idx, dummy.matrix);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  });

  const count = EDGES.length * per;

  return (
    <>
      <instancedMesh
        ref={(mesh2) => {
          mesh.current = mesh2;
          if (!mesh2) return;
          const c = new THREE.Color();
          for (let i = 0; i < count; i++) {
            c.set((i % per) % 3 === 2 ? TEAL : AMBER);
            mesh2.setColorAt(i, c);
          }
          if (mesh2.instanceColor) mesh2.instanceColor.needsUpdate = true;
        }}
        args={[undefined, undefined, count]}
        frustumCulled={false}
      >
        <octahedronGeometry args={[0.16, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {curves.map((curve, i) => (
        <Line
          key={i}
          points={curve.getPoints(28)}
          color={DIM}
          lineWidth={1}
          transparent
          opacity={0.55}
        />
      ))}
    </>
  );
}

function CameraRig({
  progress,
  activeRef,
  lite,
}: {
  progress: MotionValue<number>;
  activeRef: React.RefObject<number>;
  lite: boolean;
}) {
  const smooth = useRef(0);
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, camera }, dt) => {
    const target = Math.min(1, Math.max(0, progress.get()));
    smooth.current += (target - smooth.current) * (1 - Math.exp(-dt * 4));
    const p = smooth.current;
    CAMERA_PATH.getPoint(p, pos);
    LOOK_PATH.getPoint(p, look);
    camera.position.copy(pos);
    if (!lite) camera.position.x += pointer.x * 0.6;
    camera.lookAt(look);
    activeRef.current = activeNode(target);
  });

  return null;
}

function Scene({ progress, lite }: { progress: MotionValue<number>; lite: boolean }) {
  const activeRef = useRef(-1);

  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 14, lite ? 38 : 46]} />
      <ambientLight intensity={1.3} />
      <directionalLight position={[8, 14, 6]} intensity={2.4} color="#ffd9a0" />
      <pointLight position={[5, 4, -1]} intensity={14} color={TEAL} distance={14} />
      <pointLight position={[-6, 4, 0]} intensity={14} color={AMBER} distance={14} />
      <Grid
        position={[0, 0.001, 0]}
        args={[80, 80]}
        cellSize={1}
        cellThickness={0.6}
        cellColor="#1b242d"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#2b3947"
        fadeDistance={lite ? 34 : 44}
        fadeStrength={1.5}
        infiniteGrid
      />
      <Towers lite={lite} />
      {NODES.map((def, i) => (
        <Rack key={i} def={def} index={i} activeRef={activeRef} />
      ))}
      <Packets activeRef={activeRef} lite={lite} />
      <CameraRig progress={progress} activeRef={activeRef} lite={lite} />
    </>
  );
}

export default function PipelineCanvas({
  progress,
  lite,
  running,
}: {
  progress: MotionValue<number>;
  lite: boolean;
  running: boolean;
}) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={lite ? 1 : [1, 1.5]}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 42, near: 0.1, far: 80, position: [3, 8, 15] }}
      aria-hidden
    >
      <Scene progress={progress} lite={lite} />
    </Canvas>
  );
}
