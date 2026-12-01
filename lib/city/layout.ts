/**
 * The procedural city, as plain data. The 3D scene and the 2D minimap both read
 * from here, so the map is always a true top-down view of what is rendered.
 */

export type Vec2 = readonly [number, number];
export type Vec3 = readonly [number, number, number];

/** Block pitch: a 28-unit block plus an 8-unit road. */
export const GRID = 36;
export const ROAD_WIDTH = 8;
export const BLOCK = GRID - ROAD_WIDTH;
/** Blocks span -HALF..HALF on both axes. */
export const HALF = 6;
export const CITY_EXTENT = (HALF + 0.5) * GRID;

export type DistrictId =
  "intro" | "server" | "depot" | "antenna" | "bank" | "construction" | "overview";

export const DISTRICT_ORDER: DistrictId[] = [
  "intro",
  "server",
  "depot",
  "antenna",
  "bank",
  "construction",
  "overview",
];

/** Index of the last district (the final overview). */
export const LAST_STOP = DISTRICT_ORDER.length - 1;

/** The server tower stacks this many lit floors per game system. */
export const FLOORS_PER_SYSTEM = 4;

/** World-space centre of each landmark (x, z). */
export const LANDMARKS = {
  server: [0, 0],
  depot: [126, 0],
  antenna: [180, -108],
  bank: [-108, 36],
  construction: [-72, 144],
} as const satisfies Record<string, Vec2>;

export type LandmarkId = keyof typeof LANDMARKS;

/** Blocks that hold a landmark instead of generic buildings. */
// Landmarks, plus open squares that keep the camera stops' sight lines clear.
const RESERVED = new Set([
  "0,0",
  "3,0",
  "4,0",
  "5,-3",
  "-3,1",
  "-2,4",
  "1,2",
  "1,1",
  "-2,1",
  "-2,2",
  "-2,5",
  "-1,5",
]);

/** The block whose rooftop carries the neon name sign seen in the opening shot. */
export const NAME_SIGN_BLOCK: Vec2 = [GRID * 1, GRID * 2];

/** Rectangles (minX, minZ, maxX, maxZ) of yards where roads are paved over. */
export const YARDS: { id: LandmarkId; rect: readonly [number, number, number, number] }[] = [
  { id: "depot", rect: [94, -14, 158, 14] },
];

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Building = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  /** 0 = cold office light, 1 = warm sodium flats. */
  warmth: number;
  /** Share of lit windows, 0..1. */
  lit: number;
  seed: number;
  /** Distant skyline silhouettes are dimmer and never interactive. */
  far: boolean;
};

/** Road centre lines (same values on both axes). */
export function roadLines(): number[] {
  const lines: number[] = [];
  for (let k = -HALF - 1; k <= HALF; k += 1) lines.push((k + 0.5) * GRID);
  return lines;
}

export function generateBuildings(detail: "full" | "lite"): Building[] {
  const rand = mulberry32(20240611);
  const buildings: Building[] = [];
  const lots = detail === "full" ? 2 : 1;

  for (let i = -HALF; i <= HALF; i += 1) {
    for (let j = -HALF; j <= HALF; j += 1) {
      const key = `${i},${j}`;
      const cx = i * GRID;
      const cz = j * GRID;
      const dist = Math.hypot(cx, cz);
      const downtown = Math.exp(-dist / 85);

      if (key === "1,2") {
        // Plain mid-rise that carries the rooftop name sign.
        buildings.push({
          x: cx,
          z: cz,
          w: 22,
          d: 18,
          h: 34,
          warmth: 0.8,
          lit: 0.35,
          seed: 7,
          far: false,
        });
        continue;
      }
      if (RESERVED.has(key)) continue;

      const lotSize = BLOCK / lots;
      for (let a = 0; a < lots; a += 1) {
        for (let b = 0; b < lots; b += 1) {
          if (detail === "full" && rand() < 0.12) continue; // parking lots and gaps
          const lx = cx - BLOCK / 2 + lotSize * (a + 0.5);
          const lz = cz - BLOCK / 2 + lotSize * (b + 0.5);
          const w = lotSize * (0.62 + rand() * 0.3);
          const d = lotSize * (0.62 + rand() * 0.3);
          const tall = rand() < 0.08 + downtown * 0.5;
          const h =
            7 + rand() * 14 + downtown * (tall ? 55 + rand() * 30 : 18 * rand()) + (tall ? 10 : 0);
          buildings.push({
            x: lx + (rand() - 0.5) * 2,
            z: lz + (rand() - 0.5) * 2,
            w,
            d,
            h,
            warmth: rand() < 0.55 ? 0.15 + rand() * 0.2 : 0.75 + rand() * 0.25,
            lit: 0.18 + rand() * 0.42,
            seed: Math.floor(rand() * 1000),
            far: false,
          });
        }
      }
    }
  }

  const ring = detail === "full" ? 300 : 110;
  for (let n = 0; n < ring; n += 1) {
    const angle = rand() * Math.PI * 2;
    const radius = CITY_EXTENT + 40 + rand() * 320;
    const size = 12 + rand() * 22;
    buildings.push({
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      w: size,
      d: size * (0.6 + rand() * 0.6),
      h: 14 + rand() * (radius < 400 ? 60 : 95),
      warmth: rand(),
      lit: 0.12 + rand() * 0.2,
      seed: Math.floor(rand() * 1000),
      far: true,
    });
  }

  return buildings;
}

/** Ambient traffic lanes: roads that do not carry the message route or cross the depot. */
export type Lane = { axis: "x" | "z"; at: number; dir: 1 | -1 };

export function ambientLanes(): Lane[] {
  // Roads used by the message route stay clear, so every car there is a message.
  const busyAlongX = new Set([18, -18]);
  const busyAlongZ = new Set([126, 198]);
  const lanes: Lane[] = [];
  for (const line of roadLines()) {
    if (Math.abs(line) > CITY_EXTENT - 10) continue;
    if (!busyAlongX.has(line)) {
      // Right-hand traffic: +x drives on the +z side, +z drives on the -x side.
      lanes.push({ axis: "x", at: line + 2, dir: 1 }, { axis: "x", at: line - 2, dir: -1 });
    }
    if (!busyAlongZ.has(line)) {
      lanes.push({ axis: "z", at: line - 2, dir: 1 }, { axis: "z", at: line + 2, dir: -1 });
    }
  }
  return lanes;
}

/** Streetlight positions along every road, both kerbs. */
export function streetLights(spacing: number): Vec2[] {
  const points: Vec2[] = [];
  const lines = roadLines();
  for (const line of lines) {
    if (Math.abs(line) > CITY_EXTENT - 10) continue;
    for (let t = -CITY_EXTENT + spacing / 2; t < CITY_EXTENT; t += spacing) {
      if (lines.some((l) => Math.abs(l - t) < 6)) continue; // keep intersections clear
      const inYard = (x: number, z: number) =>
        YARDS.some(
          ({ rect }) => x > rect[0] - 2 && x < rect[2] + 2 && z > rect[1] - 2 && z < rect[3] + 2,
        );
      for (const side of [-1, 1]) {
        const a: Vec2 = [line + side * (ROAD_WIDTH / 2 + 0.6), t];
        const b: Vec2 = [t, line + side * (ROAD_WIDTH / 2 + 0.6)];
        if (!inYard(a[0], a[1])) points.push(a);
        if (!inYard(b[0], b[1])) points.push(b);
      }
    }
  }
  return points;
}
