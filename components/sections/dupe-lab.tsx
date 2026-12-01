"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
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
    const delay = reduce ? 60 : 500;
    const id = setTimeout(() => {
      if (step < 4) setStep((s) => s + 1);
      else setRunning(false);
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

      {/* Interactive Dev-OS Diagnostic Window */}
      <div className="bg-ink text-paper border-ink border shadow-[12px_12px_0_0_#d4cdc0]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0a0c10] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-3 font-mono text-xs text-slate-400">
              ~/ragemp-rp-server/src/bank/transfer.sql
            </span>
          </div>
          <span className="hidden font-mono text-[11px] text-[#3be8c6] sm:inline">
            MariaDB 11.4 · InnoDB
          </span>
        </div>

        <div className="border-b border-white/10 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex border border-white/15 bg-black/40 p-1">
              {(["safe", "naive"] as const).map((key) => {
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => switchMode(key)}
                    className={cn(
                      "relative px-3.5 py-2 font-mono text-xs font-semibold transition-colors sm:text-sm",
                      active ? "text-ink" : "text-slate-400 hover:text-white",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="dupe-lab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className={cn(
                          "absolute inset-0",
                          key === "safe" ? "bg-[#3be8c6]" : "bg-accent",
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
                className="bg-accent inline-flex min-h-10 items-center px-4 font-mono text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:text-sm"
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
                  className="min-h-10 border border-white/20 px-3 font-mono text-xs text-slate-300 hover:border-white hover:text-white"
                >
                  {dupeLab.resetButton}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400">{dupeLab.initialLabel}</span>
              <span
                className={cn(
                  "border px-2 py-0.5 font-semibold",
                  mode === "safe"
                    ? "border-[#3be8c6]/40 bg-[#3be8c6]/10 text-[#3be8c6]"
                    : "border-accent/50 bg-accent/15 text-accent",
                )}
              >
                {current.badge}
              </span>
            </div>

            <pre className="overflow-x-auto border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-slate-300">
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
                      "flex items-center gap-3 border px-3.5 py-2.5 font-mono text-xs transition-all",
                      active
                        ? isDanger
                          ? "border-accent/60 bg-accent/15 text-white"
                          : "border-[#3be8c6]/45 bg-[#3be8c6]/10 text-slate-100"
                        : "border-white/10 bg-white/[0.02] text-slate-500",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center text-[11px] font-bold",
                        active
                          ? isDanger
                            ? "bg-accent text-white"
                            : "bg-[#3be8c6] text-ink"
                          : "bg-white/10 text-slate-400",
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

          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10">
              <div className="bg-ink-soft p-4">
                <p className="font-mono text-xs text-slate-400">{dupeLab.balanceLabel}</p>
                <p className="mt-2 font-mono text-2xl font-bold text-white">{dbBalance}</p>
              </div>
              <div className="bg-ink-soft p-4">
                <p className="font-mono text-xs text-slate-400">{dupeLab.paidOutLabel}</p>
                <p
                  className={cn(
                    "mt-2 font-mono text-2xl font-bold",
                    mode === "naive" && step >= 4 ? "text-accent" : "text-[#3be8c6]",
                  )}
                >
                  {paidOut}
                </p>
              </div>
              <div className="bg-ink-soft col-span-2 p-4">
                <p className="font-mono text-xs text-slate-400">{dupeLab.ledgerLabel}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-amber-300">
                  {step === 0 ? "$500" : ledgerSum}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {finished ? (
                <motion.div
                  key={`${mode}-done`}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "border p-4",
                    mode === "safe"
                      ? "border-[#3be8c6]/50 bg-[#3be8c6]/10 text-[#3be8c6]"
                      : "border-accent/60 bg-accent/15 text-accent",
                  )}
                >
                  <p className="font-mono text-xs font-bold">{current.verdict}</p>
                  <p className="mt-1.5 text-sm text-slate-200">{current.verdictDetail}</p>
                </motion.div>
              ) : (
                <div className="border border-dashed border-white/15 bg-black/25 p-4 font-mono text-xs text-slate-400">
                  {dupeLab.txALabel} &amp; {dupeLab.txBLabel} → MariaDB InnoDB
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
