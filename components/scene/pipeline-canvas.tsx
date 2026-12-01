"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Grid, Line } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Procedural 3D architecture topology: a spinning central server core surrounded by four
 * holographic subsystem nodes (Game Server, RabbitMQ, Discord/Ops, MariaDB) connected by
 * luminous spline conduits with animated packets and an ambient particle field.
 */

const AMBER = "#ffb224";
const TEAL = "#3be8c6";
const DIM = "#3b4856";
const BG = "#07090d";

type NodeDef = { pos: THREE.Vector3; color: string; height: number };

const NODES: NodeDef[] = [
  { pos: new THREE.Vector3(-5.8, 0, 0.5), color: AMBER, height: 2.3 }, // Game Server
  { pos: new THREE.Vector3(-0.6, 0, -4.6), color: AMBER, height: 1.9 }, // RabbitMQ
  { pos: new THREE.Vector3(5.6, 0, -0.8), color: TEAL, height: 2.1 }, // Discord + Web Ops
  { pos: new THREE.Vector3(-1.8, 0, 5.4), color: TEAL, height: 2.5 }, // MariaDB
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [2, 3],
];

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    v(3.4, 7.2, 15.2),
    v(-8.4, 3.8, 5.2),
    v(2.4, 4.1, 0.8),
    v(9.2, 3.7, 4.8),
    v(2.2, 3.9, 10.6),
    v(0.4, 10.5, 16.5),
  ],
  false,
  "catmullrom",
  0.5,
);

const LOOK_PATH = new THREE.CatmullRomCurve3(
  [
    v(-0.5, 0.8, 0),
    v(-5.8, 1.4, 0.5),
    v(-0.6, 1.2, -4.6),
    v(5.6, 1.3, -0.8),
    v(-1.8, 1.4, 5.4),
    v(0, 0.8, 0),
  ],
  false,
  "catmullrom",
  0.5,
);

function activeNode(p: number): number {
  if (p < 0.16) return -1;
  return Math.min(3, Math.floor((p - 0.16) / 0.21));
}

function CentralCore({ lite }: { lite: boolean }) {
  const outer = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y += dt * 0.35;
      outer.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ringA.current) {
      ringA.current.rotation.z += dt * 0.5;
    }
    if (ringB.current) {
      ringB.current.rotation.x -= dt * 0.4;
    }
  });

  return (
    <group position={[0, 1.8, 0]}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.05, lite ? 0 : 1]} />
        <meshBasicMaterial color={AMBER} wireframe transparent opacity={0.28} toneMapped={false} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.85} toneMapped={false} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.02, 8, lite ? 36 : 64]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, Math.PI / 3, 0]}>
        <torusGeometry args={[2.1, 0.015, 8, lite ? 36 : 64]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  );
}

function DataParticles({ lite }: { lite: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = lite ? 80 : 200;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 30;
      arr[i * 3 + 1] = 0.5 + rand() * 8.5;
      arr[i * 3 + 2] = (rand() - 0.5) * 30;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.025;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#94a3b8" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function SubsystemNode({
  def,
  index,
  activeRef,
  lite,
}: {
  def: NodeDef;
  index: number;
  activeRef: React.RefObject<number>;
  lite: boolean;
}) {
  const halo = useRef<THREE.Mesh>(null);
  const beacon = useRef<THREE.Mesh>(null);
  const lines = useRef<THREE.LineBasicMaterial>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);

  const geo = useMemo(() => new THREE.CylinderGeometry(0.95, 1.15, def.height, 6), [def.height]);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);
  const color = useMemo(() => new THREE.Color(def.color), [def.color]);
  const dim = useMemo(() => new THREE.Color(DIM), []);

  useFrame(({ clock }, dt) => {
    const on = activeRef.current === index;
    const t = clock.elapsedTime;
    if (lines.current) lines.current.color.lerp(on ? color : dim, 1 - Math.exp(-dt * 6));
    if (glow.current) {
      glow.current.opacity += ((on ? 0.95 : 0.22) - glow.current.opacity) * (1 - Math.exp(-dt * 6));
    }
    if (halo.current) {
      halo.current.rotation.z += dt * (on ? 1.4 : 0.35);
      const scale = on ? 1.15 + Math.sin(t * 4) * 0.06 : 1;
      halo.current.scale.setScalar(scale);
    }
    if (beacon.current) {
      beacon.current.position.y = def.height + 0.55 + Math.sin(t * 2.2 + index) * 0.14;
      beacon.current.rotation.y += dt * 1.1;
    }
  });

  return (
    <group position={def.pos}>
      <mesh geometry={geo} position={[0, def.height / 2, 0]}>
        <meshStandardMaterial color="#131c26" roughness={0.55} metalness={0.3} />
      </mesh>
      <lineSegments geometry={edges} position={[0, def.height / 2, 0]}>
        <lineBasicMaterial ref={lines} color={DIM} />
      </lineSegments>
      <mesh ref={halo} position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.025, 8, lite ? 24 : 48]} />
        <meshBasicMaterial
          ref={glow}
          color={def.color}
          transparent
          opacity={0.22}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={beacon} position={[0, def.height + 0.55, 0]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshBasicMaterial color={def.color} wireframe toneMapped={false} />
      </mesh>
    </group>
  );
}

