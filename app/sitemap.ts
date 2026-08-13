import type { MetadataRoute } from "next";
import { PROJECT_BASE } from "@/content/projects";
import { localePath, LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS = ["/", "/services", "/projects", "/about", "/contact"];

/**
 * Every page is listed once per locale, and each entry declares the other language
 * through `alternates.languages` so the two versions aren't treated as duplicates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...PROJECT_BASE.map((project) => `/projects/${project.slug}`)];
  const lastModified = new Date();

  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((item) => [item, `${SITE_URL}${localePath(item, path)}`]),
        ),
      },
    })),
  );
}
