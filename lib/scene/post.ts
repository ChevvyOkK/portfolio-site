import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

/** Chromatic aberration, vignette and film grain in a single full-screen pass. */
const FilmShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 } },
  defines: { ABERRATION: 1 },
  vertexShader:
    "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time; varying vec2 vUv;
    float rnd(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - .5; float r = dot(d, d);
      #if ABERRATION == 1
        vec2 o = d * r * .018;
        vec3 c = vec3(texture2D(tDiffuse, vUv + o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - o).b);
      #else
        vec3 c = texture2D(tDiffuse, vUv).rgb;
      #endif
      c *= 1. - r * 1.25;
      c += (rnd(vUv * 900. + fract(time)) - .5) * .035;
      gl_FragColor = vec4(c, 1.);
    }`,
};

export type Post = {
  render(time: number): void;
  /** Compiles the shaders one pass at a time so no single task stalls the page. */
  warmUp(pause: () => Promise<void>): Promise<void>;
  setSize(width: number, height: number, pixelRatio: number): void;
  disable(effect: "aberration" | "bloom"): void;
  dispose(): void;
};

export function createPost(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  samples: number,
): Post {
  // 8-bit targets, as in the r128 prototype: half-float ones keep sprite overlaps above
  // 1.0 and the bloom comes out noticeably hotter than the approved look.
  // MSAA on the scene target: the renderer's own antialias does not apply to off-screen passes.
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedByteType, samples });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.85, 0.55, 0.62);
  composer.addPass(bloom);
  const film = new ShaderPass(FilmShader);
  composer.addPass(film);

  return {
    render(time) {
      film.uniforms.time.value = time;
      composer.render();
    },
    async warmUp(pause) {
      bloom.enabled = false;
      film.enabled = false;
      composer.render();
      await pause();
      bloom.enabled = true;
      composer.render();
      await pause();
      film.enabled = true;
      composer.render();
    },
    setSize(width, height, pixelRatio) {
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
    },
    disable(effect) {
      if (effect === "bloom") {
        bloom.enabled = false;
      } else {
        film.material.defines.ABERRATION = 0;
        film.material.needsUpdate = true;
      }
    },
    dispose() {
      bloom.dispose();
      film.dispose();
      composer.dispose();
    },
  };
}
