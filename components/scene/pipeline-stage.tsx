"use client";

import dynamic from "next/dynamic";
import { useScroll } from "framer-motion";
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

const btn =
  "inline-flex min-h-11 items-center px-5 font-mono text-sm font-semibold transition-colors";

export function PipelineStage() {
  const { content } = useLocaleContext();
  const { hero, chapters, ui } = content;
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [lite, setLite] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] });

  useEffect(() => {
    // Capability checks need the browser, so they can only run after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(detectMode());
    setLite(window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setMode(detectMode());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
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
      {/* Sticky canvas layer; the negative margin keeps it out of the flow so nothing shifts */}
      <div
        className={cn(
          "sticky top-0 -mb-[100svh] h-svh overflow-hidden motion-reduce:hidden",
          mode === "static" && "hidden",
        )}
        role="img"
        aria-label={ui.sceneLabel}
      >
        {is3d && (
          <PipelineCanvas progress={scrollYProgress} lite={lite} running={inView && visible} />
        )}
        <div className="from-ink via-ink/55 pointer-events-none absolute inset-0 bg-gradient-to-r to-transparent md:via-ink/20" />
        <div className="from-ink pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t to-transparent" />
      </div>

      <div className="relative z-10">
        <section
          aria-labelledby="hero-title"
          className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6"
        >
          <p className="text-amber font-mono text-xs tracking-[0.2em] uppercase">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 max-w-3xl font-mono text-5xl leading-[0.95] font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            {hero.name}
          </h1>
          <p className="text-amber mt-5 font-mono text-lg sm:text-xl">{hero.role}</p>
          <p className="mt-6 max-w-xl text-lg text-pretty sm:text-xl">{hero.line}</p>
          <p className="text-muted mt-4 max-w-xl text-base">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={GITHUB_URL} className={cn(btn, "bg-amber text-ink hover:bg-fg")}>
              {hero.cta.github} ↗
            </a>
            <a
              href={TELEGRAM_URL}
              className={cn(btn, "border-fg/40 hover:border-amber hover:text-amber border")}
            >
              {hero.cta.telegram} ↗
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={cn(btn, "border-fg/40 hover:border-amber hover:text-amber border")}
            >
              {hero.cta.email}
            </a>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-px border border-line bg-line">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="bg-ink/90 p-3 sm:p-4">
                <dt className="text-amber font-mono text-2xl font-bold sm:text-3xl">
                  {fact.value}
                </dt>
                <dd className="text-muted mt-1 text-xs sm:text-sm">{fact.label}</dd>
              </div>
            ))}
          </dl>

          <p className="text-muted mt-10 hidden font-mono text-xs motion-safe:block">
            ↓ {ui.scrollHint}
          </p>
          <PipelineDiagram
            label={ui.sceneLabel}
            className={cn(
              "mt-10 w-full max-w-lg",
              mode === "static" ? "block" : "hidden motion-reduce:block",
            )}
          />
        </section>

        <div className="pb-8">
          {chapters.map((chapter, i) => (
            <section
              key={chapter.id}
              aria-labelledby={`chapter-${chapter.id}`}
              className={cn(
                "mx-auto flex max-w-6xl items-center px-4 py-10 sm:px-6",
                is3d ? "min-h-[85svh]" : "min-h-0",
                "motion-reduce:min-h-0",
                i % 2 === 1 && "md:justify-end",
              )}
            >
              <Reveal className="border-line bg-ink/90 w-full max-w-md border p-6">
                <p className="text-teal font-mono text-xs">
                  0{i + 1} / {chapter.node}
                </p>
                <h2
                  id={`chapter-${chapter.id}`}
                  className="mt-3 font-mono text-xl font-semibold text-balance"
                >
                  {chapter.title}
                </h2>
                <p className="text-muted mt-3">{chapter.text}</p>
                <p className="text-amber mt-4 font-mono text-xs">{chapter.tag}</p>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
