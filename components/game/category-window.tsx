"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { repoUrl } from "@/content/site";
import { testsLabel } from "@/lib/labels";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal window with a category's projects. Focus moves in when it opens, Tab cycles
 * inside it, and on close focus goes back to whatever opened it (or `fallbackFocus`
 * when that was the 3D scene, which has nothing focusable).
 */
export function CategoryWindow({
  index,
  onClose,
  fallbackFocus,
}: {
  index: number | null;
  onClose(): void;
  fallbackFocus(): HTMLElement | null | undefined;
}) {
  const { content, locale } = useLocaleContext();
  const { ui } = content;
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const fallbackRef = useRef(fallbackFocus);
  const open = index !== null;

  // Keep showing the last category while the window animates out, and remount the
  // grid on every opening so the cards play their entrance again.
  const [view, setView] = useState({ index, shown: index ?? 0, opens: 0 });
  if (view.index !== index) {
    setView({
      index,
      shown: index ?? view.shown,
      opens: index === null ? view.opens : view.opens + 1,
    });
  }
  const category = content.projects.categories[view.shown];

  useEffect(() => {
    fallbackRef.current = fallbackFocus;
  });

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      const target =
        opener && opener !== document.body && opener.isConnected ? opener : fallbackRef.current();
      target?.focus();
    };
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab" || !dialogRef.current) return;
    const items = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (
      e.shiftKey &&
      (document.activeElement === first || document.activeElement === dialogRef.current)
    ) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <div className="win-bg" onClick={onClose} aria-hidden="true" />
      <section
        ref={dialogRef}
        className="win"
        role="dialog"
        aria-modal="true"
        aria-labelledby="win-title"
        aria-describedby="win-sub"
        tabIndex={-1}
        inert={!open}
        aria-hidden={!open || undefined}
        onKeyDown={onKeyDown}
      >
        <header className="win-bar">
          <span className="win-k">
            {ui.category} · {category.key}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="win-x"
            onClick={onClose}
            aria-label={`Esc: ${ui.closeWindow}`}
          >
            ESC <span aria-hidden="true">✕</span>
          </button>
        </header>
        <h2 id="win-title">{category.title}</h2>
        <p className="win-sub" id="win-sub">
          {category.sub}
        </p>
        <ul className="win-grid" key={view.opens}>
          {category.projects.map((project, j) => (
            <li key={project.repo} className="pj" style={{ animationDelay: `${0.08 + j * 0.05}s` }}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="acts">
                {project.demo && (
                  <a
                    className="demo"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ui.demo} · ${project.name}`}
                  >
                    {ui.demo}
                  </a>
                )}
                <a
                  href={repoUrl(project.repo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ui.code} · ${project.name}`}
                >
                  {ui.code}
                </a>
                {project.tests && <em>{testsLabel(locale, project.tests, ui.testForms)}</em>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
