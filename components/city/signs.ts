import { CanvasTexture, SRGBColorSpace } from "three";

export const DISPLAY_FONT = '"Sofia Sans Extra Condensed"';
export const MONO_FONT = '"JetBrains Mono"';

/** Waits for the bundled web fonts, so neon signs are not drawn in a fallback face. */
export async function loadSignFonts() {
  if (typeof document === "undefined" || !document.fonts) return;
  const sample = "ПАВЕЛ ДОВНАР Pavel Dounar 0123";
  await Promise.race([
    Promise.all([
      document.fonts.load(`900 64px ${DISPLAY_FONT}`, sample),
      document.fonts.load(`800 64px ${DISPLAY_FONT}`, sample),
      document.fonts.load(`500 32px ${MONO_FONT}`, sample),
    ]),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ]);
}

export type SignLine = {
  text: string;
  size: number;
  color: string;
  weight?: number;
  font?: string;
  glow?: number;
};

/**
 * Draws stacked lines of neon text into a texture. Colours are pushed through a
 * blurred shadow pass first, then a crisp pass, which reads like lit tubes.
 */
export function neonTexture(
  lines: SignLine[],
  options: { width: number; height: number; frame?: string; background?: string },
) {
  const canvas = document.createElement("canvas");
  canvas.width = options.width;
  canvas.height = options.height;
  const ctx = canvas.getContext("2d")!;
  if (options.background) {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, options.width, options.height);
  }
  if (options.frame) {
    ctx.strokeStyle = options.frame;
    ctx.lineWidth = 6;
    ctx.shadowColor = options.frame;
    ctx.shadowBlur = 18;
    ctx.strokeRect(10, 10, options.width - 20, options.height - 20);
  }
  const total = lines.reduce((sum, line) => sum + line.size * 1.05, 0);
  let y = (options.height - total) / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (const line of lines) {
    ctx.font = `${line.weight ?? 900} ${line.size}px ${line.font ?? DISPLAY_FONT}, sans-serif`;
    ctx.fillStyle = line.color;
    ctx.shadowColor = line.color;
    ctx.shadowBlur = line.glow ?? line.size * 0.35;
    ctx.fillText(line.text, options.width / 2, y);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff8ec";
    ctx.globalAlpha = 0.55;
    ctx.fillText(line.text, options.width / 2, y);
    ctx.globalAlpha = 1;
    y += line.size * 1.05;
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** A free-form canvas texture for decals (lane paint, blueprints, tickers). */
export function drawTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
