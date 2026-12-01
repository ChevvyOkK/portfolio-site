import * as THREE from "three";
import { glowSprite, glowTexture, SOFT_GLOW } from "./kit";
import { CORE, createBeam, heightAt } from "./terrain";

export const CRYSTAL_Y = 24;

const LAMP_SCALE = Math.PI * 0.75;

export const EDGE_MATERIAL = new THREE.LineBasicMaterial({
  color: "#ffc46b",
  transparent: true,
  opacity: 0.95,
});

/** The hero "server" crystal: octahedron with lit edges, halo, data-cube ring, beam and pad. */
export function createCrystal(scene: THREE.Scene) {
  const crystal = new THREE.Group();
  crystal.position.set(CORE.x, CRYSTAL_Y, CORE.z);
  scene.add(crystal);

  const geometry = new THREE.OctahedronGeometry(6.5, 0);
  geometry.scale(1, 2.1, 1);
  const material = new THREE.MeshStandardMaterial({
    color: "#1b1426",
    emissive: "#ff8a2a",
    emissiveIntensity: 0.25,
    flatShading: true,
    roughness: 0.3,
    metalness: 0.6,
  });
  const core = new THREE.Mesh(geometry, material);
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), EDGE_MATERIAL));
  crystal.add(core);

  const halo = glowSprite(glowTexture(SOFT_GLOW), 64);
  crystal.add(halo);

  const ring = new THREE.Group();
  ring.rotation.x = 0.35;
  crystal.add(ring);
  const cubeGeometry = new THREE.BoxGeometry(0.55, 0.55, 0.55);
  const cubeMaterial = new THREE.MeshBasicMaterial({ color: "#ffd29a" });
  const cubes = new THREE.InstancedMesh(cubeGeometry, cubeMaterial, 42);
  const m = new THREE.Matrix4();
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const r = 14 + (i % 3) * 2.4;
    m.makeTranslation(
      Math.cos(a) * r,
      Math.sin(a * 3) * 1.4 + ((i % 3) - 1) * 1.1,
      Math.sin(a) * r,
    );
    cubes.setMatrixAt(i, m);
  }
  ring.add(cubes);

  scene.add(createBeam(CORE.x, CORE.z, CRYSTAL_Y, 2.2, 0.18));

  const pad = new THREE.Mesh(
    new THREE.RingGeometry(9, 9.6, 64),
    new THREE.MeshBasicMaterial({
      color: "#ffb23f",
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(CORE.x, heightAt(CORE.x, CORE.z) + 0.6, CORE.z);
  scene.add(pad);

  // The prototype's legacy point light faded linearly to `distance`; physical
  // inverse-square decay would black out the valley, so decay is off and the
  // intensity is scaled to the linear falloff at the valley floor.
  const lamp = new THREE.PointLight("#ff9a4a", 2.2 * LAMP_SCALE, 110, 0);
  lamp.position.copy(crystal.position);
  scene.add(lamp);

  return {
    position: crystal.position,
    /** `pulse` decays from 1 to 0 after a menu change and drives the flash. */
    update(t: number, pulse: number) {
      core.rotation.y = t * 0.3 + pulse * 2;
      crystal.position.y = CRYSTAL_Y + Math.sin(t * 0.8) * 1.2;
      ring.rotation.y = t * (0.25 + pulse * 1.5);
      material.emissiveIntensity = 0.25 + pulse * 1.4;
      halo.scale.setScalar(64 * (1 + pulse * 0.5) + Math.sin(t * 2) * 2);
      lamp.intensity = (2.2 + pulse * 3) * LAMP_SCALE;
      const wave = (t * 0.35) % 1;
      pad.scale.setScalar(1 + wave * 0.8);
      pad.material.opacity = 0.5 * (1 - wave);
    },
  };
}
