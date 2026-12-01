import { describe, expect, it } from "vitest";
import { getContent } from "@/content/site";
import { LOCALES } from "@/lib/i18n";

describe.each(LOCALES)("content (%s)", (locale) => {
  const content = getContent(locale);

  it("lists the five featured GTA RP projects, each with GitHub link and 3 highlights", () => {
    expect(content.featured.items.map((p) => p.slug)).toEqual([
      "ragemp-rp-server",
      "ragemp-admin-panel",
      "ragemp-discord-bridge",
      "fivem-rp-economy",
      "menyoo-map-converter",
    ]);
    for (const project of content.featured.items) {
      expect(project.github).toBe(`https://github.com/ChevvyOkK/${project.slug}`);
      expect(project.highlights).toHaveLength(3);
      expect(project.tech.length).toBeGreaterThan(0);
    }
  });

  it("has one chapter per node of the 3D pipeline", () => {
    expect(content.chapters.map((c) => c.id)).toEqual(["server", "queue", "discord", "db"]);
  });

  it("links every other project to the user's GitHub and excludes dropped repos", () => {
    for (const item of content.others.items) {
      expect(item.url.startsWith("https://github.com/ChevvyOkK/")).toBe(true);
    }
    const names = content.others.items.map((i) => i.name);
    expect(names).not.toContain("contextguard");
    expect(names).not.toContain("register");
  });
});

describe("locale parity", () => {
  it("ru and en have the same structure", () => {
    const [ru, en] = [getContent("ru"), getContent("en")];
    expect(en.featured.items.length).toBe(ru.featured.items.length);
    expect(en.others.items.map((i) => i.url)).toEqual(ru.others.items.map((i) => i.url));
    expect(en.craft.items.length).toBe(ru.craft.items.length);
    expect(en.stack.groups.length).toBe(ru.stack.groups.length);
    expect(en.hero.facts.map((f) => f.value)).toEqual(ru.hero.facts.map((f) => f.value));
  });
});
