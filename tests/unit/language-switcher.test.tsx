import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { getContent } from "@/content/site";

vi.mock("next/navigation", () => ({ usePathname: () => "/ru" }));

describe("LanguageSwitcher", () => {
  it("marks the active locale and links to the other one", () => {
    render(
      <LocaleProvider locale="ru" content={getContent("ru")}>
        <LanguageSwitcher />
      </LocaleProvider>,
    );

    expect(screen.getByRole("link", { name: /Переключить на Русский/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(screen.getByRole("link", { name: /Переключить на English/ })).toHaveAttribute(
      "href",
      "/en",
    );
  });
});
