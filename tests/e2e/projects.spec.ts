import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home -> All projects -> the Systems filter keeps MiniScript and hides the economy", async ({
  page,
}) => {
  await page.goto("/en?static");
  await page.getByRole("link", { name: "All projects →" }).first().click();
  await expect(page).toHaveURL(/\/en\/projects$/);

  const all = page.locator(".pg-all");
  await expect(all.locator('[data-repo="fivem-rp-economy"]')).toBeVisible();
  await page.getByRole("radio", { name: /Systems/ }).check({ force: true });
  await expect(all.locator('[data-repo="miniscript"]')).toBeVisible();
  await expect(all.locator('[data-repo="fivem-rp-economy"]')).toBeHidden();
});

test("featured projects come first, in the agreed order", async ({ page }) => {
  await page.goto("/en/projects");
  const repos = await page
    .locator("#pg-featured + ul > li")
    .evaluateAll((items) => items.map((li) => li.getAttribute("data-repo")));
  expect(repos).toEqual([
    "hookflow",
    "ragemp-rp-server",
    "miniscript",
    "swarm-arena-netcode",
    "fivem-rp-inventory",
    "ragemp-discord-bridge",
  ]);
});

for (const path of ["/ru/projects", "/en/projects"]) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test(`${path} fits a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the list renders and the filter still works", async ({ page }) => {
    await page.goto("/ru/projects");
    await expect(page.getByRole("heading", { name: "Главное" })).toBeVisible();
    const all = page.locator(".pg-all");
    await expect(all.locator("[data-repo]")).toHaveCount(24);
    await page.getByText("Системное (C/C++/Rust)").click();
    await expect(all.locator('[data-repo="miniscript"]')).toBeVisible();
    await expect(all.locator('[data-repo="fivem-rp-economy"]')).toBeHidden();
  });

  test("the home page links to all projects", async ({ page }) => {
    await page.goto("/ru");
    await expect(page.getByRole("link", { name: "Все проекты →" }).first()).toBeVisible();
  });
});
