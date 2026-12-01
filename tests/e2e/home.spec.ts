import { expect, test } from "@playwright/test";

test("the home page presents the developer and the four featured projects", async ({ page }) => {
  await page.goto("/ru");
  await expect(page.getByRole("heading", { level: 1, name: "Павел Довнар" })).toBeVisible();

  for (const name of [
    "ragemp-rp-server",
    "ragemp-discord-bridge",
    "fivem-rp-economy",
    "menyoo-map-converter",
  ]) {
    await expect(page.getByRole("heading", { level: 3, name })).toBeAttached();
  }

  await expect(page.getByRole("link", { name: /Telegram/ }).first()).toHaveAttribute(
    "href",
    "https://t.me/Chevvyxd",
  );
  await expect(page.getByRole("link", { name: "Написать на почту" })).toHaveAttribute(
    "href",
    "mailto:paveldounar@gmail.com",
  );
});

test("header anchors scroll to the section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ru");
  await page.getByRole("navigation", { name: "Основная навигация" }).getByText("Стек").click();
  await expect(page).toHaveURL(/#stack$/);
  await expect(page.getByRole("heading", { name: "Чем я пользуюсь" })).toBeInViewport();
});

test("project screenshots are served, not redirected to a locale", async ({ request }) => {
  const response = await request.get("/shots/auth.png", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
});
