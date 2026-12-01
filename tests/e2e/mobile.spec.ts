import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 375, height: 812 } });

test("no horizontal scroll at 375px and contacts are reachable", async ({ page }) => {
  await page.goto("/ru");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);

  await page.getByRole("link", { name: "Контакты" }).first().click();
  await expect(page.getByRole("heading", { name: "Давайте поговорим" })).toBeInViewport({
    timeout: 10_000,
  });
});
