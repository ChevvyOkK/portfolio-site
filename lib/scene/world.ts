import * as THREE from "three";
import type { SectionId } from "@/lib/menu-state";
import { easeFactor, targetShot, WIDE_MIN, shardShot } from "./camera-rig";
import { createConstellation } from "./constellation";
import { createCrystal } from "./crystal";
import { LabelFactory } from "./kit";
import type { Post } from "./post";
import { createMeteors } from "./meteors";
import { QualityGovernor } from "./quality";
import { createShards, type ShardLabel } from "./shards";
import { createSky } from "./sky";
import { addTerrainGrid, CORE, createTerrain } from "./terrain";

// The approved look was tuned on three r128, which treated hex colours as linear and
// wrote them to the screen untouched. Opting out of colour management reproduces that.
THREE.ColorManagement.enabled = false;

export type WorldOptions = {
  shardLabels: ShardLabel[];
  /** Phones: fewer segments and particles, no post-processing. */
  light: boolean;
  /** Keep every effect on regardless of frame rate (used for reference screenshots). */
  fixedQuality: boolean;
  requireHardware: boolean;
  onShard(index: number): void;
  onReady(): void;
};

export type World = {
  setMode(mode: SectionId | null): void;
  pulse(): void;
  focusShard(index: number | null): void;
  dispose(): void;
};

