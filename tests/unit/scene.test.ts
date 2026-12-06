import { describe, expect, it } from "vitest";
import { countLabel, testsLabel } from "@/lib/labels";
import { easeFactor, SHOTS, targetShot } from "@/lib/scene/camera-rig";
import { QualityGovernor } from "@/lib/scene/quality";
import { shardPosition } from "@/lib/scene/shards";
import { CORE, heightAt } from "@/lib/scene/terrain";

describe("terrain", () => {
  it("is a flat valley around the crystal ringed by mountains", () => {
    expect(Math.abs(heightAt(CORE.x, CORE.z))).toBeLessThan(4);
    expect(heightAt(CORE.x + 230, CORE.z)).toBeGreaterThan(40);
  });

  it("floats every shard above the ground", () => {
    for (let i = 0; i < 4; i++) {
      const [x, y, z] = shardPosition(i);
      expect(y - heightAt(x, z)).toBeGreaterThanOrEqual(9);
    }
  });
});

describe("camera rig", () => {
  it("holds the section shot and only shifts the frame on wide screens", () => {
    expect(targetShot("skills", 10, true)).toEqual(SHOTS.skills);
    expect(targetShot("skills", 10, false).off).toBe(0);
  });

  it("orbits the crystal at a fixed radius on the home screen", () => {
    for (const t of [0, 20, 60]) {
      const { pos, look } = targetShot("home", t, true);
      expect(Math.hypot(pos[0] - CORE.x, pos[2] - CORE.z)).toBeCloseTo(92);
      expect(look).toEqual([CORE.x, 16, CORE.z]);
    }
  });

  it("eases the same distance regardless of frame rate", () => {
    const after = (steps: number, dt: number) => {
      let remaining = 1;
      for (let i = 0; i < steps; i++) remaining *= 1 - easeFactor(dt);
      return remaining;
    };
    expect(after(60, 1 / 60)).toBeCloseTo(after(30, 1 / 30));
  });
});

describe("QualityGovernor", () => {
  const feed = (governor: QualityGovernor, fps: number, seconds: number) => {
    const steps = [];
    for (let i = 0; i < fps * seconds; i++) {
      const step = governor.sample(1 / fps);
      if (step) steps.push(step);
    }
    return steps;
  };

  it("drops aberration and bloom before reducing resolution if the frame rate stays low", () => {
    expect(feed(new QualityGovernor(), 25, 10)).toEqual(["aberration", "bloom", "resolution"]);
  });

  it("keeps every effect at a healthy frame rate", () => {
    expect(feed(new QualityGovernor(), 60, 10)).toEqual([]);
  });

  it("ignores the warm-up stall", () => {
    const governor = new QualityGovernor();
    expect(feed(governor, 10, 1)).toEqual([]);
    expect(feed(governor, 60, 5)).toEqual([]);
  });
});

describe("labels", () => {
  it("agrees the noun with the number", () => {
    expect(countLabel("ru", 5, { one: "проект", few: "проекта", many: "проектов" })).toBe(
      "5 проектов",
    );
    expect(countLabel("en", 3, { one: "project", few: "projects", many: "projects" })).toBe(
      "3 projects",
    );
    const tests = { one: "тест", few: "теста", many: "тестов" };
    expect(testsLabel("ru", [238, 44], tests)).toBe("238 + 44 теста");
    expect(testsLabel("ru", [35, 17], tests)).toBe("35 + 17 тестов");
  });
});
