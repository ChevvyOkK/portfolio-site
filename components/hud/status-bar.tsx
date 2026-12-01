"use client";

import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import type { Content } from "@/content/site";

export function StatusBar({
  content,
  panelsOff,
  onTogglePanels,
  showToggle,
}: {
  content: Content;
  panelsOff: boolean;
  onTogglePanels: () => void;
  showToggle: boolean;
}) {
  const { status } = content.ui;
  return (
    <div className="status">
      <p className="status-line">
        <span className="status-dot" aria-hidden="true" />
        <span>{status.online}</span>
        <span className="status-sep" aria-hidden="true">
          ·
        </span>
        <span>{status.services}</span>
        <span className="status-sep" aria-hidden="true">
          ·
        </span>
        <span>
          {status.ci} <span className="status-ok">✓</span>
        </span>
      </p>
      <div className="status-actions">
        {showToggle && (
          <button
            type="button"
            className="hud-btn"
            onClick={onTogglePanels}
            aria-pressed={panelsOff}
          >
            {panelsOff ? content.ui.showPanels : content.ui.hidePanels}
          </button>
        )}
        <a className="hud-btn" href={content.ui.cvUrl} download>
          {content.ui.cv} ↓
        </a>
        <LanguageSwitcher />
      </div>
    </div>
  );
}
