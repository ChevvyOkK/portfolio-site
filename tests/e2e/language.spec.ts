import { expect, test } from "@playwright/test";

test("the language switcher keeps you on the same page", async ({ page }) => {
  await page.goto("/ru/projects/evosim");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");

  await page.getByRole("link", { name: "Переключить на English" }).click();

  await expect(page).toHaveURL(/\/en\/projects\/evosim$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "EvoSim" })).toBeVisible();
  await expect(page.getByRole("link", { name: "All projects" }).first()).toBeVisible();
});

test.describe("a URL without a locale is redirected", () => {
  test.use({ locale: "ru-RU" });

  test("using the visitor's Accept-Language", async ({ page }) => {
    await page.goto("/projects");
    await expect(page).toHaveURL(/\/ru\/projects$/);
  });
});

test.describe("an English visitor lands on the English version", () => {
  test.use({ locale: "en-GB" });

  test("from the bare root path", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});
