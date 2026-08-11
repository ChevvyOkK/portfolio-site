import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectFilter } from "@/components/projects/project-filter";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { getProjectSummaries, getUsedProjectTypes, PROJECT_COUNT } from "@/content/projects";
import { format, isLocale } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

type ProjectsPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    title: dict.projects.title,
    description: format(dict.projects.subtitle, { count: PROJECT_COUNT }),
    alternates: localeAlternates(locale, "/projects"),
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Container className="flex-1 py-20">
      <p className="text-sm font-medium tracking-widest text-muted uppercase">
        {dict.projects.eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {dict.projects.title}
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        {format(dict.projects.subtitle, { count: PROJECT_COUNT })}
      </p>

      <div className="mt-10">
        <ProjectFilter projects={getProjectSummaries(locale)} types={getUsedProjectTypes()} />
      </div>
    </Container>
  );
}
