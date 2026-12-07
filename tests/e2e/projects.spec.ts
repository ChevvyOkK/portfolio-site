import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home -> All projects -> the Systems filter keeps MiniScript and hides the economy", async ({
  page,
}) => {
  await page.goto("/en?static");
  await page.getByRole("link", { name: "All projects →" }).first().click();
  await expect(page).toHaveURL(/\/en\/projects\?static$/);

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
    "stratadb",
    "fivem-rp-inventory",
  ]);
});

test("case pages have localized navigation, evidence and canonical URLs", async ({
  page,
  request,
}) => {
  const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://chevvvkk.vercel.app").origin;
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/en/projects");
  await page.getByRole("link", { name: "Case study — HookFlow" }).first().click();
  await expect(page).toHaveURL(/\/en\/projects\/hookflow$/);
  await expect(page.getByRole("heading", { level: 1, name: "HookFlow" })).toBeVisible();
  await expect(page.getByRole("link", { name: "CI run" })).toHaveAttribute("href", /46777814354$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `${origin}/en/projects/hookflow`,
  );
  await page.getByRole("link", { name: /^RU:/ }).click();
  await expect(page).toHaveURL(/\/ru\/projects\/hookflow$/);
  await expect(page.getByRole("heading", { name: "Архитектура" })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const locale of ["ru", "en"]) {
    for (const repo of ["hookflow", "miniscript", "swarm-arena-netcode", "ragemp-rp-server"]) {
      expect(sitemap).toContain(`<loc>${origin}/${locale}/projects/${repo}</loc>`);
      expect((await request.get(`/${locale}/projects/${repo}`)).ok()).toBe(true);
    }
  }
  expect((await request.get("/en/projects/unknown-repo")).status()).toBe(404);
});

test("project demos show verified artifacts and let a reader inspect UDP traces", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/en/projects/hookflow");
  const timeline = page.getByRole("list", { name: "Recorded retry timeline" });
  await expect(timeline.getByRole("listitem")).toHaveCount(2);
  await expect(timeline).toContainText("HTTP 500");
  await expect(timeline).toContainText("HTTP 200");
  const image = page.getByRole("img", { name: /HTTP statuses 500 and 200/ });
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  await page.goto("/ru/projects/miniscript");
  await expect(page.getByText(/SET_UPVALUE 0/)).toBeVisible();

  await page.goto("/en/projects/swarm-arena-netcode");
  const load = page.getByRole("button", { name: "20% loss and 80 ms delay" });
  await page.route("**/project-media/swarm-impaired.csv", (route) => route.abort(), { times: 1 });
  await load.click();
  await expect(
    page.getByRole("status").filter({ hasText: "The trace could not be loaded" }),
  ).toBeVisible();
  await load.click();
  await expect(load).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Server tick processing", { exact: true })).toBeVisible();
  const time = page.getByRole("slider", { name: "Time in trace" });
  const end = await time.getAttribute("aria-valuetext");
  await time.press("Home");
  await expect(time).not.toHaveAttribute("aria-valuetext", end ?? "");
  await expect(page.getByRole("img", { name: /client prediction/ })).toBeVisible();
  await page.getByRole("button", { name: "Clean connection" }).click();
  await expect(page.getByRole("button", { name: "Clean connection" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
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

test("the RAGE MP case shows service boundaries and separately labels the local benchmark", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/ru/projects/ragemp-rp-server");
  const boundaries = page.getByRole("region", { name: "Границы сервисов" });
  await expect(boundaries).toContainText("game.inbox");
  await expect(boundaries).toContainText("актуальный уровень администратора из MariaDB");
  await expect(boundaries.getByRole("link", { name: "Админ-панель" })).toHaveAttribute(
    "href",
    /ragemp-admin-panel$/,
  );
  const benchmark = page.getByRole("region", { name: "Нагрузочный тест" });
  await expect(
    benchmark.getByRole("heading", { name: "Повторный замер на Windows" }),
  ).toBeVisible();
  await expect(benchmark).toContainText("p95 159,87 мс");
  await expect(benchmark).toContainText("p95 8,78 мс");
  const data = await request.get("/project-media/rage-bcrypt-reproduction.json");
  expect(data.ok()).toBe(true);
  expect((await data.json()).runs.map((run: { errors: number }) => run.errors)).toEqual([0, 0]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the list renders and the filter still works", async ({ page }) => {
    await page.goto("/ru/projects");
    await expect(page.getByRole("heading", { name: "Главное" })).toBeVisible();
    const all = page.locator(".pg-all");
    await expect(all.locator("[data-repo]")).toHaveCount(25);
    await page.getByText("Системное (C/C++/Rust)").click();
    await expect(all.locator('[data-repo="miniscript"]')).toBeVisible();
    await expect(all.locator('[data-repo="fivem-rp-economy"]')).toBeHidden();
  });

  test("a case study remains readable without JavaScript", async ({ page }) => {
    await page.goto("/en/projects");
    await page.getByRole("link", { name: "Case study — HookFlow" }).first().click();
    await expect(page.getByRole("heading", { name: "Design" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Technical documentation" })).toBeVisible();
  });

  test("the home page links to all projects", async ({ page }) => {
    await page.goto("/ru");
    await expect(page.getByRole("link", { name: "Все проекты →" }).first()).toBeVisible();
  });
});

test("Try it live lists the demos with lazy muted looping clips", async ({ page }) => {
  await page.goto("/en/projects");
  const section = page.getByRole("region", { name: "Try it live" });
  await expect(section.locator(".live-card")).toHaveCount(4);
  const video = section.locator("video").first();
  await expect(video).toHaveAttribute("preload", "none");
  await expect(video).toHaveAttribute("poster", /\/media\/.+\.jpg$/);
  await expect(video).toHaveJSProperty("muted", true);
  await expect(video).toHaveJSProperty("loop", true);
  await expect(
    section.getByRole("link", { name: /Open live demo.*SwarmArena Netcode/ }),
  ).toHaveAttribute("href", "https://chevvyokk.github.io/swarm-arena-netcode/");
  await page.goto("/ru/projects");
  await expect(page.getByRole("region", { name: "Попробовать вживую" })).toBeVisible();
});
