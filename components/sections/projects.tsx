"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SectionHead } from "@/components/sections/section-head";
import { cn } from "@/lib/cn";
import type { Content, Shot } from "@/content/site";

export function Projects({ content }: { content: Content }) {
  const { featured, ui } = content;
  const reduce = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeShot, setActiveShot] = useState<Shot | null>(null);

  const items = featured.items;
  const selected = items[selectedIndex] ?? items[0]!;

  useEffect(() => {
    if (!activeShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveShot(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeShot]);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHead
        id="work-title"
        kicker={featured.kicker}
        title={featured.title}
        lead={featured.lead}
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Perspective 3D Card Stack */}
        <div className="min-w-0 lg:col-span-5">
          <div className="perspective-stage space-y-3 py-2">
            {items.map((project, i) => {
              const isSelected = i === selectedIndex;
              const offset = i - selectedIndex;
              return (
                <motion.button
                  key={project.slug}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  aria-pressed={isSelected}
                  animate={
                    reduce
                      ? undefined
                      : {
                          rotateY: isSelected ? 0 : -11,
                          rotateX: isSelected ? 0 : 3,
                          x: isSelected ? 8 : Math.abs(offset) * 6,
                          scale: isSelected ? 1.02 : 0.97,
                        }
                  }
                  whileHover={reduce ? undefined : { x: 10, rotateY: -3 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className={cn(
                    "relative block w-full origin-left border p-5 text-left transition-colors",
                    isSelected
                      ? "bg-ink text-paper border-ink shadow-[10px_10px_0_0_#ff4d2e]"
                      : "bg-paper hover:bg-paper-alt text-ink border-ink/20 shadow-[5px_5px_0_0_rgba(14,16,21,0.08)]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className={isSelected ? "text-accent font-bold" : "text-muted"}>
                      0{i + 1}
                    </span>
                    <span className={isSelected ? "text-[#3be8c6]" : "text-teal"}>
                      {project.stat}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold break-words">
                    {project.name}
                  </h3>
                  <p className={cn("mt-1 text-sm", isSelected ? "text-slate-300" : "text-muted")}>
                    {project.tagline}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Project Inspector */}
        <div className="border-ink/20 bg-paper min-w-0 border p-6 shadow-[10px_10px_0_0_#d4cdc0] sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={selected.slug}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between gap-6"
            >
              <div>
                <div className="border-rule flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <span className="text-accent font-mono text-xs font-bold">
                    {`0${selectedIndex + 1} // ${selected.name}`}
                  </span>
                  <span className="border-rule bg-paper-alt text-ink border px-2.5 py-0.5 font-mono text-xs">
                    {selected.stat}
                  </span>
                </div>

                <p className="text-ink mt-5 text-base leading-relaxed sm:text-lg">
                  {selected.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm sm:text-base">
                  {selected.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="text-accent shrink-0 font-mono font-bold">
                        —
                      </span>
                      <span className="text-ink/90">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {selected.tech.map((tag) => (
                    <li
                      key={tag}
                      className="border-rule bg-paper-alt text-ink border px-2.5 py-1 font-mono text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {selected.shots && (
                  <div className="border-rule mt-7 border-t pt-5">
                    <p className="text-muted mb-3 font-mono text-xs">{ui.shotsLabel}</p>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {selected.shots.map((shot) => (
                        <li key={shot.src}>
                          <button
                            type="button"
                            onClick={() => setActiveShot(shot)}
                            className="border-rule hover:border-ink bg-ink group block w-full overflow-hidden border text-left transition-transform hover:-translate-y-0.5"
                          >
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              width={800}
                              height={450}
                              sizes="(min-width: 1024px) 160px, 42vw"
                              className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="border-rule flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                <a
                  href={selected.github}
                  className="bg-ink hover:bg-accent inline-flex min-h-11 items-center px-5 font-mono text-sm font-semibold text-white transition-colors"
                >
                  {ui.sourceLabel} ↗
                </a>
                <div className="flex gap-2 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((i) => (i - 1 + items.length) % items.length)}
                    aria-label="Previous project"
                    className="border-ink/20 hover:bg-ink min-h-10 min-w-10 border px-3 transition-colors hover:text-white"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((i) => (i + 1) % items.length)}
                    aria-label="Next project"
                    className="border-ink/20 hover:bg-ink min-h-10 min-w-10 border px-3 transition-colors hover:text-white"
                  >
                    →
                  </button>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeShot && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.alt}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShot(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduce ? false : { scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink max-w-4xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={1280}
                height={720}
                className="h-auto w-full"
              />
              <div className="flex items-center justify-between px-5 py-3 font-mono text-xs text-white">
                <span>{activeShot.alt}</span>
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  className="text-accent hover:text-white"
                >
                  {ui.closePreview} [Esc]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