function Packets({ activeRef, lite }: { activeRef: React.RefObject<number>; lite: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const per = lite ? 5 : 10;

  const curves = useMemo(
    () =>
      EDGES.map(([a, b]) => {
        const from = NODES[a]!.pos.clone().setY(NODES[a]!.height + 0.45);
        const to = NODES[b]!.pos.clone().setY(NODES[b]!.height + 0.45);
        const mid = from.clone().lerp(to, 0.5).setY(4.4);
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
      const [a, b] = EDGES[e]!;
      const hot = active === a || active === b;
      const speed = hot ? 0.34 : 0.12;
      for (let i = 0; i < per; i++) {
        const idx = e * per + i;
        const back = i % 3 === 2;
        let u = (i / per + t * speed) % 1;
        if (back) u = 1 - u;
        curve.getPoint(u, point);
        dummy.position.copy(point);
        dummy.scale.setScalar(hot ? 1.45 : 0.85);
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
        ref={(inst) => {
          mesh.current = inst;
          if (!inst) return;
          const c = new THREE.Color();
          for (let i = 0; i < count; i++) {
            c.set((i % per) % 3 === 2 ? TEAL : AMBER);
            inst.setColorAt(i, c);
          }
          if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        }}
        args={[undefined, undefined, count]}
        frustumCulled={false}
      >
        <octahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {curves.map((curve, i) => (
        <Line
          key={i}
          points={curve.getPoints(26)}
          color={i % 2 === 0 ? AMBER : TEAL}
          lineWidth={1}
          transparent
          opacity={0.28}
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
    smooth.current += (target - smooth.current) * (1 - Math.exp(-dt * 4.5));
    const p = smooth.current;
    CAMERA_PATH.getPoint(p, pos);
    LOOK_PATH.getPoint(p, look);
    camera.position.copy(pos);
    if (!lite) {
      camera.position.x += pointer.x * 0.75;
      camera.position.y += pointer.y * 0.35;
    }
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
      <fog attach="fog" args={[BG, 14, lite ? 34 : 44]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[8, 14, 6]} intensity={2.2} color="#ffd9a0" />
      <pointLight position={[5, 4, -1]} intensity={16} color={TEAL} distance={15} />
      <pointLight position={[-6, 4, 0]} intensity={16} color={AMBER} distance={15} />
      <Grid
        position={[0, 0.001, 0]}
        args={[80, 80]}
        cellSize={1}
        cellThickness={0.55}
        cellColor="#131d29"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#213244"
        fadeDistance={lite ? 30 : 42}
        fadeStrength={1.6}
        infiniteGrid
      />
      <CentralCore lite={lite} />
      <DataParticles lite={lite} />
      {NODES.map((def, i) => (
        <SubsystemNode key={i} def={def} index={i} activeRef={activeRef} lite={lite} />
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
      camera={{ fov: 42, near: 0.1, far: 80, position: [3.4, 7.2, 15.2] }}
      aria-hidden
    >
      <Scene progress={progress} lite={lite} />
    </Canvas>
  );
}
