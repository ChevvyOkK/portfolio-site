"use client";

import dynamic from "next/dynamic";
import { motion, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PipelineDiagram } from "@/components/scene/pipeline-diagram";
import { Reveal } from "@/components/motion/reveal";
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

export function PipelineStage() {
  const { content } = useLocaleContext();
  const { hero, chapters, ui } = content;
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [canvasReady, setCanvasReady] = useState(false);
  const [lite, setLite] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const detected = detectMode();
    // Capability checks need the browser, so they can only run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(detected);
    setLite(window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setMode(detectMode());
    mq.addEventListener("change", onChange);

    // Defer WebGL initialization slightly so initial Hero text paints first (mobile LCP).
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (detected === "3d") {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setCanvasReady(true), { timeout: 300 });
      } else {
        timerId = setTimeout(() => setCanvasReady(true), 120);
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

  return (
    <div ref={rootRef} id="top" data-mode={mode} className="relative">
      {/* Sticky 3D backdrop */}
      <div
        className={cn(
          "sticky top-0 -mb-[100svh] h-svh overflow-hidden motion-reduce:hidden",
          mode === "static" && "hidden",
        )}
        role="img"
        aria-label={ui.sceneLabel}
      >
        {is3d && canvasReady && (
          <PipelineCanvas progress={scrollYProgress} lite={lite} running={inView && visible} />
        )}
        <div className="from-ink via-ink/60 pointer-events-none absolute inset-0 bg-gradient-to-r to-transparent md:via-ink/25" />
        <div className="from-ink pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t to-transparent" />
      </div>

      <div className="relative z-10">
        <section
          aria-labelledby="hero-title"
          className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6"
        >
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-teal/30 bg-panel/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="bg-teal absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 motion-reduce:hidden" />
              <span className="bg-teal relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span className="text-teal font-mono text-xs tracking-wide">{ui.statusBadge}</span>
          </div>

          <p className="text-amber mt-6 font-mono text-xs tracking-[0.22em] uppercase">
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="font-display mt-3 max-w-4xl bg-gradient-to-br from-[#f8f7f2] via-[#e2e8f0] to-[#ffb224] bg-clip-text text-5xl leading-[0.95] font-bold tracking-tight text-balance text-transparent sm:text-7xl lg:text-8xl"
          >
            {hero.name}
          </h1>

          <p className="text-amber mt-5 font-mono text-lg font-medium sm:text-xl">{hero.role}</p>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-slate-200 sm:text-xl">
            {hero.line}
          </p>
          <p className="text-muted mt-3 max-w-2xl text-base">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={hero.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber text-ink hover:bg-fg inline-flex min-h-11 items-center gap-2 rounded-lg px-5 font-mono text-sm font-semibold shadow-lg shadow-amber/20 transition-all hover:-translate-y-0.5"
            >
              {hero.cta.cv} ↓
            </a>
            <a
              href={GITHUB_URL}
              className="border-line bg-panel/80 hover:border-amber hover:text-amber inline-flex min-h-11 items-center rounded-lg border px-5 font-mono text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              {hero.cta.github} ↗
            </a>
            <a
              href={TELEGRAM_URL}
              className="border-line bg-panel/80 hover:border-teal hover:text-teal inline-flex min-h-11 items-center rounded-lg border px-5 font-mono text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              {hero.cta.telegram} ↗
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="border-line bg-panel/80 hover:border-amber hover:text-amber inline-flex min-h-11 items-center rounded-lg border px-5 font-mono text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5"
            >
              {hero.cta.email}
            </a>
          </div>

          <dl className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div
                key={fact.label}
                className="border-line/80 bg-panel/75 rounded-xl border p-4 backdrop-blur-md transition-colors hover:border-amber/40"
              >
                <dt className="text-amber font-mono text-2xl font-bold sm:text-3xl">
                  {fact.value}
                </dt>
                <dd className="text-muted mt-1 text-xs sm:text-sm">{fact.label}</dd>
              </div>
            ))}
          </dl>

          <motion.p
            initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.6, repeat: Infinity }}
            className="text-muted mt-10 hidden font-mono text-xs motion-safe:block"
          >
            ↓ {ui.scrollHint}
          </motion.p>

          <PipelineDiagram
            label={ui.sceneLabel}
            className={cn(
              "mt-10 w-full max-w-lg",
              mode === "static" ? "block" : "hidden motion-reduce:block",
            )}
          />
        </section>

        <div className="pb-12">
          {chapters.map((chapter, i) => (
            <section
              key={chapter.id}
              aria-labelledby={`chapter-${chapter.id}`}
              className={cn(
                "mx-auto flex max-w-6xl items-center px-4 py-10 sm:px-6",
                is3d ? "min-h-[82svh]" : "min-h-0",
                "motion-reduce:min-h-0",
                i % 2 === 1 && "md:justify-end",
              )}
            >
              <Reveal className="border-line/90 bg-panel/85 w-full max-w-md rounded-2xl border p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-teal font-mono text-xs font-semibold">
                    0{i + 1} / {chapter.node}
                  </p>
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                </div>
                <h2
                  id={`chapter-${chapter.id}`}
                  className="font-display mt-3 text-xl font-bold text-balance sm:text-2xl"
                >
                  {chapter.title}
                </h2>
                <p className="text-muted mt-3 text-sm leading-relaxed sm:text-base">
                  {chapter.text}
                </p>
                <p className="text-amber mt-4 inline-block rounded border border-amber/30 bg-amber/10 px-2.5 py-1 font-mono text-xs">
                  {chapter.tag}
                </p>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
