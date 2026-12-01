"use client";

/** "Entering a zone" banner: re-keyed on every change so the CSS animation restarts. */
export function ZoneToast({ zone, sub, hidden }: { zone: string; sub: string; hidden: boolean }) {
  if (hidden) return null;
  return (
    <div className="zone-toast" key={zone} aria-live="polite">
      <span className="zone-toast-name">{zone}</span>
      {sub && <span className="zone-toast-sub">{sub}</span>}
    </div>
  );
}
