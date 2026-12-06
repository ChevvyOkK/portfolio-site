import type { MetadataRoute } from "next";
import { casePath, projectCases } from "@/content/project-cases";
import { LOCALES } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

/** One entry per page and locale; each declares the other language so they are not seen as duplicates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", ...projectCases.map(({ repo }) => casePath(repo))];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => {
      const { canonical, languages } = localeAlternates(locale, path);
      return { url: canonical, alternates: { languages } };
    }),
  );
}
