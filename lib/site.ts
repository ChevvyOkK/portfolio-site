import { localePath, LOCALES, type Locale } from "@/lib/i18n";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Canonical URL plus the hreflang map for a page, so each language version points
 * search engines at its counterpart instead of competing with it.
 */
export function localeAlternates(locale: Locale, path = "/") {
  return {
    canonical: `${SITE_URL}${localePath(locale, path)}`,
    languages: Object.fromEntries(
      LOCALES.map((item) => [item, `${SITE_URL}${localePath(item, path)}`]),
    ),
  };
}
