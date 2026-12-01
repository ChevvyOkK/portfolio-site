import { describe, expect, it } from "vitest";
import {
  ACK_PATH,
  createDepot,
  DLQ_SLOTS,
  GAP,
  MAIN_PATH,
  pointAt,
  setHeroDemand,
  stepDepot,
  type DepotState,
} from "@/lib/city/traffic";

function run(state: DepotState, seconds: number, check?: (s: DepotState) => void) {
  for (let t = 0; t < seconds; t += 1 / 30) {
    stepDepot(state, 1 / 30);
    check?.(state);
  }
  return state;
}

describe("depot simulation", () => {
  it("never lets a message overtake or touch the one ahead in the queue", () => {
    run(createDepot(), 60, (state) => {
      const queue = state.vehicles.filter((v) => v.path === MAIN_PATH).sort((a, b) => b.s - a.s);
      for (let i = 1; i < queue.length; i += 1) {
        expect(queue[i - 1].s - queue[i].s).toBeGreaterThanOrEqual(GAP - 1e-6);
      }
    });
  });

  it("forms a queue at the gate during a burst", () => {
    let longest = 0;
    run(createDepot(), 40, (state) => {
      longest = Math.max(longest, state.vehicles.filter((v) => v.phase === "queued").length);
    });
    expect(longest).toBeGreaterThanOrEqual(2);
  });

  it("acks good messages to the antenna and tows poison ones to dead-letter bays", () => {
    const state = run(createDepot(), 90);
    expect(state.delivered).toBeGreaterThan(20);
    expect(state.deadLettered).toBeGreaterThan(2);
    const parked = state.vehicles.filter((v) => v.phase === "parked");
    expect(parked.length).toBeLessThanOrEqual(DLQ_SLOTS.length);
    for (const v of parked) {
      expect(v.poison).toBe(true);
      const end = pointAt(v.path, v.s);
      expect([end.x, end.z]).toEqual([...DLQ_SLOTS[v.slot]]);
    }
    expect(state.vehicles.some((v) => v.phase === "acked" && v.poison)).toBe(false);
  });

  it("is deterministic", () => {
    const a = run(createDepot(), 30);
    const b = run(createDepot(), 30);
    expect(a.vehicles.map((v) => [v.id, v.phase, v.s.toFixed(3)])).toEqual(
      b.vehicles.map((v) => [v.id, v.phase, v.s.toFixed(3)]),
    );
  });

  it("holds the tracked message in the queue at the depot stop and acks it on the way out", () => {
    const state = createDepot();
    for (let p = 1.1; p <= 2.0; p += 0.01) {
      setHeroDemand(state, p);
      run(state, 0.1);
    }
    setHeroDemand(state, 2);
    run(state, 5);
    const hero = state.vehicles.find((v) => v.hero);
    expect(hero?.path).toBe(MAIN_PATH);
    expect(hero?.phase).not.toBe("acked");

    for (let p = 2; p <= 3.001; p += 0.01) {
      setHeroDemand(state, p);
      run(state, 0.1);
    }
    const after = state.vehicles.find((v) => v.hero);
    expect(after === undefined || after.path === ACK_PATH).toBe(true);
    expect(state.heroDone || after?.phase === "acked").toBe(true);
  });
});
