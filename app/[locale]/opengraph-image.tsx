import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/content/site";
import { mulberry32 } from "@/lib/city/layout";
import { isLocale, LOCALES } from "@/lib/i18n";

export const alt = "Pavel Dounar — backend developer for GTA 5 RP servers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** A skyline strip of plain boxes, so the card matches the night city on the site. */
function skyline() {
  const rand = mulberry32(11);
  return Array.from({ length: 34 }, (_, i) => ({
    key: i,
    width: 22 + Math.floor(rand() * 26),
    height: 60 + Math.floor(rand() * 170),
    warm: rand() < 0.5,
  }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const { intro, meta } = getContent(locale);

  const fontDir = path.join(
    process.cwd(),
    "node_modules/@fontsource/sofia-sans-extra-condensed/files",
  );
  const [cyrillic, latin] = await Promise.all([
    readFile(path.join(fontDir, "sofia-sans-extra-condensed-cyrillic-900-normal.woff")),
    readFile(path.join(fontDir, "sofia-sans-extra-condensed-latin-900-normal.woff")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#05070b",
        color: "#ece6da",
        fontFamily: "Display",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
        <div
          style={{ display: "flex", fontSize: 128, lineHeight: 0.9, textTransform: "uppercase" }}
        >
          {intro.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 22,
            fontSize: 38,
            color: "#15120d",
            background: "#ffa23a",
            padding: "4px 16px",
            alignSelf: "flex-start",
          }}
        >
          {meta.ogTagline}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "0 24px" }}>
        {skyline().map((b) => (
          <div
            key={b.key}
            style={{
              display: "flex",
              width: b.width,
              height: b.height,
              background: "#10141b",
              borderTop: `3px solid ${b.warm ? "#ffa23a" : "#6fe3ff"}`,
            }}
          />
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Display", data: cyrillic, weight: 900, style: "normal" },
        { name: "Display", data: latin, weight: 900, style: "normal" },
      ],
    },
  );
}
