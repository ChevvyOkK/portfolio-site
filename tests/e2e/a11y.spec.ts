import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

// Text that is still fading in would be measured at partial contrast.
const settle = (page: Page) =>
  page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations !== Infinity)
        .map((a) => a.finished),
    ),
  );

for (const path of ["/ru", "/en"]) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(`${path}?static`);
    await settle(page);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}

test("an open category window has no accessibility violations", async ({ page }) => {
  await page.goto("/en?static");
  await page.getByRole("button", { name: "Projects" }).click();
  await settle(page);
  const panel = await new AxeBuilder({ page }).analyze();
  expect(panel.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  await page.getByRole("button", { name: /Game development/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await settle(page);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
