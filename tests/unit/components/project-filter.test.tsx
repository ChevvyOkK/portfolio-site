import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectFilter } from "@/components/projects/project-filter";
import { getProjectSummaries, getUsedProjectTypes } from "@/content/projects";
import { renderWithProviders } from "../providers";

const projects = getProjectSummaries("ru");

function renderFilter() {
  return renderWithProviders(<ProjectFilter projects={projects} types={getUsedProjectTypes()} />);
}

describe("ProjectFilter", () => {
  it("shows all projects by default", () => {
    renderFilter();
    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
  });

  it("filters to only matching projects when a type chip is clicked", async () => {
    const user = userEvent.setup();
    renderFilter();

    await user.click(screen.getByRole("button", { name: "Симуляция" }));

    expect(screen.getByText("EvoSim")).toBeInTheDocument();
    expect(screen.queryByText("DevFlow Studio")).not.toBeInTheDocument();
  });

  it("resets to all projects when 'Все' is clicked again", async () => {
    const user = userEvent.setup();
    renderFilter();

    await user.click(screen.getByRole("button", { name: "Симуляция" }));
    await user.click(screen.getByRole("button", { name: "Все" }));

    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
  });

  it("renders English labels under the English locale", () => {
    renderWithProviders(
      <ProjectFilter projects={getProjectSummaries("en")} types={getUsedProjectTypes()} />,
      "en",
    );

    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Simulation" })).toBeInTheDocument();
  });
});
