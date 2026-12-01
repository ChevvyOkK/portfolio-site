"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { SceneProps } from "@/components/game/scene-canvas";
import type { Locale } from "@/lib/i18n";

// three.js is only fetched when the scene is actually going to run.
const SceneCanvas = dynamic(() => import("@/components/game/scene-canvas"), { ssr: false });

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function wantsStatic(): boolean {
  return (
    new URLSearchParams(window.location.search).has("static") ||
    window.matchMedia(REDUCED_MOTION).matches
  );
}

/** "pending" during prerender: the server cannot know, so it draws neither. */
type StageMode = "pending" | "static" | "webgl";

export function Stage({
  locale,
  alt,
  label,
  ...scene
}: Omit<SceneProps, "onFail"> & { locale: Locale; alt: string }) {
  const prefersStatic = useSyncExternalStore(subscribe, wantsStatic, () => null);
  const [failed, setFailed] = useState(false);
  const mode: StageMode =
    prefersStatic === null ? "pending" : prefersStatic || failed ? "static" : "webgl";
  const still = (
    <Image
      src={`/scene/still-${locale}.jpg`}
      alt={alt}
      width={1600}
      height={900}
      sizes="100vw"
      priority
    />
  );

  return (
    <div className="stage" data-stage={mode}>
      {mode === "static" && still}
      {mode === "webgl" && <SceneCanvas {...scene} label={label} onFail={() => setFailed(true)} />}
      {mode === "pending" && <noscript>{still}</noscript>}
    </div>
  );
}
