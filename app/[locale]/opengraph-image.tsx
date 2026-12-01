import { ImageResponse } from "next/og";
import { getContent } from "@/content/site";
import { LOCALES } from "@/lib/i18n";

export const alt = "Pavel Dounar: backend developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Without this the image would be rendered on demand instead of at build time. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** The built-in OG font has no Cyrillic, so the card is English for both locales. */
export default function Image() {
  const { meta } = getContent("en");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#0a0d10",
        color: "#e9e7e0",
        borderLeft: "16px solid #ffb224",
        fontFamily: "monospace",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: "#4fd1c5" }}>
        &gt; backend / node.js / typescript
      </div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 92, fontWeight: 700 }}>
        Pavel Dounar
      </div>
      <div style={{ display: "flex", marginTop: 24, fontSize: 34, color: "#ffb224" }}>
        {meta.ogTagline}
      </div>
    </div>,
    { ...size },
  );
}
