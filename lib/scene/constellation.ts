import * as THREE from "three";
import { glowSprite, glowTexture, type LabelFactory, STAR_GLOW } from "./kit";

/** Sky coordinates (x, height) of every skill star. Names match the skill tree panel. */
export const SKILL_STARS: Record<string, [x: number, y: number]> = {
  JavaScript: [-52, 108],
  TypeScript: [-32, 116],
  "Node.js": [-12, 106],
  "Vue 3": [-60, 88],
  "RAGE MP": [-38, 86],
  FiveM: [-18, 80],
  Lua: [-2, 70],
  SQL: [10, 112],
  MariaDB: [30, 120],
  Kysely: [50, 110],
  Redis: [44, 94],
  RabbitMQ: [14, 90],
  "GitHub Actions": [32, 76],
  Vitest: [56, 80],
  Rust: [-28, 64],
  React: [-70, 100],
  "C++ / Qt": [64, 96],
};

export const SKILL_LINKS: [string, string][] = [
  ["JavaScript", "TypeScript"],
  ["TypeScript", "Node.js"],
  ["JavaScript", "Vue 3"],
  ["Node.js", "RAGE MP"],
  ["Node.js", "FiveM"],
  ["FiveM", "Lua"],
  ["Node.js", "SQL"],
  ["SQL", "MariaDB"],
  ["MariaDB", "Kysely"],
  ["Kysely", "Redis"],
  ["Node.js", "RabbitMQ"],
  ["RabbitMQ", "GitHub Actions"],
  ["GitHub Actions", "Vitest"],
  ["JavaScript", "React"],
  ["Lua", "Rust"],
  ["Vitest", "C++ / Qt"],
];

const SKY_Z = -180;

function starPosition(name: string): THREE.Vector3 {
  const [x, y] = SKILL_STARS[name];
  return new THREE.Vector3(x, y, SKY_Z + Math.sin(x) * 6);
}

/** Skill stars with linking lines; their names fade in only while the skills section is open. */
export function createConstellation(scene: THREE.Scene, factory: LabelFactory) {
  const group = new THREE.Group();
  scene.add(group);
  const glow = glowTexture(STAR_GLOW);
  const stars: THREE.Sprite[] = [];
  const labels: THREE.Sprite[] = [];

  for (const name of Object.keys(SKILL_STARS)) {
    const position = starPosition(name);
    const star = glowSprite(glow, 7);
    star.position.copy(position);
    group.add(star);
    stars.push(star);

    const label = factory.create(name, 3);
    label.material.opacity = 0;
    label.position.copy(position).add(new THREE.Vector3(0, -4.2, 0));
    group.add(label);
    labels.push(label);
  }

  const lines = new THREE.BufferGeometry().setFromPoints(
    SKILL_LINKS.flatMap(([a, b]) => [starPosition(a), starPosition(b)]),
  );
  group.add(
    new THREE.LineSegments(
      lines,
      new THREE.LineBasicMaterial({
        color: "#ffcf8a",
        transparent: true,
        opacity: 0.35,
        fog: false,
      }),
    ),
  );

  return {
    update(t: number, ease: number, showLabels: boolean) {
      stars.forEach((s, i) => s.scale.setScalar(6 + Math.sin(t * 1.7 + i) * 1.2));
      const target = showLabels ? 0.92 : 0;
      for (const label of labels)
        label.material.opacity += (target - label.material.opacity) * ease;
    },
  };
}
