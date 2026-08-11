import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n";

/**
 * Picks a locale from `Accept-Language` without pulling in a negotiation library:
 * the header is a short, well-specified list and we only support two languages.
 */
function detectLocale(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const preferences = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      const quality = q ? Number.parseFloat(q.split("=")[1]) : 1;
      return { tag: tag.toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of preferences) {
    const language = tag.split("-")[0];
    const match = LOCALES.find((locale) => locale === language);
    if (match) return match;
  }

  return DEFAULT_LOCALE;
}

/**
 * Every page lives under `/{locale}`, so a request without one — including every link
 * that pointed at the old, single-language version of this site — is redirected to the
 * visitor's preferred language, keeping the rest of the path and the query string.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request.headers.get("accept-language"))}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, metadata routes and files in public/.
  matcher: ["/((?!_next/|api/|screenshots/|favicon.ico|robots.txt|sitemap.xml|opengraph-image).*)"],
};
