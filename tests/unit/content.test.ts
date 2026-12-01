import { describe, expect, it } from "vitest";
import { getContent, repoUrl } from "@/content/site";
import { LOCALES } from "@/lib/i18n";
import { SKILL_LINKS, SKILL_STARS } from "@/lib/scene/constellation";

describe("site content", () => {
  const ru = getContent("ru");
  const en = getContent("en");

  it("lists the same 16 projects in both languages", () => {
    const repos = (locale: (typeof LOCALES)[number]) =>
      getContent(locale).projects.categories.flatMap((c) => c.projects.map((p) => p.repo));
    expect(repos("ru")).toHaveLength(16);
    expect(repos("en")).toEqual(repos("ru"));
    expect(new Set(repos("ru")).size).toBe(16);
  });

  it("points every project at a ChevvyOkK repository", () => {
    for (const category of en.projects.categories) {
      for (const project of category.projects) {
        expect(repoUrl(project.repo)).toMatch(/^https:\/\/github\.com\/ChevvyOkK\/[\w-]+$/);
        if (project.demo) expect(project.demo).toMatch(/^https:\/\//);
      }
    }
  });

  it("translates every category and project", () => {
    ru.projects.categories.forEach((category, i) => {
      const other = en.projects.categories[i];
      expect(other.projects).toHaveLength(category.projects.length);
      expect(other.title).not.toBe(category.title);
      for (const project of other.projects) {
        expect(project.name.length).toBeGreaterThan(0);
        expect(project.description.length).toBeGreaterThan(0);
      }
    });
  });

  it("has a star in the sky for each of the 17 skills in the tree", () => {
    const tree = en.skills.branches.flatMap((b) => b.nodes.map((n) => n.name)).sort();
    expect(tree).toHaveLength(17);
    expect(Object.keys(SKILL_STARS).sort()).toEqual(tree);
    for (const [a, b] of SKILL_LINKS) {
      expect(SKILL_STARS[a]).toBeDefined();
      expect(SKILL_STARS[b]).toBeDefined();
    }
  });

  it("links the CV in the matching language", () => {
    expect(ru.contact.links.at(-1)?.href).toBe("/cv/Pavel_Dounar_CV_RU.pdf");
    expect(en.contact.links.at(-1)?.href).toBe("/cv/Pavel_Dounar_CV_EN.pdf");
  });
});
