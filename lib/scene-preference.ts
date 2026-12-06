"use client";

import { useSyncExternalStore } from "react";

const OPTIONS = ["static", "hq", "3d"] as const;
const CHANGE = "portfolio:scene-mode";

type SceneMode = (typeof OPTIONS)[number] | "";

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(CHANGE, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(CHANGE, notify);
  };
}

function readSceneMode(): SceneMode {
  const search = new URLSearchParams(window.location.search);
  return OPTIONS.find((option) => search.has(option)) ?? "";
}

export function useSceneMode() {
  return useSyncExternalStore(subscribe, readSceneMode, () => null);
}

export function sceneHref(path: string, mode: SceneMode | null) {
  return mode ? `${path}?${mode}` : path;
}

export function setSceneMode(mode: "static" | "3d") {
  const url = new URL(window.location.href);
  for (const option of OPTIONS) url.searchParams.delete(option);
  url.searchParams.set(mode, "");
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE));
}
