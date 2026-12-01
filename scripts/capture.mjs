/**
 * Renders the real WebGL scene in headless Chromium and saves screenshots.
 *
 *   node scripts/capture.mjs still <baseUrl>                 -> public/scene/still-{ru,en}.jpg
 *   node scripts/capture.mjs shots <pageUrl> <outDir> [tag]  -> <tag>-{desktop,mobile}-N.png
 *
 * `still` is the frame shown instead of the canvas when WebGL is unavailable or the
 * visitor prefers reduced motion, so it is rendered from the scene itself. `shots`
 * drives the menu with the keyboard only, which also works on the original prototype,
 * so both can be captured the same way and compared.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const [mode = "shots", base = "http://localhost:3000", outDir = "site-shots", tag = "site"] =
  process.argv.slice(2);

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-angle=swiftshader"],
});

async function open(url, viewport) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
    isMobile: viewport.width < 768,
    hasTouch: viewport.width < 768,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto(url, { waitUntil: "networkidle" });
  // Park the pointer in a corner so hover does not change the menu selection.
  await page.mouse.move(viewport.width - 4, viewport.height - 4);
  return { context, page, errors };
}

const settle = (page, ms = 7000) => page.waitForTimeout(ms);

if (mode === "still") {
  for (const locale of ["ru", "en"]) {
    const { page, context } = await open(`${base}/${locale}?hq`, { width: 1600, height: 900 });
    await page.addStyleTag({ content: ".ui, .vignette { visibility: hidden !important; }" });
    await settle(page);
    const file = path.join("public", "scene", `still-${locale}.jpg`);
    await mkdir(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file, type: "jpeg", quality: 80 });
    console.log("saved", file);
    await context.close();
  }
} else {
  await mkdir(outDir, { recursive: true });
  for (const [name, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 375, height: 812 }],
  ]) {
    const { page, context, errors } = await open(base, viewport);
    const shot = async (n) => {
      const file = path.join(outDir, `${tag}-${name}-${n}.png`);
      await page.screenshot({ path: file });
      console.log(file);
    };
    // The prototype's global Enter would also click a focused card, so drive from <body>.
    const blur = () => page.evaluate(() => document.activeElement?.blur());
    await settle(page);
    await shot(1); // home
    await page.keyboard.press("Enter"); // projects
    await settle(page, 4000);
    await page.locator(".cat").first().click(); // GTA5 RP window
    await settle(page, 1500);
    await shot(2);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await blur();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter"); // skills
    await settle(page, 6000);
    await shot(3);
    await page.keyboard.press("Escape");
    await blur();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter"); // contacts
    await settle(page, 6000);
    await shot(4);
    console.log(name, "errors:", errors.slice(0, 5));
    await context.close();
  }
}

await browser.close();
