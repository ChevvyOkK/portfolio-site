import type { DistrictId } from "@/lib/city/layout";
import { createDepot, stepDepot, type DepotState } from "@/lib/city/traffic";

/** The depot starts warmed up: traffic on the road, a few dead letters in the lot. */
function warmDepot(): DepotState {
  const depot = createDepot();
  for (let i = 0; i < 45 * 30; i += 1) stepDepot(depot, 1 / 30);
  return depot;
}

/**
 * Per-frame state shared between the scroll controller, the WebGL scene and the
 * HUD. It is a plain mutable object on purpose: it changes every frame, and
 * routing that through React state would re-render the page 60 times a second.
 */
export const cityState = {
  /** 0..LAST_STOP, see camera-path.ts. */
  progress: 0,
  camera: { x: 0, y: 0, z: 0, yaw: 0 },
  /** Panel framing: how far (px) the panel pushes the picture right / up. */
  shift: { x: 0, y: 0 },
  depot: warmDepot(),
  hoveredFloor: -1,
  active: "intro" as DistrictId,
};
