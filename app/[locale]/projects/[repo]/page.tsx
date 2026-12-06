import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ProjectDemo } from "@/components/projects/project-demo";
import { SceneHomeLink } from "@/components/projects/scene-home-link";
import { caseLabels, casePath, getProjectCase, projectCases } from "@/content/project-cases";
import { getContent } from "@/content/site";
import { repoUrl } from "@/lib/contact";
import { isLocale, localePath, OG_LOCALE } from "@/lib/i18n";
import { localeAlternates, socialImage } from "@/lib/site";
import rageBench from "@/public/project-media/rage-bcrypt-reproduction.json";

type Props = { params: Promise<{ locale: string; repo: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectCases.map(({ repo }) => ({ repo }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, repo } = await params;
  const entry = getProjectCase(repo);
  if (!isLocale(locale) || !entry) notFound();
  const title = `${entry.title} | Pavel Dounar`;
  const description = entry.copy[locale].summary;
  const alternates = localeAlternates(locale, casePath(repo));
  const catalog = localeAlternates(locale, "/projects");
  const image = socialImage(catalog.canonical, getContent(locale).projectsPage.title);

  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      type: "article",
      url: alternates.canonical,
      locale: OG_LOCALE[locale],
      siteName: "Pavel Dounar",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProjectCasePage({ params }: Props) {
  const { locale, repo } = await params;
  const entry = getProjectCase(repo);
  if (!isLocale(locale) || !entry) notFound();
  const { ui } = getContent(locale);
  const labels = caseLabels[locale];
  const copy = entry.copy[locale];
  const repository = repoUrl(repo);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

  return (
    <div className="pg pg-case">
      <a href="#case-content" className="skip-link">
        {ui.skip}
      </a>
      <header className="pg-head">
        <div className="pg-bar">
          <SceneHomeLink path={localePath(locale, "/projects")} label={labels.catalog} />
          <LanguageSwitcher locale={locale} ui={ui} />
        </div>
        <h1>{entry.title}</h1>
        <p>{copy.summary}</p>
        <ul className="pg-links">
          <li>
            <a href={repository}>{ui.code}</a>
          </li>
          <li>
            <a href={`${repository}${entry.source}`}>{labels.source}</a>
          </li>
          <li>
            <a href={`${repository}/actions/runs/${entry.ci}`}>{labels.ci}</a>
          </li>
        </ul>
      </header>
      <main id="case-content" tabIndex={-1}>
        <section aria-labelledby="case-design">
          <h2 id="case-design">{labels.design}</h2>
          <p>{copy.design}</p>
        </section>
        {entry.ecosystem && (
          <section aria-labelledby="case-ecosystem">
            <h2 id="case-ecosystem">{labels.ecosystem}</h2>
            <dl className="case-boundaries">
              <div>
                <dt>{labels.permissions}</dt>
                <dd>{entry.ecosystem[locale].permissions}</dd>
              </div>
              <div>
                <dt>{labels.messaging}</dt>
                <dd>{entry.ecosystem[locale].messaging}</dd>
              </div>
              <div>
                <dt>{labels.audit}</dt>
                <dd>{entry.ecosystem[locale].audit}</dd>
              </div>
            </dl>
            <ul className="pg-links">
              <li>
                <a href={repoUrl("ragemp-admin-panel")}>{labels.panel}</a>
              </li>
              <li>
                <a href={repoUrl("ragemp-discord-bridge")}>{labels.bridge}</a>
              </li>
            </ul>
          </section>
        )}
        <ProjectDemo repo={repo} locale={locale} />
        {entry.measurement && (
          <section aria-labelledby="case-measurement">
            <h2 id="case-measurement">{labels.measurement}</h2>
            <p>{entry.measurement.copy[locale]}</p>
            <ul className="pg-links">
              <li>
                <a href={entry.measurement.url}>{labels.ci}</a>
              </li>
            </ul>
            {entry.ecosystem && (
              <>
                <h3 className="case-reproduction-title">{labels.reproduction}</h3>
                <p>{labels.reproductionContext}</p>
                <dl className="case-boundaries case-results">
                  {rageBench.runs.map((run) => (
                    <div key={run.hasher}>
                      <dt>{run.hasher === "inline" ? labels.inline : labels.workers}</dt>
                      <dd>
                        p95 {number.format(run.gameplayP95Ms)} {labels.milliseconds}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="pg-links">
                  <li>
                    <a href="/project-media/rage-bcrypt-reproduction.json">
                      {labels.reproductionData}
                    </a>
                  </li>
                </ul>
              </>
            )}
          </section>
        )}
        <section aria-labelledby="case-limits">
          <h2 id="case-limits">{labels.limits}</h2>
          <p>{copy.limits}</p>
        </section>
      </main>
    </div>
  );
}
