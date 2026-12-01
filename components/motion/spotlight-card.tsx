"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "spotlight-card border-line/80 bg-panel/75 hover:border-amber/40 rounded-2xl border backdrop-blur-md transition-colors duration-300",
        className,
      )}
    >
      {children}
    </div>
  );
}
