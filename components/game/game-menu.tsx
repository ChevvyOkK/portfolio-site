"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import { CategoryWindow } from "@/components/game/category-window";
import { panelId, Panels } from "@/components/game/panels";
import { Stage } from "@/components/game/stage";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { SITE_CI_URL } from "@/lib/contact";
import { localePath } from "@/lib/i18n";
import { countLabel } from "@/lib/labels";
import { initialMenuState, menuReducer, SECTIONS } from "@/lib/menu-state";
import { sceneHref, setSceneMode, useSceneMode } from "@/lib/scene-preference";
import { COMPACT_VIEW, REDUCED_MOTION, useMediaQuery } from "@/lib/use-media-query";

/** Elements that already react to Enter themselves. */
const ACTIVATABLE = "button, a, input, textarea, select, summary";

export function GameMenu() {
  const { content, locale } = useLocaleContext();
  const { ui, hero, menu, preview } = content;
  const [state, dispatch] = useReducer(menuReducer, initialMenuState);
  const { section, category } = state;
  const compact = useMediaQuery(COMPACT_VIEW);
  const touch = useMediaQuery("(pointer: coarse)");
  const reduced = useMediaQuery(REDUCED_MOTION);
  const sceneMode = useSceneMode();
  const [sceneFailed, setSceneFailed] = useState(false);
  const light = compact || touch;
  const explicit3D = sceneMode === "3d" || sceneMode === "hq";
  const sceneEnabled =
    sceneMode !== null &&
    !sceneFailed &&
    !reduced &&
    sceneMode !== "static" &&
    (explicit3D || !light);
  const panelOpen = section !== null;
  const categoryOpen = category !== null;
  const stateRef = useRef(state);
  const layersRef = useRef({ section, category, compact });
  const categoryOpener = useRef<HTMLElement | null>(null);
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useLayoutEffect(() => {
    stateRef.current = state;
  }, [state]);

  useLayoutEffect(() => {
    const previous = layersRef.current;
    layersRef.current = { section, category, compact };
    if (category !== null) return;

    const panelClose = section
      ? document.getElementById(panelId(section))?.querySelector<HTMLButtonElement>(".close")
      : null;
    if (previous.category !== null) {
      const opener = categoryOpener.current;
      categoryOpener.current = null;
      const target = opener?.isConnected && !opener.closest("[inert]") ? opener : panelClose;
      (target ?? menuRefs.current[0])?.focus();
    } else if (section && compact && (previous.section !== section || !previous.compact)) {
      panelClose?.focus();
    } else if (!section && previous.section) {
      menuRefs.current[SECTIONS.indexOf(previous.section)]?.focus();
    }
  }, [section, category, compact]);

  const shardLabels = useMemo(
    () =>
      content.projects.categories.map((c) => ({
        name: c.key,
        tag: countLabel(locale, c.projects.length, ui.projectForms),
      })),
    [content, locale, ui.projectForms],
  );

  function openCategory(index: number, opener: HTMLElement | null = null) {
    categoryOpener.current = opener;
    dispatch({ type: "openCategory", index });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { selected, category, section } = stateRef.current;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (category !== null) {
        if (e.key === "Escape") dispatch({ type: "back" });
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      if (e.key === "Escape") {
        dispatch({ type: "back" });
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        // Arrows on the menu move selection. Elsewhere they keep native scrolling.
        if (target?.closest(".panel, a, input") || (!target?.closest(".menu") && section)) return;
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
  }, []);

  const current = preview[SECTIONS[state.selected]];

  return (
    <div className="game" data-panel={panelOpen} data-win={categoryOpen}>
      <div inert={categoryOpen || (compact && panelOpen)}>
        <Stage
          key={`${sceneEnabled}-${light}-${sceneMode === "hq"}`}
          locale={locale}
          alt={ui.staticAlt}
          label={ui.sceneLabel}
          shardLabels={shardLabels}
          section={section}
          category={category}
          pulse={state.pulse}
          enabled={sceneEnabled}
          immediate={explicit3D}
          light={light}
          fixedQuality={sceneMode === "hq"}
          requireHardware={!explicit3D}
          onShard={openCategory}
          onFail={() => setSceneFailed(true)}
        />
      </div>
      <div className="vignette" />

      <main className="ui" inert={categoryOpen || (compact && panelOpen)}>
        <a href="#menu" className="skip-link">
          {ui.skip}
        </a>
        <div className="topbar">
          <div className="brand">
            <i aria-hidden="true" />
            {ui.brand}
          </div>
          <div className="hire">
            <i aria-hidden="true" />
            {ui.hire}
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
          <div className="copy" inert={panelOpen}>
            <h1>
              {hero.name}
              <span>{hero.accent}</span>
            </h1>
            <p>{hero.lead}</p>
            <Link href={sceneHref(localePath(locale, "/projects"), sceneMode)} className="cta">
              {ui.allProjects}
            </Link>
          </div>
          <noscript>
            <style>
              {".game .ui nav, .game .preview, .game .keys, .game .skip-link { display: none; }"}
            </style>
            <ul className="no-script-links" aria-label={menu.contact}>
              {content.contact.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </noscript>
          <nav aria-label={ui.menuLabel} id="menu" tabIndex={-1}>
            <ul className="menu">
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
            <a className="site-ci" href={SITE_CI_URL} rel="noreferrer">
              {ui.status.ci} <span aria-hidden="true">↗</span>
            </a>
            <span>{ui.status.tests}</span>
            {sceneMode !== null && !reduced && (
              <button
                type="button"
                className="scene-toggle"
                aria-pressed={sceneEnabled}
                onClick={() => {
                  setSceneFailed(false);
                  setSceneMode(sceneEnabled ? "static" : "3d");
                }}
              >
                {ui.sceneToggle}
              </button>
            )}
            {sceneFailed && <span role="status">{ui.sceneUnavailable}</span>}
            <LanguageSwitcher locale={locale} ui={ui} />
          </div>
        </div>
      </main>

      <Panels
        section={section}
        blocked={categoryOpen}
        onClose={() => dispatch({ type: "open", section: null })}
        onCategory={openCategory}
      />
      <CategoryWindow index={category} onClose={() => dispatch({ type: "closeCategory" })} />
    </div>
  );
}
