import { describe, expect, it } from "vitest";
import { getContent } from "@/content/site";
import { DISTRICT_ORDER } from "@/lib/city/layout";
import { LOCALES } from "@/lib/i18n";

describe.each(LOCALES)("content (%s)", (locale) => {
  const content = getContent(locale);

  it("has a district entry with a unique key 1-7 for every camera stop", () => {
    expect(Object.keys(content.districts)).toEqual(DISTRICT_ORDER);
    expect(DISTRICT_ORDER.map((id) => content.districts[id].key)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
    ]);
  });

  it("links each landmark case study to its repository with the numbers from its README", () => {
    const cases = [content.server, content.antenna, content.bank, content.construction];
    expect(cases.map((c) => c.repo)).toEqual([
      "ragemp-rp-server",
      "ragemp-discord-bridge",
      "fivem-rp-economy",
      "menyoo-map-converter",
    ]);
    for (const c of cases) {
      expect(c.github).toBe(`https://github.com/ChevvyOkK/${c.repo}`);
      expect(c.highlights).toHaveLength(3);
      expect(c.tech.length).toBeGreaterThan(0);
    }
    expect(content.server.tests).toEqual({ unit: 238, integration: 44 });
    expect(content.antenna.tests).toEqual({ unit: 79, integration: 27 });
    expect(content.bank.tests).toEqual({ unit: 35, integration: 17 });
    expect(content.construction.tests).toEqual({ total: 24 });
  });

  it("names the eight real game systems as the tower's floors", () => {
    expect(content.server.systems).toHaveLength(8);
  });

  it("links every other project to the user's GitHub and excludes dropped repos", () => {
    for (const item of content.overview.others) {
      expect(item.url.startsWith("https://github.com/ChevvyOkK/")).toBe(true);
    }
    const names = content.overview.others.map((i) => i.name);
    expect(names).not.toContain("contextguard");
    expect(names).not.toContain("register");
  });

  it("offers the CV for the locale", () => {
    expect(content.ui.cvUrl).toMatch(/^\/cv\/Pavel_Dounar_CV_(RU|EN)\.pdf$/);
  });
});

describe("locale parity", () => {
  it("ru and en have the same structure", () => {
    const [ru, en] = [getContent("ru"), getContent("en")];
    expect(en.overview.others.map((i) => i.url)).toEqual(ru.overview.others.map((i) => i.url));
    expect(en.overview.stack.length).toBe(ru.overview.stack.length);
    expect(en.ui.loading.tips.length).toBe(ru.ui.loading.tips.length);
    expect(en.server.systems.length).toBe(ru.server.systems.length);
    expect(en.depot.topicsOut).toEqual(ru.depot.topicsOut);
  });
});
