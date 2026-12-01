import { expect, test } from "@playwright/test";

test("the city presents the developer, every district and the contacts", async ({ page }) => {
  await page.goto("/ru");
  await expect(page.getByRole("heading", { level: 1, name: "Павел Довнар" })).toBeAttached();

  for (const title of [
    "Сервер, который не верит клиенту",
    "Депо: каждая машина — сообщение",
    "Радиовышка: игра ⇄ Discord",
    "Хранилище, которое нельзя задюпать",
    "Стройка по чертежу Menyoo",
    "Над городом",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name: title })).toBeAttached();
  }

  for (const repo of [
    "ragemp-rp-server",
    "ragemp-discord-bridge",
    "fivem-rp-economy",
    "menyoo-map-converter",
  ]) {
    await expect(
      page.locator(`a[href="https://github.com/ChevvyOkK/${repo}"]`).first(),
    ).toBeAttached();
  }
  await expect(page.getByText("238 юнит + 44 интеграционных")).toBeAttached();

  await expect(page.getByRole("link", { name: /Telegram/ }).first()).toHaveAttribute(
    "href",
    "https://t.me/Chevvyxd",
  );
  await expect(page.getByRole("link", { name: "Почта" })).toHaveAttribute(
    "href",
    "mailto:paveldounar@gmail.com",
  );
});

test("number keys fly to a district and update the address", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ru");
  await page.waitForFunction(() => document.documentElement.dataset.mode !== "pending");
  await page.locator(".loader").waitFor({ state: "detached", timeout: 60_000 });

  await page.keyboard.press("3");
  await expect(page).toHaveURL(/#depot$/);
  await expect(
    page.getByRole("heading", { name: "Депо: каждая машина — сообщение" }),
  ).toBeInViewport({ timeout: 15_000 });

  await page.keyboard.press("7");
  await expect(page).toHaveURL(/#overview$/);
  await expect(page.getByRole("heading", { name: "Над городом" })).toBeInViewport({
    timeout: 15_000,
  });
});

test("the CV PDFs and the static city picture are served, not redirected to a locale", async ({
  request,
}) => {
  for (const file of [
    "/cv/Pavel_Dounar_CV_RU.pdf",
    "/cv/Pavel_Dounar_CV_EN.pdf",
    "/city/night-city-ru.jpg",
    "/city/night-city-en.jpg",
  ]) {
    const response = await request.get(file, { maxRedirects: 0 });
    expect(response.status(), file).toBe(200);
  }
});
