"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D RP-Server Command Kiosk diorama:
 * - Overview (-1): three-quarter view of the whole illuminated dev desk & server booth
 * - 0 (Game Server): dual CEF monitors + command desk
 * - 1 (RabbitMQ): elevated cable conduit & glowing message lanterns
 * - 2 (Discord + Web Ops): relay antenna dish & comms beacon
 * - 3 (MariaDB): 3-tier server rack + vault lock cube
 */

const CORAL = "#ff4d2e";
const MINT = "#3be8c6";
const AMBER = "#ffb224";
const STAGE_BG = "#0b0d13";

type CameraTarget = { pos: THREE.Vector3; look: THREE.Vector3 };

const CAMERA_PRESETS: Record<number, CameraTarget> = {
  [-1]: { pos: new THREE.Vector3(7.4, 5.3, 10.8), look: new THREE.Vector3(-2.4, 1.1, 0.0) },
  0: { pos: new THREE.Vector3(1.8, 3.0, 5.2), look: new THREE.Vector3(-2.1, 1.5, 0.8) },
  1: { pos: new THREE.Vector3(3.4, 4.4, 4.2), look: new THREE.Vector3(0.0, 2.5, -0.4) },
  2: { pos: new THREE.Vector3(5.6, 3.6, 4.0), look: new THREE.Vector3(2.3, 1.9, -0.6) },
  3: { pos: new THREE.Vector3(1.4, 3.4, 4.8), look: new THREE.Vector3(0.2, 1.7, -1.5) },
};

const CABLE_CURVES = [
  new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.0, 0.9, 0.9),
    new THREE.Vector3(-1.2, 0.25, 0.1),
    new THREE.Vector3(-0.3, 0.25, -0.8),
    new THREE.Vector3(0.1, 1.0, -1.4),
  ]),
  new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.4, 2.2, -1.4),
    new THREE.Vector3(1.3, 3.0, -1.0),
    new THREE.Vector3(2.2, 2.1, -0.6),
  ]),
  new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.1, 2.1, 0.5),
    new THREE.Vector3(0.0, 3.3, 0.0),
    new THREE.Vector3(2.2, 2.2, -0.5),
  ]),
];

