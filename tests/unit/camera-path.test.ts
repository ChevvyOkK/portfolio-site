import { Vector3 } from "three";
import { describe, expect, it } from "vitest";
import { districtAt, sampleCamera, STOPS } from "@/lib/city/camera-path";
import { LAST_STOP } from "@/lib/city/layout";

describe("camera path", () => {
  it("rests exactly on each stop at integer progress", () => {
    const pos = new Vector3();
    const target = new Vector3();
    for (const i of [0, 1, 3, 4, 5, LAST_STOP]) {
      sampleCamera(i, null, pos, target);
      expect(pos.distanceTo(new Vector3(...STOPS[i].pos))).toBeLessThan(1e-6);
      expect(target.distanceTo(new Vector3(...STOPS[i].target))).toBeLessThan(1e-6);
    }
  });

  it("moves continuously between stops", () => {
    const a = new Vector3();
    const b = new Vector3();
    const t = new Vector3();
    for (let p = 0; p < LAST_STOP; p += 0.01) {
      sampleCamera(p, null, a, t);
      sampleCamera(p + 0.01, null, b, t);
      expect(a.distanceTo(b)).toBeLessThan(30);
    }
  });

  it("maps progress to the nearest district", () => {
    expect(districtAt(0.2)).toBe("intro");
    expect(districtAt(1.6)).toBe("depot");
    expect(districtAt(99)).toBe("overview");
  });
});
