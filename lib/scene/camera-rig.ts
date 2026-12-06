import type { SectionId } from "@/lib/menu-state";
import { shardPosition } from "./shards";
import { CORE } from "./terrain";

export type Vec3 = [number, number, number];

export type Shot = {
  pos: Vec3;
  look: Vec3;
  /** Horizontal view offset as a fraction of the width: shifts the subject off the panel. */
  off: number;
};

/** Every menu section is a place in the world the camera flies to. */
export const SHOTS: Record<SectionId, Shot> = {
  projects: { pos: [-28, 24, 56], look: [-29, 11, -10], off: 0.1 },
  skills: { pos: [-2, 38, 30], look: [-2, 96, -180], off: 0.13 },
  about: { pos: [16, 30, -14], look: [0, 24, -40], off: 0.13 },
  contact: { pos: [-20, 110, 150], look: [60, 30, -300], off: 0.13 },
};

/** Below this width the side panel covers the screen, so there is nothing to shift for. */
export const WIDE_MIN = 1000;

/**
 * Where the camera wants to be at time `t`. On the home screen it slowly swings
 * around the crystal and frames it right of the menu; otherwise it holds the shot.
 */
export function targetShot(
  mode: SectionId | "home",
  t: number,
  wide: boolean,
  crystalX: number = CORE.x,
  crystalZ: number = CORE.z,
): Shot {
  if (mode === "home") {
    const a = Math.sin(t * 0.05) * 0.38 + 0.12;
    const radius = 92;
    return {
      pos: [CORE.x + Math.sin(a) * radius, 30, CORE.z + Math.cos(a) * radius],
      look: [crystalX, 16, crystalZ],
      off: wide ? -0.17 : 0,
    };
  }
  const shot = SHOTS[mode];
  return { ...shot, off: wide ? shot.off : 0 };
}

/**
 * Close-up of category shard `i`: the camera slowly circles it while its window is
 * open, and the shard sits between the menu and the window docked on the right.
 */
export function shardShot(i: number, t: number, wide: boolean): Shot {
  const [x, y, z] = shardPosition(i);
  const a = Math.sin(t * 0.25) * 0.35;
  return {
    pos: [x + Math.sin(a) * 24, y + 5, z + Math.cos(a) * 24],
    look: [x, y + 0.6, z],
    off: wide ? -0.02 : 0,
  };
}

/** Frame-rate independent smoothing factor for exponential easing. */
export function easeFactor(dt: number, rate = 1.6): number {
  return 1 - Math.exp(-dt * rate);
}
