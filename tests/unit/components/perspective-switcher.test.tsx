import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PerspectiveSwitcher } from "@/components/perspective/perspective-switcher";
import { renderWithProviders } from "../providers";

describe("PerspectiveSwitcher", () => {
  it("marks the clicked option as checked and the rest as unchecked", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PerspectiveSwitcher />);

    const recruiterOption = screen.getByRole("radio", { name: "Рекрутер" });
    const engineerOption = screen.getByRole("radio", { name: "Инженер" });
    expect(recruiterOption).toHaveAttribute("aria-checked", "false");

    await user.click(recruiterOption);

    expect(recruiterOption).toHaveAttribute("aria-checked", "true");
    expect(engineerOption).toHaveAttribute("aria-checked", "false");
  });

  it("uses the dictionary of the active locale", () => {
    renderWithProviders(<PerspectiveSwitcher />, "en");

    expect(screen.getByRole("radio", { name: "Recruiter" })).toBeInTheDocument();
  });
});
