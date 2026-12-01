import {
  Color,
  ShaderMaterial,
  UniformsLib,
  UniformsUtils,
  AdditiveBlending,
  DoubleSide,
} from "three";
import { CITY_EXTENT, GRID, ROAD_WIDTH } from "@/lib/city/layout";

/**
 * Hand-written shaders for everything that is drawn many times: facades with
 * procedural windows, the street grid with sodium light pools, and vehicles
 * with head/tail/status lights. Each one is a single instanced draw call.
 */

const FOG_VERT_PARS = /* glsl */ `#include <fog_pars_vertex>`;
const FOG_FRAG_PARS = /* glsl */ `#include <fog_pars_fragment>`;
const FRAG_END = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`;

const HASH = /* glsl */ `
  // Sine-free hash: stable for large inputs and across GPUs (no per-pixel noise).
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
`;

export function createBuildingMaterial() {
  return new ShaderMaterial({
    fog: true,
    uniforms: UniformsUtils.merge([UniformsLib.fog, { uTime: { value: 0 } }]),
    vertexShader: /* glsl */ `
      attribute vec4 aParams; // warmth, lit, seed, far
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec4 vParams;
      varying float vTop;
      ${FOG_VERT_PARS}
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vNormalW = normalize(mat3(instanceMatrix) * normal);
        vParams = aParams;
        vTop = (instanceMatrix * vec4(0.0, 1.0, 0.0, 1.0)).y;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec4 vParams;
      varying float vTop;
      ${FOG_FRAG_PARS}
      ${HASH}
      void main() {
        vec3 n = normalize(vNormalW);
        float far = vParams.w;
        float seed = floor(vParams.z + 0.5);
        vec3 facade = mix(vec3(0.0045, 0.0055, 0.0075), vec3(0.003, 0.0035, 0.005), far);
        // sodium bounce from the street on the lower floors
        facade += vec3(0.03, 0.014, 0.004) * exp(-vWorld.y * 0.15) * (1.0 - far);
        if (n.y > 0.5) {
          gl_FragColor = vec4(facade * 0.6, 1.0);
          ${FRAG_END}
          return;
        }
        float horiz = abs(n.x) > 0.5 ? vWorld.z : vWorld.x;
        float face = abs(n.x) > 0.5 ? sign(n.x) * 3.0 : sign(n.z) * 7.0;
        vec2 size = vec2(2.6, 3.3);
        vec2 g = vec2(horiz, vWorld.y) / size;
        vec2 cell = floor(g);
        vec2 f = fract(g);
        float win = step(0.18, f.x) * step(f.x, 0.82) * step(0.22, f.y) * step(f.y, 0.78);
        float h = hash(cell + vec2(seed, face));
        float litRatio = vParams.y;
        float lit = step(1.0 - litRatio, h);
        // a few rooms switch their lights slowly
        float h2 = hash(cell * 1.7 + seed);
        if (h2 > 0.975) lit = step(0.45, fract(uTime * 0.03 + h2 * 13.0));
        // whole dark floors read better than uniform noise
        lit *= step(0.18, hash(vec2(cell.y, seed)));
        float warm = vParams.x;
        vec3 cool = vec3(0.55, 0.82, 1.0);
        vec3 hot = vec3(1.0, 0.62, 0.26);
        vec3 tint = mix(cool, hot, step(0.5, warm + (hash(cell + 3.1) - 0.5) * 0.5));
        float level = mix(1.6, 0.9, far) * (0.55 + 0.45 * hash(cell + 9.2));
        vec3 glass = vec3(0.007, 0.009, 0.013) + vec3(0.006, 0.004, 0.002) * (1.0 - f.y);
        vec3 col = mix(facade, mix(glass, tint * level, lit), win);
        // shop fronts on the ground floor
        float shop = (1.0 - far) * step(vWorld.y, 3.2) * step(0.6, hash(vec2(floor(horiz / 7.0), seed)));
        col = mix(col, hot * 1.4 * (0.6 + 0.4 * hash(vec2(floor(horiz / 7.0), 4.0))), shop * step(0.3, vWorld.y));
        // roof edge
        col += vec3(0.02, 0.016, 0.012) * smoothstep(vTop - 0.6, vTop, vWorld.y);
        gl_FragColor = vec4(col, 1.0);
        ${FRAG_END}
      }
    `,
  });
}

/** Server tower floors: lit bands, one colour per game system; the hovered system glows. */
export function createFloorMaterial() {
  return new ShaderMaterial({
    fog: true,
    uniforms: UniformsUtils.merge([
      UniformsLib.fog,
      { uHover: { value: -1 }, uTime: { value: 0 } },
    ]),
    vertexShader: /* glsl */ `
      attribute float aSystem;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying float vSystem;
      ${FOG_VERT_PARS}
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vNormalW = normalize(mat3(instanceMatrix) * normal);
        vSystem = aSystem;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uHover;
      uniform float uTime;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying float vSystem;
      ${FOG_FRAG_PARS}
      ${HASH}
      void main() {
        vec3 n = normalize(vNormalW);
        float horiz = abs(n.x) > 0.5 ? vWorld.z : vWorld.x;
        float mullion = step(0.12, fract(horiz / 1.5));
        float even = mod(vSystem, 2.0);
        vec3 base = mix(vec3(0.42, 0.86, 1.0), vec3(1.0, 0.64, 0.28), even);
        float hovered = 1.0 - step(0.5, abs(vSystem - uHover));
        float rooms = 0.55 + 0.45 * hash(vec2(floor(horiz / 1.5), floor(vWorld.y / 3.6)));
        vec3 col = base * rooms * mullion * (0.75 + hovered * 1.8);
        col = mix(col, vec3(1.6, 1.5, 1.35), hovered * 0.35);
        if (n.y > 0.5 || n.y < -0.5) col = vec3(0.004, 0.005, 0.007);
        gl_FragColor = vec4(col, 1.0);
        ${FRAG_END}
      }
    `,
  });
}

/** Streets, kerbs, dashed lines and sodium light pools, computed from world xz. */
export function createGroundMaterial() {
  return new ShaderMaterial({
    fog: true,
    uniforms: UniformsUtils.merge([UniformsLib.fog, {}]),
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      ${FOG_VERT_PARS}
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vWorld;
      ${FOG_FRAG_PARS}
      ${HASH}
      const float G = ${GRID.toFixed(1)};
      const float HALF_ROAD = ${(ROAD_WIDTH / 2).toFixed(1)};
      const float EXTENT = ${CITY_EXTENT.toFixed(1)};
      float lineDist(float v) { float q = mod(v - G * 0.5, G); return min(q, G - q); }
      float pool(float across, float along) {
        float a = abs(across) - (HALF_ROAD + 0.6);
        float b = mod(along, 18.0) - 9.0;
        return exp(-(a * a + b * b) / 46.0);
      }
      void main() {
        vec2 p = vWorld.xz;
        float inCity = step(abs(p.x), EXTENT) * step(abs(p.y), EXTENT);
        float dx = lineDist(p.x);
        float dz = lineDist(p.y);
        float roadX = step(dx, HALF_ROAD) * inCity;
        float roadZ = step(dz, HALF_ROAD) * inCity;
        float road = max(roadX, roadZ);
        float kerb = inCity * (1.0 - road) * max(step(dx, HALF_ROAD + 1.6), step(dz, HALF_ROAD + 1.6));
        float grain = hash(floor(p * 2.0)) * 0.002;
        vec3 col = vec3(0.0025, 0.003, 0.004) + grain;
        col = mix(col, vec3(0.012, 0.012, 0.013) + grain, kerb);
        col = mix(col, vec3(0.0055, 0.006, 0.0075) + grain, road);
        // dashed centre lines, not inside intersections
        float inter = roadX * roadZ;
        float dashX = roadX * (1.0 - inter) * step(dx, 0.11) * step(mod(p.y, 6.0), 3.0);
        float dashZ = roadZ * (1.0 - inter) * step(dz, 0.11) * step(mod(p.x, 6.0), 3.0);
        col += vec3(0.5, 0.38, 0.16) * max(dashX, dashZ) * 0.12;
        // zebra crossings at the edge of each intersection
        float zx = roadX * step(HALF_ROAD + 0.2, dz) * step(dz, HALF_ROAD + 2.2) * step(0.5, fract(p.x * 0.8));
        float zz = roadZ * step(HALF_ROAD + 0.2, dx) * step(dx, HALF_ROAD + 2.2) * step(0.5, fract(p.y * 0.8));
        col += vec3(0.035) * max(zx, zz);
        // sodium pools under the street lights, a little wet sheen on the asphalt
        float light = inCity * (pool(dx, p.y) + pool(dz, p.x));
        col += vec3(1.0, 0.45, 0.12) * light * (0.05 + 0.07 * road);
        gl_FragColor = vec4(col, 1.0);
        ${FRAG_END}
      }
    `,
  });
}

