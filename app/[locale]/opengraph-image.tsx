import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/content/site";
import { isLocale, LOCALES } from "@/lib/i18n";

export const alt = "Pavel Dounar — Backend Developer (Node.js, TypeScript)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Without this the image would be rendered on demand instead of at build time. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const { hero, meta } = getContent(locale);

  const fontDir = path.join(process.cwd(), "node_modules/@fontsource/jetbrains-mono/files");
  const [cyrillicFont, latinFont] = await Promise.all([
    readFile(path.join(fontDir, "jetbrains-mono-cyrillic-700-normal.woff")),
    readFile(path.join(fontDir, "jetbrains-mono-latin-700-normal.woff")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #07090d 0%, #0e141e 60%, #111b24 100%)",
        color: "#f2f0e9",
        borderLeft: "14px solid #ffb224",
        fontFamily: "JetBrainsMono",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#3be8c6" }}>&gt; {hero.eyebrow}</div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#ffb224",
            border: "2px solid rgba(255, 178, 36, 0.45)",
            padding: "8px 18px",
            borderRadius: 8,
          }}
        >
          483 CI TESTS
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 82, fontWeight: 700, lineHeight: 1.05 }}>
          {hero.name}
        </div>
        <div style={{ display: "flex", marginTop: 22, fontSize: 32, color: "#ffb224" }}>
          {meta.ogTagline}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 24, color: "#94a3b8" }}>
        chevvvkk.vercel.app · github.com/ChevvyOkK
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "JetBrainsMono", data: cyrillicFont, weight: 700, style: "normal" },
        { name: "JetBrainsMono", data: latinFont, weight: 700, style: "normal" },
      ],
    },
  );
}
