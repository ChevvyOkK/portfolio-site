import { isLocale, LOCALES } from "@/lib/i18n";
import { renderSocialCard } from "@/lib/social-card";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/projects/opengraph-image">,
) {
  const { locale } = await params;
  return isLocale(locale) ? renderSocialCard(locale, true) : new Response(null, { status: 404 });
}
