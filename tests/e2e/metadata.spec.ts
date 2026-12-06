import { expect, test } from "@playwright/test";

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://chevvvkk.vercel.app").origin;

test("published metadata uses one origin and the localized social image", async ({
  page,
  request,
}) => {
  for (const locale of ["ru", "en"]) {
    for (const pagePath of ["", "/projects"]) {
      const path = `/${locale}${pagePath}`;
      const canonical = `${origin}${path}`;
      await page.goto(`${path}?static`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
        "href",
        `${origin}/ru${pagePath}`,
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `${canonical}/opengraph-image`,
      );
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
        "content",
        locale === "ru" ? /Павел Довнар/ : /Pavel Dounar/,
      );
      const image = await request.get(`${path}/opengraph-image`);
      expect(image.ok()).toBe(true);
      expect(image.headers()["content-type"]).toContain("image/png");
    }
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${origin}/en/projects</loc>`);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
});
