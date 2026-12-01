import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/content/site";
import { isLocale, LOCALES } from "@/lib/i18n";

export const alt = "Pavel Dounar — games, servers, web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** The card repeats the main menu: sunset sky, name, amber accent line, menu items. */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const { hero, menu, ui, meta } = getContent(locale);

  const fontDir = path.join(process.cwd(), "node_modules/@fontsource/exo-2/files");
  const font = (subset: string, weight: number) =>
    readFile(path.join(fontDir, `exo-2-${subset}-${weight}-normal.woff`));
  const [cyr800, lat800, cyr400, lat400] = await Promise.all([
    font("cyrillic", 800),
    font("latin", 800),
    font("cyrillic", 400),
    font("latin", 400),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 72px",
        color: "#f3efe6",
        fontFamily: "Exo",
        background:
          "radial-gradient(circle at 78% 62%, rgba(255,190,120,0.55) 0%, rgba(255,120,60,0.18) 18%, rgba(0,0,0,0) 40%), linear-gradient(180deg, #09091a 0%, #291733 48%, #d9663f 74%, #2b1a2b 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22 }}>
        <div style={{ width: 14, height: 14, background: "#ffb23f", transform: "rotate(45deg)" }} />
        <div style={{ display: "flex", letterSpacing: 4, color: "rgba(243,239,230,0.7)" }}>
          {ui.brand}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 112, fontWeight: 800, lineHeight: 0.95 }}>
          {hero.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 0.95,
            color: "#ffb23f",
          }}
        >
          {hero.accent}
        </div>
        <div style={{ display: "flex", marginTop: 22, fontSize: 30, color: "#f3efe6" }}>
          {meta.ogTagline}
        </div>
      </div>
      <div style={{ display: "flex", gap: 36, fontSize: 28, fontWeight: 800 }}>
        {Object.values(menu).map((item, i) => (
          <div key={item} style={{ display: "flex", color: i === 0 ? "#f3efe6" : "#d8cfc0" }}>
            {item}
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Exo", data: cyr800, weight: 800, style: "normal" },
        { name: "Exo", data: lat800, weight: 800, style: "normal" },
        { name: "Exo", data: cyr400, weight: 400, style: "normal" },
        { name: "Exo", data: lat400, weight: 400, style: "normal" },
      ],
    },
  );
}
