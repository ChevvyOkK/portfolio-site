import type { Dictionary } from "./ru";

/** English UI strings. Mirrors content/i18n/ru.ts key for key — TypeScript enforces it. */
export const en: Dictionary = {
  site: {
    name: "Pavel Dounar — developer portfolio",
    shortName: "Pavel Dounar",
    role: "Developer",
    description:
      "Developer portfolio: 10 finished projects — a native C++/Qt desktop app, full-stack services, a Rust + WebAssembly simulation, a real-time multiplayer game and developer tooling.",
    ogTagline: "Projects, architecture, engineering decisions",
  },

  common: {
    skipToContent: "Skip to content",
    allProjects: "All projects",
    inProgress: "In progress",
    done: "Shipped",
  },

  nav: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  language: {
    label: "Interface language",
    switchTo: "Switch to {name}",
  },

  theme: {
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
  },

  perspective: {
    label: "Portfolio viewing perspective",
    engineer: "Engineer",
    recruiter: "Recruiter",
    client: "Client",
  },

  home: {
    hero: {
      eyebrow: "Developer portfolio",
      engineer: {
        title: "I design the architecture and write code that stays maintainable",
        subtitle:
          "{count} projects across very different stacks — from a native C++/Qt desktop app to an evolutionary-AI simulation in Rust and WebAssembly.",
      },
      recruiter: {
        title: 'A developer who ships to production, not to "almost done"',
        subtitle:
          "Architecture, database, auth, deployment, tests, CI/CD — the full cycle on every one of the {count} projects below.",
      },
      client: {
        title: "I turn real problems into clear, dependable applications",
        subtitle:
          "Technology is a way to solve your problem, not the point of the work. A transparent process at every step, from idea to launch.",
      },
      ctaPrimary: "Browse projects",
      ctaSecondary: "Get in touch",
    },

    marqueeLabel: "Technologies I work with",

    stats: {
      projects: { one: "project", few: "projects", many: "projects" },
      technologies: {
        one: "technology in the stack",
        few: "technologies in the stack",
        many: "technologies in the stack",
      },
      directions: {
        one: "different domain",
        few: "different domains",
        many: "different domains",
      },
      demos: {
        one: "live demo online",
        few: "live demos online",
        many: "live demos online",
      },
    },

    showcase: {
      eyebrow: "Projects",
      title: "{projects} {projectsWord}, {directions} {directionsWord}",
      all: "All projects",
    },

    approach: {
      eyebrow: "How I work",
      title: "From the interface down to the infrastructure — as one system",
      layers: [
        {
          name: "UI/UX",
          description:
            "I start from user flows and a layout, not from a component library — the interface follows the task, not the other way around.",
        },
        {
          name: "Frontend",
          description:
            "Components with a single responsibility, strict typing, and as little state as the feature actually needs.",
        },
        {
          name: "Backend / API",
          description:
            "Explicit contracts, validation at the system boundary, and error handling that never loses the user's data.",
        },
        {
          name: "Data & infrastructure",
          description:
            "The data model is designed before the code, not bent to fit it; deployment and backups are part of the architecture, not the last step.",
        },
      ],
    },

    cta: {
      title: "Want to talk about a project?",
      body: "Tell me what needs to be built — I'll reply with how I'd approach it.",
      button: "Write to me",
    },
  },

  projects: {
    eyebrow: "Projects",
    title: "All projects",
    subtitle:
      "{count} projects across very different stacks — from a native desktop app to an evolutionary-AI simulation, a real-time multiplayer game and developer tooling.",
    filterLabel: "Filter by project type",
    filterAll: "All",
    empty: "Nothing matches this filter yet.",
    types: {
      desktop: "Desktop",
      "web-service": "Web service",
      simulation: "Simulation",
      site: "Website",
      cli: "CLI tool",
      game: "Game",
      monitoring: "Monitoring",
    },
  },

  project: {
    back: "All projects",
    sections: {
      problem: "The problem",
      approach: "How it works",
      highlights: "Engineering decisions",
      challenges: "The hard parts",
      results: "Outcome",
      screenshots: "Screenshots",
      stack: "Stack",
      links: "Links",
      facts: "At a glance",
      role: "My role",
    },
    links: {
      github: "GitHub repository",
      githubServer: "Server on GitHub",
      githubClient: "Client on GitHub",
      demo: "Live demo",
      none: "Still in progress — the repository and demo will appear here after the first release.",
    },
    lightbox: {
      open: "Open full screen: {alt}",
      close: "Close",
      prev: "Previous screenshot",
      next: "Next screenshot",
    },
  },

  about: {
    eyebrow: "About me",
    profile: {
      location: "Based in",
      status: "Currently",
      languages: "Languages",
      focus: "Looking for",
      github: "GitHub",
    },
    sections: {
      story: "How I got here",
      principles: "The principles I write code by",
      practices: "Engineering practices",
      path: "The path across stacks",
      skills: "Technologies",
      numbers: "The portfolio in numbers",
      next: "What's next",
    },
    skillsHint: "Hover a technology to see the projects it was used in.",
    usedIn: "Used in:",
    cta: {
      title: "Want to discuss a task or a role?",
      body: "Drop me a line — Telegram gets the fastest reply.",
      button: "Get in touch",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "How to reach me",
    lead: "Write to me directly — Telegram gets the fastest reply. Open to internships, part-time work and one-off projects.",
    methods: {
      telegram: "The fastest way to get an answer",
      email: "Better for formal enquiries and CVs",
      github: "Source code for every project in this portfolio",
    },
    githubValue: "Project repositories",
    emailLabel: "Email",
    note: "Languages: Russian — native, Polish — B2, English — basic (I read technical documentation comfortably).",
  },

  footer: {
    rights: "Developer portfolio",
    builtWith: "Built with Next.js and Tailwind CSS, deployed on Vercel",
    email: "Send an email",
    telegram: "Message on Telegram {handle}",
  },
};
