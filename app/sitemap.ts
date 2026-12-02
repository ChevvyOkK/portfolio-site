import type { MetadataRoute } from "next";
import { localePath, LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** One entry per page and locale; each declares the other language so they are not seen as duplicates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ["/", "/projects"].flatMap((path) =>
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
