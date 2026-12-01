import { expect, test } from "@playwright/test";

test.describe("prefers-reduced-motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("shows the pre-rendered city and the same panels, never a WebGL canvas", async ({
    page,
  }) => {
    await page.goto("/ru");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "static");
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator("img.stage-still")).toBeVisible();
    await expect(page.locator(".loader")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Хранилище, которое нельзя задюпать" }),
    ).toBeAttached();

    await page.getByRole("heading", { name: "Над городом" }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("heading", { name: "Над городом" })).toBeInViewport();
  });
});
