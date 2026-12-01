"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { SectionHead } from "@/components/sections/section-head";
import { cn } from "@/lib/cn";
import type { Content } from "@/content/site";

type Mode = "naive" | "safe";

export function DupeLab({ content }: { content: Content }) {
  const { dupeLab } = content;
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("safe");
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const delay = reduce ? 60 : 520;
    const id = setTimeout(() => {
      if (step < 4) {
        setStep((s) => s + 1);
      } else {
        setRunning(false);
      }
    }, delay);
    return () => clearTimeout(id);
  }, [running, step, reduce]);

  function startRace() {
    setStep(1);
    setRunning(true);
  }

  function switchMode(next: Mode) {
    setMode(next);
    setRunning(false);
    setStep(0);
  }

  const finished = step >= 4 && !running;
  const current = dupeLab.modes[mode];
  const steps = dupeLab.steps[mode];

  const dbBalance = step >= 3 ? "$0" : "$500";
  const ledgerSum = mode === "naive" ? (step >= 3 ? "$0 (no ledger)" : "$500") : "$0";
  const paidOut =
    mode === "naive"
      ? step >= 4
        ? "$1,000"
        : step >= 3
          ? "$500"
          : "$0"
      : step >= 3
        ? "$500"
        : "$0";

  return (
    <section id="lab" aria-labelledby="lab-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead
        id="lab-title"
        kicker={dupeLab.kicker}
        title={dupeLab.title}
        lead={dupeLab.lead}
      />

      <SpotlightCard className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="inline-flex rounded-xl border border-line bg-ink/80 p-1">
            {(["safe", "naive"] as const).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchMode(key)}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors sm:text-sm",
                    active ? "text-ink" : "text-muted hover:text-fg",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="dupe-lab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={cn(
                        "absolute inset-0 rounded-lg",
                        key === "safe" ? "bg-teal" : "bg-amber",
                      )}
                    />
                  )}
                  <span className="relative z-10">{dupeLab.modes[key].label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={startRace}
              disabled={running}
              className="bg-amber text-ink hover:bg-fg inline-flex min-h-10 items-center rounded-lg px-4 font-mono text-xs font-semibold transition disabled:opacity-60 sm:text-sm"
            >
              {running ? dupeLab.runningButton : dupeLab.runButton}
            </button>
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setStep(0);
                }}
                className="border-line text-muted hover:text-fg min-h-10 rounded-lg border px-3 font-mono text-xs"
              >
                {dupeLab.resetButton}
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-muted">{dupeLab.initialLabel}</span>
              <span
                className={cn(
                  "rounded border px-2 py-0.5 font-semibold",
                  mode === "safe"
                    ? "border-teal/40 bg-teal/10 text-teal"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-300",
                )}
              >
                {current.badge}
              </span>
            </div>

            <pre className="border-line overflow-x-auto rounded-xl border bg-ink/90 p-4 font-mono text-xs leading-relaxed text-slate-300">
              <code>{current.sql}</code>
            </pre>

            <ol className="space-y-2">
              {steps.map((text, idx) => {
                const active = step >= idx + 1;
                const isDanger = mode === "naive" && idx === 3 && active;
                return (
                  <li
                    key={text}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border px-3.5 py-2.5 font-mono text-xs transition-all",
                      active
                        ? isDanger
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-200"
                          : "border-teal/40 bg-teal/10 text-slate-100"
                        : "border-line/60 bg-ink/40 text-muted opacity-60",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                        active
                          ? isDanger
                            ? "bg-rose-400 text-ink"
                            : "bg-teal text-ink"
                          : "bg-line text-muted",
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="border-line rounded-xl border bg-ink/80 p-4">
                <p className="text-muted font-mono text-xs">{dupeLab.balanceLabel}</p>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-100">{dbBalance}</p>
              </div>
              <div className="border-line rounded-xl border bg-ink/80 p-4">
                <p className="text-muted font-mono text-xs">{dupeLab.paidOutLabel}</p>
                <p
                  className={cn(
                    "mt-2 font-mono text-2xl font-bold",
                    mode === "naive" && step >= 4 ? "text-rose-400" : "text-teal",
                  )}
                >
                  {paidOut}
                </p>
              </div>
              <div className="border-line col-span-2 rounded-xl border bg-ink/80 p-4">
                <p className="text-muted font-mono text-xs">{dupeLab.ledgerLabel}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-amber">
                  {step === 0 ? "$500" : ledgerSum}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {finished ? (
                <motion.div
                  key={`${mode}-done`}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "rounded-xl border p-4",
                    mode === "safe"
                      ? "border-teal/50 bg-teal/10 text-teal"
                      : "border-rose-500/50 bg-rose-500/10 text-rose-300",
                  )}
                >
                  <p className="font-mono text-xs font-bold">{current.verdict}</p>
                  <p className="mt-1.5 text-sm text-slate-200">{current.verdictDetail}</p>
                </motion.div>
              ) : (
                <div className="border-line rounded-xl border border-dashed bg-ink/40 p-4 font-mono text-xs text-muted">
                  {dupeLab.txALabel} &amp; {dupeLab.txBLabel} → MariaDB InnoDB
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
