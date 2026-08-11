import { describe, expect, it } from "vitest";
import { getDictionary } from "@/content/i18n";
import {
  DEFAULT_LOCALE,
  format,
  isLocale,
  LOCALES,
  localePath,
  pluralize,
  switchLocalePath,
} from "@/lib/i18n";

describe("lib/i18n", () => {
  it("recognises only the supported locales", () => {
    expect(isLocale("ru")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it("builds locale-prefixed paths", () => {
    expect(localePath("en", "/")).toBe("/en");
    expect(localePath("ru", "/projects")).toBe("/ru/projects");
    expect(localePath("ru", "projects/evosim")).toBe("/ru/projects/evosim");
  });

  it("swaps the locale segment while keeping the rest of the route", () => {
    expect(switchLocalePath("/ru/projects/evosim", "en")).toBe("/en/projects/evosim");
    expect(switchLocalePath("/en", "ru")).toBe("/ru");
    // A path that somehow lost its prefix still ends up on a valid URL.
    expect(switchLocalePath("/projects", "en")).toBe("/en/projects");
  });

  it("applies Russian plural rules", () => {
    const forms = { one: "проект", few: "проекта", many: "проектов" };
    expect(pluralize("ru", 1, forms)).toBe("проект");
    expect(pluralize("ru", 3, forms)).toBe("проекта");
    expect(pluralize("ru", 11, forms)).toBe("проектов");
    expect(pluralize("ru", 21, forms)).toBe("проект");
    expect(pluralize("ru", 10, forms)).toBe("проектов");
  });

  it("applies English singular/plural rules", () => {
    const forms = { one: "project", few: "projects", many: "projects" };
    expect(pluralize("en", 1, forms)).toBe("project");
    expect(pluralize("en", 2, forms)).toBe("projects");
    expect(pluralize("en", 0, forms)).toBe("projects");
  });

  it("substitutes placeholders and leaves unknown ones alone", () => {
    expect(format("{count} проектов", { count: 10 })).toBe("10 проектов");
    expect(format("{a} и {b}", { a: "раз" })).toBe("раз и {b}");
  });

  it("has a dictionary for every locale, defaulting to Russian", () => {
    expect(DEFAULT_LOCALE).toBe("ru");
    for (const locale of LOCALES) {
      expect(getDictionary(locale).nav.projects).toBeTruthy();
    }
  });
});
