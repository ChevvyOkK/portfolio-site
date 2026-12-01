"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PipelineDiagram } from "@/components/scene/pipeline-diagram";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/cn";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_URL } from "@/lib/contact";

const PipelineCanvas = dynamic(() => import("@/components/scene/pipeline-canvas"), { ssr: false });

type Mode = "pending" | "3d" | "static";

function detectMode(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  try {
    const canvas = document.createElement("canvas");
    if (!(canvas.getContext("webgl2") || canvas.getContext("webgl"))) return "static";
  } catch {
    return "static";
  }
  return "3d";
}

const TICKER_ITEMS = [
  "SELECT ... FOR UPDATE",
  "RABBITMQ DEAD-LETTER",
  "NESTJS RBAC",
  "MARIADB 11.4",
  "RAGE MP SERVER",
  "OXMYSQL ADAPTER",
  "VUE 3 CEF",
  "483 CI TESTS",
];

export function PipelineStage() {
  const { locale, content } = useLocaleContext();
  const { hero, chapters, ui } = content;
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [canvasReady, setCanvasReady] = useState(false);
  const [lite, setLite] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  useEffect(() => {
    const detected = detectMode();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(detected);
    setLite(window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setMode(detectMode());
    mq.addEventListener("change", onChange);

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (detected === "3d") {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setCanvasReady(true), { timeout: 250 });
      } else {
        timerId = setTimeout(() => setCanvasReady(true), 100);
      }
    }

    return () => {
      mq.removeEventListener("change", onChange);
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const is3d = mode === "3d";
  const activeChapter = activeIndex >= 0 ? chapters[activeIndex] : null;
  const overviewLabel = locale === "ru" ? "Обзор 3D" : "3D Overview";

  return (
    <>
      <div
        ref={rootRef}
        id="top"
        data-mode={mode}
        className="relative overflow-hidden bg-[#0b0d13] text-[#f6f4ee]"
      >
        {/* Full-viewport 3D RP Command Kiosk World */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 z-0 motion-reduce:hidden",
            mode === "static" && "hidden",
          )}
          role="img"
          aria-label={ui.sceneLabel}
        >
          {is3d && canvasReady && (
            <PipelineCanvas activeIndex={activeIndex} lite={lite} running={inView && visible} />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0d13] via-[#0b0d13]/75 to-transparent lg:via-[#0b0d13]/45" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0d13] to-transparent" />
        </div>

        <section
          aria-labelledby="hero-title"
          className="relative z-10 mx-auto flex min-h-[calc(100svh-2.5rem)] max-w-6xl flex-col justify-between px-4 pt-24 pb-10 sm:px-6"
        >
          <div className="my-auto max-w-2xl py-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[#94a3b8] uppercase">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="font-display mt-3 text-5xl leading-[0.94] font-bold tracking-tight text-balance text-white sm:text-7xl lg:text-[5.25rem]"
            >
              {hero.name}
            </h1>
            <p className="text-accent mt-4 font-mono text-base font-semibold sm:text-lg">
              {hero.role}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-slate-200 sm:text-lg">
              {hero.line}
            </p>
            <p className="mt-2 max-w-xl text-sm text-slate-400">{hero.sub}</p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={hero.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent inline-flex min-h-11 items-center px-5 font-mono text-sm font-semibold text-white transition hover:brightness-110"
              >
                {hero.cta.cv} ↓
              </a>
              <a
                href={GITHUB_URL}
                className="inline-flex min-h-11 items-center border border-white/25 bg-black/35 px-4 font-mono text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white"
              >
                {hero.cta.github} ↗
              </a>
              <a
                href={TELEGRAM_URL}
                className="inline-flex min-h-11 items-center border border-white/25 bg-black/35 px-4 font-mono text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#3be8c6] hover:text-[#3be8c6]"
              >
                {hero.cta.telegram} ↗
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center border border-white/25 bg-black/35 px-4 font-mono text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white"
              >
                {hero.cta.email}
              </a>
            </div>

            <dl className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 bg-black/30 backdrop-blur-sm">
              {hero.facts.map((fact) => (
                <div key={fact.label} className="px-3 py-3 sm:px-4">
                  <dt className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {fact.value}
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-slate-400 sm:text-xs">
                    {fact.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive 3D World Camera Bar + Floating Node Inspector */}
          <div className="space-y-4">
            <AnimatePresence mode="wait" initial={false}>
              {activeChapter && (
                <motion.div
                  key={activeChapter.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -4 }}
                  className="max-w-lg border border-white/15 bg-[#121620]/90 p-4 backdrop-blur-md"
                >
                  <p className="font-mono text-xs font-semibold text-[#3be8c6]">
                    {activeChapter.node} · {activeChapter.tag}
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-white">
                    {activeChapter.title}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">{activeChapter.text}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(-1)}
                className={cn(
                  "min-h-9 border px-3 font-mono text-xs transition-colors",
                  activeIndex === -1
                    ? "border-accent bg-accent font-semibold text-white"
                    : "border-white/20 bg-black/50 text-slate-300 hover:border-white",
                )}
              >
                {overviewLabel}
              </button>
              {chapters.map((chapter, i) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "min-h-9 border px-3 font-mono text-xs transition-colors",
                    activeIndex === i
                      ? "border-[#3be8c6] bg-[#3be8c6] font-semibold text-[#0b0d13]"
                      : "border-white/20 bg-black/50 text-slate-300 hover:border-white",
                  )}
                >
                  0{i + 1} · {chapter.node}
                </button>
              ))}
            </div>
          </div>

          <PipelineDiagram
            label={ui.sceneLabel}
            className={cn(
              "mt-8 w-full max-w-lg",
              mode === "static" ? "block" : "hidden motion-reduce:block",
            )}
          />
        </section>

        {/* Architecture Strip (always accessible in DOM, including reduced-motion) */}
        <div className="relative z-10 border-t border-white/10 bg-[#0e1118]/95">
          <div className="mx-auto grid max-w-6xl divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4">
            {chapters.map((chapter, i) => (
              <div key={chapter.id} className="p-4 sm:p-5">
                <p className="font-mono text-[11px] font-semibold text-[#3be8c6]">
                  0{i + 1} / {chapter.node}
                </p>
                <h2 className="font-display mt-1.5 text-base font-bold text-white">
                  {chapter.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{chapter.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kinetic specification ticker */}
      <div className="bg-ink text-paper border-ink overflow-hidden border-y py-3">
        <div className="marquee-track font-mono text-xs tracking-widest uppercase">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-6 px-6 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden className="text-accent">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
