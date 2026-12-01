import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/exo-2/300.css";
import "@fontsource/exo-2/400.css";
import "@fontsource/exo-2/600.css";
import "@fontsource/exo-2/700.css";
import "@fontsource/exo-2/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "../globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { getContent } from "@/content/site";
import { HTML_LANG, isLocale, LOCALES, OG_LOCALE } from "@/lib/i18n";
import { localeAlternates, SITE_URL } from "@/lib/site";

export const viewport: Viewport = { themeColor: "#0b0b1a", colorScheme: "dark" };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getContent(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: localeAlternates(locale),
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: OG_LOCALE[locale],
      siteName: "Pavel Dounar",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  return (
    <html lang={HTML_LANG[locale]}>
      <body>
        <a href="#menu" className="skip-link">
          {content.ui.skip}
        </a>
        <LocaleProvider locale={locale} content={content}>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
