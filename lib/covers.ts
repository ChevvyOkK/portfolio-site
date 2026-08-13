import { Activity, Atom, Gamepad2, Globe, Monitor, Server, Terminal, type LucideIcon } from "lucide-react";
import type { ProjectType } from "@/content/projects";

/**
 * Deep, cohesive two-stop gradients for the generated card backdrops — all in the
 * same cool indigo/teal family as the site's accent, never a rainbow mesh.
 */
const GRADIENTS = [
  ["#1e1b4b", "#4f46e5"],
  ["#312e81", "#6366f1"],
  ["#0f172a", "#1d4ed8"],
  ["#134e4a", "#0891b2"],
  ["#1e293b", "#4338ca"],
  ["#172554", "#2563eb"],
] as const;

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h << 5) - h + value.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/** Deterministic per-project gradient so the same card always renders the same backdrop. */
export function getCoverGradient(slug: string): { from: string; to: string } {
  const [from, to] = GRADIENTS[hash(slug) % GRADIENTS.length];
  return { from, to };
}

/** Icon shown large and faint behind the floating screenshot, one per project type. */
export const COVER_ICON_BY_TYPE: Record<ProjectType, LucideIcon> = {
  desktop: Monitor,
  "web-service": Server,
  simulation: Atom,
  site: Globe,
  cli: Terminal,
  game: Gamepad2,
  monitoring: Activity,
};
