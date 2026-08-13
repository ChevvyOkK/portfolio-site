import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { FEATURED_PROJECTS, getFeaturedProjectSummaries } from "@/content/projects";
import { localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export function FeaturedWork({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const projects = getFeaturedProjectSummaries(locale);
  const sizeBySlug = new Map(FEATURED_PROJECTS.map((entry) => [entry.slug, entry.size]));

  return (
    <section className="border-b border-border py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium tracking-widest text-muted uppercase">
              {dict.home.featured.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {dict.home.featured.title}
            </h2>
          </div>
          <Link
            href={localePath(locale, "/projects")}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            {dict.home.featured.all}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => {
            const size = sizeBySlug.get(project.slug) ?? "md";
            return (
              <div key={project.slug} className={cn(size === "lg" && "lg:col-span-2")}>
                <ProjectCard project={project} size={size} />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
