import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Languages, MapPin, Search, GraduationCap } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { getAboutContent, PROFILE } from "@/content/about";
import { getDictionary } from "@/content/i18n";
import { getPortfolioStats, getProjects } from "@/content/projects";
import { SKILL_CATEGORY_LABELS, SKILL_CATEGORY_ORDER, getSkillsByCategory } from "@/content/skills";
import { GITHUB_URL } from "@/lib/contact";
import { isLocale, localePath, pluralize } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

type AboutPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const about = getAboutContent(locale);

  return {
    title: dict.about.eyebrow,
    description: about.lead[0],
    alternates: localeAlternates(locale, "/about"),
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const about = getAboutContent(locale);
  const stats = getPortfolioStats();
  const projects = getProjects(locale);
  const titleBySlug = new Map(projects.map((project) => [project.slug, project.title]));

  const profileRows = [
    { icon: MapPin, label: dict.about.profile.location, value: PROFILE.location[locale] },
    { icon: GraduationCap, label: dict.about.profile.status, value: PROFILE.status[locale] },
    { icon: Search, label: dict.about.profile.focus, value: PROFILE.availability[locale] },
    {
      icon: Languages,
      label: dict.about.profile.languages,
      value: PROFILE.languages[locale]
        .map((language) => `${language.name} — ${language.level}`)
        .join(", "),
    },
  ];

  const numbers = [
    { value: stats.projects, forms: dict.home.stats.projects },
    { value: stats.technologies, forms: dict.home.stats.technologies },
    { value: stats.directions, forms: dict.home.stats.directions },
    { value: stats.demos, forms: dict.home.stats.demos },
  ];

  return (
    <Container className="flex-1 py-20">
      <p className="text-sm font-medium tracking-widest text-muted uppercase">
        {dict.about.eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
        {about.title}
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="max-w-2xl space-y-4">
          {about.lead.map((paragraph) => (
            <p key={paragraph} className="text-lg text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <Card className="h-fit">
          <p className="text-lg font-semibold">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-muted">{PROFILE.headline[locale]}</p>

          <dl className="mt-5 space-y-4">
            {profileRows.map((row) => (
              <div key={row.label} className="flex gap-3">
                <row.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs tracking-wide text-muted uppercase">{row.label}</dt>
                  <dd className="mt-0.5 text-sm text-foreground">{row.value}</dd>
                </div>
              </div>
            ))}
            <div className="flex gap-3">
              <GithubIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="text-xs tracking-wide text-muted uppercase">
                  {dict.about.profile.github}
                </dt>
                <dd className="mt-0.5 text-sm">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    @{PROFILE.handle}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </Card>
      </div>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.story}
        </h2>
        <div className="mt-6 max-w-3xl space-y-4">
          {about.story.map((paragraph) => (
            <p key={paragraph} className="text-foreground">
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.numbers}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {numbers.map((item) => (
            <div key={item.forms.many}>
              <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted">{pluralize(locale, item.value, item.forms)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.principles}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {about.principles.map((principle) => (
            <Card key={principle.title} className="h-full">
              <h3 className="font-semibold">{principle.title}</h3>
              <p className="mt-2 text-sm text-muted">
                <RichText text={principle.body} />
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.path}
        </h2>
        <ol className="mt-6 space-y-6 border-l border-border pl-6">
          {about.path.map((stage) => (
            <li key={stage.stage} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent"
              />
              <h3 className="font-semibold">{stage.stage}</h3>
              <p className="mt-2 max-w-2xl text-muted">{stage.body}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.projects.map((slug) => (
                  <Link key={slug} href={localePath(locale, `/projects/${slug}`)}>
                    <Badge variant="outline" className="hover:text-foreground">
                      {titleBySlug.get(slug) ?? slug}
                    </Badge>
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.practices}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {about.practices.map((practice) => (
            <Card key={practice.title} className="h-full">
              <h3 className="font-semibold">{practice.title}</h3>
              <p className="mt-2 text-sm text-muted">
                <RichText text={practice.body} />
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.skills}
        </h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {SKILL_CATEGORY_ORDER.map((category) => {
            const items = getSkillsByCategory(category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="text-sm font-medium text-foreground">
                  {SKILL_CATEGORY_LABELS[locale][category]}
                </h3>
                <ul className="mt-3 space-y-2">
                  {items.map((skill) => (
                    <li key={skill.name} className="text-sm">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-muted">
                        {" — "}
                        {skill.projects.map((slug) => titleBySlug.get(slug) ?? slug).join(", ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold tracking-widest text-muted uppercase">
          {dict.about.sections.next}
        </h2>
        <ul className="mt-6 max-w-2xl space-y-2">
          {about.next.map((item) => (
            <li key={item} className="flex gap-2 text-foreground">
              <span className="text-accent">—</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 rounded-lg border border-border bg-surface p-8 text-center">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{dict.about.cta.title}</h2>
        <p className="mx-auto mt-2 max-w-md text-muted">{dict.about.cta.body}</p>
        <Link
          href={localePath(locale, "/contact")}
          className={`${buttonVariants({ size: "lg" })} mt-6`}
        >
          {dict.about.cta.button}
        </Link>
      </section>
    </Container>
  );
}
