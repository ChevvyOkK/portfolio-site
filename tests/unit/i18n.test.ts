import { describe, expect, it } from "vitest";
import { format, isLocale, switchLocalePath } from "@/lib/i18n";

describe("i18n helpers", () => {
  it("switches the locale segment of a path", () => {
    expect(switchLocalePath("/ru", "en")).toBe("/en");
    expect(switchLocalePath("/en/anything", "ru")).toBe("/ru/anything");
  });

  it("recognises only supported locales", () => {
    expect(isLocale("ru")).toBe(true);
    expect(isLocale("de")).toBe(false);
  });

  it("fills placeholders and leaves unknown ones", () => {
    expect(format("Switch to {name} {x}", { name: "English" })).toBe("Switch to English {x}");
  });
});
