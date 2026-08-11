"use client";

import { useDictionary } from "@/components/i18n/locale-provider";
import { usePerspective } from "@/components/perspective/perspective-provider";
import { cn } from "@/lib/cn";
import { PERSPECTIVE_VALUES } from "@/lib/perspective";

export function PerspectiveSwitcher({ className }: { className?: string }) {
  const { perspective, setPerspective } = usePerspective();
  const dict = useDictionary();

  return (
    <div
      role="radiogroup"
      aria-label={dict.perspective.label}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      {PERSPECTIVE_VALUES.map((value) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={perspective === value}
          onClick={() => setPerspective(value)}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            perspective === value
              ? "bg-accent text-accent-foreground"
              : "text-muted hover:text-foreground",
          )}
        >
          {dict.perspective[value]}
        </button>
      ))}
    </div>
  );
}
