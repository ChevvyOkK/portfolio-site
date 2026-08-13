"use client";

import { useState } from "react";
import { useDictionary } from "@/components/i18n/locale-provider";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

export function HowItWork() {
  const [active, setActive] = useState(0);
  const dict = useDictionary();
  const { eyebrow, title, steps } = dict.home.howItWork;

  return (
    <section className="border-b border-border py-20">
      <Container>
        <p className="text-sm font-medium tracking-widest text-muted uppercase">{eyebrow}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-4">
          {steps.map((step, index) => (
            <button
              key={step.name}
              type="button"
              onClick={() => setActive(index)}
              aria-expanded={active === index}
              className={cn(
                "rounded-lg border p-4 text-left transition-colors",
                active === index
                  ? "border-accent bg-accent/10"
                  : "border-border bg-surface hover:bg-surface-hover",
              )}
            >
              <span className="text-xs text-muted">{index + 1}</span>
              <span className="mt-1 block text-sm font-semibold">{step.name}</span>
            </button>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-muted">{steps[active].description}</p>
      </Container>
    </section>
  );
}