function KioskStructure({ activeIndex }: { activeIndex: number }) {
  const dishRef = useRef<THREE.Mesh>(null);
  const vaultRef = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);

  useFrame((_, dt) => {
    elapsed.current += dt;
    if (dishRef.current) {
      dishRef.current.rotation.y += dt * (activeIndex === 2 ? 1.5 : 0.45);
    }
    if (vaultRef.current) {
      vaultRef.current.rotation.y += dt * (activeIndex === 3 ? 1.3 : 0.4);
      vaultRef.current.position.y = 2.65 + Math.sin(elapsed.current * 2.2) * 0.08;
    }
  });

  return (
    <group>
      {/* Asphalt stage disc & raised kiosk deck */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <cylinderGeometry args={[6.4, 6.6, 0.16, 48]} />
        <meshStandardMaterial color="#121620" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.1, -0.2]}>
        <boxGeometry args={[6.6, 0.2, 4.4]} />
        <meshStandardMaterial color="#191e2b" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Four canopy posts + overhead illuminated roof frame */}
      {[
        [-3.0, 1.9, -2.1],
        [3.0, 1.9, -2.1],
        [-3.0, 1.9, 1.7],
        [3.0, 1.9, 1.7],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x!, y!, z!]}>
          <boxGeometry args={[0.14, 3.4, 0.14]} />
          <meshStandardMaterial color="#272e3f" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 3.65, -0.2]}>
        <boxGeometry args={[6.5, 0.18, 4.3]} />
        <meshStandardMaterial color="#151923" metalness={0.35} roughness={0.6} />
      </mesh>
      {/* Glowing canopy trim */}
      <mesh position={[0, 3.54, 1.92]}>
        <boxGeometry args={[6.3, 0.06, 0.06]} />
        <meshBasicMaterial color={CORAL} toneMapped={false} />
      </mesh>
      <mesh position={[0, 3.54, -2.32]}>
        <boxGeometry args={[6.3, 0.06, 0.06]} />
        <meshBasicMaterial color={MINT} toneMapped={false} />
      </mesh>

      {/* Node 0: Game Server Command Desk + Dual Monitors (left) */}
      <group position={[-2.0, 0.2, 0.7]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[2.1, 0.12, 1.15]} />
          <meshStandardMaterial color="#2c3345" roughness={0.6} />
        </mesh>
        {[-0.85, 0.85].map((lx, i) => (
          <mesh key={i} position={[lx, 0.25, 0]}>
            <boxGeometry args={[0.1, 0.5, 0.9]} />
            <meshStandardMaterial color="#1d222e" />
          </mesh>
        ))}
        {/* Left & Right Angled Monitors */}
        <group position={[-0.45, 1.05, -0.15]} rotation={[0, 0.2, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 0.58, 0.06]} />
            <meshStandardMaterial color="#0d1017" />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.82, 0.48]} />
            <meshBasicMaterial color={activeIndex === 0 ? AMBER : "#274754"} toneMapped={false} />
          </mesh>
        </group>
        <group position={[0.5, 1.05, -0.15]} rotation={[0, -0.22, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 0.58, 0.06]} />
            <meshStandardMaterial color="#0d1017" />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.82, 0.48]} />
            <meshBasicMaterial color={activeIndex === 0 ? CORAL : MINT} toneMapped={false} />
          </mesh>
        </group>
        {/* Keyboard */}
        <mesh position={[0, 0.63, 0.25]}>
          <boxGeometry args={[0.75, 0.04, 0.24]} />
          <meshStandardMaterial color="#3c4459" />
        </mesh>
      </group>

      {/* Node 3: MariaDB + Redis Server Rack + Floating Vault Cube (center-back) */}
      <group position={[0.2, 0.2, -1.5]}>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[1.4, 2.1, 1.1]} />
          <meshStandardMaterial color="#161a24" metalness={0.4} roughness={0.5} />
        </mesh>
        {[0.45, 0.95, 1.45, 1.85].map((y, idx) => (
          <group key={y} position={[0, y, 0.56]}>
            <mesh>
              <boxGeometry args={[1.15, 0.24, 0.04]} />
              <meshStandardMaterial color="#232938" />
            </mesh>
            <mesh position={[-0.42, 0, 0.03]}>
              <boxGeometry args={[0.18, 0.06, 0.02]} />
              <meshBasicMaterial
                color={activeIndex === 3 || idx % 2 === 0 ? MINT : CORAL}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}
        {/* Rotating Vault Lock Cube */}
        <mesh ref={vaultRef} position={[0, 2.65, 0]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshBasicMaterial
            color={activeIndex === 3 ? MINT : AMBER}
            wireframe
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Node 2: Discord + Web Ops Relay Tower (right) */}
      <group position={[2.2, 0.2, -0.5]}>
        <mesh position={[0, 0.75, 0]}>
          <cylinderGeometry args={[0.42, 0.55, 1.5, 8]} />
          <meshStandardMaterial color="#202636" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.85, 0]}>
          <cylinderGeometry args={[0.06, 0.1, 0.9, 8]} />
          <meshStandardMaterial color="#475569" metalness={0.7} />
        </mesh>
        <mesh ref={dishRef} position={[0, 2.35, 0]} rotation={[0.4, 0, 0]}>
          <torusGeometry args={[0.46, 0.04, 8, 24]} />
          <meshBasicMaterial color={activeIndex === 2 ? MINT : CORAL} toneMapped={false} />
        </mesh>
      </group>

      {/* Hanging Signal Lanterns (RabbitMQ / Node 1) */}
      {[-0.8, 0.1, 1.0].map((lx, i) => (
        <group key={lx} position={[lx, 3.05, 0.4 - i * 0.3]}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.5, 6]} />
            <meshBasicMaterial color="#475569" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.24, 0.34, 0.24]} />
            <meshBasicMaterial
              color={activeIndex === 1 ? AMBER : i === 1 ? MINT : CORAL}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CablePackets({ lite, activeIndex }: { lite: boolean; activeIndex: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const per = lite ? 4 : 7;
  const elapsed = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const point = useMemo(() => new THREE.Vector3(), []);

  const cableGeos = useMemo(
    () => CABLE_CURVES.map((curve) => new THREE.TubeGeometry(curve, 24, 0.032, 6, false)),
    [],
  );

  useFrame((_, dt) => {
    elapsed.current += dt;
    const m = mesh.current;
    if (!m) return;
    const t = elapsed.current;
    const speed = activeIndex === 1 ? 0.42 : 0.2;
    CABLE_CURVES.forEach((curve, e) => {
      for (let i = 0; i < per; i++) {
        const idx = e * per + i;
        let u = (i / per + t * speed) % 1;
        if (i % 2 === 1) u = 1 - u;
        curve.getPoint(u, point);
        dummy.position.copy(point);
        dummy.scale.setScalar(activeIndex === 1 ? 1.35 : 0.95);
        dummy.updateMatrix();
        m.setMatrixAt(idx, dummy.matrix);
      }
    });
    m.instanceMatrix.needsUpdate = true;
  });

  const count = CABLE_CURVES.length * per;

  return (
    <>
      {cableGeos.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial color={i === 1 ? "#1e3a3a" : "#3a2220"} roughness={0.6} />
        </mesh>
      ))}
      <instancedMesh
        ref={(inst) => {
          mesh.current = inst;
          if (!inst) return;
          const c = new THREE.Color();
          for (let i = 0; i < count; i++) {
            c.set(i % 2 === 0 ? CORAL : MINT);
            inst.setColorAt(i, c);
          }
          if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        }}
        args={[undefined, undefined, count]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.075, 8, 8]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <Line
        points={[
          [-4.2, 0.02, 2.8],
          [4.2, 0.02, 2.8],
        ]}
        color="#232938"
        lineWidth={1}
      />
    </>
  );
}

