import { localePath, LOCALES, type Locale } from "@/lib/i18n";

/** Explicit override first, then Vercel's production domain, then local development. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export function localeAlternates(locale: Locale, path = "/") {
  return {
    canonical: `${SITE_URL}${localePath(locale, path)}`,
    languages: Object.fromEntries(
      LOCALES.map((item) => [item, `${SITE_URL}${localePath(item, path)}`]),
    ),
  };
}
