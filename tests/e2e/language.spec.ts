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

test("keeps the explicit still across language, catalog and return links", async ({ page }) => {
  await page.goto("/en?static");
  await page.getByRole("link", { name: /Switch to Русский/ }).click();
  await expect(page).toHaveURL(/\/ru\?static$/);
  await page.getByRole("link", { name: /Все проекты/ }).click();
  await expect(page).toHaveURL(/\/ru\/projects\?static$/);
  await page.locator(".pg-back").click();
  await expect(page).toHaveURL(/\/ru\?static$/);
  await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
});

test("does not negotiate an explicitly excluded language", async ({ request }) => {
  const response = await request.get("/projects?static", {
    headers: { "Accept-Language": "ru;q=0,*;q=1" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(307);
  expect(response.headers().location).toMatch(/\/en\/projects\?static(?:=)?$/);
  expect(response.headers().vary.toLowerCase()).toContain("accept-language");
});
