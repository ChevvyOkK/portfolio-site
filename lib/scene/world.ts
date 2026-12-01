import * as THREE from "three";
import type { SectionId } from "@/content/site";
import { easeFactor, targetShot, WIDE_MIN, shardShot } from "./camera-rig";
import { createConstellation } from "./constellation";
import { createCrystal } from "./crystal";
import { LabelFactory } from "./kit";
import { createPost, type Post } from "./post";
import { createMeteors } from "./meteors";
import { QualityGovernor } from "./quality";
import { createShards, type ShardLabel } from "./shards";
import { createSky } from "./sky";
import { CORE, createTerrain } from "./terrain";

// The approved look was tuned on three r128, which treated hex colours as linear and
// wrote them to the screen untouched. Opting out of colour management reproduces that.
THREE.ColorManagement.enabled = false;

export type WorldOptions = {
  shardLabels: ShardLabel[];
  /** Phones: fewer segments and particles, no post-processing. */
  light: boolean;
  /** Keep every effect on regardless of frame rate (used for reference screenshots). */
  fixedQuality: boolean;
  onShard(index: number): void;
};

export type World = {
  setMode(mode: SectionId | null): void;
  pulse(): void;
  focusShard(index: number | null): void;
  dispose(): void;
};

/** Builds the scene on `canvas` and starts rendering. Throws if WebGL is unavailable. */
export function createWorld(canvas: HTMLCanvasElement, options: WorldOptions): World {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !options.light });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, options.light ? 1.5 : 2));

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#5a2f3c", 60, 260);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1200);
  const labels = new LabelFactory();

  const sky = createSky(scene, options.light);
  scene.add(createTerrain(options.light ? 80 : 160));
  const crystal = createCrystal(scene);
  const shards = createShards(scene, options.shardLabels, labels);
  const constellation = createConstellation(scene, labels);
  const meteors = createMeteors(scene);
  // Reduced motion keeps the scene but drops purely decorative movement.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  void labels.redrawWhenFontsLoad();

  const post: Post | null = options.light ? null : createPost(renderer, scene, camera);
  const governor = options.fixedQuality || !post ? null : new QualityGovernor();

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
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    post?.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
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

  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000 || 0, 0.05);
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
    shards.update(t, dt, hovered, focused);
    constellation.update(t, k, mode === "skills");
    sky.update(t);
    if (!calm) meteors.update(dt);

    const drop = governor?.sample(dt);
    if (drop) post?.disable(drop);
    if (post) post.render(t);
    else renderer.render(scene, camera);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);

  // A hidden tab keeps no frame budget for us; resume with a fresh clock so the
  // camera does not jump by the time spent away.
  const onVisibility = () => {
    cancelAnimationFrame(frame);
    if (document.visibilityState === "visible") {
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
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("click", onClick);
      post?.dispose();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
      renderer.dispose();
    },
  };
}