/**
 * Vehicles: a unit box stretched per instance. Front face carries headlights,
 * rear face tail lights, the roof shows the message state (aStatus, HDR).
 */
export function createVehicleMaterial() {
  return new ShaderMaterial({
    fog: true,
    uniforms: UniformsUtils.merge([UniformsLib.fog, {}]),
    vertexShader: /* glsl */ `
      attribute vec3 aStatus;
      varying vec3 vLocal;
      varying vec3 vStatus;
      ${FOG_VERT_PARS}
      void main() {
        vLocal = position;
        vStatus = aStatus;
        vec4 mvPosition = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vLocal;
      varying vec3 vStatus;
      ${FOG_FRAG_PARS}
      void main() {
        vec3 col = vec3(0.012, 0.013, 0.016);
        float side = step(0.49, abs(vLocal.z));
        col = mix(col, vec3(0.004, 0.006, 0.009), side * step(0.12, vLocal.y));
        if (vLocal.x > 0.49) {
          float lamp = step(0.22, abs(vLocal.z)) * step(abs(vLocal.y + 0.1), 0.14);
          col = mix(vec3(0.04), vec3(3.2, 3.0, 2.6), lamp);
        } else if (vLocal.x < -0.49) {
          float lamp = step(0.2, abs(vLocal.z)) * step(abs(vLocal.y + 0.05), 0.12);
          col = mix(vec3(0.04), vec3(2.6, 0.12, 0.08), lamp);
        } else if (vLocal.y > 0.49) {
          float hasStatus = step(0.01, dot(vStatus, vec3(1.0)));
          col = mix(vec3(0.01, 0.011, 0.013), vStatus, hasStatus * step(abs(vLocal.x), 0.42) * step(abs(vLocal.z), 0.4));
        }
        gl_FragColor = vec4(col, 1.0);
        ${FRAG_END}
      }
    `,
  });
}

