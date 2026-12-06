import { DEFAULT_LOCALE, localePath, LOCALES, type Locale } from "@/lib/i18n";

// Vercel's generated hostname redirects to the public site.
export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://chevvvkk.vercel.app")
  .origin;

export function localeAlternates(locale: Locale, path = "/") {
  return {
    canonical: `${SITE_URL}${localePath(locale, path)}`,
    languages: Object.fromEntries([
      ...LOCALES.map((item) => [item, `${SITE_URL}${localePath(item, path)}`]),
      ["x-default", `${SITE_URL}${localePath(DEFAULT_LOCALE, path)}`],
    ]),
  };
}

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

export function socialImage(canonical: string, alt: string) {
  return { url: `${canonical}/opengraph-image`, ...SOCIAL_IMAGE_SIZE, alt, type: "image/png" };
}
