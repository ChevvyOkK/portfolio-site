import type { Content, Project } from "@/content/site";
import { repoUrl } from "@/content/site";
import type { Locale } from "@/lib/i18n";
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
