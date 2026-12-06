import { expect, test } from "@playwright/test";

test.use({ launchOptions: { args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] } });

test("?static shows the pre-rendered frame and keeps the menu working", async ({ page }) => {
  await page.goto("/ru?static");
  await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
  await expect(page.locator(".stage canvas")).toHaveCount(0);
  const still = page.locator(".stage img");
  await expect(still).toHaveAttribute("src", "/scene/still-ru.jpg");
  await expect
    .poll(() => still.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  await page.getByRole("button", { name: "Проекты" }).click();
  await page.getByRole("button", { name: /Разработка игр/ }).click();
  await expect(page.getByRole("dialog", { name: "Разработка игр" })).toBeVisible();
});

test.describe("with reduced motion", () => {
  // The scene is the site: reduced motion calms it (no decorative movement) instead of
  // swapping in the still frame, and the visible toggle lets anyone switch it off.
  test("keeps the 3D scene and offers the toggle", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en?3d");
    await expect(page.locator(".stage")).not.toHaveAttribute("data-stage", "static");
    await expect(page.locator(".scene-toggle")).toBeVisible();
  });
});

test.describe("with software WebGL", () => {
  test("can opt in to 3D and returns to a still if the context is lost", async ({ page }) => {
    await page.goto("/en?static");
    await page.getByRole("button", { name: "3D scene" }).click();
    await expect(page.locator(".stage")).toHaveAttribute("data-stage", "webgl", {
      timeout: 15_000,
    });
    await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
      const extension = canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context");
      if (!extension) throw new Error("WEBGL_lose_context is unavailable");
      extension.loseContext();
    });
    await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
    await expect(page.getByRole("status")).toHaveText("3D unavailable");
    await page.getByRole("button", { name: "Contact", exact: true }).click();
    await expect(page.getByRole("link", { name: "CV PDF" })).toBeVisible();
  });
});
