"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BackSide,
  BoxGeometry,
  CatmullRomCurve3,
  Group,
  Color,
  InstancedBufferAttribute,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  Vector3,
} from "three";
import {
  createFloorMaterial,
  createFlowMaterial,
  createGridMaterial,
} from "@/components/city/materials";
import { glow, selectable, Sign, yawToward, type LandmarkProps } from "@/components/city/kit";
import { drawTexture, MONO_FONT, DISPLAY_FONT, neonTexture } from "@/components/city/signs";
import { FLOORS_PER_SYSTEM, LANDMARKS, mulberry32 } from "@/lib/city/layout";
import { cityState } from "@/lib/city/store";
import { DLQ_SLOTS, GATE_X } from "@/lib/city/traffic";

export const FLOOR_PITCH = 3.6;
const LOBBY = 6;

function placeBoxes(
  mesh: InstancedMesh | null,
  boxes: [number, number, number, number, number, number, number?][],
) {
  if (!mesh) return;
  const o = new Object3D();
  boxes.forEach(([x, y, z, w, h, d, yaw = 0], i) => {
    o.position.set(x, y, z);
    o.rotation.set(0, yaw, 0);
    o.scale.set(w, h, d);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
}

export function ServerTower({
  labels,
  onSelect,
  systems,
  onHoverSystem,
}: LandmarkProps & {
  systems: number;
  onHoverSystem: (index: number, x: number, y: number) => void;
}) {
  const floors = useRef<InstancedMesh>(null);
  const beacon = useRef<Mesh>(null);
  const count = systems * FLOORS_PER_SYSTEM;
  const floorGeo = useMemo(() => {
    const g = new BoxGeometry(1, 1, 1);
    const sys = new Float32Array(count);
    for (let i = 0; i < count; i += 1) sys[i] = Math.floor(i / FLOORS_PER_SYSTEM);
    g.setAttribute("aSystem", new InstancedBufferAttribute(sys, 1));
    return g;
  }, [count]);
  const floorMat = useMemo(() => createFloorMaterial(), []);
  const darkMat = useMemo(() => new MeshLambertMaterial({ color: "#14171d" }), []);
  const lobbyMat = useMemo(() => new MeshLambertMaterial({ color: "#20242b" }), []);
  const doorMat = useMemo(() => glow("#ffb366", 1.6), []);
  const redMat = useMemo(() => glow("#ff3020", 4), []);
  const top = LOBBY + count * FLOOR_PITCH;

  useLayoutEffect(() => {
    placeBoxes(
      floors.current,
      Array.from({ length: count }, (_, i) => [
        0,
        LOBBY + i * FLOOR_PITCH + FLOOR_PITCH / 2,
        0,
        18.6,
        2.5,
        18.6,
      ]),
    );
  }, [count]);

  const blade = useMemo(
    () =>
      neonTexture(
        labels.server.split("").map((ch) => ({ text: ch, size: 120, color: "#6fe3ff" })),
        {
          width: 180,
          height: 140 * labels.server.length + 60,
          background: "rgba(6,10,14,0.92)",
          frame: "#6fe3ff",
        },
      ),
    [labels.server],
  );
  const crown = useMemo(
    () =>
      neonTexture([{ text: labels.server, size: 150, color: "#ffa23a" }], {
        width: 1024,
        height: 220,
      }),
    [labels.server],
  );

  useFrame(({ clock }) => {
    floorMat.uniforms.uHover.value = cityState.hoveredFloor;
    if (beacon.current) beacon.current.visible = Math.sin(clock.elapsedTime * 3) > 0.2;
  });

  const bladeH = 8.6 * labels.server.length;
  return (
    <group {...selectable("server", onSelect)}>
      <mesh position={[0, LOBBY / 2, 0]} material={lobbyMat}>
        <boxGeometry args={[20, LOBBY, 20]} />
      </mesh>
      <mesh position={[0, 2, 10.05]} material={doorMat}>
        <boxGeometry args={[9, 3.4, 0.2]} />
      </mesh>
      <mesh position={[10.05, 2, 0]} material={doorMat}>
        <boxGeometry args={[0.2, 3.4, 9]} />
      </mesh>
      <mesh position={[0, LOBBY + (top - LOBBY) / 2, 0]} material={darkMat}>
        <boxGeometry args={[17, top - LOBBY, 17]} />
      </mesh>
      <instancedMesh
        ref={floors}
        args={[floorGeo, floorMat, count]}
        onPointerMove={(e) => {
          e.stopPropagation();
          if (e.instanceId === undefined) return;
          onHoverSystem(
            Math.floor(e.instanceId / FLOORS_PER_SYSTEM),
            e.nativeEvent.clientX,
            e.nativeEvent.clientY,
          );
        }}
        onPointerOut={() => onHoverSystem(-1, 0, 0)}
      />
      <mesh position={[0, top + 5, 0]} material={darkMat}>
        <boxGeometry args={[13, 10, 13]} />
      </mesh>
      <Sign texture={crown} width={13} height={2.8} position={[0, top + 6, 6.6]} />
      <Sign
        texture={crown}
        width={13}
        height={2.8}
        position={[6.6, top + 6, 0]}
        yaw={Math.PI / 2}
      />
      <Sign
        texture={blade}
        width={4.4}
        height={bladeH}
        position={[10.6, 34 + bladeH / 2, 10.6]}
        yaw={Math.PI / 4}
        intensity={1.8}
      />
      <mesh position={[0, top + 18, 0]} material={darkMat}>
        <boxGeometry args={[0.6, 16, 0.6]} />
      </mesh>
      <mesh ref={beacon} position={[0, top + 26.5, 0]} material={redMat}>
        <sphereGeometry args={[0.9, 8, 8]} />
      </mesh>
    </group>
  );
}

/** MariaDB: the glowing foundations under downtown, seen when the camera dips below the street. */
export function Foundations({
  labels,
  tables,
}: {
  labels: { foundation: string };
  tables: string[];
}) {
  const pillars = useRef<InstancedMesh>(null);
  const slabs = useRef<InstancedMesh>(null);
  const gridMat = useMemo(() => createGridMaterial("#2fc6e8"), []);
  const ceilingMat = useMemo(() => createGridMaterial("#0f3a46"), []);
  const pillarMat = useMemo(() => new MeshBasicMaterial({ color: "#0b1c24" }), []);
  const slabMat = useMemo(() => glow("#1d6f86", 0.6), []);
  const hallMat = useMemo(() => new MeshBasicMaterial({ color: "#04060a", side: BackSide }), []);
  const flowUp = useMemo(() => createFlowMaterial("#5fe1ff", 0.25, 10), []);
  const flowOut = useMemo(() => createFlowMaterial("#ffa23a", 0.18, 40), []);
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []);

  const shafts = useMemo(
    () =>
      [
        [-8, -8],
        [8, -8],
        [-8, 8],
        [8, 8],
      ].map(([x, z]) => new CatmullRomCurve3([new Vector3(x, -28, z), new Vector3(x, 0, z)])),
    [],
  );
  const conduits = useMemo(
    () =>
      [LANDMARKS.bank, LANDMARKS.depot].map(
        ([x, z]) =>
          new CatmullRomCurve3([
            new Vector3(0, -24, 0),
            new Vector3(x * 0.25, -8, z * 0.25),
            new Vector3(x, -3, z),
          ]),
      ),
    [],
  );

  useLayoutEffect(() => {
    const list: [number, number, number, number, number, number][] = [];
    for (let i = -2; i <= 2; i += 1)
      for (let j = -2; j <= 2; j += 1) list.push([i * 24, -14, j * 24, 1.6, 28, 1.6]);
    placeBoxes(pillars.current, list);
    placeBoxes(
      slabs.current,
      tables.map((_, k) => [-30 + (k % 3) * 30, -27.4, -20 + Math.floor(k / 3) * 28, 22, 0.5, 5]),
    );
  }, [tables]);

  const sign = useMemo(
    () =>
      neonTexture([{ text: labels.foundation, size: 120, color: "#6fe3ff" }], {
        width: 1024,
        height: 200,
      }),
    [labels.foundation],
  );
  const tableNames = useMemo(
    () =>
      drawTexture(1024, 1024, (ctx) => {
        ctx.font = `600 34px ${MONO_FONT}, monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = "#9eefff";
        tables.forEach((name, k) => {
          // 96 x 96 world units mapped to 1024 px; texture centre is world (0, 0)
          const x = (-30 + (k % 3) * 30) * (1024 / 96) + 512;
          const z = (-20 + Math.floor(k / 3) * 28 + 5) * (1024 / 96) + 512;
          ctx.fillText(name, x, z);
        });
      }),
    [tables],
  );

  useFrame(({ clock }) => {
    flowUp.uniforms.uTime.value = clock.elapsedTime;
    flowOut.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <group>
      <mesh position={[0, -14.5, 0]} material={hallMat}>
        <boxGeometry args={[150, 28, 150]} />
      </mesh>
      <mesh position={[0, -0.4, 0]} rotation-x={Math.PI / 2} material={ceilingMat}>
        <planeGeometry args={[140, 140]} />
      </mesh>
      <mesh position={[0, -28, 0]} rotation-x={-Math.PI / 2} material={gridMat}>
        <planeGeometry args={[140, 140]} />
      </mesh>
      <mesh position={[0, -27.1, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[96, 96]} />
        <meshBasicMaterial map={tableNames} transparent depthWrite={false} />
      </mesh>
      <instancedMesh ref={pillars} args={[box, pillarMat, 25]} />
      <instancedMesh ref={slabs} args={[box, slabMat, tables.length]} />
      {shafts.map((curve, i) => (
        <mesh key={i} material={flowUp}>
          <tubeGeometry args={[curve, 8, 0.35, 6, false]} />
        </mesh>
      ))}
      {conduits.map((curve, i) => (
        <mesh key={`c${i}`} material={flowOut}>
          <tubeGeometry args={[curve, 48, 0.3, 6, false]} />
        </mesh>
      ))}
      <Sign texture={sign} width={30} height={6} position={[0, -12, -34]} />
    </group>
  );
}

const DEPOT_CAM: [number, number] = [100, 40];

export function Depot({ labels, onSelect }: LandmarkProps) {
  const [cx, cz] = LANDMARKS.depot;
  const containers = useRef<InstancedMesh>(null);
  const lamp = useRef<MeshBasicMaterial>(null);
  const lampHalo = useRef<MeshBasicMaterial>(null);
  const barrier = useRef<Group>(null);
  const shedMat = useMemo(() => new MeshLambertMaterial({ color: "#1d2128" }), []);
  const steelMat = useMemo(() => new MeshLambertMaterial({ color: "#4a515c" }), []);
  const bayMat = useMemo(() => glow("#ff9a3a", 1.8), []);
  const fenceMat = useMemo(() => glow("#ff3b2f", 1.2), []);
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []);
  const containerMat = useMemo(() => new MeshLambertMaterial({ color: "#ffffff" }), []);

  useLayoutEffect(() => {
    const mesh = containers.current;
    const list: [number, number, number, number, number, number][] = [];
    const palette = ["#8a3b22", "#1f6f7a", "#b8761e", "#3b4a55", "#6e2a2a", "#2f5f4a"];
    // one low row along the south fence, so the queue lane stays in view
    for (let i = 0; i < 4; i += 1)
      for (let level = 0; level < 2; level += 1)
        list.push([105 + i * 6.6, 1.3 + level * 2.6, 12.2, 6.2, 2.5, 2.5]);
    placeBoxes(mesh, list);
    list.forEach((_, i) => mesh?.setColorAt(i, new Color(palette[(i * 7) % palette.length])));
    if (mesh?.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  const roofSign = useMemo(
    () =>
      neonTexture(
        [
          { text: labels.depot, size: 130, color: "#ffa23a" },
          { text: "RabbitMQ", size: 64, color: "#ffd9a8", weight: 800 },
        ],
        { width: 1024, height: 300 },
      ),
    [labels.depot],
  );
  const dlqSign = useMemo(
    () =>
      neonTexture([{ text: labels.deadLetter, size: 96, color: "#ff3b2f" }], {
        width: 1024,
        height: 160,
      }),
    [labels.deadLetter],
  );
  const yard = useMemo(
    () =>
      drawTexture(1024, 448, (ctx) => {
        const u = 16; // px per world unit; yard spans x 94..158, z -14..14
        const X = (x: number) => (x - 94) * u;
        const Z = (z: number) => (z + 14) * u;
        ctx.fillStyle = "#16181c";
        ctx.fillRect(0, 0, 1024, 448);
        const rand = mulberry32(5);
        for (let i = 0; i < 900; i += 1) {
          ctx.fillStyle = `rgba(255,255,255,${rand() * 0.025})`;
          ctx.fillRect(rand() * 1024, rand() * 448, 3 + rand() * 20, 2);
        }
        // queue lane
        ctx.strokeStyle = "#d9a441";
        ctx.lineWidth = 4;
        ctx.setLineDash([24, 18]);
        for (const z of [-0.3, 4.3]) {
          ctx.beginPath();
          ctx.moveTo(X(99), Z(z));
          ctx.lineTo(X(GATE_X - 2), Z(z));
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.fillStyle = "#f2efe6";
        ctx.fillRect(X(GATE_X - 2.6), Z(-0.3), 10, 4.6 * u);
        ctx.font = `800 46px ${DISPLAY_FONT}, sans-serif`;
        ctx.fillStyle = "rgba(217,164,65,0.85)";
        ctx.textBaseline = "middle";
        ctx.fillText("game.outbox  ›››", X(103), Z(2));
        ctx.fillStyle = "rgba(61,252,138,0.8)";
        ctx.fillText("ACK ›", X(GATE_X + 3), Z(2));
        // dead-letter bays
        ctx.strokeStyle = "#ff3b2f";
        ctx.lineWidth = 5;
        for (const [sx, sz] of DLQ_SLOTS)
          ctx.strokeRect(X(sx - 2.3), Z(sz - 1.6), 4.6 * u, 3.2 * u);
        ctx.font = `600 22px ${MONO_FONT}, monospace`;
        ctx.fillStyle = "rgba(255,59,47,0.8)";
        ctx.fillText("dead-letters", X(141), Z(13.2));
      }),
    [],
  );

  useFrame(() => {
    const { signal } = cityState.depot.gate;
    const color =
      signal === "ack"
        ? "#3dfc8a"
        : signal === "nack"
          ? "#ff3b2f"
          : signal === "busy"
            ? "#ffd27a"
            : "#5a6470";
    const boost = signal === "idle" ? 1 : 3.2;
    lamp.current?.color.set(color).multiplyScalar(boost);
    lampHalo.current?.color.set(color).multiplyScalar(signal === "idle" ? 0.05 : 0.5);
    if (barrier.current) {
      const open = signal === "ack" || signal === "nack" ? 1 : 0;
      barrier.current.rotation.x += ((open ? -1.2 : 0) - barrier.current.rotation.x) * 0.15;
    }
  });

  return (
    <group {...selectable("depot", onSelect)}>
      <mesh position={[cx, 0.03, cz]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[64, 28]} />
        <meshBasicMaterial map={yard} />
      </mesh>
      <mesh position={[124, 4.5, -9.6]} material={shedMat}>
        <boxGeometry args={[52, 9, 8.8]} />
      </mesh>
      <mesh position={[124, 9.3, -9.6]} material={steelMat}>
        <boxGeometry args={[53, 0.6, 9.6]} />
      </mesh>
      {[104, 114, 124, 134, 144].map((x) => (
        <mesh key={x} position={[x, 2, -5.15]} material={bayMat}>
          <boxGeometry args={[6, 3.4, 0.2]} />
        </mesh>
      ))}
      <Sign
        texture={roofSign}
        width={26}
        height={7.6}
        position={[118, 14, -8]}
        yaw={yawToward([118, -8], DEPOT_CAM)}
      />
      {/* gate gantry */}
      {[-2.5, 6.5].map((z) => (
        <mesh key={z} position={[GATE_X, 3.6, z]} material={steelMat}>
          <boxGeometry args={[0.6, 7.2, 0.6]} />
        </mesh>
      ))}
      <mesh position={[GATE_X, 7.3, 2]} material={steelMat}>
        <boxGeometry args={[0.7, 0.8, 9.6]} />
      </mesh>
      <mesh position={[GATE_X - 0.5, 6.4, 2]}>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
        <meshBasicMaterial ref={lamp} color="#5a6470" />
      </mesh>
      <mesh position={[GATE_X, 0.08, 2]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[7, 24]} />
        <meshBasicMaterial ref={lampHalo} transparent opacity={1} blending={2} depthWrite={false} />
      </mesh>
      <group ref={barrier} position={[GATE_X - 0.6, 1.2, -2.2]}>
        <mesh position={[0, 0, 4.3]} material={fenceMat}>
          <boxGeometry args={[0.25, 0.25, 8.6]} />
        </mesh>
      </group>
      <instancedMesh ref={containers} args={[box, containerMat, 8]} />
      {/* dead-letter lot fence */}
      {(
        [
          [148, 6.3, 22.4, 0.2],
          [148, 13.7, 22.4, 0.2],
          [159, 10, 0.2, 7.6],
        ] as const
      ).map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, 0.7, z]} material={fenceMat}>
          <boxGeometry args={[w, 1.2, d]} />
        </mesh>
      ))}
      <Sign
        texture={dlqSign}
        width={16}
        height={2.5}
        position={[148, 4.2, 14]}
        yaw={yawToward([148, 14], DEPOT_CAM)}
      />
    </group>
  );
}
