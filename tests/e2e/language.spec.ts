import { expect, test } from "@playwright/test";

test("the language switcher flips the page language", async ({ page }) => {
  await page.goto("/ru");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Павел Довнар");

  await page.getByRole("link", { name: "Переключить на English" }).click();

  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Pavel Dounar");
  await expect(page.getByRole("button", { name: "Projects" })).toBeVisible();
});

test.describe("a URL without a locale is redirected", () => {
  test.use({ locale: "en-GB" });

  test("using the visitor's Accept-Language", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test("an unsupported locale is a 404", async ({ page }) => {
  const response = await page.goto("/de");
  expect(response?.status()).toBe(404);
});
