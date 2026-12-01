import * as THREE from "three";

export const ACCENT = "#ffb23f";
export const TEXT = "#f3efe6";

export function glowTexture(stops: [offset: number, color: string][]): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const g = canvas.getContext("2d")!;
  const gradient = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  g.fillStyle = gradient;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

export function glowSprite(
  map: THREE.Texture,
  size: number,
  options: THREE.SpriteMaterialParameters = {},
): THREE.Sprite {
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      transparent: true,
      ...options,
    }),
  );
  sprite.scale.set(size, size, 1);
  return sprite;
}

export const SOFT_GLOW: [number, string][] = [
  [0, "rgba(255,170,80,.6)"],
  [0.35, "rgba(255,120,50,.2)"],
  [1, "rgba(255,100,40,0)"],
];

export const STAR_GLOW: [number, string][] = [
  [0, "rgba(255,240,210,1)"],
  [0.15, "rgba(255,210,150,.9)"],
  [0.4, "rgba(255,160,80,.2)"],
  [1, "rgba(255,120,60,0)"],
];

/**
 * Text sprites drawn into a canvas. Canvas text does not wait for web fonts, so every
 * label is redrawn once Exo 2 and JetBrains Mono have loaded; until then it would
 * render in a fallback face and keep it.
 */
export class LabelFactory {
  private readonly redraws: (() => void)[] = [];

  create(text: string, height: number, color = TEXT, sub?: string): THREE.Sprite {
    const canvas = document.createElement("canvas");
    const g = canvas.getContext("2d")!;
    const fontSize = 128;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        fog: false,
        opacity: 0.92,
      }),
    );
    const draw = () => {
      g.font = `600 ${fontSize}px "Exo 2"`;
      const width =
        Math.ceil(Math.max(g.measureText(text).width, sub ? g.measureText(sub).width * 0.55 : 0)) +
        48;
      canvas.width = width;
      canvas.height = sub ? fontSize * 2 : fontSize * 1.3;
      g.font = `600 ${fontSize}px "Exo 2"`;
      g.fillStyle = color;
      g.textBaseline = "top";
      g.fillText(text, 24, 8);
      if (sub) {
        g.font = `400 ${fontSize * 0.48}px "JetBrains Mono"`;
        g.fillStyle = ACCENT;
        g.fillText(sub, 24, fontSize * 1.15);
      }
      // The canvas was resized, so the GPU texture has to be reallocated, not updated.
      texture.dispose();
      texture.needsUpdate = true;
      sprite.scale.set((height * canvas.width) / canvas.height, height, 1);
    };
    draw();
    this.redraws.push(draw);
    return sprite;
  }

  async redrawWhenFontsLoad(): Promise<void> {
    await Promise.all([
      document.fonts.load('600 64px "Exo 2"'),
      document.fonts.load('400 30px "JetBrains Mono"'),
    ]);
    for (const draw of this.redraws) draw();
  }
}
