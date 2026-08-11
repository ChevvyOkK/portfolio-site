import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ScreenshotLightbox } from "@/components/projects/screenshot-lightbox";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { getDictionary } from "@/content/i18n";
import { getProject, PROJECT_BASE } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isLocale, localePath } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return PROJECT_BASE.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const project = getProject(locale, slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    alternates: localeAlternates(locale, `/projects/${project.slug}`),
    openGraph: { title: project.title, description: project.tagline },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">{children}</h2>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = getProject(locale, slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const { sections, links: linkLabels } = dict.project;

  return (
    <Container className="flex-1 py-16">
      <Link
        href={localePath(locale, "/projects")}
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {dict.project.back}
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Badge variant="outline">{dict.projects.types[project.type]}</Badge>
        <Badge variant={project.status === "in-progress" ? "accent" : "default"}>
          {project.status === "in-progress" ? dict.common.inProgress : dict.common.done}
        </Badge>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">{project.tagline}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          <section>
            <SectionTitle>{sections.problem}</SectionTitle>
            <div className="mt-3 space-y-4">
              {project.problem.map((paragraph) => (
                <p key={paragraph} className="text-foreground">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>{sections.approach}</SectionTitle>
            <div className="mt-3 space-y-4">
              {project.approach.map((paragraph) => (
                <p key={paragraph} className="text-foreground">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>{sections.highlights}</SectionTitle>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-foreground">
                  <span className="text-accent">—</span>
                  <span>
                    <RichText text={highlight} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {project.challenges.length > 0 && (
            <section>
              <SectionTitle>{sections.challenges}</SectionTitle>
              <div className="mt-3 space-y-4">
                {project.challenges.map((challenge) => (
                  <Card key={challenge.title}>
                    <h3 className="font-semibold">{challenge.title}</h3>
                    <p className="mt-2 text-muted">
                      <RichText text={challenge.body} />
                    </p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          <section>
            <SectionTitle>{sections.results}</SectionTitle>
            <ul className="mt-3 space-y-2">
              {project.results.map((result) => (
                <li key={result} className="flex gap-2 text-foreground">
                  <span className="text-accent">—</span>
                  <span>
                    <RichText text={result} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {project.screenshots.length > 0 && (
            <section>
              <SectionTitle>{sections.screenshots}</SectionTitle>
              <ScreenshotLightbox screenshots={project.screenshots} />
            </section>
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div>
            <SectionTitle>{sections.facts}</SectionTitle>
            <dl className="mt-3 space-y-3 text-sm">
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="mt-0.5 text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <SectionTitle>{sections.role}</SectionTitle>
            <p className="mt-3 text-sm text-foreground">{project.role}</p>
          </div>

          <div>
            <SectionTitle>{sections.stack}</SectionTitle>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle>{sections.links}</SectionTitle>
            {project.links.github || project.links.demo ? (
              <div className="mt-3 flex flex-col gap-2">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    {project.links.githubClient ? linkLabels.githubServer : linkLabels.github}
                  </a>
                )}
                {project.links.githubClient && (
                  <a
                    href={project.links.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    {linkLabels.githubClient}
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    {linkLabels.demo}
                  </a>
                )}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">{linkLabels.none}</p>
            )}
          </div>
        </aside>
      </div>
    </Container>
  );
}
