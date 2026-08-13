import type { Locale } from "@/lib/i18n";
import type { Perspective } from "@/lib/perspective";
import { PROJECT_COPY_EN } from "./projects.en";
import { PROJECT_COPY_RU } from "./projects.ru";

export type ProjectType =
  "desktop" | "web-service" | "simulation" | "site" | "cli" | "game" | "monitoring";

export type ProjectStatus = "in-progress" | "done";

export type ProjectSlug =
  | "devflow-studio"
  | "skillforge"
  | "evosim"
  | "aether-agency"
  | "nexuspc"
  | "portfolio-site"
  | "envcheck"
  | "swarm-arena"
  | "statusforge"
  | "contextguard"
  | "cafe-website";

/**
 * Language-neutral half of a project: everything that must never diverge between
 * translations (slug, type, stack, links, screenshot files).
 */
export type ProjectBase = {
  slug: ProjectSlug;
  type: ProjectType;
  status: ProjectStatus;
  stack: string[];
  links: {
    github?: string;
    githubClient?: string;
    demo?: string;
  };
  screenshots: string[];
};

/** The translated half. `screenshotAlts` is positional — one alt per entry in `screenshots`. */
export type ProjectCopy = {
  title: string;
  tagline: string;
  pitch: Record<Perspective, string>;
  problem: string[];
  approach: string[];
  highlights: string[];
  challenges: { title: string; body: string }[];
  results: string[];
  role: string;
  facts: { label: string; value: string }[];
  screenshotAlts: string[];
};

export type Project = Omit<ProjectBase, "screenshots"> &
  Omit<ProjectCopy, "screenshotAlts"> & {
    screenshots: { src: string; alt: string }[];
  };

/** The subset a card needs — kept small because cards render inside a client component. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "tagline" | "type" | "status" | "pitch" | "stack" | "screenshots" | "links"
>;

/** "done" and "in-progress" describe repo maturity, not whether a visitor can try it —
 *  a project with a live demo reads as active work in progress, never as unfinished. */
export type DisplayStatus = "done" | "active" | "in-progress";

export function getDisplayStatus(project: Pick<ProjectBase, "status" | "links">): DisplayStatus {
  if (project.status === "done") return "done";
  return project.links.demo ? "active" : "in-progress";
}

/**
 * Curated homepage order — a small, deliberately varied cross-section rather than
 * every project in stack order. `size` drives the editorial large/medium card grid.
 */
export const FEATURED_PROJECTS: { slug: ProjectSlug; size: "lg" | "md" }[] = [
  { slug: "contextguard", size: "lg" },
  { slug: "skillforge", size: "lg" },
  { slug: "aether-agency", size: "md" },
  { slug: "nexuspc", size: "md" },
  { slug: "swarm-arena", size: "md" },
  { slug: "evosim", size: "md" },
];

