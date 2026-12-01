/**
 * Renders the real WebGL city in headless Chromium and saves screenshots.
 *
 *   node scripts/capture-city.mjs still  <baseUrl>            -> public/city/night-city-{ru,en}.jpg
 *   node scripts/capture-city.mjs shots  <baseUrl> <outDir>   -> desktop-N.png, mobile-N.png
 *
 * `still` is the picture shown instead of the canvas when WebGL is unavailable or
 * the visitor prefers reduced motion, so it is regenerated from the scene itself.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const [mode = "shots", base = "http://localhost:3000", outDir = "site-shots"] =
  process.argv.slice(2);

async function openCity(browser, viewport, locale = "ru") {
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
  await page.goto(`${base}/${locale}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".loader", { state: "detached", timeout: 60_000 });
  return { context, page, errors };
}

/** Scrolls so the camera rests at district `index` (plus an optional fraction of the leg). */
async function flyTo(page, index, fraction = 0) {
  await page.evaluate(
    ([i, f]) => {
      const sections = [...document.querySelectorAll("[data-district]")];
      const top = sections[i].getBoundingClientRect().top + window.scrollY;
      const next = sections[i + 1]
        ? sections[i + 1].getBoundingClientRect().top + window.scrollY
        : top;
      window.scrollTo({ top: top + 1 + (next - top) * f, behavior: "instant" });
    },
    [index, fraction],
  );
  await page.waitForTimeout(6000);
}

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

if (mode === "still") {
  for (const locale of ["ru", "en"]) {
    const { page, context } = await openCity(browser, { width: 1600, height: 900 }, locale);
    await page.addStyleTag({ content: ".hud, .districts { visibility: hidden !important; }" });
    await page.waitForTimeout(2500);
    const file = path.join("public", "city", `night-city-${locale}.jpg`);
    await mkdir(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file, type: "jpeg", quality: 78 });
    console.log("saved", file);
    await context.close();
  }
} else {
  await mkdir(outDir, { recursive: true });
  const desktop = await openCity(browser, { width: 1440, height: 900 });
  // intro, server tower, depot, radio tower, vault, construction site
  const plan = [
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 0],
  ];
  let n = 1;
  for (const [i, f] of plan) {
    await flyTo(desktop.page, i, f);
    const stats = await desktop.page.evaluate(() => window.__city);
    const file = path.join(outDir, `desktop-${n}.png`);
    await desktop.page.screenshot({ path: file });
    console.log(file, JSON.stringify(stats));
    n += 1;
  }
  console.log("desktop errors:", desktop.errors.slice(0, 5));
  await desktop.context.close();

  const mobile = await openCity(browser, { width: 390, height: 844 });
  n = 1;
  for (const [i, f] of [
    [0, 0],
    [2, 0],
    [6, 0],
  ]) {
    await flyTo(mobile.page, i, f);
    const file = path.join(outDir, `mobile-${n}.png`);
    await mobile.page.screenshot({ path: file });
    console.log(file);
    n += 1;
  }
  console.log("mobile errors:", mobile.errors.slice(0, 5));
  await mobile.context.close();
}

await browser.close();
