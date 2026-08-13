import type { Dictionary } from "./ru";

/** English UI strings. Mirrors content/i18n/ru.ts key for key — TypeScript enforces it. */
export const en: Dictionary = {
  site: {
    name: "Pavel Dounar — full-stack developer",
    shortName: "Pavel Dounar",
    role: "Full-stack developer",
    description:
      "I build websites, web apps, SaaS products and backends. Available for new projects and for finishing existing ones — from a landing page to a full product.",
    ogTagline: "Websites, web apps, SaaS and backend development",
  },

  common: {
    skipToContent: "Skip to content",
    allProjects: "All projects",
    inProgress: "In progress",
    active: "Active development",
    done: "Live",
    startingAt: "from",
  },

  nav: {
    home: "Home",
    services: "Services",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    getQuote: "Get a quote",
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
      status: "Available for new projects",
      title: "I build websites, web apps & SaaS products",
      subtitle:
        "From a small website or feature to a complete web product. I can build from scratch or join an existing codebase.",
      ctaPrimary: "Discuss a project",
      ctaSecondary: "View my work",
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

    services: {
      eyebrow: "Services",
      title: "What I can help with",
      subtitle: "Six core service areas. Full pricing and add-ons are on a dedicated page.",
      viewAll: "All services & pricing",
    },

    featured: {
      eyebrow: "Projects",
      title: "Featured Work",
      all: "View all projects",
    },

    addons: {
      title: "Popular add-ons",
      subtitle: "Often added on top of the main project",
      viewAll: "Full list on the services page",
    },

    aiRescue: {
      eyebrow: "A separate service",
      title: "Fix & Finish Your AI-Built App",
      body: "Built something with Cursor, Claude, Lovable, Bolt or another AI coding tool and now things keep breaking? I can go through the existing codebase, find the actual problems and bring the project back to a stable working state.",
      cta: "Discuss a project",
    },

    howItWork: {
      eyebrow: "How I work",
      title: "A simple process, no unnecessary overhead",
      steps: [
        {
          name: "Tell me what you need",
          description: "A finished spec isn't required — describe the task in your own words.",
        },
        {
          name: "Scope & estimate",
          description: "I estimate the scope, timeline and cost before any work starts.",
        },
        {
          name: "First result",
          description: "I show a first working version and collect feedback on it.",
        },
        {
          name: "Delivery",
          description: "I finish the project, test it and deploy it.",
        },
      ],
    },

    whatYouGet: {
      title: "With every project",
      items: [
        "Clean source code",
        "Responsive interface",
        "Deployment assistance",
        "Basic documentation",
        "Bug fixes before delivery",
        "Ownership of the delivered work",
        "Possibility of further support",
      ],
    },

    finalCta: {
      title: "Have something to build?",
      body: "Send me a short description. I'll tell you how I'd approach it, how long it should take and what it would cost.",
      buttonTelegram: "Message on Telegram",
      buttonQuote: "Get a quote",
    },
  },

  services: {
    eyebrow: "Services & Pricing",
    title: "Services & Pricing",
    subtitle: "Custom development, not fixed tiers — pricing depends on the scope of the task.",
    startingAt: "from",
    addonsHeading: "Add-ons",
    disclaimer:
      "Prices are starting estimates, not a fixed price for every project. The final quote depends on scope, complexity and deadline — send me your project and I'll give you an exact number before we start.",
    cta: "Discuss your project",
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
      highlights: "Key features",
      challenges: "The hard parts",
      results: "Outcome",
      screenshots: "Screenshots",
      stack: "Stack",
      links: "Links",
      facts: "At a glance",
      role: "My role",
      technicalDetails: "Technical details",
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
      location: "Location",
      availability: "Status",
      languages: "Languages",
      github: "GitHub",
    },
    sections: {
      story: "How this portfolio is built",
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
      title: "Have a task or a project in mind?",
      body: "Drop me a line — Telegram gets the fastest reply.",
      button: "Get in touch",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's discuss your project",
    lead: "Tell me what you need and I'll reply with a timeline and a starting estimate. Telegram gets the fastest reply.",
    methods: {
      telegram: "The fastest way to get an answer",
      email: "Better for more formal enquiries",
      github: "Source code for every project in this portfolio",
    },
    githubValue: "Project repositories",
    emailLabel: "Email",
    note: "Languages: Russian, Polish, English.",
    form: {
      title: "Or fill out the form",
      name: "Name",
      contact: "Telegram or email",
      details: "What do you need?",
      detailsPlaceholder: "Briefly describe the task or project",
      existingProject: "Is this an existing project?",
      existingYes: "Yes, there's code already",
      existingNo: "No, starting from scratch",
      deadline: "Preferred deadline",
      deadlinePlaceholder: "Optional",
      budget: "Budget",
      budgetPlaceholder: "Optional",
      submit: "Send",
      note: "This opens a pre-filled email — just hit send in your mail client.",
    },
  },

  footer: {
    rights: "Full-stack development for hire",
    builtWith: "Built with Next.js and Tailwind CSS, deployed on Vercel",
    email: "Send an email",
    telegram: "Message on Telegram {handle}",
  },
};