/** Builds the scene on `canvas` and starts rendering. Throws if WebGL is unavailable. */
export function createWorld(canvas: HTMLCanvasElement, options: WorldOptions): World {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: options.fixedQuality,
    failIfMajorPerformanceCaveat: options.requireHardware,
  });
  if (!context) throw new Error("WebGL is unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#5a2f3c", 60, 260);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1200);
  const labels = new LabelFactory();

  // Reduced motion keeps the scene but drops purely decorative movement.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let disposed = false;
  let sky: ReturnType<typeof createSky>;
  let crystal: ReturnType<typeof createCrystal>;
  let shards: ReturnType<typeof createShards> | null = null;
  let constellation: ReturnType<typeof createConstellation>;
  let meteors: ReturnType<typeof createMeteors>;
  let post: Post | null = null;
  let governor: QualityGovernor | null = null;
  let resolution = 1;
  let frameInterval = options.light ? 1 / 30 : 0;

  let mode: SectionId | null = null;
  let pulse = 0;
  let hovered = -1;
  let focused = -1;
  let mx = 0;
  let my = 0;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = (e: PointerEvent | MouseEvent) => {
    ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    if (!shards) return -1;
    const hit = raycaster.intersectObjects(shards.meshes)[0];
    return hit ? (hit.object.userData.category as number) : -1;
  };
  const onPointerMove = (e: PointerEvent) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
    hovered = e.target === canvas ? pick(e) : -1;
    canvas.style.cursor = hovered >= 0 ? "pointer" : "";
  };
  const onClick = (e: MouseEvent) => {
    const i = pick(e);
    if (i >= 0) options.onShard(i);
  };
  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(
      window.devicePixelRatio,
      1.5,
      Math.sqrt(2_250_000 / (width * height)),
    );
    renderer.setPixelRatio(pixelRatio * resolution);
    renderer.setSize(width, height, false);
    post?.setSize(width, height, pixelRatio * resolution);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("click", onClick);
  window.addEventListener("resize", resize);
  resize();

  const camPos = new THREE.Vector3(40, 46, 90);
  const camLook = new THREE.Vector3(CORE.x, CORE.y, CORE.z);
  const wantPos = new THREE.Vector3();
  const wantLook = new THREE.Vector3();
  const parallax = new THREE.Vector3();
  let off = 0;
  let t = 0;
  let last = performance.now();
  let frame = 0;
  let ready = false;
  let built = false;

  const loop = (now: number) => {
    const elapsed = Math.max(0, (now - last) / 1000);
    frame = requestAnimationFrame(loop);
    if (elapsed < frameInterval * 0.95 && ready) return;
    const dt = Math.min(elapsed, 0.05);
    last = now;
    t += dt;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const shot =
      focused >= 0
        ? shardShot(focused, t, width > WIDE_MIN)
        : targetShot(mode ?? "home", t, width > WIDE_MIN, crystal.position.x, crystal.position.z);
    wantPos.fromArray(shot.pos);
    wantLook.fromArray(shot.look);
    const k = easeFactor(dt);
    camPos.lerp(wantPos, k);
    camLook.lerp(wantLook, k);
    off += (shot.off - off) * k;
    camera.position.copy(camPos).add(parallax.set(mx * 4, -my * 3, 0));
    camera.lookAt(camLook);
    camera.setViewOffset(width, height, off * width, 0, width, height);

    pulse *= Math.pow(0.05, dt);
    crystal.update(t, pulse);
    shards!.update(t, dt, hovered, focused);
    constellation.update(t, k, mode === "skills");
    sky.update(t);
    if (!calm) meteors.update(dt);

    const drop = governor?.sample(elapsed);
    if (drop === "resolution") {
      resolution = 0.8;
      frameInterval = 1 / 30;
      post?.dispose();
      post = null;
      resize();
    } else if (drop) {
      post?.disable(drop);
    }
    if (post) post.render(t);
    else renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      options.onReady();
    }
  };
  // Building, compiling and the first frame are separate tasks, so none of them blocks
  // input for long; the post-processing code is a separate chunk fetched while we build.
  const yieldToMain = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
  const build = async () => {
    const postModule = options.light ? null : import("./post");
    await yieldToMain();
    if (disposed) return;
    sky = createSky(scene, options.light);
    await yieldToMain();
    if (disposed) return;
    const terrain = createTerrain(options.light ? 64 : options.fixedQuality ? 160 : 120);
    scene.add(terrain);
    await yieldToMain();
    if (disposed) return;
    addTerrainGrid(terrain);
    await yieldToMain();
    if (disposed) return;
    crystal = createCrystal(scene);
    shards = createShards(scene, options.shardLabels, labels);
    await yieldToMain();
    if (disposed) return;
    constellation = createConstellation(scene, labels);
    meteors = createMeteors(scene);
    void labels.redrawWhenFontsLoad();
    const loaded = await postModule;
    if (disposed) return;
    if (loaded) {
      post = loaded.createPost(renderer, scene, camera, options.fixedQuality ? 4 : 2);
      governor = options.fixedQuality ? null : new QualityGovernor();
      resize();
    }
    await renderer.compileAsync(scene, camera).catch(() => undefined);
    if (disposed) return;
    await post
      ?.warmUp(async () => {
        await yieldToMain();
        if (disposed) throw new Error("disposed");
      })
      .catch(() => undefined);
    if (disposed) return;
    built = true;
    last = performance.now();
    if (document.visibilityState === "visible") frame = requestAnimationFrame(loop);
  };
  void build();

  // A hidden tab keeps no frame budget for us; resume with a fresh clock so the
  // camera does not jump by the time spent away.
  const onVisibility = () => {
    cancelAnimationFrame(frame);
    if (built && document.visibilityState === "visible") {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    setMode(next) {
      mode = next;
    },
    pulse() {
      pulse = 1;
    },
    focusShard(index) {
      focused = index ?? -1;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("click", onClick);
      post?.dispose();
      labels.dispose();
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) geometries.add(mesh.geometry);
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((item) => materials.add(item));
        else if (material) materials.add(material);
        if (object instanceof THREE.InstancedMesh) object.dispose();
      });
      const textures = new Set<THREE.Texture>();
      for (const material of materials) {
        if ("map" in material && material.map instanceof THREE.Texture) textures.add(material.map);
        material.dispose();
      }
      for (const texture of textures) texture.dispose();
      for (const geometry of geometries) geometry.dispose();
      renderer.dispose();
    },
  };
}
