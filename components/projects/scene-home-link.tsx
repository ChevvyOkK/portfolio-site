"use client";

import Link from "next/link";
import { sceneHref, useSceneMode } from "@/lib/scene-preference";

export function SceneHomeLink({ path, label }: { path: string; label: string }) {
  const mode = useSceneMode();
  return (
    <Link href={sceneHref(path, mode)} className="pg-back">
      {label}
    </Link>
  );
}
