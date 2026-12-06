import * as THREE from "three";
import { ACCENT } from "./kit";

/** The crystal stands at the centre of a flat valley; everything else is placed around it. */
export const CORE = { x: 0, y: 0, z: -40 } as const;

function rolling(x: number, z: number): number {
  return (
    Math.sin(x * 0.045) * 6 +
    Math.cos(z * 0.05) * 5 +
    Math.sin((x + z) * 0.11) * 2.4 +
    Math.cos(x * 0.19 - z * 0.07) * 1.2
  );
}

/**
 * Ground height: gentle hills that flatten towards the crystal and rise into a ring
 * of mountains far from it, so the camera always sees a valley framed by peaks.
 */
export function heightAt(x: number, z: number): number {
  const d = Math.hypot(x - CORE.x, z - CORE.z);
  const valley = Math.min(1, Math.max(0, (d - 25) / 60));
  return rolling(x, z) * (0.25 + 0.75 * valley) + Math.pow(Math.max(0, (d - 70) / 80), 1.6) * 22;
}

export function createTerrain(segments: number): THREE.Group {
  const geometry = new THREE.PlaneGeometry(520, 520, segments, segments);
  geometry.rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    position.setY(i, heightAt(position.getX(i), position.getZ(i)));
  }
  geometry.computeVertexNormals();

  const group = new THREE.Group();
  group.add(
    new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ color: "#2b2440", flatShading: true, roughness: 1 }),
    ),
  );
  return group;
}

/** The faint grid over the ground; building its edge list is slow, so it is a separate step. */
export function addTerrainGrid(group: THREE.Group): void {
  const ground = group.children[0] as THREE.Mesh;
  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(ground.geometry),
    new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.06 }),
  );
  wire.position.y = 0.03;
  group.add(wire);
}

/** A soft additive light shaft from the ground up to `top`. */
export function createBeam(x: number, z: number, top: number, width: number, opacity: number) {
  const ground = heightAt(x, z);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, width, top - ground, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: "#ffae5c",
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  beam.position.set(x, (top + ground) / 2, z);
  return beam;
}
