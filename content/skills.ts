import type { Locale } from "@/lib/i18n";
import type { ProjectSlug } from "./projects";

export type SkillCategory = "language" | "framework" | "database" | "tool";

export type Skill = {
  name: string;
  category: SkillCategory;
  /** Projects in this portfolio where the technology was actually used — not a self-assessment. */
  projects: ProjectSlug[];
};

export const SKILL_CATEGORY_LABELS: Record<Locale, Record<SkillCategory, string>> = {
  ru: {
    language: "Языки",
    framework: "Фреймворки и библиотеки",
    database: "Базы данных и ORM",
    tool: "Инструменты и инфраструктура",
  },
  en: {
    language: "Languages",
    framework: "Frameworks & libraries",
    database: "Databases & ORM",
    tool: "Tooling & infrastructure",
  },
};

/** Compact, commercially-legible stack shown on the homepage — a subset of SKILLS below. */
export const CORE_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Docker",
  "REST API",
  "WebSockets",
];

export const SKILLS: Skill[] = [
  {
    name: "TypeScript",
    category: "language",
    projects: ["skillforge", "evosim", "portfolio-site", "contextguard"],
  },
  {
    name: "Rust",
    category: "language",
    projects: ["evosim", "envcheck", "swarm-arena", "contextguard"],
  },
  { name: "C++20", category: "language", projects: ["devflow-studio"] },
  {
    name: "JavaScript",
    category: "language",
    projects: ["aether-agency", "nexuspc", "swarm-arena", "statusforge"],
  },
  { name: "SQL", category: "language", projects: ["devflow-studio", "skillforge", "contextguard"] },

  { name: "React", category: "framework", projects: ["evosim", "skillforge", "portfolio-site"] },
  {
    name: "Next.js",
    category: "framework",
    projects: ["skillforge", "portfolio-site", "contextguard"],
  },
  { name: "NestJS", category: "framework", projects: ["skillforge", "contextguard"] },
  {
    name: "Node.js",
    category: "framework",
    projects: ["skillforge", "statusforge", "contextguard"],
  },
  { name: "Qt 6", category: "framework", projects: ["devflow-studio"] },
  { name: "axum / tokio", category: "framework", projects: ["swarm-arena"] },
  { name: "WebAssembly", category: "framework", projects: ["evosim"] },
  { name: "Tailwind CSS", category: "framework", projects: ["portfolio-site", "contextguard"] },

  { name: "PostgreSQL", category: "database", projects: ["skillforge", "contextguard"] },
  { name: "SQLite", category: "database", projects: ["devflow-studio"] },
  { name: "Prisma", category: "database", projects: ["skillforge", "contextguard"] },
  { name: "Redis", category: "database", projects: ["skillforge"] },

  {
    name: "Git",
    category: "tool",
    projects: [
      "devflow-studio",
      "skillforge",
      "evosim",
      "aether-agency",
      "nexuspc",
      "portfolio-site",
      "envcheck",
      "swarm-arena",
      "statusforge",
      "contextguard",
    ],
  },
  {
    name: "GitHub Actions",
    category: "tool",
    projects: ["envcheck", "statusforge", "portfolio-site", "contextguard"],
  },
  { name: "Docker", category: "tool", projects: ["swarm-arena"] },
  { name: "CMake", category: "tool", projects: ["devflow-studio"] },
  {
    name: "Vercel",
    category: "tool",
    projects: [
      "skillforge",
      "evosim",
      "aether-agency",
      "nexuspc",
      "portfolio-site",
      "contextguard",
    ],
  },
  { name: "Render", category: "tool", projects: ["skillforge", "swarm-arena", "contextguard"] },
  { name: "Playwright / Vitest", category: "tool", projects: ["portfolio-site"] },
  { name: "Stripe", category: "tool", projects: ["contextguard"] },
];

export const SKILL_CATEGORY_ORDER: SkillCategory[] = ["language", "framework", "database", "tool"];

export function getSkillsByCategory(category: SkillCategory): Skill[] {
  return SKILLS.filter((skill) => skill.category === category);
}
