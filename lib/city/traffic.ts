/**
 * The message depot as a small discrete simulation: every vehicle is a RabbitMQ
 * message. It leaves the server tower, queues at the depot, the gate acks it
 * (green, drives on to the antenna) or rejects it (red, towed to the
 * dead-letter lot). Pure data, no three.js, so it is unit-tested.
 */

import type { Vec2 } from "@/lib/city/layout";

export type Path = { points: Vec2[]; lengths: number[]; total: number };

export function makePath(points: Vec2[]): Path {
  const lengths = [0];
  for (let i = 1; i < points.length; i += 1) {
    const [ax, az] = points[i - 1];
    const [bx, bz] = points[i];
    lengths.push(lengths[i - 1] + Math.hypot(bx - ax, bz - az));
  }
  return { points, lengths, total: lengths[lengths.length - 1] };
}

/** Position and heading (radians, 0 = +x) at distance `s` along the path. */
export function pointAt(path: Path, s: number): { x: number; z: number; heading: number } {
  const d = Math.min(Math.max(s, 0), path.total);
  let i = 1;
  while (i < path.lengths.length - 1 && path.lengths[i] < d) i += 1;
  const [ax, az] = path.points[i - 1];
  const [bx, bz] = path.points[i];
  const seg = path.lengths[i] - path.lengths[i - 1] || 1;
  const t = (d - path.lengths[i - 1]) / seg;
  return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, heading: Math.atan2(bz - az, bx - ax) };
}

/** Tower garage -> road z=18 -> depot entrance -> queue lane -> stop line before the gate. */
export const MAIN_PATH = makePath([
  [0, 9],
  [0, 20],
  [96, 20],
  [98, 14],
  [100, 2],
  [127, 2],
]);
/** Acked: through the gate, out of the yard, along z=-18, up x=198 to the antenna. */
export const ACK_PATH = makePath([
  [127, 2],
  [152, 2],
  [154, -4],
  [154, -16],
  [200, -16],
  [200, -100],
  [192, -106],
  [185, -107],
]);
export const GATE_X = 130;
export const DLQ_SLOTS: Vec2[] = [
  [141, 10],
  [146, 10],
  [151, 10],
  [156, 10],
];
export function dlqPath(slot: number): Path {
  const [sx, sz] = DLQ_SLOTS[slot];
  return makePath([
    [127, 2],
    [133, 4],
    [137, 9],
    [sx, sz],
  ]);
}

/** Topics of the real server <-> bridge contract (ragemp-rp-server README). */
export const TOPICS = ["report.created", "alert.raised", "admin.action", "link.requested"] as const;

export type Phase = "travel" | "queued" | "gate" | "acked" | "towed" | "parked";

export type Vehicle = {
  id: number;
  phase: Phase;
  path: Path;
  s: number;
  /** Malformed messages fail schema validation at the gate. */
  poison: boolean;
  truck: boolean;
  topic: (typeof TOPICS)[number];
  slot: number;
  /** The tracked message the camera follows; its position is driven by scroll. */
  hero: boolean;
};

export type GateSignal = "idle" | "busy" | "ack" | "nack";

export type DepotState = {
  time: number;
  vehicles: Vehicle[];
  nextId: number;
  nextSpawn: number;
  spawnIndex: number;
  gate: { signal: GateSignal; until: number; vehicle: number | null };
  dlqCursor: number;
  /** Time of the last delivery to the antenna (drives the ring pulse). */
  lastDelivery: number;
  delivered: number;
  deadLettered: number;
  /** Where scroll wants the tracked message: null = not in the story right now. */
  heroDemand: { path: "main" | "ack"; s: number } | null;
  heroDone: boolean;
};

export const SPEED = 15;
export const GAP = 5;
export const GATE_TIME = 0.7;
const SIGNAL_HOLD = 0.35;
const HERO_SPEED = 110;
const BURST = [0.6, 0.6, 0.6, 0.6, 3.6];
const POISON_EVERY = 7;
const MAX_VEHICLES = 36;

export function createDepot(): DepotState {
  return {
    time: 0,
    vehicles: [],
    nextId: 1,
    nextSpawn: 0,
    spawnIndex: 0,
    gate: { signal: "idle", until: 0, vehicle: null },
    dlqCursor: 0,
    lastDelivery: -10,
    delivered: 0,
    deadLettered: 0,
    heroDemand: null,
    heroDone: false,
  };
}

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

/**
 * Maps camera progress to where the tracked message should be: it leaves the
 * tower while the camera dives, waits in the queue at the depot stop, is acked
 * as the camera leaves and reaches the antenna by the next stop.
 */
export function heroDemandFor(progress: number): DepotState["heroDemand"] {
  if (progress < 1.05 || progress > 3.2) return null;
  if (progress < 2) return { path: "main", s: MAIN_PATH.total * clamp01((progress - 1.3) / 0.7) };
  const u = progress - 2;
  if (u < 0.08) return { path: "main", s: MAIN_PATH.total - (u < 0.02 ? 0.5 : 0) };
  return { path: "ack", s: ACK_PATH.total * clamp01((u - 0.12) / 0.7) };
}

