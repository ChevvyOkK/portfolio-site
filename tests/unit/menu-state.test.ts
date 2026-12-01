import { describe, expect, it } from "vitest";
import { initialMenuState, type MenuAction, menuReducer, type MenuState } from "@/lib/menu-state";

const run = (...actions: MenuAction[]): MenuState => actions.reduce(menuReducer, initialMenuState);

describe("menuReducer", () => {
  it("moves the selection with wrap-around and flashes the crystal", () => {
    const up = run({ type: "move", delta: -1 });
    expect(up.selected).toBe(3);
    expect(up.pulse).toBe(1);
    expect(run({ type: "move", delta: 1 }, { type: "move", delta: 1 }).selected).toBe(2);
  });

  it("does not flash when the selection stays the same", () => {
    expect(run({ type: "select", index: 0 })).toBe(initialMenuState);
  });

  it("opens the selected section and selects the section it opens", () => {
    expect(run({ type: "move", delta: 1 }, { type: "openSelected" }).section).toBe("skills");
    const contact = run({ type: "open", section: "contact" });
    expect(contact.selected).toBe(3);
  });

  it("peels Escape one layer at a time: window, then panel", () => {
    const open = run({ type: "open", section: "projects" }, { type: "openCategory", index: 2 });
    const once = menuReducer(open, { type: "back" });
    expect(once.category).toBeNull();
    expect(once.section).toBe("projects");
    const twice = menuReducer(once, { type: "back" });
    expect(twice.section).toBeNull();
  });
});
