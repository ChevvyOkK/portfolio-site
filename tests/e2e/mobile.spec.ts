import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 375, height: 812 } });

test("no horizontal scroll at 375px and the contacts are one tap away", async ({ page }) => {
  await page.goto("/ru");
  await page.waitForFunction(() => document.documentElement.dataset.mode !== "pending");
  await page.locator(".loader").waitFor({ state: "detached", timeout: 60_000 });

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);

  await page
    .getByRole("navigation", { name: "Маршрут" })
    .getByRole("link", { name: /Над городом/ })
    .click();
  await expect(page.getByRole("heading", { name: "Над городом" })).toBeInViewport({
    timeout: 15_000,
  });
  await expect(page.getByRole("link", { name: /Telegram/ }).first()).toBeAttached();
});