export function setHeroDemand(state: DepotState, progress: number) {
  const demand = heroDemandFor(progress);
  if (progress < 1.05) state.heroDone = false;
  state.heroDemand = state.heroDone ? null : demand;
  if (!state.heroDemand) {
    const hero = state.vehicles.find((v) => v.hero);
    if (hero && (progress < 1.05 || hero.phase !== "acked")) {
      state.vehicles = state.vehicles.filter((v) => !v.hero);
      if (state.gate.vehicle === hero.id)
        state.gate = { signal: "idle", until: state.time, vehicle: null };
    }
    return;
  }
  if (!state.vehicles.some((v) => v.hero) && state.heroDemand.path === "main") {
    // The tracked message leads the queue: messages already on the road are
    // flushed (the camera is still on the tower when this happens), new ones
    // queue up behind it.
    state.vehicles = state.vehicles.filter((v) => v.path !== MAIN_PATH);
    state.gate = { signal: "idle", until: state.time, vehicle: null };
    state.vehicles.push({
      id: 0,
      phase: "travel",
      path: MAIN_PATH,
      s: 0,
      poison: false,
      truck: true,
      topic: "report.created",
      slot: -1,
      hero: true,
    });
  }
}

/** Advances the depot by `dt` seconds (clamped so a background tab cannot teleport cars). */
export function stepDepot(state: DepotState, rawDt: number): DepotState {
  const dt = Math.min(rawDt, 0.1);
  state.time += dt;
  const t = state.time;

  // Spawn at the tower garage when the exit is clear.
  const onMain = state.vehicles.filter((v) => v.path === MAIN_PATH);
  const exitClear = onMain.every((v) => v.s > GAP + 1);
  if (t >= state.nextSpawn && exitClear && state.vehicles.length < MAX_VEHICLES) {
    const index = state.spawnIndex;
    state.vehicles.push({
      id: state.nextId++,
      phase: "travel",
      path: MAIN_PATH,
      s: 0,
      poison: index % POISON_EVERY === POISON_EVERY - 1,
      truck: index % 3 === 1,
      topic: TOPICS[index % TOPICS.length],
      slot: -1,
      hero: false,
    });
    state.nextSpawn = t + BURST[index % BURST.length];
    state.spawnIndex += 1;
  }

  // Queue: cars on the main path never pass the one ahead and stop at the line.
  onMain.sort((a, b) => b.s - a.s);
  let limit = MAIN_PATH.total;
  for (const v of onMain) {
    if (v.id === state.gate.vehicle) {
      limit = v.s - GAP;
      continue;
    }
    if (v.hero) {
      const want = Math.min(state.heroDemand?.s ?? v.s, limit);
      const step = Math.min(Math.max(want - v.s, -HERO_SPEED * dt), HERO_SPEED * dt);
      v.s = Math.max(0, v.s + step);
      v.phase = Math.abs(step) < 0.01 ? "queued" : "travel";
    } else {
      const target = Math.min(v.s + SPEED * dt, limit);
      v.phase = target - v.s < SPEED * dt * 0.5 ? "queued" : "travel";
      v.s = Math.max(v.s, target);
    }
    limit = v.s - GAP;
  }

  // Gate: takes the car at the stop line, validates it, then acks or rejects it.
  const head = onMain.find((v) => v.id !== state.gate.vehicle);
  const heroHolds =
    head?.hero &&
    (state.heroDemand?.path ?? "main") === "main" &&
    (state.heroDemand?.s ?? 0) < MAIN_PATH.total;
  if (
    state.gate.vehicle === null &&
    head &&
    !heroHolds &&
    head.s >= MAIN_PATH.total - 0.01 &&
    t >= state.gate.until
  ) {
    state.gate = { signal: "busy", until: t + GATE_TIME, vehicle: head.id };
    head.phase = "gate";
  }
  if (state.gate.vehicle !== null && t >= state.gate.until) {
    const v = state.vehicles.find((item) => item.id === state.gate.vehicle);
    if (v) {
      if (v.poison) {
        v.slot = state.dlqCursor % DLQ_SLOTS.length;
        state.dlqCursor += 1;
        // The lot keeps the last few dead letters; the oldest one in that bay is cleared.
        state.vehicles = state.vehicles.filter(
          (item) => !(item.phase === "parked" && item.slot === v.slot),
        );
        v.path = dlqPath(v.slot);
        v.phase = "towed";
        state.deadLettered += 1;
      } else {
        v.path = ACK_PATH;
        v.phase = "acked";
      }
      v.s = 0;
    }
    state.gate = { signal: v?.poison ? "nack" : "ack", until: t + SIGNAL_HOLD, vehicle: null };
  } else if (state.gate.vehicle === null && t >= state.gate.until && state.gate.signal !== "idle") {
    state.gate.signal = "idle";
  }

  // After the gate.
  const keep: Vehicle[] = [];
  for (const v of state.vehicles) {
    if (v.phase === "acked") {
      if (v.hero) {
        const want = state.heroDemand?.path === "ack" ? state.heroDemand.s : v.path.total;
        v.s += Math.min(Math.max(want - v.s, 0), HERO_SPEED * dt);
      } else {
        v.s += SPEED * 1.15 * dt;
      }
      if (v.s >= v.path.total - 0.01) {
        state.lastDelivery = t;
        state.delivered += 1;
        if (v.hero) state.heroDone = true;
        continue;
      }
    } else if (v.phase === "towed") {
      v.s += SPEED * 0.45 * dt;
      if (v.s >= v.path.total) {
        v.s = v.path.total;
        v.phase = "parked";
      }
    }
    keep.push(v);
  }
  state.vehicles = keep;
  return state;
}
