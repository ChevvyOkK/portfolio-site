import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getContent } from "@/content/site";
import { HTML_LANG, isLocale, LOCALES, OG_LOCALE } from "@/lib/i18n";
import { localeAlternates, SITE_URL } from "@/lib/site";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jb",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#0a0d10", colorScheme: "dark" };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** Only `ru` and `en` exist: anything else is a 404 instead of an on-demand render. */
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
    <html
      lang={HTML_LANG[locale]}
      className={`${plex.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col">
        <a
          href="#main-content"
          className="bg-amber text-ink sr-only px-4 py-2 font-mono text-sm font-semibold focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50"
        >
          {content.ui.skip}
        </a>
        <LocaleProvider locale={locale} content={content}>
          <Header content={content} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer content={content} />
        </LocaleProvider>
      </body>
    </html>
  );
}
