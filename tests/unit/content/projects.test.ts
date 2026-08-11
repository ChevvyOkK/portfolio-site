import { describe, expect, it } from "vitest";
import { PROJECT_BASE, getProject, getProjects } from "@/content/projects";
import { getDictionary } from "@/content/i18n";
import { LOCALES } from "@/lib/i18n";

describe("content/projects", () => {
  it("has a unique slug per project", () => {
    const slugs = PROJECT_BASE.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(LOCALES)("has a label for every project type used (%s)", (locale) => {
    const dict = getDictionary(locale);
    for (const project of PROJECT_BASE) {
      expect(dict.projects.types[project.type]).toBeTruthy();
    }
  });

  it.each(LOCALES)("has complete copy for every project (%s)", (locale) => {
    for (const project of getProjects(locale)) {
      expect(project.title).toBeTruthy();
      expect(project.tagline).toBeTruthy();
      expect(project.role).toBeTruthy();
      expect(project.pitch.engineer).toBeTruthy();
      expect(project.pitch.recruiter).toBeTruthy();
      expect(project.pitch.client).toBeTruthy();
      expect(project.problem.length).toBeGreaterThan(0);
      expect(project.approach.length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.results.length).toBeGreaterThan(0);
      expect(project.facts.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });

  it.each(LOCALES)("gives every screenshot a non-empty alt (%s)", (locale) => {
    for (const project of getProjects(locale)) {
      for (const screenshot of project.screenshots) {
        expect(screenshot.alt.trim()).not.toBe("");
      }
    }
  });

  it("keeps the two languages structurally in sync", () => {
    const [ru, en] = LOCALES.map((locale) => getProjects(locale));

    expect(en.map((project) => project.slug)).toEqual(ru.map((project) => project.slug));
    ru.forEach((project, index) => {
      expect(en[index].highlights.length).toBeGreaterThan(0);
      expect(en[index].screenshots.length).toBe(project.screenshots.length);
      expect(en[index].stack).toEqual(project.stack);
    });
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProject("ru", "does-not-exist")).toBeUndefined();
  });
});
