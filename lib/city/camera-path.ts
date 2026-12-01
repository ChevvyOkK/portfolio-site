import { CatmullRomCurve3, Vector3 } from "three";
import { DISTRICT_ORDER, LAST_STOP } from "@/lib/city/layout";

type Pose = { pos: [number, number, number]; target: [number, number, number] };

/** Where the camera rests while a district's panel is open (desktop framing). */
export const STOPS: Pose[] = [
  { pos: [170, 150, 290], target: [10, 28, 10] }, // intro: aerial over the city
  { pos: [54, 50, 54], target: [0, 64, 0] }, // server tower, from the plaza
  { pos: [90, 30, 28], target: [134, 0, 3] }, // depot: lane, gate and dead-letter lot
  { pos: [112, 50, -2], target: [184, 58, -108] }, // antenna
  { pos: [-54, 36, 92], target: [-108, 10, 36] }, // bank vault, across its square
  { pos: [-32, 46, 204], target: [-72, 14, 142] }, // construction site
  { pos: [40, 330, 300], target: [0, 0, -20] }, // final overview
];

/** In-between waypoints for each leg (position, target), excluding the two stops. */
const VIA: { pos: [number, number, number][]; target: [number, number, number][] }[] = [
  {
    pos: [
      [112, 112, 172],
      [80, 72, 92],
    ],
    target: [
      [5, 40, 5],
      [0, 58, 0],
    ],
  },
  {
    // Down the tower, under the street through the foundations, up behind a message.
    pos: [
      [24, 22, 40],
      [9, -9, 28],
      [26, -11, 23],
      [44, 5, 21],
    ],
    target: [
      [0, 10, 0],
      [0, -18, 0],
      [12, -20, 0],
      [66, 2, 20],
    ],
  },
  {
    pos: [
      [140, 18, 8],
      [128, 40, 4],
    ],
    target: [
      [150, 4, 0],
      [180, 40, -80],
    ],
  },
  {
    pos: [
      [90, 90, -40],
      [-10, 80, 60],
      [-40, 44, 90],
    ],
    target: [
      [100, 30, -60],
      [-80, 10, 40],
      [-104, 12, 40],
    ],
  },
  { pos: [[-40, 40, 150]], target: [[-80, 10, 100]] },
  { pos: [[10, 150, 256]], target: [[-24, 0, 70]] },
];

function curve(points: [number, number, number][]) {
  return new CatmullRomCurve3(
    points.map((p) => new Vector3(...p)),
    false,
    "centripetal",
  );
}

const LEGS = VIA.map((via, i) => ({
  pos: curve([STOPS[i].pos, ...via.pos, STOPS[i + 1].pos]),
  target: curve([STOPS[i].target, ...via.target, STOPS[i + 1].target]),
}));

export type HeroPose = { x: number; z: number; heading: number };

const tmpA = new Vector3();
const tmpB = new Vector3();

/** Chase camera that rides behind the tracked message. */
export function chasePose(hero: HeroPose, outPos: Vector3, outTarget: Vector3) {
  const fx = Math.cos(hero.heading);
  const fz = Math.sin(hero.heading);
  // straight behind and above, so the camera stays over the road between buildings
  outPos.set(hero.x - fx * 22, 15, hero.z - fz * 22);
  outTarget.set(hero.x + fx * 18, 1, hero.z + fz * 18);
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

/**
 * Camera pose for a progress value in [0, LAST_STOP]: integer = resting at a stop,
 * fraction = flying the leg to the next one. Around the depot the camera follows
 * the tracked message (`hero`) down the street instead of a fixed spline.
 */
export function sampleCamera(
  progress: number,
  hero: HeroPose | null,
  outPos: Vector3,
  outTarget: Vector3,
) {
  const p = Math.min(Math.max(progress, 0), LAST_STOP);
  const leg = Math.min(Math.floor(p), LAST_STOP - 1);
  const u = p - leg;
  LEGS[leg].pos.getPoint(u, outPos);
  LEGS[leg].target.getPoint(u, outTarget);

  if (!hero) return;
  let chase = 0;
  // follow the message along the street, then settle on the depot overview
  if (leg === 1) chase = smooth(0.62, 0.76, u) * (1 - smooth(0.9, 1, u));
  if (chase > 0) {
    chasePose(hero, tmpA, tmpB);
    outPos.lerp(tmpA, chase);
    outTarget.lerp(tmpB, chase);
  }
}

/** Index of the district whose stop is closest to the current progress. */
export function districtAt(progress: number) {
  return DISTRICT_ORDER[Math.min(Math.max(Math.round(progress), 0), LAST_STOP)];
}
