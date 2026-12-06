export const SECTIONS = ["projects", "skills", "about", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

/**
 * Menu state shared by the HTML interface and the 3D scene: which item is highlighted,
 * which section panel is open (and so where the camera flies), and which project
 * category window is on top.
 */
export type MenuState = {
  selected: number;
  section: SectionId | null;
  category: number | null;
  /** Bumped whenever the crystal should flash. */
  pulse: number;
};

export type MenuAction =
  | { type: "select"; index: number }
  | { type: "move"; delta: number }
  | { type: "open"; section: SectionId | null }
  | { type: "openSelected" }
  | { type: "openCategory"; index: number }
  | { type: "closeCategory" }
  | { type: "back" };

export const initialMenuState: MenuState = {
  selected: 0,
  section: null,
  category: null,
  pulse: 0,
};

const wrap = (i: number) => (i + SECTIONS.length) % SECTIONS.length;

export function menuReducer(state: MenuState, action: MenuAction): MenuState {
  switch (action.type) {
    case "select": {
      const selected = wrap(action.index);
      if (selected === state.selected) return state;
      return { ...state, selected, pulse: state.pulse + 1 };
    }
    case "move":
      return menuReducer(state, { type: "select", index: state.selected + action.delta });
    case "open":
      if (action.section === state.section) return state;
      return {
        ...state,
        section: action.section,
        selected: action.section ? SECTIONS.indexOf(action.section) : state.selected,
        pulse: state.pulse + 1,
      };
    case "openSelected":
      return menuReducer(state, { type: "open", section: SECTIONS[state.selected] });
    case "openCategory":
      return { ...state, category: action.index };
    case "closeCategory":
      return state.category === null ? state : { ...state, category: null };
    case "back":
      // Escape peels one layer at a time: the window first, then the panel.
      if (state.category !== null) return { ...state, category: null };
      return menuReducer(state, { type: "open", section: null });
  }
}
