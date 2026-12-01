import { expect, test } from "@playwright/test";

test.describe("prefers-reduced-motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("renders the static diagram and never mounts a WebGL canvas", async ({ page }) => {
    await page.goto("/ru");
    await page.waitForTimeout(500);
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator("svg[role=img]")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Деньги переживают гонки" })).toBeVisible();
  });
});
