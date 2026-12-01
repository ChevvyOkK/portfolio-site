"use client";

import { useEffect, useState } from "react";
import type { Content } from "@/content/site";

/** Game-style loading screen with real engineering facts as rotating tips. */
export function Loader({ content, done }: { content: Content; done: boolean }) {
  const { loading } = content.ui;
  const [tip, setTip] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTip((t) => (t + 1) % loading.tips.length), 3800);
    return () => window.clearInterval(id);
  }, [loading.tips.length]);

  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setGone(true), 700);
    return () => window.clearTimeout(id);
  }, [done]);

  if (gone) return null;
  return (
    <div className="loader" data-done={done} role="status" aria-live="polite">
      <div className="loader-inner">
        <p className="loader-title">{loading.title}</p>
        <div className="loader-bar" aria-hidden="true">
          <span />
        </div>
        <p className="loader-tip">
          <span className="loader-tip-label">{loading.tipLabel}:</span> {loading.tips[tip]}
        </p>
      </div>
    </div>
  );
}
