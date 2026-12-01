"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  Color,
  Group,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  QuadraticBezierCurve3,
  RepeatWrapping,
  Vector3,
  AdditiveBlending,
} from "three";
import { glow, selectable, Sign, yawToward, type LandmarkProps } from "@/components/city/kit";
import { createFlowMaterial } from "@/components/city/materials";
import { drawTexture, MONO_FONT, DISPLAY_FONT, neonTexture } from "@/components/city/signs";
import { LANDMARKS, NAME_SIGN_BLOCK } from "@/lib/city/layout";
import { cityState } from "@/lib/city/store";
import { STOPS } from "@/lib/city/camera-path";

const camXZ = (i: number): [number, number] => [STOPS[i].pos[0], STOPS[i].pos[2]];

/** Instances a list of beams given as start/end points. */
function useBeams(
  mesh: React.RefObject<InstancedMesh | null>,
  beams: [Vector3, Vector3, number][],
) {
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new Object3D();
    const up = new Vector3(0, 1, 0);
    beams.forEach(([a, b, thickness], i) => {
      const dir = b.clone().sub(a);
      o.position.copy(a).addScaledVector(dir, 0.5);
      o.quaternion.setFromUnitVectors(up, dir.clone().normalize());
      o.scale.set(thickness, dir.length(), thickness);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [mesh, beams]);
}

const ANTENNA_TOP = 92;

export function Antenna({ labels, onSelect }: LandmarkProps) {
  const [ax, az] = LANDMARKS.antenna;
  const lattice = useRef<InstancedMesh>(null);
  const rings = useRef<Group>(null);
  const lights = useRef<Group>(null);
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []);
  const steel = useMemo(() => new MeshLambertMaterial({ color: "#5b636e" }), []);
  const red = useMemo(() => glow("#ff3020", 4), []);
  const emitter = useMemo(() => glow("#6fe3ff", 3), []);
  const ringMats = useMemo(
    () =>
      [0, 1, 2].map(
        () =>
          new MeshBasicMaterial({
            color: "#6fe3ff",
            transparent: true,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
      ),
    [],
  );
  const link = useMemo(() => createFlowMaterial("#6fe3ff", 0.12, 60), []);
  const linkCurve = useMemo(
    () =>
      new QuadraticBezierCurve3(
        new Vector3(0, 150, 0),
        new Vector3(ax * 0.5, 160, az * 0.5),
        new Vector3(ax, ANTENNA_TOP + 8, az),
      ),
    [ax, az],
  );

  const beams = useMemo(() => {
    const list: [Vector3, Vector3, number][] = [];
    const corner = (y: number, sx: number, sz: number) => {
      const half = 6.5 - (y / ANTENNA_TOP) * 5.3;
      return new Vector3(ax + sx * half, y, az + sz * half);
    };
    const corners: [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    for (const [sx, sz] of corners)
      list.push([corner(0, sx, sz), corner(ANTENNA_TOP, sx, sz), 0.45]);
    for (let y = 0; y < ANTENNA_TOP; y += 8) {
      for (let k = 0; k < 4; k += 1) {
        const [sx, sz] = corners[k];
        const [tx, tz] = corners[(k + 1) % 4];
        list.push([corner(y + 8, sx, sz), corner(y + 8, tx, tz), 0.22]);
        list.push([corner(y, sx, sz), corner(y + 8, tx, tz), 0.16]);
      }
    }
    list.push([new Vector3(ax, ANTENNA_TOP, az), new Vector3(ax, ANTENNA_TOP + 12, az), 0.6]);
    return list;
  }, [ax, az]);
  useBeams(lattice, beams);

  const sign = useMemo(
    () =>
      neonTexture(
        [
          { text: labels.antenna, size: 110, color: "#6fe3ff" },
          { text: "Discord ⇄ RabbitMQ", size: 60, color: "#d8f6ff", weight: 800 },
        ],
        { width: 1024, height: 260, background: "rgba(6,10,14,0.85)", frame: "#6fe3ff" },
      ),
    [labels.antenna],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    link.uniforms.uTime.value = t;
    const sinceDelivery = cityState.depot.time - cityState.depot.lastDelivery;
    const kick = Math.max(0, 1 - sinceDelivery / 1.2);
    rings.current?.children.forEach((child, i) => {
      const phase = (t * 0.45 + i / 3) % 1;
      child.scale.setScalar(2 + phase * 16);
      ringMats[i].color.set("#6fe3ff").multiplyScalar((1 - phase) * (1.2 + kick * 2.5));
    });
    emitter.color.set("#6fe3ff").multiplyScalar(2.2 + kick * 4 + Math.sin(t * 6) * 0.4);
    lights.current?.children.forEach((child, i) => (child.visible = Math.sin(t * 2.2 + i) > 0));
  });

  return (
    <group {...selectable("antenna", onSelect)}>
      <instancedMesh ref={lattice} args={[box, steel, beams.length]} />
      <mesh position={[ax, ANTENNA_TOP + 12.5, az]} material={emitter}>
        <sphereGeometry args={[1.1, 12, 12]} />
      </mesh>
      <group ref={rings} position={[ax, ANTENNA_TOP + 8, az]}>
        {ringMats.map((material, i) => (
          <mesh key={i} rotation-x={Math.PI / 2} material={material}>
            <torusGeometry args={[1, 0.035, 6, 48]} />
          </mesh>
        ))}
      </group>
      <group ref={lights}>
        {[30, 60, ANTENNA_TOP].map((y) => (
          <mesh key={y} position={[ax + 1.5, y, az + 1.5]} material={red}>
            <sphereGeometry args={[0.7, 8, 8]} />
          </mesh>
        ))}
      </group>
      <mesh position={[ax - 9, 3, az + 6]} material={steel}>
        <boxGeometry args={[8, 6, 6]} />
      </mesh>
      <Sign
        texture={sign}
        width={22}
        height={5.6}
        position={[ax - 4, 10, az + 10]}
        yaw={yawToward([ax - 4, az + 10], camXZ(3))}
      />
      <mesh material={link}>
        <tubeGeometry args={[linkCurve, 96, 0.28, 6, false]} />
      </mesh>
    </group>
  );
}

export function BankVault({ labels, onSelect, ledger }: LandmarkProps & { ledger: string }) {
  const [bx, bz] = LANDMARKS.bank;
  const columns = useRef<InstancedMesh>(null);
  const wheel = useRef<Group>(null);
  const stone = useMemo(() => new MeshLambertMaterial({ color: "#5a5f68" }), []);
  const patina = useMemo(() => new MeshLambertMaterial({ color: "#2f6b60" }), []);
  const metal = useMemo(() => new MeshLambertMaterial({ color: "#9aa2ac" }), []);
  const brass = useMemo(() => glow("#ffb24a", 2.2), []);
  const column = useMemo(() => new BoxGeometry(1.4, 14, 1.4), []);
  const facing = yawToward([bx, bz], camXZ(4));
  const dir: [number, number] = [Math.sin(facing), Math.cos(facing)];

  useLayoutEffect(() => {
    const m = columns.current;
    if (!m) return;
    const o = new Object3D();
    for (let i = 0; i < 20; i += 1) {
      const a = (i / 20) * Math.PI * 2;
      o.position.set(bx + Math.cos(a) * 15, 9, bz + Math.sin(a) * 15);
      o.rotation.set(0, -a, 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [bx, bz]);

  const tickerTexture = useMemo(() => {
    const texture = drawTexture(2048, 64, (ctx) => {
      ctx.fillStyle = "#07090c";
      ctx.fillRect(0, 0, 2048, 64);
      ctx.font = `600 34px ${MONO_FONT}, monospace`;
      ctx.textBaseline = "middle";
      let x = 12;
      const entries = ledger.split("|");
      for (let k = 0; x < 2048; k += 1) {
        const text = entries[k % entries.length].trim();
        ctx.fillStyle = text.startsWith("-")
          ? "#ff6b4a"
          : text.startsWith("+")
            ? "#3dfc8a"
            : "#ffc77a";
        ctx.fillText(text, x, 33);
        x += ctx.measureText(text).width + 60;
      }
    });
    texture.wrapS = RepeatWrapping;
    texture.repeat.set(3, 1);
    return texture;
  }, [ledger]);

  const sign = useMemo(
    () =>
      neonTexture([{ text: labels.bank, size: 120, color: "#ffb24a" }], {
        width: 1024,
        height: 180,
      }),
    [labels.bank],
  );

  useFrame(({ clock }, delta) => {
    if (wheel.current) wheel.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 1.2;
    tickerTexture.offset.x -= delta * 0.02;
  });

  const door: [number, number, number] = [bx + dir[0] * 19.2, 8.5, bz + dir[1] * 19.2];
  return (
    <group {...selectable("bank", onSelect)}>
      <mesh position={[bx, 1, bz]} material={stone}>
        <cylinderGeometry args={[22, 23, 2, 48]} />
      </mesh>
      <mesh position={[bx, 2.1, bz]} rotation-x={Math.PI / 2} material={brass}>
        <torusGeometry args={[21.5, 0.15, 6, 96]} />
      </mesh>
      <mesh position={[bx, 0.06, bz]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[23, 34, 64]} />
        <meshBasicMaterial color="#ff9a40" transparent opacity={0.08} depthWrite={false} />
      </mesh>
      <mesh position={[bx, 10, bz]} material={stone}>
        <cylinderGeometry args={[13, 13, 16, 48]} />
      </mesh>
      <instancedMesh ref={columns} args={[column, stone, 20]} />
      <mesh position={[bx, 17, bz]}>
        <cylinderGeometry args={[16, 16, 2, 64, 1, true]} />
        <meshBasicMaterial map={tickerTexture} color={new Color(1.8, 1.8, 1.8)} side={2} />
      </mesh>
      <mesh position={[bx, 18, bz]} material={patina}>
        <sphereGeometry args={[13.5, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[bx, 18.1, bz]} rotation-x={Math.PI / 2} material={brass}>
        <torusGeometry args={[13.5, 0.2, 6, 64]} />
      </mesh>
      {/* portal with the vault door, turned towards the bank camera stop */}
      <group position={[bx + dir[0] * 16.5, 0, bz + dir[1] * 16.5]} rotation-y={facing}>
        <mesh position={[0, 8.5, 0]} material={stone}>
          <boxGeometry args={[18, 17, 4]} />
        </mesh>
        <Sign texture={sign} width={16} height={2.8} position={[0, 15.4, 2.2]} intensity={1.7} />
      </group>
      <group position={door} rotation-y={facing}>
        <mesh rotation-x={Math.PI / 2} material={metal}>
          <cylinderGeometry args={[6, 6, 1.4, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.75]} material={brass}>
          <torusGeometry args={[6.05, 0.22, 8, 64]} />
        </mesh>
        <mesh position={[0, 0, 0.8]} material={brass}>
          <torusGeometry args={[4.4, 0.08, 6, 64]} />
        </mesh>
        <group ref={wheel} position={[0, 0, 1.2]}>
          <mesh material={brass}>
            <torusGeometry args={[2.1, 0.22, 8, 32]} />
          </mesh>
          {[0, 1, 2].map((k) => (
            <mesh key={k} rotation-z={(k * Math.PI) / 3} material={brass}>
              <boxGeometry args={[4.4, 0.28, 0.28]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

const CRANE: [number, number] = [-88, 130];
const CRANE_H = 46;
const PICK: [number, number] = [-62, 126];

export function ConstructionSite({
  labels,
  onSelect,
  blueprint,
}: LandmarkProps & { blueprint: string[] }) {
  const [sx, sz] = LANDMARKS.construction;
  const frame = useRef<InstancedMesh>(null);
  const placed = useRef<InstancedMesh>(null);
  const jib = useRef<Group>(null);
  const trolley = useRef<Group>(null);
  const cable = useRef<Mesh>(null);
  const load = useRef<Mesh>(null);
  const jib2 = useRef<Group>(null);
  const warn = useRef<Group>(null);
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []);
  const concrete = useMemo(() => new MeshLambertMaterial({ color: "#6b6f76" }), []);
  const yellow = useMemo(
    () => new MeshLambertMaterial({ color: "#e8a81c", emissive: new Color("#3a2604") }),
    [],
  );
  const blockMat = useMemo(() => new MeshLambertMaterial({ color: "#ffffff" }), []);
  const red = useMemo(() => glow("#ff3020", 4), []);
  const flood = useMemo(() => glow("#fff2d6", 3), []);
  const loadMat = useMemo(
    () => new MeshLambertMaterial({ color: "#6fe3ff", emissive: new Color("#1d6f80") }),
    [],
  );

  // Targets: objects placed on the open top floors of the frame, row by row.
  const targets = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let level = 0; level < 2; level += 1)
      for (let i = 0; i < 3; i += 1)
        for (let j = 0; j < 2; j += 1)
          list.push([sx - 7 + i * 7, 13.6 + level * 4, sz - 3.5 + j * 7]);
    return list;
  }, [sx, sz]);

  useLayoutEffect(() => {
    const list: [number, number, number, number, number, number][] = [];
    for (let i = 0; i < 4; i += 1)
      for (let j = 0; j < 4; j += 1)
        list.push([sx - 10.5 + i * 7, 10, sz - 10.5 + j * 7, 0.6, 20, 0.6]);
    for (let level = 1; level <= 3; level += 1) list.push([sx, level * 4, sz, 22, 0.4, 22]);
    const m = frame.current;
    if (!m) return;
    const o = new Object3D();
    list.forEach(([x, y, z, w, h, d], i) => {
      o.position.set(x, y, z);
      o.scale.set(w, h, d);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    const p = placed.current;
    if (!p) return;
    const palette = ["#6fe3ff", "#ffa23a", "#d9dde3"];
    targets.forEach((_, i) => p.setColorAt(i, new Color(palette[i % 3])));
    if (p.instanceColor) p.instanceColor.needsUpdate = true;
  }, [sx, sz, targets]);

  const blueprintTexture = useMemo(
    () =>
      drawTexture(1024, 1024, (ctx) => {
        ctx.fillStyle = "#06222c";
        ctx.fillRect(0, 0, 1024, 1024);
        ctx.strokeStyle = "rgba(111,227,255,0.25)";
        ctx.lineWidth = 2;
        for (let k = 0; k <= 1024; k += 64) {
          ctx.beginPath();
          ctx.moveTo(k, 0);
          ctx.lineTo(k, 1024);
          ctx.moveTo(0, k);
          ctx.lineTo(1024, k);
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(111,227,255,0.9)";
        ctx.lineWidth = 6;
        ctx.strokeRect(160, 160, 704, 704);
        ctx.font = `600 34px ${MONO_FONT}, monospace`;
        ctx.fillStyle = "rgba(160,240,255,0.95)";
        blueprint.forEach((line, k) => ctx.fillText(line, 190, 230 + k * 52));
      }),
    [blueprint],
  );
  const sign = useMemo(
    () =>
      drawTexture(1024, 256, (ctx) => {
        for (let k = -2; k < 26; k += 1) {
          ctx.fillStyle = k % 2 ? "#15120d" : "#f2b21b";
          ctx.beginPath();
          ctx.moveTo(k * 48, 0);
          ctx.lineTo(k * 48 + 48, 0);
          ctx.lineTo(k * 48 + 48 - 40, 40);
          ctx.lineTo(k * 48 - 40, 40);
          ctx.fill();
        }
        ctx.fillStyle = "#15120d";
        ctx.fillRect(0, 40, 1024, 216);
        ctx.font = `900 130px ${DISPLAY_FONT}, sans-serif`;
        ctx.fillStyle = "#f2b21b";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(labels.construction, 512, 150);
      }),
    [labels.construction],
  );

  const o = useMemo(() => new Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const CYCLE = 6;
    const total = targets.length + 2;
    const k = Math.floor(t / CYCLE) % total;
    const f = (t % CYCLE) / CYCLE;
    const target = targets[Math.min(k, targets.length - 1)];
    const carrying = k < targets.length;
    // phases: slew to pick, lower, lift, slew to target, lower
    const pickAngle = Math.atan2(PICK[1] - CRANE[1], PICK[0] - CRANE[0]);
    const dropAngle = Math.atan2(target[2] - CRANE[1], target[0] - CRANE[0]);
    const pickR = Math.hypot(PICK[0] - CRANE[0], PICK[1] - CRANE[1]);
    const dropR = Math.hypot(target[0] - CRANE[0], target[2] - CRANE[1]);
    const ease = (x: number) => x * x * (3 - 2 * x);
    let angle = dropAngle;
    let radius = dropR;
    let hookY = target[1] + 1.5;
    let attached = false;
    if (f < 0.25) {
      const e = ease(f / 0.25);
      angle = dropAngle + (pickAngle - dropAngle) * e;
      radius = dropR + (pickR - dropR) * e;
      hookY = 24;
    } else if (f < 0.4) {
      angle = pickAngle;
      radius = pickR;
      hookY = 24 - ease((f - 0.25) / 0.15) * 21;
    } else if (f < 0.55) {
      angle = pickAngle;
      radius = pickR;
      hookY = 3 + ease((f - 0.4) / 0.15) * 21;
      attached = true;
    } else if (f < 0.85) {
      const e = ease((f - 0.55) / 0.3);
      angle = pickAngle + (dropAngle - pickAngle) * e;
      radius = pickR + (dropR - pickR) * e;
      hookY = 24;
      attached = true;
    } else {
      hookY = 24 - ease((f - 0.85) / 0.15) * (24 - target[1] - 1.5);
      attached = true;
    }
    if (jib.current) jib.current.rotation.y = -angle;
    if (trolley.current) trolley.current.position.x = radius;
    const drop = CRANE_H - hookY;
    if (cable.current) {
      cable.current.scale.y = drop;
      cable.current.position.y = -drop / 2;
    }
    if (load.current) {
      load.current.visible = carrying && attached;
      load.current.position.y = -drop - 1.5;
    }
    if (placed.current) {
      placed.current.count = Math.min(k, targets.length);
      targets.forEach(([x, y, z], i) => {
        o.position.set(x, y, z);
        o.scale.set(3, 3, 3);
        o.updateMatrix();
        placed.current!.setMatrixAt(i, o.matrix);
      });
      placed.current.instanceMatrix.needsUpdate = true;
    }
    if (jib2.current) jib2.current.rotation.y = Math.sin(t * 0.12) * 1.2 + 2.2;
    warn.current?.children.forEach((child, i) => (child.visible = Math.sin(t * 2.6 + i * 1.3) > 0));
  });

  return (
    <group {...selectable("construction", onSelect)}>
      <mesh position={[sx, 0.04, sz]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial map={blueprintTexture} color={new Color(1.25, 1.25, 1.25)} />
      </mesh>
      <instancedMesh ref={frame} args={[box, concrete, 19]} />
      <instancedMesh ref={placed} args={[box, blockMat, targets.length]} />
      {/* stack of objects waiting to be placed */}
      <mesh position={[PICK[0], 1.5, PICK[1]]} material={loadMat}>
        <boxGeometry args={[3, 3, 3]} />
      </mesh>
      {/* tower crane */}
      <mesh position={[CRANE[0], CRANE_H / 2, CRANE[1]]} material={yellow}>
        <boxGeometry args={[1.8, CRANE_H, 1.8]} />
      </mesh>
      <group ref={jib} position={[CRANE[0], CRANE_H, CRANE[1]]}>
        <mesh position={[10, 0.6, 0]} material={yellow}>
          <boxGeometry args={[40, 1.2, 1.2]} />
        </mesh>
        <mesh position={[-8, -0.4, 0]} material={concrete}>
          <boxGeometry args={[3.5, 2.5, 2.4]} />
        </mesh>
        <mesh position={[0, 4, 0]} material={yellow}>
          <boxGeometry args={[0.8, 7, 0.8]} />
        </mesh>
        <group ref={trolley} position={[20, 0, 0]}>
          <mesh ref={cable} material={concrete}>
            <boxGeometry args={[0.12, 1, 0.12]} />
          </mesh>
          <mesh ref={load} material={loadMat}>
            <boxGeometry args={[3, 3, 3]} />
          </mesh>
        </group>
        <group ref={warn}>
          <mesh position={[30, 1.6, 0]} material={red}>
            <sphereGeometry args={[0.5, 8, 8]} />
          </mesh>
          <mesh position={[0, 7.8, 0]} material={red}>
            <sphereGeometry args={[0.5, 8, 8]} />
          </mesh>
        </group>
      </group>
      <mesh position={[-52, 19, 164]} material={yellow}>
        <boxGeometry args={[1.6, 38, 1.6]} />
      </mesh>
      <group ref={jib2} position={[-52, 38, 164]}>
        <mesh position={[8, 0.5, 0]} material={yellow}>
          <boxGeometry args={[32, 1, 1]} />
        </mesh>
        <mesh position={[-7, -0.3, 0]} material={concrete}>
          <boxGeometry args={[3, 2.2, 2.2]} />
        </mesh>
      </group>
      {[
        [sx + 14, sz + 14],
        [sx - 14, sz + 14],
      ].map(([x, z]) => (
        <group key={x}>
          <mesh position={[x, 4, z]} material={concrete}>
            <boxGeometry args={[0.3, 8, 0.3]} />
          </mesh>
          <mesh position={[x, 8.2, z]} material={flood}>
            <boxGeometry args={[1.6, 0.9, 0.6]} />
          </mesh>
        </group>
      ))}
      <Sign
        texture={sign}
        width={18}
        height={4.5}
        position={[sx + 4, 2.6, sz + 16.5]}
        yaw={yawToward([sx + 4, sz + 16.5], camXZ(5))}
        intensity={1.15}
      />
    </group>
  );
}

/** The rooftop sign that names the city's author in the opening shot. */
export function NameSign({ labels }: Pick<LandmarkProps, "labels">) {
  const [x, z] = NAME_SIGN_BLOCK;
  const texture = useMemo(
    () =>
      neonTexture(
        [
          { text: labels.name, size: 150, color: "#ffa23a" },
          { text: labels.role, size: 58, color: "#6fe3ff", weight: 800 },
        ],
        { width: 1024, height: 300 },
      ),
    [labels.name, labels.role],
  );
  const frame = useMemo(() => new MeshLambertMaterial({ color: "#2a2e35" }), []);
  const yaw = yawToward([x, z], camXZ(0));
  return (
    <group position={[x, 34, z]} rotation-y={yaw}>
      {[-12, 12].map((dx) => (
        <mesh key={dx} position={[dx, 5, 0]} material={frame}>
          <boxGeometry args={[0.4, 10, 0.4]} />
        </mesh>
      ))}
      <Sign texture={texture} width={34} height={10} position={[0, 7, 0.4]} intensity={1.7} />
    </group>
  );
}
