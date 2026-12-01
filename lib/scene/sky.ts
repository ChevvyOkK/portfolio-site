import * as THREE from "three";
import { glowSprite, glowTexture } from "./kit";
import { CORE } from "./terrain";

/** Sky, sun, stars, dust and lights: everything that sets the sunset mood. */
export function createSky(scene: THREE.Scene, light: boolean) {
  // The sky is geometry rather than a CSS background so bloom and grain apply to it too.
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(1000, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader:
          "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
        fragmentShader: `varying vec3 vP;
          void main(){
            float y = vP.y;
            vec3 top = vec3(.035,.035,.09), mid = vec3(.16,.09,.2), hor = vec3(.85,.4,.26), low = vec3(.17,.1,.17);
            vec3 c = y > .12 ? mix(mid, top, smoothstep(.12, .6, y)) : y > 0. ? mix(hor, mid, smoothstep(0., .12, y)) : mix(hor, low, smoothstep(0., -.08, y));
            gl_FragColor = vec4(c, 1.);
          }`,
      }),
    ),
  );

  // three.js dropped the legacy lighting model, which silently divided every light by
  // PI; multiplying back keeps the scene as bright as the r128 prototype.
  scene.add(new THREE.HemisphereLight("#5d4b8a", "#0a0a12", 0.7 * Math.PI));
  const key = new THREE.DirectionalLight("#ff9a5a", 1.6 * Math.PI);
  key.position.set(80, 40, -300);
  scene.add(key);

  const sun = glowSprite(
    glowTexture([
      [0, "rgba(255,214,150,1)"],
      [0.2, "rgba(255,190,120,1)"],
      [0.24, "rgba(255,140,80,.5)"],
      [0.6, "rgba(255,110,60,.12)"],
      [1, "rgba(255,90,50,0)"],
    ]),
    300,
  );
  sun.position.set(CORE.x + 170, 60, CORE.z - 420);
  scene.add(sun);

  const points = (
    count: number,
    fill: (a: Float32Array, k: number) => void,
    material: THREE.PointsMaterial,
  ) => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) fill(array, i * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(array, 3));
    const mesh = new THREE.Points(geometry, material);
    scene.add(mesh);
    return mesh;
  };

  const dust = points(
    light ? 300 : 700,
    (a, k) => {
      const r = Math.random() * 120;
      const t = Math.random() * Math.PI * 2;
      a[k] = CORE.x + Math.cos(t) * r;
      a[k + 1] = Math.random() * 55 + 4;
      a[k + 2] = CORE.z + Math.sin(t) * r;
    },
    new THREE.PointsMaterial({ color: "#ffd9a0", size: 0.3, transparent: true, opacity: 0.75 }),
  );

  points(
    light ? 600 : 1200,
    (a, k) => {
      const t = Math.random() * Math.PI * 2;
      const p = Math.random() * 1.25 + 0.12;
      a[k] = Math.cos(t) * Math.cos(p) * 900;
      a[k + 1] = Math.sin(p) * 900;
      a[k + 2] = Math.sin(t) * Math.cos(p) * 900;
    },
    new THREE.PointsMaterial({
      color: "#ffffff",
      size: 1.4,
      sizeAttenuation: false,
      fog: false,
      transparent: true,
      opacity: 0.75,
    }),
  );

  return {
    update(t: number) {
      dust.rotation.y = t * 0.015;
    },
  };
}
