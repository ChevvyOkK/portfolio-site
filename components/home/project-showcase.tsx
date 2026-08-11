import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { getPortfolioStats, getProjectSummaries } from "@/content/projects";
import { format, localePath, pluralize, type Locale } from "@/lib/i18n";

export function ProjectShowcase({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const stats = getPortfolioStats();
  const projects = getProjectSummaries(locale);

  const title = format(dict.home.showcase.title, {
    projects: stats.projects,
    projectsWord: pluralize(locale, stats.projects, dict.home.stats.projects),
    directions: stats.directions,
    directionsWord: pluralize(locale, stats.directions, dict.home.stats.directions),
  });

  return (
    <section className="border-b border-border py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium tracking-widest text-muted uppercase">
              {dict.home.showcase.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          </div>
          <Link
            href={localePath(locale, "/projects")}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            {dict.home.showcase.all}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
