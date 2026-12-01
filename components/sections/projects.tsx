"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { SectionHead } from "@/components/sections/section-head";
import type { Content, Project, Shot } from "@/content/site";

function ProjectEntry({
  project,
  index,
  source,
  shotsLabel,
  onSelectShot,
}: {
  project: Project;
  index: number;
  source: string;
  shotsLabel: string;
  onSelectShot: (shot: Shot) => void;
}) {
  return (
    <Reveal delay={index * 0.04}>
      <SpotlightCard className="p-6 sm:p-8">
        <article className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <header className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="border-amber/40 bg-amber/10 text-amber rounded-md border px-2 py-0.5 font-mono text-xs font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-teal font-mono text-xs">{project.stat}</span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold break-words sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-2.5 text-base text-slate-200 sm:text-lg">{project.tagline}</p>
            <a
              href={project.github}
              className="text-amber hover:text-fg mt-5 inline-flex min-h-10 items-center gap-1.5 font-mono text-sm font-semibold underline decoration-amber/40 underline-offset-4 transition-colors"
            >
              {source} ↗
            </a>
          </header>

          <div className="lg:col-span-7">
            <p className="text-muted text-sm leading-relaxed sm:text-base">{project.description}</p>
            <ul className="mt-5 space-y-2.5 text-sm sm:text-base">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-teal shrink-0 font-mono">
                    &gt;
                  </span>
                  <span className="text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <li
                  key={tag}
                  className="border-line bg-ink/80 text-muted rounded-md border px-2.5 py-1 font-mono text-xs"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {project.shots && (
            <div className="border-line/70 border-t pt-6 lg:col-span-12">
              <p className="text-muted mb-3 font-mono text-xs">{shotsLabel}</p>
              <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {project.shots.map((shot) => (
                  <li key={shot.src}>
                    <button
                      type="button"
                      onClick={() => onSelectShot(shot)}
                      className="border-line hover:border-amber/60 group block w-full overflow-hidden rounded-xl border bg-ink text-left transition-all hover:-translate-y-0.5"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={800}
                        height={450}
                        sizes="(min-width: 1024px) 260px, 44vw"
                        className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </SpotlightCard>
    </Reveal>
  );
}

export function Projects({ content }: { content: Content }) {
  const { featured, ui } = content;
  const reduce = useReducedMotion();
  const [activeShot, setActiveShot] = useState<Shot | null>(null);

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
      <div className="space-y-6">
        {featured.items.map((project, i) => (
          <ProjectEntry
            key={project.slug}
            project={project}
            index={i}
            source={ui.sourceLabel}
            shotsLabel={ui.shotsLabel}
            onSelectShot={setActiveShot}
          />
        ))}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="border-line bg-panel max-w-4xl overflow-hidden rounded-2xl border shadow-2xl"
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={1280}
                height={720}
                className="h-auto w-full"
              />
              <div className="flex items-center justify-between px-5 py-3 font-mono text-xs">
                <span className="text-slate-200">{activeShot.alt}</span>
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  className="text-amber hover:text-fg"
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
