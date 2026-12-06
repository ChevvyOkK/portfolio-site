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
      const quality = q ? Number(q.split("=")[1]) : 1;
      return { language: tag.toLowerCase().split("-")[0], quality };
    })
    .filter(({ quality }) => quality >= 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality);

  const mentioned = new Set(preferences.map(({ language }) => language));
  for (const { language, quality } of preferences) {
    if (quality === 0) continue;
    const match = LOCALES.find((locale) => locale === language);
    if (match) return match;
    if (language === "*") {
      const fallback = LOCALES.find((locale) => !mentioned.has(locale));
      if (fallback) return fallback;
    }
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request.headers.get("accept-language"))}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.append("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: ["/", "/projects/:path*"],
};
