import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { SOCIAL_IMAGE_SIZE } from "@/lib/site";

export async function renderSocialCard(locale: Locale, catalog: boolean) {
  const { hero, menu, ui, meta, projectsPage } = getContent(locale);
  const title = catalog ? projectsPage.all : hero.accent;
  const subtitle = catalog ? projectsPage.role : meta.ogTagline;
  const footer = catalog
    ? [projectsPage.areas.backend, projectsPage.areas.systems, projectsPage.areas.gtarp]
    : Object.values(menu);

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
        fontFamily: "Exo Latin, Exo Cyrillic",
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
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 0.95 }}>
          {hero.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 0.95,
            color: "#ffb23f",
          }}
        >
          {title}
        </div>
        <div
          style={{ display: "flex", marginTop: 22, fontSize: 30, color: "#f3efe6", maxWidth: 950 }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ display: "flex", gap: 36, fontSize: 28, fontWeight: 800 }}>
        {footer.map((item, i) => (
          <div key={item} style={{ display: "flex", color: i === 0 ? "#f3efe6" : "#d8cfc0" }}>
            {item}
          </div>
        ))}
      </div>
    </div>,
    {
      ...SOCIAL_IMAGE_SIZE,
      fonts: [
        { name: "Exo Cyrillic", data: cyr800, weight: 800, style: "normal" },
        { name: "Exo Latin", data: lat800, weight: 800, style: "normal" },
        { name: "Exo Cyrillic", data: cyr400, weight: 400, style: "normal" },
        { name: "Exo Latin", data: lat400, weight: 400, style: "normal" },
      ],
    },
  );
}
