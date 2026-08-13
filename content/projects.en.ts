import type { ProjectCopy, ProjectSlug } from "./projects";

/** English project copy. Mirrors content/projects.ru.ts entry for entry. */
export const PROJECT_COPY_EN: Record<ProjectSlug, ProjectCopy> = {
  "devflow-studio": {
    title: "DevFlow Studio",
    tagline:
      "A native desktop workspace for tasks, notes and code snippets in C++20 and Qt 6 — no Electron, no cloud, and no Save button.",
    pitch: {
      engineer:
        "A native desktop app in C++/Qt 6 with a local SQLite model, full-text search and application-wide undo/redo.",
      recruiter:
        "A genuinely production-grade desktop application — rare in a portfolio, and proof of a systems language plus real data architecture.",
      client:
        "A developer's personal command centre: tasks, notes and code in one place, with no cloud subscription.",
    },
    problem: [
      "A developer needs one place for tasks, notes and code snippets instead of a dozen disconnected services with context copied back and forth between them. One that works offline, too, without handing private working notes to somebody else's cloud.",
      "The second question, the one the project actually started for: what is it like to write a production-grade application in native C++/Qt in 2026 — not a browser wrapped in Electron, not React Native, but a real desktop app with its own event loop, models and widgets.",
    ],
    approach: [
      "The `core/Database` layer is the single entry point into SQLite. Every mutation is wrapped in one transaction together with the FTS5 index update — that *is* the autosave. There is no Save button anywhere in the app, and the entity tables physically cannot drift apart from the search index, even if the process dies mid-write.",
      "The `commands/` layer holds `QUndoCommand`s for tasks, notes and snippets (Add / Edit / Delete plus a dedicated `ToggleTaskDoneCommand`). On its first `redo()` each command records the id the database assigned and reuses it on every later one, so an undo → redo → undo cycle never spawns duplicate rows or desynchronises the index.",
      "The `models/` layer wraps the data in `QAbstractListModel`s for `QListView`. A model is mutated only after its command has confirmed the write — never optimistically before it — so the screen never shows state that isn't on disk.",
      "The `ui/` layer is `MainWindow` with tabs, an Edit → Undo/Redo menu, a floating search panel and the `TaskPanel` / `NotePanel` / `SnippetPanel` widgets. The Qt Charts progress doughnut subscribes to model signals and redraws itself instead of being poked from event handlers.",
    ],
    highlights: [
      "Transactional autosave on top of SQLite: data and search index move in one transaction, so a crash mid-write can't leave the two contradicting each other",
      "Full-text search through SQLite FTS5 across tasks, notes and snippets at once — a hit switches to the right tab and highlights the item",
      "Undo/redo across the whole application rather than per input field — one shared command stack for all three entity types",
      "Two independent test levels: a headless smoke test of the database layer, and a Qt Test suite driving real widgets via `QTest::keyClicks` and actual button clicks",
      "The progress chart updates from model signals instead of being recomputed by hand in handlers",
    ],
    challenges: [
      {
        title: "A default Qt string is SQL NULL",
        body: 'The UI test caught a bug no manual run had: `Task::description`, `Note::body` and `Snippet::code` default to a Qt *null* string (`QString()`), not an empty one, and `QSqlQuery::bindValue` binds that as SQL `NULL`. During quick entry — when the user fills in only a title — that violated `NOT NULL` in the schema. Fixed by normalising null → `""` inside the `Database` layer, with regression checks added to the smoke test.',
      },
      {
        title: "Shipping a build that starts on a bare machine",
        body: "On a MinGW build, `windeployqt6` does not deploy the full dependency tree: it copies Qt modules and plugins but not the transitive C libraries those depend on (freetype, harfbuzz, icu, zlib, pcre2, glib, libsqlite3 — 26 files were missing in my build). On a machine without MSYS2 on PATH that meant either `STATUS_DLL_NOT_FOUND` at startup or the SQLite plugin silently failing to load. The fix was to resolve dependencies recursively with `objdump -p`, walking the exe and every DLL in `dist/` until the list stopped growing, and copying whatever was missing.",
      },
    ],
    results: [
      "A portable Windows build shipped as release v0.1.0 — it starts on a machine with neither Qt nor MinGW installed",
      "Both test suites are part of the normal `cmake --build build`, so they cannot be quietly skipped",
      "The UI test paid for itself on its first run by finding the NULL-string bug, which never showed up during ordinary use",
    ],
    role: "The entire application architecture, the data model and SQLite schema, the undo/redo command layer, the Qt Widgets UI, both test levels and the distributable build.",
    facts: [
      { label: "Platform", value: "Windows, built through MSYS2 / MinGW" },
      { label: "Storage", value: "local SQLite + FTS5" },
      { label: "Tests", value: "database smoke test + Qt Test on real widgets" },
      { label: "Release", value: "v0.1.0, portable build" },
    ],
    screenshotAlts: ["Main window: tasks, progress doughnut chart and the search panel"],
  },

  skillforge: {
    title: "SkillForge",
    tagline:
      "A full-stack platform for personal learning roadmaps: NestJS + PostgreSQL + Next.js, with real authentication and a real deployment.",
    pitch: {
      engineer:
        "A full-stack service: Next.js + NestJS + PostgreSQL, JWT auth, rate limiting, deployed to the actual internet.",
      recruiter:
        "Covers the whole web development cycle — from database schema and authentication to API hardening and a production deployment.",
      client:
        "A platform for building personal learning plans with progress tracking and shareable public roadmaps.",
    },
    problem: [
      "A large learning goal is easy to abandon unless it is broken into measurable steps with honest progress. A plain task tracker doesn't help here: learning has an order — you shouldn't start the next step before the previous one is done — and that rule belongs in the system, not in your head.",
      "The second motivation was engineering: take a web project past `localhost` to a real address on the internet, with real authentication, other people's accounts, request rate limiting and everything that follows from that.",
    ],
    approach: [
      "An npm-workspaces monorepo: `apps/api` (NestJS), `apps/web` (Next.js App Router) and `packages/shared` for the common Zod schemas and types. One schema validates both the form on the client and the request body on the server, so the rules cannot drift apart between layers.",
      "The roadmap engine: milestones inside a roadmap depend on each other, and a milestone cannot be completed until all of its dependencies are. That check lives on the backend, not only in the UI — you can't route around it by calling the API directly. Roadmap progress is recomputed as `done / total` on every change.",
      "Authentication: a short-lived access token (15 minutes) is kept in client memory rather than `localStorage`, so XSS has nothing to steal. The refresh token sits in an httpOnly cookie scoped to `path=/api/auth`, lives 30 days and rotates on every refresh.",
      "Public roadmaps are served by a separate controller without `JwtAuthGuard`: the owner flips visibility and the roadmap becomes readable anonymously — without punching a guest-shaped hole into the protected routes.",
    ],
    highlights: [
      "Milestone dependencies are enforced server-side: blocking completion is a domain rule, not a UI hint",
      "Cycle protection at two levels — when a milestone is created it can only reference existing ones (acyclic by construction), and when dependencies are edited a depth-first traversal rejects any change that would close a cycle",
      "Refresh-token rotation with theft detection: replaying an already-used token revokes every active session for that user",
      "Rate limiting via `@nestjs/throttler` — the public and auth routes aren't left to chance",
      "Shared Zod schemas in `packages/shared`: client and server validate the same data with the same code",
      "Public read-only viewing lives in its own controller rather than as a flag inside the protected one",
    ],
    challenges: [
      {
        title: "Cycles in the dependency graph",
        body: "As long as dependencies are only set at creation time, a cycle is impossible by construction — you can only point at what already exists. But dependencies have to be editable later, and there the structural guarantee is gone. Before saving, the graph is walked depth-first and any change that would close a cycle is rejected with a clear error, instead of leaving a roadmap where no milestone can ever be completed.",
      },
      {
        title: "Where to keep the access token",
        body: "`localStorage` is the simplest option and also the most exposed: a single XSS takes the whole token. Here the access token lives only in the tab's memory and dies on reload, restored through a refresh cookie that JavaScript cannot read at all. The price is one extra request per tab open; in exchange, there is no long-lived credential for a script to steal.",
      },
    ],
    results: [
      'The whole service is deployed: frontend on Vercel, API on Render, managed PostgreSQL — not "runs locally" but live at a real address',
      "Backend Jest tests cover the interesting parts: progress and `unlocked` computation, dependency-blocked completion, the cycle traversal, password hashing and session revocation on refresh-token replay",
      "The pain of this deployment directly produced the next portfolio project — the `envcheck` CLI, which catches exactly the config mistakes that cost an hour here",
    ],
    role: "Monorepo architecture, database schema and Prisma models, the NestJS REST API, authentication and its tests, the Next.js frontend, and deploying all three parts.",
    facts: [
      { label: "Repository", value: "npm workspaces: api / web / shared" },
      { label: "Auth", value: "15-min in-memory access + 30-day httpOnly refresh" },
      { label: "Tests", value: "Jest on the backend, Prisma and JWT mocked" },
      { label: "Deployment", value: "Vercel + Render + managed PostgreSQL" },
    ],
    screenshotAlts: [
      "A user's list of learning roadmaps",
      "A roadmap with milestones and the dependencies between them",
      "The public read-only view of a roadmap",
    ],
  },

  evosim: {
    title: "EvoSim",
    tagline:
      "An artificial-life simulator with a neural network and a genetic algorithm written from scratch in Rust and compiled to WebAssembly.",
    pitch: {
      engineer:
        "An artificial-life simulator: a Rust core compiled to WebAssembly, with a genetic algorithm and neural nets written from scratch.",
      recruiter:
        "The most technically demanding project here — algorithms, performance and an unfamiliar language, taken all the way to a working product.",
      client:
        "Evolution you can watch happen — creatures with their own tiny brain learn to survive in a 2D world through natural selection.",
    },
    problem: [
      "The goal was to show real algorithmic and performance engineering rather than another CRUD app — and to do it on a subject that is interesting to watch, not just to read in source form. Evolution fits perfectly: the result is visible on screen while honest algorithms, not animation, run underneath.",
      "Rust and WebAssembly were picked deliberately as an unfamiliar stack: they force you to deal with memory ownership, with the boundary between two languages, and with what actually costs you when thousands of agents are drawn on a canvas every frame.",
    ],
    approach: [
      "The simulation core is a Rust crate compiled to WebAssembly with `wasm-bindgen` and `wasm-pack`. The interface is React + TypeScript on Vite, drawing to a Canvas 2D context. The boundary between them is deliberately narrow: JavaScript never owns creature objects, it receives finished world state and renders it.",
      "Data crosses from WASM to JS as flat `Float32Array`s, with no per-object serialisation. That is the key performance decision: serialising thousands of structs to JSON every frame would cost more than the entire simulation.",
      "A creature's brain is a hand-written feedforward network, 8 → 6 → 2, with no ML library involved. Its inputs are the relative direction to the nearest food and the nearest neighbour plus its own energy level; its outputs are a turn angle and a speed.",
      "Every tick rebuilds a custom quad-tree over both food and creatures: without one, nearest-neighbour lookups for thousands of agents become a quadratic scan that destroys the frame rate.",
      "Reproduction comes in two forms. If another well-fed creature is within mating range, both spend energy and produce one offspring through uniform crossover — each gene is inherited independently from one of the two parents, then mutated. With no partner nearby, a creature above a higher energy threshold reproduces asexually as a mutated copy of its genome. Each pair is handled at most once per tick (only the lower-indexed creature initiates), so reproduction never doubles up.",
    ],
    highlights: [
      "The genetic algorithm and the neural network are implemented from scratch — not a single ML dependency",
      "A custom quad-tree powers vision and neighbour lookups, so thousands of agents update in real time",
      "Flat `Float32Array` transfer instead of object serialisation keeps the WASM/JS boundary off the critical path",
      "Sexual reproduction with uniform crossover and asexual reproduction as a fallback — both run in the same population",
      "Creature inspector: click one to see its generation, traits (speed, vision, size) and neural weights as a heat map",
      "18 unit tests covering the genome, crossover, the network, the quad-tree and the simulation itself",
    ],
    challenges: [
      {
        title: "A quad-tree that duplicated creatures",
        body: 'Child quadrant bounds were inclusive on both sides, so a point sitting exactly on a boundary landed in two nodes and came back twice from a query. In the simulation that showed up as rare "ghosts" — creatures that saw and ate themselves. The quad-tree unit tests caught it, not watching the canvas; the fix was switching to half-open intervals.',
      },
      {
        title: "The border between Rust and JavaScript",
        body: "The expensive part of a WASM project isn't the computation, it's moving data across. The honest first version — serialise the world into objects — allocates on every frame. So the core hands out a flat buffer of numbers whose layout both sides agree on: JavaScript just reads consecutive coordinates and colours without parsing anything.",
      },
    ],
    results: [
      "The demo runs in the browser: the population lives, generations turn over, and population/average-generation charts update in real time",
      "18 unit tests run with a single `cargo test` and genuinely caught bugs rather than existing for show",
      "An unfamiliar stack taken end to end: from `rustup` and Windows linking all the way to a deployed WASM application",
    ],
    role: "Simulation design, the genetic algorithm, neural network and quad-tree written from scratch in Rust, the WASM/React integration, canvas rendering and deployment.",
    facts: [
      { label: "Core", value: "Rust → WebAssembly (wasm-bindgen)" },
      { label: "Network", value: "feedforward 8 → 6 → 2, no ML libraries" },
      { label: "Tests", value: "18 unit tests (cargo test)" },
      { label: "Rendering", value: "Canvas 2D, data passed as flat Float32Array" },
    ],
    screenshotAlts: ["The simulation running: population, history and the genome inspector"],
  },

  "aether-agency": {
    title: "AetherAgency",
    tagline:
      "A premium digital-studio landing page in pure HTML5, CSS3 and vanilla JS — zero npm dependencies and no build step.",
    pitch: {
      engineer:
        "A single-page site in pure HTML5/CSS3/vanilla JS with no dependencies at all: canvas particles, IntersectionObserver animations, theming through CSS variables.",
      recruiter:
        "Shows that the frontend fundamentals hold up without a framework — understanding browser APIs rather than the libraries wrapping them.",
      client:
        "A digital studio landing page: case-study portfolio, a live project cost calculator and a contact form.",
    },
    problem: [
      "The goal was a studio landing page that feels like a premium product — without a single kilobyte of framework, using only what the browser already provides.",
      "It was really a hypothesis test: can you get the *feel* of a React app — live reactions, smooth reveals, theme switching — with zero npm dependencies, and what does it cost you in hand-written code?",
    ],
    approach: [
      "The interactive background is a custom particle system on the Canvas API: points react to the cursor, link up with lines, and redraw in an animation loop. No particle library, just a 2D context.",
      "Sections reveal on scroll through IntersectionObserver with a cascading per-grid delay, rather than a `scroll` handler: the browser reports when an element enters the viewport, so the main thread isn't taxed on every scrolled pixel.",
      "Theming rides on CSS custom properties: the toggle flips a single class on the document root, and the rest of the CSS is already written in terms of variables — there is no duplicate rule set for the dark version.",
      "The project cost calculator recomputes price and timeline as options are picked, and case studies open in hand-built modal dialogs — both written by hand, with no UI library.",
    ],
    highlights: [
      "A cursor-reactive canvas particle background with no third-party library",
      "Scroll reveals via IntersectionObserver with cascading delays instead of a scroll handler",
      "A project cost calculator that recomputes price and timeline live as options change",
      "Dark/light theming through CSS custom properties — one class on `<html>` instead of a second stylesheet",
      "Case-study modals, layout and responsiveness all written from scratch, with zero UI dependencies",
    ],
    challenges: [
      {
        title: "Everything a framework gives you for free is hand-written here",
        body: "The calculator's reactive recomputation, modal state, keeping the theme toggle in sync with the DOM — three lines each in a framework, deliberate code with explicit state boundaries here. That is exactly what the project was for: understanding what frameworks actually take off your hands, and being able to do it without them rather than fearing an empty `index.html`.",
      },
    ],
    results: [
      "The landing page is deployed and opens instantly: no bundle and no framework runtime, just markup, styles and one script",
      "Nothing to install — clone the repository, open the file, and it works",
    ],
    role: "Design, markup and all of the interactivity — written from scratch in HTML, CSS and JavaScript.",
    facts: [
      { label: "Dependencies", value: "zero" },
      { label: "Build step", value: "none" },
      { label: "Animation", value: "Canvas API + IntersectionObserver" },
      { label: "Theming", value: "CSS custom properties" },
    ],
    screenshotAlts: [
      "AetherAgency hero screen with the canvas particle background",
      "The agency services section",
    ],
  },

  nexuspc: {
    title: "NexusPC",
    tagline:
      "A PC-hardware store prototype: filterable catalog, autocomplete search and a persistent cart — all the logic in vanilla JS.",
    pitch: {
      engineer:
        "An e-commerce SPA prototype in pure vanilla JS: filterable catalog, a localStorage cart and autocomplete search — with no framework at all.",
      recruiter:
        "Full e-commerce logic (cart, promo codes, filtering, checkout) implemented by hand without Redux or React — the foundation any framework sits on.",
      client:
        "A computer hardware store: catalog, product page, cart and checkout — the whole buyer's journey.",
    },
    problem: [
      "E-commerce is usually handed to a platform or a framework, so the developer never meets what's inside: how the cart is stored, what happens to it on reload, how filters coexist with search, where the source of truth for stock lives.",
      "Here that whole path is taken apart and rebuilt by hand: state, persistence and keeping the UI in sync with the data — without a single dependency.",
    ],
    approach: [
      "The catalog is held in memory as plain data, and the filters (category, brand, price range, stock, text query) are pure functions over it. The list is re-rendered from the result rather than mutated piece by piece, so what's on screen is always derivable from the data.",
      "The global search in the navbar is a debounced autocomplete over name, brand and category — typing doesn't trigger a recompute on every keystroke.",
      "The cart lives in `localStorage` and survives a reload: adding, quantity changes, removal, promo codes and total recalculation all sit in one place, with a single update propagating across the UI.",
      "All the JavaScript is one bundled file with no ES modules and no build step. That's a deliberate constraint: the page has to open straight from disk over `file://`, with no server and no `npm install`.",
      "Product imagery is 12 hand-made SVGs (GPUs, CPUs, SSDs, laptops, keyboards, mice): vector-crisp at any resolution and pulling in no external assets.",
    ],
    highlights: [
      "Catalog filtering by category, brand, price and stock — no page reloads and no state library",
      "Debounced search with an autocomplete dropdown across name, brand and category",
      "A `localStorage` cart with promo codes and live total recalculation",
      "Product pages with a gallery, tabs (description / specs / reviews) and a rating breakdown",
      "12 custom SVG hardware illustrations instead of stock imagery",
      "A single JS file with no build and no dependencies — the site runs entirely from `file://`",
    ],
    challenges: [
      {
        title: "ES modules don't work over file://",
        body: 'Browsers block `import` on the `file://` scheme because of the CORS rules for modules — meaning a nicely modularised codebase would have required a local server. The "open it and it works" requirement mattered more, so the code is deliberately kept in one non-module file. Not sloppiness but a trade: less modularity, in exchange for running with no tooling whatsoever.',
      },
    ],
    results: [
      "The full buyer's journey works end to end: catalog → product page → cart → promo code → checkout",
      "The prototype runs both from any static host and from a double-click on `index.html`",
    ],
    role: "Data architecture, all client-side catalog, search and cart logic, the SVG illustrations and the entire layout.",
    facts: [
      { label: "Dependencies", value: "zero, no build step" },
      { label: "State", value: "localStorage cart, in-memory catalog" },
      { label: "Assets", value: "12 hand-made SVG illustrations" },
      { label: "Running it", value: "works straight from file://" },
    ],
    screenshotAlts: ["The product catalog with filters", "A product page with gallery and tabs"],
  },

  "portfolio-site": {
    title: "This site",
    tagline:
      "A Next.js 16 portfolio that adapts to its visitor: three perspectives, two languages and a fully static render.",
    pitch: {
      engineer:
        "Next.js 16 + TypeScript + Tailwind CSS 4: routed i18n, a cursor-reactive spotlight, a perspective switcher, full SSG and a Vercel deployment.",
      recruiter:
        "A showcase for the other nine projects — and itself an example of clean frontend architecture, tests and attention to detail.",
      client:
        "The site adapts to whoever is reading it: a recruiter, a tech lead and a client each see different emphasis — in either language.",
    },
    problem: [
      "A portfolio shouldn't just list projects; it should show a specific visitor what matters to them within thirty seconds. A recruiter, a tech lead and a client are each looking for something different — and usually get exactly the same text.",
      'The second problem is language. Part of the audience reads Russian, part reads English, and "I\'ll translate it later" means "never" in practice: translation has to be part of the architecture, not a layer bolted onto finished text.',
    ],
    approach: [
      "The locale is part of the route: `/ru/...` and `/en/...` render from the same components while the text comes from dictionaries. Every page has its own address per language, its own metadata and a correct HTML `lang` — so the translation is indexable and shareable as a link.",
      "Content is split in two: the language-neutral half (slug, type, stack, links, screenshots) and the translated half. A project's structure physically cannot diverge between the two versions of the site, and a missing translation is a type error at build time rather than a blank spot on the page.",
      "Every page, including each project page, is generated statically through `generateStaticParams` — there is not a single API or database call at runtime.",
      "The perspective switcher is backed by `useSyncExternalStore` and synced to both `localStorage` and a `?view=` search param, with the URL taking priority: send someone a link with a perspective and they see exactly what you saw.",
      "The theme is applied by an inline script before the first paint, so there is no wrong-theme flash at all; the cursor-reactive spotlight moves through CSS custom properties and `requestAnimationFrame` without triggering React re-renders.",
    ],
    highlights: [
      "Routed i18n: the Russian and English versions are real pages with `hreflang`, their own metadata and shared code",
      "The dictionaries are typed so the English version must mirror the Russian one — otherwise the build fails",
      "A cursor-reactive spotlight on CSS variables: not one extra React re-render per mouse move",
      "The perspective switcher changes what the content emphasises, not just the styling, and survives both reloads and shared links",
      "No wrong-theme flash: the theme class is set before the first paint",
      "`prefers-reduced-motion` is respected properly — reveals, page transitions and the cursor glow are disabled, not merely sped up",
      "Fully static generation of every project page in both languages",
    ],
    challenges: [
      {
        title: "A translation that can't drift",
        body: "The real risk in a bilingual site isn't translating the text, it's letting the two sides drift: a stale paragraph here, a missing block there. Here structure and text are separated — the English dictionary is typed against the Russian one, and project copy is keyed by slug. A missing key or an extra block is caught by the compiler before deployment.",
      },
      {
        title: "State that survives both a reload and a link",
        body: "The perspective has to persist between visits (that's `localStorage`) and travel inside a link (that's the URL) — and those two sources can contradict each other. The rule is simple and explicit: the URL always wins, because a deliberately shared link is a stronger intent than a visitor's past choice.",
      },
    ],
    results: [
      "Deployed on Vercel and built entirely statically — pages are served from the CDN with no server-side logic",
      "Vitest unit tests and Playwright end-to-end tests run in CI on every push",
      "Adding a project means one structural entry plus one block of copy per language; the page, card, filter and sitemap pick it up on their own",
    ],
    role: "Design, architecture, implementation, tests and deployment — all of it.",
    facts: [
      { label: "Rendering", value: "fully static (SSG)" },
      { label: "Languages", value: "Russian and English, at the route level" },
      { label: "Tests", value: "Vitest + Playwright in CI" },
      { label: "Deployment", value: "Vercel" },
    ],
    screenshotAlts: [],
  },

  envcheck: {
    title: "envcheck",
    tagline:
      "A Rust CLI that validates environment variables against a schema and fails the deploy early — instead of breaking quietly in production.",
    pitch: {
      engineer:
        "A Rust CLI that checks a .env file or the process environment against a `.env.example`-style schema, validating both presence and value shape (url/number/bool).",
      recruiter:
        "Born from a genuine hour of debugging inside this same portfolio — a tool written because it was actually needed, not to pad a CV.",
      client: "Catches a misconfigured server before your users do, not after.",
    },
    problem: [
      "Deploying SkillForge — another project in this portfolio — cost an hour to two configuration bugs that both failed *silently*. The frontend's `NEXT_PUBLIC_API_URL` was never set on Vercel, so it quietly fell back to `localhost:4000` in production. The backend's `WEB_ORIGIN` was never set on Render, so CORS silently rejected every request from the real domain.",
      "Nothing crashed and no error appeared anywhere — the app simply didn't work. `envcheck` is the tool that was missing in that moment: run it once against a schema and see immediately which variables are absent or malformed.",
    ],
    approach: [
      "The schema is the `.env.example` the project already has, not a new format to maintain separately. A blank value means required; a non-empty one reads as a default and makes the variable optional.",
      "Extra rules come from a comment on the line directly above an entry: `# optional` marks a variable optional even when blank, while `# type:url`, `# type:number` and `# type:bool` validate the shape of whatever value is actually set, not just its presence.",
      "It can check either a `.env` file or the real process environment — and the second mode is the important one: it runs in CI or right before a deploy, where the values start to matter.",
      "The exit code is `0` or `1`, so it drops into a CI step or a pre-deploy hook with no glue code. `--strict` additionally fails when the environment holds variables the schema doesn't know about.",
    ],
    highlights: [
      "The schema format extends what projects already keep: `.env.example` stays readable and doubles as the schema",
      "Type validation through comment annotations; `type:url` accepts any `scheme://` form — `postgres://`, `redis://` and others, not just `http(s)`",
      "Two modes: a file against the schema, and the live process environment against the schema",
      "`--strict` catches the reverse mistake — variables the schema has never heard of",
      "19 unit tests, plus `cargo fmt` and `clippy -D warnings` in CI on every push",
      "Deliberately does not do: value interpolation, multiline values, or secret-store integration",
    ],
    challenges: [
      {
        title: "The tool caught a bug in itself",
        body: "On its very first run against its own example, the `type:url` check produced a false positive: it had been written for `http(s)` and would have rejected a perfectly valid `postgres://...` `DATABASE_URL`. In other words, a tool built to catch silent misconfiguration nearly became a source of it. Fixed by widening the check to any `scheme://` form.",
      },
      {
        title: "The less clever the parser, the better",
        body: 'Variable interpolation, multiline values and "smart" type guessing were all tempting — but quiet, over-clever input handling is precisely the class of bug this tool exists to catch. So the list of things `envcheck` deliberately refuses to do is written into the README next to the list of what it does.',
      },
    ],
    results: [
      "Released as v0.1.0 and run before every SwarmArena deploy — it is used, not just displayed",
      "CI on every push: tests, formatting, and clippy with warnings denied",
      "An hour of lost time turned into a tool that closes this class of bug for every other project in the portfolio",
    ],
    role: "The idea, architecture and full implementation: schema parser, value and type comparison, coloured terminal output, tests and CI.",
    facts: [
      { label: "Language", value: "Rust, edition 2024" },
      { label: "Dependencies", value: "clap and owo-colors, no C libraries" },
      { label: "Tests", value: "19 unit tests + clippy -D warnings" },
      { label: "Integration", value: "0/1 exit code for CI and pre-deploy hooks" },
    ],
    screenshotAlts: [],
  },

  "swarm-arena": {
    title: "SwarmArena",
    tagline:
      "Real-time multiplayer in the browser: an authoritative Rust/axum server ticking at 20Hz and a canvas client with no framework at all.",
    pitch: {
      engineer:
        "Real-time browser multiplayer: an authoritative Rust/axum game server over WebSocket at 20 ticks per second, with a canvas client and no framework.",
      recruiter:
        "The only project here with a genuine real-time protocol and client-server network architecture rather than a REST API.",
      client:
        "Open the page, move the mouse — your blob grows by eating dots and smaller rivals, agar.io style.",
    },
    problem: [
      "Every other project in this portfolio is either request/response (REST) or a local simulation with no network at all. What was missing was exactly what those don't have: a server that is authoritative over world state and synchronises dozens of clients many times per second.",
      "And one problem on top: at only 20 updates per second, movement still has to look smooth — meaning the client has to honestly fill in what happens between state snapshots.",
    ],
    approach: [
      "The server is split by responsibility: `game::state` is plain data (players, food, world) that never touches the network, and `game::tick` is `advance(state, rng)`, one step of the simulation. It depends only on state and a random number generator, so it is testable without sockets or an event loop — 15 of the repository's tests exercise it directly.",
      "The `protocol` module defines the JSON wire format shared with the client: `ClientMsg::{Join, Input}` and `ServerMsg::{Welcome, State, Died}`.",
      "`main` holds a single `Arc<Mutex<Hub>>` with the game state and every connection's outgoing channel. A background task ticks the simulation every 50ms and pushes a state snapshot to everyone, while each WebSocket handler only reads client input and writes it into the shared state.",
      "The client is Canvas 2D and plain JavaScript. The camera centres on the player and zooms out as they grow, and the last two server snapshots are interpolated so movement stays smooth even though the network only updates 20 times a second. Mouse input is throttled to about 25Hz and the connection reconnects automatically.",
      "The mouse is sent as a target point in world space, not as a direction or a speed: the server moves the player toward it each tick and decides how fast (bigger players are slower). The client never has authority over its own position — it only ever proposes where it wants to go.",
    ],
    highlights: [
      'Authoritative server: all physics and every "who ate whom" decision happen server-side — distrust of the client is built into the protocol, not patched on with checks',
      "A 20Hz (50ms) server tick plus client-side interpolation — smooth motion on modest network traffic",
      "The game step is a pure function: 15 tests drive the game logic with no network and no browser",
      "Player-vs-player collision is deliberately left O(n²) rather than moved to a quad-tree like EvoSim's: for a realistic number of concurrent players that is both simpler and faster than complexity bought for scale that will never arrive",
      "Regression tests assert on literal JSON in both directions — the wire format is tested as a wire format, not as a Rust-to-Rust round trip",
      "Docker deployment on Render, with config verified by my own `envcheck` before every rollout",
    ],
    challenges: [
      {
        title: "serde renamed the tags but not the fields",
        body: '`#[serde(rename_all = "camelCase")]` on an enum only renames variant *tags*, not the fields inside them. The client sent `targetX`/`targetY`, the server silently failed to parse the message (bad input was intentionally skipped with a `continue`), and every mouse movement was dropped without an error anywhere. It was found by testing in a real browser rather than trusting green tests: those exercised a Rust → Rust round trip and never saw the actual JSON. Fixed with `rename_all_fields` alongside `rename_all`, plus tests asserting the exact JSON strings in both directions.',
      },
      {
        title: "When O(n²) is the right answer",
        body: "EvoSim uses a quad-tree for the same kind of check because it simulates thousands of agents. Here the number of simultaneous live players is bounded by the reality of a browser game, and the quadratic collision check is both simpler and faster than a spatial index. Writing a quad-tree here would mean complicating the code for scale that will never come — a decision recorded in the README so it isn't mistaken for an oversight.",
      },
    ],
    results: [
      "The game runs on the internet: server in a container on Render, client served as static files from Vercel",
      "15 tests across game logic and wire format, plus `cargo fmt --check` and `clippy -D warnings`",
      "The portfolio's first Docker deployment — a running container rather than a line in a skills list",
    ],
    role: "The entire server and protocol architecture, the game logic, the interpolating canvas client, containerisation and deploying both halves.",
    facts: [
      { label: "Server tick", value: "20Hz (state snapshot every 50ms)" },
      { label: "Transport", value: "one WebSocket per player, JSON protocol" },
      { label: "Tests", value: "15, including literal-JSON assertions" },
      { label: "Deployment", value: "Docker on Render + static client on Vercel" },
    ],
    screenshotAlts: ["SwarmArena gameplay: the arena, food and other players"],
  },

  statusforge: {
    title: "StatusForge",
    tagline:
      "A status dashboard for every service in this portfolio with no server and no database: GitHub Actions as cron, git as the datastore.",
    pitch: {
      engineer:
        "A live status dashboard for every service in this portfolio — no server, no database: a scheduled GitHub Action pings each service and commits the result, and a static page reads that file straight from the repository.",
      recruiter:
        "Not another CRUD app but a genuine piece of systems thinking — built from the lessons of real incidents while deploying the other projects here.",
      client:
        "One page showing that every site and service in the portfolio is up right now — and how fast it responds.",
    },
    problem: [
      "A service that monitors other services is itself another service — one that needs monitoring too. Especially on a free tier, where it goes to sleep from inactivity exactly like everything it is supposed to watch.",
      "What was wanted was a design with nothing that can fail independently of GitHub: no server of its own, no database, and no cost to keep alive.",
    ],
    approach: [
      "The schedule is GitHub Actions: a workflow pings every service listed in `services.json` roughly every 10 minutes, appends the result to `data/history.json` and commits it. Git becomes the datastore and Actions becomes the cron.",
      "The dashboard is a static page that fetches that file directly from `raw.githubusercontent.com` client-side. No backend, no database, no keys — nothing that can go down separately from GitHub itself.",
      "Response classification is explicit: any HTTP response, including a 4xx, counts as up; a 5xx counts as degraded; a timeout or connection failure counts as down. A 401 from an auth-gated endpoint means the server is alive and doing its job correctly, not that it is broken.",
      "The ping timeout is 60 seconds instead of the usual few. That's not padding: SkillForge's API and SwarmArena's server run on Render's free tier, which spins down on inactivity and can take ~50 seconds to wake. A short timeout would report \"asleep\" as \"down\" on every check.",
      "Adding a service is one entry in `services.json`; the next scheduled run picks it up on its own, with nothing else to change.",
    ],
    highlights: [
      "Zero infrastructure: no server and no database that could fail on their own",
      "Git as the history datastore and GitHub Actions as cron — both already in the project and both free",
      "Explicit status semantics: 4xx is up, 5xx is degraded, a timeout is down",
      "A 60-second timeout derived from how the free Render tier actually behaves, not copied from someone else's health check",
      "History accumulates from the first run, and the dashboard honestly says data is still thin instead of drawing an uptime percentage from one data point",
      "Registering a new service is a single config line, with no code changes",
    ],
    challenges: [
      {
        title: "Who monitors the monitor",
        body: "The obvious answer — a small service with a database and a cron — just adds another component that can fall over and that sleeps on a free tier. Instead the monitoring is built on what already runs: the scheduler and the datastore come from GitHub. As long as GitHub is up the dashboard is up, and no separate point of failure is introduced at all.",
      },
      {
        title: 'What "up" even means',
        body: "A naive check for HTTP 200 would report \"down\" for any auth-gated endpoint — even though a 401 proves the server is alive and correctly protected. So the question was reframed: the check isn't whether every route returns 200, it's whether the process answers a request at all.",
      },
    ],
    results: [
      "The dashboard is deployed and shows the current status of every portfolio service — SkillForge, EvoSim, AetherAgency, NexusPC, SwarmArena and the portfolio site itself",
      "Running cost is zero: there isn't a single always-on process",
      "The timeout and classification rules were derived from real incidents while deploying the other projects",
    ],
    role: "The whole architecture: the Node.js pinger script, the GitHub Actions workflow acting as cron, git as the history store and the static dashboard.",
    facts: [
      { label: "Infrastructure", value: "none — no server, no database" },
      { label: "Datastore", value: "git (data/history.json)" },
      { label: "Frequency", value: "a check roughly every 10 minutes" },
      { label: "Timeout", value: "60 seconds, sized for free-tier wake-up" },
    ],
    screenshotAlts: ["The StatusForge dashboard with portfolio service statuses"],
  },

  contextguard: {
    title: "ContextGuard",
    tagline:
      "A local-first token-spend audit for Claude Code: a Rust CLI with six overspend detectors, plus an API and a billed dashboard.",
    pitch: {
      engineer:
        "A Rust CLI that reads Claude Code session transcripts straight from disk, aggregates the real usage blocks (input/output/cache-write/cache-read), prices them from a rate table and pinpoints where the money leaks.",
      recruiter:
        "Not a single demo but four repositories working together — CLI, NestJS API, Next.js dashboard and an IDE plugin — taken all the way to a deployed service with a database and Stripe billing.",
      client:
        "Shows exactly where your Claude Code tokens go and what to change to pay less — without sending your code or conversations anywhere.",
    },
    problem: [
      'Tools like Claude Code charge for tokens but never show where they went — just a total at the end of the month. Between "you spent $22" and "here is what caused it" there is nothing.',
      "The goal was to break spend down by session and, more importantly, by cause: a cache rewritten instead of reused, the same file read five times, an over-general `CLAUDE.md` shipped in full with every single request.",
    ],
    approach: [
      "The Rust CLI reads the session transcripts Claude Code already writes to disk and aggregates the genuine usage blocks: input, output, cache-write and cache-read — four different prices, not one lumped token counter. Cost and cache efficiency are computed on top of that.",
      "Six independent detectors turn raw numbers into concrete findings, and every finding is exactly three lines: how much money was lost, why, and what to do. Cache Churn (the cache is being rebuilt rather than reused), Re-Read Watcher (the same file read three or more times), CLAUDE.md Amortizer (the file exceeds the guideline and is re-sent every turn), Burn-Rate Watch (a session blows past the p95 of your own hourly spend), Context Growth Advisor (context grew 1.8× with no compaction in between) and Model-Mismatch (a heavyweight model on a short edit-only turn).",
      "Privacy is structural rather than promised: only numeric usage fields and tool names are parsed. Source code, prompts and conversation content are never read and never leave the disk, and the only network call in the entire tool is the optional `--push` flag.",
      "The other half of the project is the service: a NestJS API with Prisma and PostgreSQL receives the aggregates, a Next.js dashboard displays them, and Stripe handles payment. `--push` sends one row per calendar day — per-category token counters and a cost estimate — validated by a schema at the API boundary rather than taken on trust.",
      "Output comes in two formats and two languages: a normal terminal report and a compact Markdown one, the latter designed to be pasted into a pull-request comment so the cost of a branch is visible during review.",
    ],
    highlights: [
      "Splitting tokens into input / output / cache-write / cache-read — without it the cost figure is meaningless, because the prices differ by multiples",
      "Six detectors, each with unit tests for both cases: it fires when it should and stays quiet on a healthy session",
      "Every finding is a dollar amount, a reason and a fix — no dashboard to interpret",
      'The `CLAUDE.md` check is a transparent heuristic (a length threshold plus a list of typical generic phrases) rather than a verdict from a language model: a predictable rule beats an opaque "the AI thinks your file is bad"',
      "Privacy by construction: neither code nor prompts are read, and no network call happens without an explicit `--push`",
      "Four repositories in one product: CLI, API, web dashboard and IDE plugin",
      "A bilingual command-line interface and Markdown output built for PR comments",
    ],
    challenges: [
      {
        title: "Two bugs only a production build could show",
        body: "The first real deployment of the NestJS API to Render surfaced two things invisible in dev mode under `nest start`: without `esModuleInterop`, the compiled `new Stripe(...)` resolved to a non-existent `stripe_1.default`, and the Stripe client itself threw in its constructor on an empty key. Both only appeared under a `tsc` production build — exactly where they should have been caught, had the production build been exercised before deploy day.",
      },
      {
        title: "Heuristic versus model",
        body: 'Handing the "is this `CLAUDE.md` bloated" judgement to a language model was the obvious temptation, and it was rejected. Users need to understand why the tool considers their file a problem and be able to argue with the rule; "the model said so" isn\'t reproducible, costs money on every run, and contradicts the tool\'s own local-first premise.',
      },
    ],
    results: [
      "A working product in four parts: CLI, a NestJS API on PostgreSQL, a Next.js dashboard and an IDE plugin",
      "Dashboard and API deployed (Vercel and Render), with payments wired through Stripe",
      "CI on every push, a pinned MSRV and dual MIT / Apache-2.0 licensing — the repository is set up as a tool for users, not as a learning exercise",
    ],
    role: "Architecture and implementation of all four parts: the transcript parser, pricing and detectors in Rust, the metrics and billing API in NestJS/Prisma, the Next.js dashboard, and deploying each piece.",
    facts: [
      { label: "Components", value: "CLI + API + web dashboard + IDE plugin" },
      { label: "Privacy", value: "no code or prompts read; network only with --push" },
      { label: "Detectors", value: "6 independent, each unit-tested" },
      { label: "Deployment", value: "Vercel + Render + PostgreSQL, Stripe billing" },
    ],
    screenshotAlts: ["The ContextGuard dashboard showing daily token spend"],
  },

  "cafe-website": {
    title: "Brew & Co",
    tagline:
      "A specialty-coffee brand site that behaves like a real commerce product — accounts, cart, reservations and loyalty — with the entire backend simulated in localStorage.",
    pitch: {
      engineer:
        "React 19 + TypeScript on Vite: seven contexts driving auth, cart, notifications and wishlist, all state persisted to localStorage behind the same interfaces a real API would expose.",
      recruiter:
        "The widest feature surface in this portfolio for a single frontend — ordering, reservations, loyalty, reviews and events — built and wired without a backend to lean on.",
      client:
        "Order ahead, book a table at any of three locations, and earn points on every visit — everything a specialty-coffee regular actually uses.",
    },
    problem: [
      "Most portfolio sites either show a static design or a thin CRUD demo. The goal here was harder: build every flow a real cafe's ordering and loyalty system would need — cart, checkout, reservations, accounts, points, reviews — and make each one feel like it is talking to a backend, without writing one.",
      "The constraint was deliberate. With no server to fall back on, every piece of state — a logged-in session, a placed order, a table booking, a star rating — has to be modelled, persisted and kept consistent entirely on the client.",
    ],
    approach: [
      "Seven React contexts (`Auth`, `Cart`, `UI`, `Notifications`, `Wishlist`, `Theme`) each own one slice of state and persist it to `localStorage` through a single typed `loadJson`/`saveJson` pair in `lib/storage.ts` — swapping in a real API later would mean replacing that one module, not rewriting the app.",
      "The cart computes price server-side-style: size and milk surcharges, extras, a loyalty-points discount and a delivery fee (waived above a threshold) are all derived in `CartContext` from the raw line items, never stored as a precomputed total — so the numbers can't drift out of sync with the cart contents.",
      "A delivery-zone check hashes the typed address into a deterministic in-zone/out-of-zone result and an ETA, so the same address always resolves the same way and checkout is blocked outside the zone — a small piece of domain logic standing in for a real geocoding call.",
      "Post-order reviews close the loop the scaffolding had left open: the `Review` type and a reserved `brew_reviews` storage key existed but nothing wrote to them until this pass added a rating step on the order-tracking page that feeds a live per-item aggregate shown back on the menu.",
      "Three named locations, each with its own hours, phone number and map marker, back a location switcher on the contact page and a location field on the booking flow — the kind of multi-branch detail that turns a single storefront into something that reads like an actual small chain.",
    ],
    highlights: [
      "A full commerce and loyalty simulation — cart, checkout, reservations, accounts, points, gift cards, subscriptions — running entirely client-side with no backend",
      "Cart totals (points discount, delivery fee, free-delivery threshold) are always derived from line items, never cached as a stale number",
      "A deterministic delivery-zone/ETA check gates checkout instead of accepting any address unconditionally",
      "Order reviews feed a live aggregate rating shown on every menu card — closing a `Review` type and storage key that existed in the codebase but were never wired up",
      "Three locations with independent hours and map markers, selectable from both the contact page and the reservation flow",
      "An events section with RSVP, a 404 page and a top-level error boundary — the small pieces of production polish a design mockup usually skips",
    ],
    challenges: [
      {
        title: "A modal invisible behind its own map",
        body: "Opening the reservation modal while the contact section's Leaflet map was on screen showed only half the dialog — the right side was silently painted over. Leaflet's internal panes use z-index values up to 700 for markers and popups, and the map's wrapper `div` had `position: relative` but no z-index of its own, so it never formed a stacking context to contain them; those high z-index panes escaped upward past the modal's `z-[240]`. The fix was a CSS `isolate` on the map wrapper, forcing its entire subtree — panes included — to stay below the modal regardless of Leaflet's internal numbers.",
      },
      {
        title: "Locale leaking into English copy",
        body: "Number and date formatting called `toLocaleString()`/`toLocaleDateString()` with no locale argument, so they silently followed the browser's language rather than the site's. In a Russian-language browser, the hero's review count rendered as \"2 179\" with a non-breaking space instead of \"2,179\", and event dates rendered in Russian on an English page. Every call was pinned to an explicit `en-US` locale so the formatting matches the copy regardless of who's viewing it.",
      },
    ],
    results: [
      "Deployed and live, with every flow — sign-up, ordering, booking, reviewing, RSVP-ing to an event — working end to end on top of nothing but `localStorage`",
      "Clean `tsc -b` and `vite build` with zero new lint warnings across the feature additions",
      "A genuine second-pass improvement on existing scaffolding rather than a rebuild: the review system and delivery-fee logic complete features the original data model had already anticipated",
    ],
    role: "Feature design and full implementation of the ordering, reservation, review and events systems; the context/storage architecture; and finding and fixing the Leaflet stacking-context and locale bugs during manual testing.",
    facts: [
      { label: "State", value: "7 React contexts, persisted to localStorage" },
      { label: "Commerce", value: "cart, checkout, delivery zones, loyalty points" },
      { label: "Locations", value: "3, each with its own hours and map marker" },
      { label: "Build", value: "tsc -b + vite build, zero errors" },
    ],
    screenshotAlts: [
      "Brew & Co hero section with the aggregate rating badge",
      "The menu grid with per-item ratings and dietary filters",
    ],
  },
};