/** Soft additive quads on the asphalt: headlight throw and the message-state halo. */
export function createGlowMaterial() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aStatus;
      varying vec2 vUv;
      varying vec3 vStatus;
      void main() {
        vUv = uv;
        vStatus = aStatus;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vStatus;
      void main() {
        vec2 c = vUv - 0.5;
        float d = length(c * vec2(1.0, 1.6));
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vStatus * a * a, 1.0);
      }
    `,
  });
}

/** Animated dashes along a tube (uv.x = along): data moving through a link. */
export function createFlowMaterial(color: string, speed = 0.35, density = 26) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    uniforms: { uTime: { value: 0 }, uColor: { value: new Color(color) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float dash = smoothstep(0.55, 1.0, fract(vUv.x * ${density.toFixed(1)} - uTime * ${speed.toFixed(2)} * ${density.toFixed(1)}));
        gl_FragColor = vec4(uColor * (0.25 + dash * 2.4), 1.0);
      }
    `,
  });
}

/** Glowing grid for the underground foundations (MariaDB level). */
export function createGridMaterial(color: string) {
  return new ShaderMaterial({
    fog: true,
    side: DoubleSide,
    uniforms: UniformsUtils.merge([UniformsLib.fog, { uColor: { value: new Color(color) } }]),
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      ${FOG_VERT_PARS}
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vec4 mvPosition = viewMatrix * world;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying vec3 vWorld;
      ${FOG_FRAG_PARS}
      void main() {
        vec2 g = abs(fract(vWorld.xz / 6.0) - 0.5);
        float line = smoothstep(0.47, 0.5, max(g.x, g.y));
        vec3 col = vec3(0.002, 0.003, 0.004) + uColor * line * 0.9;
        gl_FragColor = vec4(col, 1.0);
        ${FRAG_END}
      }
    `,
  });
}
