import * as THREE from "three";

/** Occasional shooting stars streaking across the sky dome. */
export function createMeteors(scene: THREE.Scene) {
  const material = new THREE.LineBasicMaterial({
    color: "#ffe2b8",
    transparent: true,
    opacity: 0,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  const geometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    new THREE.Vector3(),
  ]);
  const line = new THREE.Line(geometry, material);
  line.frustumCulled = false;
  scene.add(line);

  const from = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const head = new THREE.Vector3();
  const tail = new THREE.Vector3();
  let wait = 2;
  let age = -1;
  const life = 0.9;

  return {
    update(dt: number) {
      if (age < 0) {
        wait -= dt;
        if (wait > 0) return;
        from.set(-200 + Math.random() * 400, 180 + Math.random() * 120, -420 - Math.random() * 100);
        dir.set(Math.random() < 0.5 ? -1 : 1, -0.35 - Math.random() * 0.2, 0).normalize();
        age = 0;
        wait = 3 + Math.random() * 5;
      }
      age += dt;
      const p = age / life;
      if (p >= 1) {
        age = -1;
        material.opacity = 0;
        return;
      }
      head.copy(from).addScaledVector(dir, p * 260);
      tail.copy(head).addScaledVector(dir, -60);
      geometry.setFromPoints([tail, head]);
      material.opacity = Math.sin(p * Math.PI) * 0.9;
    },
  };
}