function CameraController({ activeIndex, lite }: { activeIndex: number; lite: boolean }) {
  const currentPos = useRef(new THREE.Vector3(7.4, 5.3, 10.8));
  const currentLook = useRef(new THREE.Vector3(-2.4, 1.1, 0.0));
  const desiredPos = useRef(new THREE.Vector3());

  useFrame(({ pointer, camera }, dt) => {
    const preset = CAMERA_PRESETS[activeIndex] ?? CAMERA_PRESETS[-1]!;
    desiredPos.current.copy(preset.pos);
    if (!lite) {
      desiredPos.current.x += pointer.x * 0.55;
      desiredPos.current.y += pointer.y * 0.25;
    }
    const factor = 1 - Math.exp(-dt * 4.5);
    currentPos.current.lerp(desiredPos.current, factor);
    currentLook.current.lerp(preset.look, factor);
    camera.position.copy(currentPos.current);
    camera.lookAt(currentLook.current);
  });

  return null;
}

export default function PipelineCanvas({
  activeIndex,
  lite,
  running,
}: {
  activeIndex: number;
  lite: boolean;
  running: boolean;
}) {
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={lite ? 1 : [1, 1.5]}
      gl={{ antialias: !lite, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 38, near: 0.1, far: 60, position: [7.4, 5.3, 10.8] }}
      aria-hidden
    >
      <color attach="background" args={[STAGE_BG]} />
      <fog attach="fog" args={[STAGE_BG, 11, 24]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 10, 8]} intensity={1.8} color="#fff1dc" />
      <pointLight position={[-2.0, 2.5, 1.0]} intensity={10} color={AMBER} distance={7} />
      <pointLight position={[0.2, 2.5, -1.2]} intensity={10} color={MINT} distance={7} />
      <pointLight position={[2.2, 2.8, -0.5]} intensity={8} color={CORAL} distance={7} />
      <KioskStructure activeIndex={activeIndex} />
      <CablePackets lite={lite} activeIndex={activeIndex} />
      <CameraController activeIndex={activeIndex} lite={lite} />
    </Canvas>
  );
}
