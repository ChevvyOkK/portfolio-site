import { ImageResponse } from "next/og";
import { getDictionary } from "@/content/i18n";
import { DEFAULT_LOCALE, isLocale, LOCALES } from "@/lib/i18n";

export const alt = "Pavel Dounar — portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Without this the image would be rendered on demand instead of at build time. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : DEFAULT_LOCALE);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "96px",
        background: "#09090b",
        color: "#f4f4f5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>portfolio.dev</div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 68, fontWeight: 600 }}>
        {dict.site.shortName}
      </div>
      <div style={{ display: "flex", marginTop: 20, fontSize: 32, color: "#a1a1aa" }}>
        {dict.site.ogTagline}
      </div>
    </div>,
    { ...size },
  );
}
