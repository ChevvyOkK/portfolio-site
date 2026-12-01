import { expect, test } from "@playwright/test";

test("the home page presents the developer and the five featured projects", async ({ page }) => {
  await page.goto("/ru");
  await expect(page.getByRole("heading", { level: 1, name: "Павел Довнар" })).toBeVisible();

  for (const name of [
    "ragemp-rp-server",
    "ragemp-admin-panel",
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
  await expect(page.getByRole("link", { name: "Почта" })).toHaveAttribute(
    "href",
    "mailto:paveldounar@gmail.com",
  );
});

test("interactive anti-dupe lab simulates naive race vs row locks", async ({ page }) => {
  await page.goto("/ru");
  await page.getByRole("button", { name: /Наивно/ }).click();
  await page.getByRole("button", { name: /Запустить гонку/ }).click();
  await expect(page.getByText(/ДЮП ОБНАРУЖЕН/)).toBeVisible({ timeout: 5000 });
});

test("header anchors scroll to the section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ru");
  await page.getByRole("navigation", { name: "Основная навигация" }).getByText("Стек").click();
  await expect(page).toHaveURL(/#stack$/);
  await expect(page.getByRole("heading", { name: "Чем я пользуюсь" })).toBeInViewport({
    timeout: 10_000,
  });
});

test("project screenshots and CV PDFs are served, not redirected to a locale", async ({
  request,
}) => {
  const shot = await request.get("/shots/auth.png", { maxRedirects: 0 });
  expect(shot.status()).toBe(200);

  const cvRu = await request.get("/cv/Pavel_Dounar_CV_RU.pdf", { maxRedirects: 0 });
  expect(cvRu.status()).toBe(200);

  const cvEn = await request.get("/cv/Pavel_Dounar_CV_EN.pdf", { maxRedirects: 0 });
  expect(cvEn.status()).toBe(200);
});
