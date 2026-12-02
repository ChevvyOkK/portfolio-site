"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { CategoryWindow } from "@/components/game/category-window";
import { panelId, Panels } from "@/components/game/panels";
import { Stage } from "@/components/game/stage";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { SECTIONS } from "@/content/site";
import { localePath } from "@/lib/i18n";
import { countLabel } from "@/lib/labels";
import { initialMenuState, type MenuAction, menuReducer } from "@/lib/menu-state";

/** Elements that already react to Enter themselves. */
const ACTIVATABLE = "button, a, input, textarea, select, summary";

export function GameMenu() {
  const { content, locale } = useLocaleContext();
  const { ui, hero, menu, preview } = content;
  const [state, dispatch] = useReducer(menuReducer, initialMenuState);
  const stateRef = useRef(state);
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    stateRef.current = state;
  });

  const shardLabels = useMemo(
    () =>
      content.projects.categories.map((c) => ({
        name: c.key,
        tag: countLabel(locale, c.projects.length, ui.projectForms),
      })),
    [content, locale, ui.projectForms],
  );

  /** Closing a panel from inside it would strand focus on a hidden element. */
  const act = useCallback((action: MenuAction) => {
    const { section } = stateRef.current;
    const active = document.activeElement;
    const focusInPanel = section && active?.closest(".panel");
    dispatch(action);
    if (focusInPanel && (action.type === "back" || action.type === "open")) {
      menuRefs.current[SECTIONS.indexOf(section)]?.focus();
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { selected, category } = stateRef.current;
      if (category !== null) {
        if (e.key === "Escape") dispatch({ type: "back" });
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      if (e.key === "Escape") {
        act({ type: "back" });
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        // Inside a panel the arrows keep their native job of scrolling it.
        if (target?.closest(".panel")) return;
        e.preventDefault();
        const next =
          (selected + (e.key === "ArrowDown" ? 1 : -1) + SECTIONS.length) % SECTIONS.length;
        dispatch({ type: "select", index: next });
        if (target?.closest(".menu")) menuRefs.current[next]?.focus();
      } else if (e.key === "Enter" && !target?.closest(ACTIVATABLE)) {
        dispatch({ type: "openSelected" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [act]);

  const current = preview[SECTIONS[state.selected]];

  return (
    <div className="game" data-panel={state.section !== null} data-win={state.category !== null}>
      <Stage
        locale={locale}
        alt={ui.staticAlt}
        label={ui.sceneLabel}
        shardLabels={shardLabels}
        section={state.section}
        category={state.category}
        pulse={state.pulse}
        onShard={(index) => dispatch({ type: "openCategory", index })}
      />
      <div className="vignette" />

      <main className="ui">
        <div className="topbar">
          <div className="brand">
            <i aria-hidden="true" />
            {ui.brand}
          </div>
          <div className="top-r">
            <Link href={localePath(locale, "/projects")} className="all-btn">
              {ui.allProjects}
            </Link>
            <div className="hire">
              <i aria-hidden="true" />
              {ui.hire}
            </div>
          </div>
        </div>

        <div className="preview" aria-hidden="true">
          <div key={state.selected}>
            <div className="pv-k">{current.mode}</div>
            <div className="pv-t">{menu[SECTIONS[state.selected]]}</div>
            <p>{current.text}</p>
            <div className="pv-s">
              {current.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero">
          <div className="copy">
            <h1>
              {hero.name}
              <span>{hero.accent}</span>
            </h1>
            <p>{hero.lead}</p>
            <Link href={localePath(locale, "/projects")} className="cta">
              {ui.allProjects}
            </Link>
          </div>
          <nav aria-label={ui.menuLabel}>
            <ul className="menu" id="menu">
              {SECTIONS.map((id, i) => (
                <li key={id}>
                  <button
                    ref={(el) => {
                      menuRefs.current[i] = el;
                    }}
                    type="button"
                    data-selected={state.selected === i}
                    aria-expanded={state.section === id}
                    aria-controls={panelId(id)}
                    aria-describedby={state.selected === i ? "menu-preview" : undefined}
                    onMouseEnter={() => dispatch({ type: "select", index: i })}
                    onFocus={() => dispatch({ type: "select", index: i })}
                    onClick={() => dispatch({ type: "open", section: id })}
                  >
                    <span className="k" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {menu[id]}
                    <span className="bar" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <p id="menu-preview" className="sr-only">
            {current.text}
          </p>
        </div>

        <div className="foot">
          <div className="keys" aria-hidden="true">
            <span>
              <kbd>↑↓</kbd>
              {ui.keys.select}
            </span>
            <span>
              <kbd>Enter</kbd>
              {ui.keys.open}
            </span>
            <span>
              <kbd>Esc</kbd>
              {ui.keys.back}
            </span>
          </div>
          <div className="status">
            <span>
              CI <em>● {ui.status.passing}</em>
            </span>
            <span>{ui.status.tests}</span>
            <LanguageSwitcher />
          </div>
        </div>
      </main>

      <Panels
        section={state.section}
        onClose={() => act({ type: "open", section: null })}
        onCategory={(index) => dispatch({ type: "openCategory", index })}
      />
      <CategoryWindow
        index={state.category}
        onClose={() => dispatch({ type: "closeCategory" })}
        fallbackFocus={() => menuRefs.current[0]}
      />
    </div>
  );
}
