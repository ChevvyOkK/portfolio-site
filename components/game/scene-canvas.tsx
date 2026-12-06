"use client";

import { useEffect, useRef } from "react";
import type { SectionId } from "@/lib/menu-state";
import type { ShardLabel } from "@/lib/scene/shards";
import { createWorld, type World } from "@/lib/scene/world";

export type SceneProps = {
  label: string;
  shardLabels: ShardLabel[];
  section: SectionId | null;
  category: number | null;
  pulse: number;
  light: boolean;
  fixedQuality: boolean;
  requireHardware: boolean;
  onShard(index: number): void;
  onFail(): void;
  onReady(): void;
};

/** Owns the WebGL canvas; React state flows in through the world's small imperative API. */
export default function SceneCanvas({
  label,
  shardLabels,
  section,
  category,
  pulse,
  light,
  fixedQuality,
  requireHardware,
  onShard,
  onFail,
  onReady,
}: SceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<World | null>(null);
  const onShardRef = useRef(onShard);
  const onFailRef = useRef(onFail);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onShardRef.current = onShard;
    onFailRef.current = onFail;
    onReadyRef.current = onReady;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onContextLost = () => onFailRef.current();
    canvas.addEventListener("webglcontextlost", onContextLost);
    let world: World;
    try {
      world = createWorld(canvas, {
        shardLabels,
        light,
        fixedQuality,
        requireHardware,
        onShard: (i) => onShardRef.current(i),
        onReady: () => onReadyRef.current(),
      });
    } catch {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      onFailRef.current();
      return;
    }
    worldRef.current = world;
    return () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      world.dispose();
      worldRef.current = null;
    };
  }, [shardLabels, light, fixedQuality, requireHardware]);

  useEffect(() => worldRef.current?.setMode(section), [section]);
  useEffect(() => worldRef.current?.focusShard(category), [category]);
  useEffect(() => {
    if (pulse > 0) worldRef.current?.pulse();
  }, [pulse]);

  return <canvas ref={canvasRef} role="img" aria-label={label} />;
}
