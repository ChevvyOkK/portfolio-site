import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ProjectCard } from "@/components/projects/project-card";
import { allProjects, AREAS, featuredProjects, getContent } from "@/content/site";
import { isLocale, localePath, OG_LOCALE } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = getContent(locale).projectsPage;
  const alternates = localeAlternates(locale, "/projects");

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      type: "website",
      url: alternates.canonical,
      locale: OG_LOCALE[locale],
      siteName: "Pavel Dounar",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);
  const { hero, ui, contact, projectsPage: page } = content;
  const projects = allProjects(locale);
  const featured = featuredProjects(locale);

  return (
    <div className="pg">
      <header className="pg-head">
        <div className="pg-bar">
          <Link href={localePath(locale)} className="pg-back">
            {page.back}
          </Link>
          <LanguageSwitcher />
        </div>
        <h1>
          {hero.name}
          <span>{page.all}</span>
        </h1>
        <p>{page.role}</p>
        <ul className="pg-links">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main id="menu" tabIndex={-1}>
        <section aria-labelledby="pg-featured">
          <h2 id="pg-featured">{page.featured}</h2>
          <ul className="pg-grid">
            {featured.map((project) => (
              <ProjectCard key={project.repo} project={project} ui={ui} locale={locale} />
            ))}
          </ul>
        </section>

        <section className="pg-all" aria-labelledby="pg-all">
          <h2 id="pg-all">{page.all}</h2>
          <fieldset className="pg-filter">
            <legend>{page.filterLabel}</legend>
            <label className="pill">
              <input type="radio" name="area" value="all" defaultChecked />
              {page.allAreas} <b>{projects.length}</b>
            </label>
            {AREAS.map((area) => (
              <label className="pill" key={area}>
                <input type="radio" name="area" value={area} />
                {page.areas[area]} <b>{projects.filter((p) => p.areas.includes(area)).length}</b>
              </label>
            ))}
          </fieldset>
          <ul className="pg-grid">
            {projects.map((project) => (
              <ProjectCard key={project.repo} project={project} ui={ui} locale={locale} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