export const PROJECT_BASE: ProjectBase[] = [
  {
    slug: "devflow-studio",
    type: "desktop",
    status: "in-progress",
    stack: ["C++20", "Qt 6", "SQLite", "FTS5", "QtCharts", "CMake"],
    links: {
      github: "https://github.com/ChevvyOkK/devflow-studio",
      demo: "https://github.com/ChevvyOkK/devflow-studio/releases/tag/v0.1.0",
    },
    screenshots: ["/screenshots/devflow-studio/main-window.png"],
  },
  {
    slug: "skillforge",
    type: "web-service",
    status: "in-progress",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Redis", "Zod", "Jest"],
    links: {
      github: "https://github.com/ChevvyOkK/skillforge",
      demo: "https://skillforge-rouge-six.vercel.app",
    },
    screenshots: [
      "/screenshots/skillforge/roadmaps-list.jpg",
      "/screenshots/skillforge/roadmap-detail.jpg",
      "/screenshots/skillforge/public-roadmap.jpg",
    ],
  },
  {
    slug: "evosim",
    type: "simulation",
    status: "in-progress",
    stack: ["Rust", "WebAssembly", "wasm-bindgen", "React", "TypeScript", "Canvas 2D", "Vite"],
    links: {
      github: "https://github.com/ChevvyOkK/evosim",
      demo: "https://evosim-chevvy-okda.vercel.app",
    },
    screenshots: ["/screenshots/evosim/simulation.jpg"],
  },
  {
    slug: "aether-agency",
    type: "site",
    status: "done",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Canvas API", "IntersectionObserver"],
    links: {
      github: "https://github.com/ChevvyOkK/aether-agency",
      demo: "https://aether-agency-green.vercel.app",
    },
    screenshots: ["/screenshots/aether-agency/hero.jpg", "/screenshots/aether-agency/services.jpg"],
  },
  {
    slug: "nexuspc",
    type: "site",
    status: "done",
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "localStorage", "SVG"],
    links: {
      github: "https://github.com/ChevvyOkK/nexuspc",
      demo: "https://nexuspc-kappa.vercel.app",
    },
    screenshots: ["/screenshots/nexuspc/catalog.jpg", "/screenshots/nexuspc/product.jpg"],
  },
  {
    slug: "portfolio-site",
    type: "site",
    status: "in-progress",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Playwright", "Vitest"],
    links: {
      github: "https://github.com/ChevvyOkK/portfolio-site",
    },
    screenshots: [],
  },
  {
    slug: "envcheck",
    type: "cli",
    status: "done",
    stack: ["Rust", "Cargo", "GitHub Actions"],
    links: {
      github: "https://github.com/ChevvyOkK/envcheck",
      demo: "https://github.com/ChevvyOkK/envcheck/releases/tag/v0.1.0",
    },
    screenshots: [],
  },
  {
    slug: "swarm-arena",
    type: "game",
    status: "done",
    stack: ["Rust", "axum", "tokio", "WebSocket", "Docker", "Vanilla JavaScript", "Canvas 2D"],
    links: {
      github: "https://github.com/ChevvyOkK/swarm-arena-server",
      githubClient: "https://github.com/ChevvyOkK/swarm-arena-client",
      demo: "https://swarm-arena-client-am3r0wwh7-chevvy-okda.vercel.app",
    },
    screenshots: ["/screenshots/swarm-arena/gameplay.jpg"],
  },
  {
    slug: "statusforge",
    type: "monitoring",
    status: "done",
    stack: ["Node.js", "GitHub Actions", "Vanilla JavaScript"],
    links: {
      github: "https://github.com/ChevvyOkK/statusforge",
      demo: "https://statusforge-one.vercel.app",
    },
    screenshots: ["/screenshots/statusforge/dashboard.jpg"],
  },
  {
    slug: "contextguard",
    type: "cli",
    status: "done",
    stack: ["Rust", "NestJS", "Prisma", "PostgreSQL", "Next.js", "Tailwind CSS", "Stripe"],
    links: {
      github: "https://github.com/ChevvyOkK/contextguard",
      demo: "https://contextguard-web.vercel.app",
    },
    screenshots: ["/screenshots/contextguard/dashboard.jpg"],
  },
  {
    slug: "cafe-website",
    type: "site",
    status: "done",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Framer Motion", "React Router", "React Leaflet"],
    links: {
      github: "https://github.com/ChevvyOkK/cafe-website",
      demo: "https://cafe-website-psi-pied.vercel.app",
    },
    screenshots: ["/screenshots/cafe-website/hero.jpg", "/screenshots/cafe-website/menu.jpg"],
  },
];

const COPY: Record<Locale, Record<ProjectSlug, ProjectCopy>> = {
  ru: PROJECT_COPY_RU,
  en: PROJECT_COPY_EN,
};

function merge(base: ProjectBase, copy: ProjectCopy): Project {
  const { screenshotAlts, ...text } = copy;

  return {
    ...base,
    ...text,
    screenshots: base.screenshots.map((src, index) => ({
      src,
      // Falls back to the title so a forgotten alt is never an empty one.
      alt: screenshotAlts[index] ?? copy.title,
    })),
  };
}

export function getProjects(locale: Locale): Project[] {
  const copy = COPY[locale];
  return PROJECT_BASE.map((base) => merge(base, copy[base.slug]));
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  const base = PROJECT_BASE.find((project) => project.slug === slug);
  if (!base) return undefined;
  return merge(base, COPY[locale][base.slug]);
}

export function toSummary(project: Project): ProjectSummary {
  return {
    slug: project.slug,
    title: project.title,
    tagline: project.tagline,
    type: project.type,
    status: project.status,
    pitch: project.pitch,
    stack: project.stack,
    screenshots: project.screenshots,
    links: project.links,
  };
}

export function getProjectSummaries(locale: Locale): ProjectSummary[] {
  return getProjects(locale).map(toSummary);
}

export function getFeaturedProjectSummaries(locale: Locale): ProjectSummary[] {
  const summaries = new Map(getProjectSummaries(locale).map((project) => [project.slug, project]));
  return FEATURED_PROJECTS.map((entry) => summaries.get(entry.slug)).filter(
    (project): project is ProjectSummary => Boolean(project),
  );
}

export const PROJECT_COUNT = PROJECT_BASE.length;

/** Aggregates used by the stats strip and the about page — derived, never hand-counted. */
export function getPortfolioStats() {
  return {
    projects: PROJECT_BASE.length,
    technologies: new Set(PROJECT_BASE.flatMap((project) => project.stack)).size,
    directions: new Set(PROJECT_BASE.map((project) => project.type)).size,
    demos: PROJECT_BASE.filter((project) => project.links.demo).length,
  };
}

/** Types that actually appear in the portfolio, in the order the projects declare them. */
export function getUsedProjectTypes(): ProjectType[] {
  return [...new Set(PROJECT_BASE.map((project) => project.type))];
}
