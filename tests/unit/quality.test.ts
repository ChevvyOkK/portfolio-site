import { describe, expect, it } from "vitest";
import { QualityGovernor } from "@/lib/scene/quality";

describe("QualityGovernor", () => {
  it("drops effects one at a time while the frame rate stays low", () => {
    const g = new QualityGovernor(40, 2, 0);
    const drops = Array.from({ length: 200 }, () => g.sample(0.05)).filter(Boolean);
    expect(drops).toEqual(["aberration", "bloom", "resolution"]);
  });

  it("leaves a fast scene alone", () => {
    const g = new QualityGovernor();
    expect(Array.from({ length: 600 }, () => g.sample(1 / 60)).filter(Boolean)).toEqual([]);
  });

  it("falls back at once when frames crawl, after ignoring the compile stalls", () => {
    const g = new QualityGovernor();
    expect([g.sample(1), g.sample(0.8), g.sample(0.4), g.sample(0.4)]).toEqual([
      null,
      null,
      null,
      null,
    ]);
    expect(g.sample(0.4)).toBe("resolution");
    expect(g.sample(0.4)).toBeNull();
  });
});
