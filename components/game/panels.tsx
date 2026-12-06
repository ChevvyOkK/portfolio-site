"use client";

import type { ReactNode } from "react";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { countLabel } from "@/lib/labels";
import type { SectionId } from "@/lib/menu-state";

export const panelId = (id: SectionId) => `panel-${id}`;

function Panel({
  id,
  open,
  blocked,
  title,
  sub,
  onClose,
  children,
}: {
  id: SectionId;
  open: boolean;
  blocked: boolean;
  title: string;
  sub: string;
  onClose(): void;
  children: ReactNode;
}) {
  const { content } = useLocaleContext();
  return (
    <aside
      id={panelId(id)}
      className="panel"
      data-open={open}
      aria-labelledby={`${panelId(id)}-title`}
      inert={!open || blocked}
    >
      <header className="panel-head">
        <h2 id={`${panelId(id)}-title`}>{title}</h2>
        <button
          type="button"
          className="close"
          onClick={onClose}
          aria-label={`${content.ui.close}: ${content.ui.closeWindow}`}
        >
          {content.ui.close}
        </button>
      </header>
      <div className="panel-content">
        <p className="sub">{sub}</p>
        {children}
      </div>
    </aside>
  );
}

function Pips({ level }: { level: number }) {
  return (
    <span className="pips" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} data-on={i < level} />
      ))}
    </span>
  );
}

export function Panels({
  section,
  blocked,
  onClose,
  onCategory,
}: {
  section: SectionId | null;
  blocked: boolean;
  onClose(): void;
  onCategory(index: number, opener: HTMLButtonElement): void;
}) {
  const { content, locale } = useLocaleContext();
  const { menu, projects, skills, about, contact, ui } = content;

  return (
    <>
      <Panel
        id="projects"
        open={section === "projects"}
        blocked={blocked}
        title={menu.projects}
        sub={projects.sub}
        onClose={onClose}
      >
        <ul className="cats">
          {projects.categories.map((category, i) => (
            <li key={category.key}>
              <button
                type="button"
                className="cat"
                data-category={i}
                aria-haspopup="dialog"
                onClick={(event) => onCategory(i, event.currentTarget)}
              >
                <span className="ico" aria-hidden="true">
                  {category.icon}
                </span>
                <span>
                  <b>{category.title}</b>
                  <small>{category.sub}</small>
                </span>
                <span className="n">
                  <span className="sr-only">
                    {countLabel(locale, category.projects.length, ui.projectForms)}
                  </span>
                  <span aria-hidden="true">{category.projects.length} →</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        id="skills"
        open={section === "skills"}
        blocked={blocked}
        title={menu.skills}
        sub={skills.sub}
        onClose={onClose}
      >
        <div className="tree">
          {skills.branches.map((branch) => (
            <section key={branch.title} className="branch">
              <h3>{branch.title}</h3>
              <ul className="nodes">
                {branch.nodes.map((node) => (
                  <li key={node.name}>
                    {node.chained && (
                      <span className="arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                    <span className="node">
                      {node.name}
                      <Pips level={node.level} />
                      <span className="sr-only">{node.level}/5</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="ach">
          {skills.achievements.map((a) => (
            <div key={a.label}>
              <b>{a.value}</b>
              <span>{a.label}</span>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="about"
        open={section === "about"}
        blocked={blocked}
        title={menu.about}
        sub={about.sub}
        onClose={onClose}
      >
        {about.paragraphs.map((p) => (
          <p key={p} className="about-text">
            {p}
          </p>
        ))}
      </Panel>

      <Panel
        id="contact"
        open={section === "contact"}
        blocked={blocked}
        title={menu.contact}
        sub={contact.sub}
        onClose={onClose}
      >
        <ul className="links">
          {contact.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.href.startsWith("http") || link.href.endsWith(".pdf")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label} <span>{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
