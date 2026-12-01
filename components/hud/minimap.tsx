"use client";

import { useEffect, useMemo, useRef } from "react";
import type { Content } from "@/content/site";
import { format } from "@/lib/i18n";
import {
  DISTRICT_ORDER,
  GRID,
  HALF,
  LANDMARKS,
  type DistrictId,
  type LandmarkId,
} from "@/lib/city/layout";
import { cityState } from "@/lib/city/store";
import { ACK_PATH, MAIN_PATH } from "@/lib/city/traffic";

const R = 250; // world half-size shown on the map

const toPct = (v: number) => `${((v + R) / (2 * R)) * 100}%`;

/** Top-down map of the same procedural city: camera arrow, landmarks, the message route. */
export function Minimap({
  content,
  active,
  onJump,
}: {
  content: Content;
  active: DistrictId;
  onJump: (index: number) => void;
}) {
  const arrow = useRef<SVGGElement>(null);
  const blocks = useMemo(() => {
    const list: [number, number][] = [];
    for (let i = -HALF; i <= HALF; i += 1)
      for (let j = -HALF; j <= HALF; j += 1) list.push([i * GRID, j * GRID]);
    return list;
  }, []);
  const route = useMemo(
    () => [...MAIN_PATH.points, ...ACK_PATH.points].map(([x, z]) => `${x},${z}`).join(" "),
    [],
  );

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const { x, z, yaw } = cityState.camera;
      const cx = Math.max(-R + 8, Math.min(R - 8, x));
      const cz = Math.max(-R + 8, Math.min(R - 8, z));
      arrow.current?.setAttribute(
        "transform",
        `translate(${cx} ${cz}) rotate(${(-yaw * 180) / Math.PI})`,
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const marks = Object.entries(LANDMARKS) as [LandmarkId, readonly [number, number]][];

  return (
    <nav className="minimap" aria-label={content.ui.mapLabel} data-overview={active === "overview"}>
      <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} aria-hidden="true">
        <rect x={-R} y={-R} width={2 * R} height={2 * R} className="mm-bg" />
        {blocks.map(([x, z]) => (
          <rect
            key={`${x},${z}`}
            x={x - 14}
            y={z - 14}
            width={28}
            height={28}
            className="mm-block"
          />
        ))}
        <rect x={94} y={-14} width={64} height={28} className="mm-yard" />
        <polyline points={route} className="mm-route" />
        <g ref={arrow}>
          <path d="M0 16 L-9 -8 L0 -3 L9 -8 Z" className="mm-cam" />
        </g>
      </svg>
      {marks.map(([id, [x, z]]) => {
        const index = DISTRICT_ORDER.indexOf(id);
        const d = content.districts[id];
        return (
          <button
            key={id}
            type="button"
            className="mm-mark"
            data-active={active === id}
            style={{ left: toPct(x), top: toPct(z) }}
            onClick={() => onJump(index)}
            aria-label={format(content.ui.mapJump, { name: `${d.zone} (${d.sub})` })}
          >
            {d.key}
          </button>
        );
      })}
    </nav>
  );
}
