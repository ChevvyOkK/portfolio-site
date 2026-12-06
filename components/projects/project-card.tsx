import { caseLabels, casePath, getProjectCase } from "@/content/project-cases";
import type { Content, Project } from "@/content/site";
import { repoUrl } from "@/lib/contact";
import { localePath, type Locale } from "@/lib/i18n";
import { testsLabel } from "@/lib/labels";

/** One project: title, description, stack, test counts and links. Pure markup, no client code. */
export function ProjectCard({
  project,
  ui,
  locale,
}: {
  project: Project;
  ui: Content["ui"];
  locale: Locale;
}) {
  const projectCase = getProjectCase(project.repo);

  return (
    <li className="card" data-repo={project.repo} data-areas={project.areas.join(" ")}>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul className="chips">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="acts">
        {projectCase && (
          <a href={localePath(locale, casePath(projectCase.repo))}>
            {caseLabels[locale].open}
            <span className="sr-only"> — {project.name}</span>
          </a>
        )}
        <a href={repoUrl(project.repo)} rel="noreferrer">
          {ui.code}
          <span className="sr-only"> — {project.name}</span>
        </a>
        {project.demo && (
          <a className="demo" href={project.demo} rel="noreferrer">
            {ui.demo}
            <span className="sr-only"> — {project.name}</span>
          </a>
        )}
        {project.tests && <em>{testsLabel(locale, project.tests, ui.testForms)}</em>}
      </div>
    </li>
  );
}
