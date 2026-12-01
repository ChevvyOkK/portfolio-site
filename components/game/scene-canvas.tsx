"use client";

import { useEffect, useRef } from "react";
import type { SectionId } from "@/content/site";
import type { ShardLabel } from "@/lib/scene/shards";
import { createWorld, type World } from "@/lib/scene/world";

export type SceneProps = {
  label: string;
  shardLabels: ShardLabel[];
  section: SectionId | null;
  category: number | null;
  pulse: number;
  onShard(index: number): void;
  onFail(): void;
};

/** Owns the WebGL canvas; React state flows in through the world's small imperative API. */
export default function SceneCanvas({
  label,
  shardLabels,
  section,
  category,
  pulse,
  onShard,
  onFail,
}: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<World | null>(null);
  const onShardRef = useRef(onShard);
  const onFailRef = useRef(onFail);

  useEffect(() => {
    onShardRef.current = onShard;
    onFailRef.current = onFail;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let world: World;
    try {
      world = createWorld(canvasRef.current!, {
        shardLabels,
        light: window.matchMedia("(max-width: 760px)").matches,
        fixedQuality: params.has("hq"),
        onShard: (i) => onShardRef.current(i),
      });
    } catch {
      onFailRef.current();
      return;
    }
    worldRef.current = world;
    return () => {
      world.dispose();
      worldRef.current = null;
    };
  }, [shardLabels]);

  useEffect(() => worldRef.current?.setMode(section), [section]);
  useEffect(() => worldRef.current?.focusShard(category), [category]);
  useEffect(() => {
    if (pulse > 0) worldRef.current?.pulse();
  }, [pulse]);

  return <canvas ref={canvasRef} role="img" aria-label={label} />;
}
