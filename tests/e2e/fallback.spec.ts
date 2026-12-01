import { expect, test } from "@playwright/test";

test("?static shows the pre-rendered frame and keeps the menu working", async ({ page }) => {
  await page.goto("/ru?static");
  await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
  await expect(page.locator(".stage canvas")).toHaveCount(0);
  const still = page.locator(".stage img");
  await expect(still).toHaveAttribute("src", "/scene/still-ru.jpg");
  await expect
    .poll(() => still.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  await page.getByRole("button", { name: "Проекты" }).click();
  await page.getByRole("button", { name: /Разработка игр/ }).click();
  await expect(page.getByRole("dialog", { name: "Разработка игр" })).toBeVisible();
});

test.describe("with reduced motion", () => {
  test("the scene is replaced by the still frame", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
    await expect(page.locator(".stage img")).toHaveAttribute("src", "/scene/still-en.jpg");
  });
});
