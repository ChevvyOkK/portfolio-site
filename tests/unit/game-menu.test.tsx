import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GameMenu } from "@/components/game/game-menu";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { getContent } from "@/content/site";

vi.mock("next/navigation", () => ({ usePathname: () => "/en" }));

beforeEach(() => {
  // jsdom has no WebGL: ?static keeps the stage on its still frame.
  window.history.replaceState(null, "", "/en?static");
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("reduced-motion"),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

function setup() {
  const user = userEvent.setup();
  render(
    <LocaleProvider locale="en" content={getContent("en")}>
      <GameMenu />
    </LocaleProvider>,
  );
  return user;
}

const menuButton = (name: string) => screen.getByRole("button", { name: new RegExp(name) });

describe("GameMenu", () => {
  it("shows the pre-rendered still with ?static", () => {
    setup();
    expect(screen.getByRole("img", { name: /valley at sunset/ })).toHaveAttribute(
      "src",
      "/scene/still-en.jpg",
    );
  });

  it("moves the selection with the arrows and opens it with Enter", async () => {
    const user = setup();
    await user.keyboard("{ArrowDown}");
    expect(menuButton("Skills")).toHaveAttribute("data-selected", "true");
    await user.keyboard("{Enter}");
    expect(menuButton("Skills")).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(menuButton("Skills")).toHaveAttribute("aria-expanded", "false");
  });

  it("opens a category window, traps focus in it and returns focus on Escape", async () => {
    const user = setup();
    await user.click(menuButton("Projects"));
    const card = screen.getByRole("button", { name: /GTA5 RP servers/ });
    await user.click(card);

    const dialog = screen.getByRole("dialog", { name: "GTA5 RP servers" });
    const close = within(dialog).getByRole("button", { name: "Close" });
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(dialog.contains(document.activeElement)).toBe(true);

    expect(
      within(dialog).getByRole("link", { name: /Code · RP server on RAGE MP/ }),
    ).toHaveAttribute("href", "https://github.com/ChevvyOkK/ragemp-rp-server");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(card).toHaveFocus();
    // The panel behind stays open: Escape closes one layer at a time.
    expect(menuButton("Projects")).toHaveAttribute("aria-expanded", "true");
  });
});
