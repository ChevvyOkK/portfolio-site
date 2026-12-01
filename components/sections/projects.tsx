import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { SectionHead } from "@/components/sections/section-head";
import type { Content, Project } from "@/content/site";

function ProjectEntry({
  project,
  index,
  source,
}: {
  project: Project;
  index: number;
  source: string;
}) {
  return (
    <Reveal>
      <article className="border-line grid gap-8 border-t py-10 lg:grid-cols-12 lg:gap-10">
        <header className="lg:col-span-5">
          <p className="text-muted font-mono text-xs">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-mono text-2xl font-bold break-words sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 text-lg">{project.tagline}</p>
          <p className="text-amber border-amber/50 mt-5 inline-block border px-3 py-1 font-mono text-xs">
            {project.stat}
          </p>
        </header>
        <div className="lg:col-span-7">
          <p className="text-muted">{project.description}</p>
          <ul className="mt-5 space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="text-amber font-mono">
                  &gt;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tag) => (
              <li key={tag} className="border-line text-muted border px-2 py-1 font-mono text-xs">
                {tag}
              </li>
            ))}
          </ul>
          <a
            href={project.github}
            className="text-amber hover:text-fg mt-6 inline-flex min-h-11 items-center font-mono text-sm font-semibold underline underline-offset-4"
          >
            {source} ↗
          </a>
        </div>
        {project.shots && (
          <ul className="grid grid-cols-2 gap-3 lg:col-span-12 lg:grid-cols-4">
            {project.shots.map((shot) => (
              <li key={shot.src} className="border-line border">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={800}
                  height={450}
                  sizes="(min-width: 1024px) 280px, 45vw"
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
}

export function Projects({ content }: { content: Content }) {
  const { featured, ui } = content;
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
      {featured.items.map((project, i) => (
        <ProjectEntry key={project.slug} project={project} index={i} source={ui.sourceLabel} />
      ))}
    </section>
  );
}
