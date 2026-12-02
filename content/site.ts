import { GITHUB_URL } from "@/lib/contact";
import type { Locale, PluralForms } from "@/lib/i18n";

export const SECTIONS = ["projects", "skills", "about", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

export const AREAS = [
  "backend",
  "fullstack",
  "systems",
  "networking",
  "gamedev",
  "gtarp",
  "web",
] as const;
export type Area = (typeof AREAS)[number];

/** Strongest projects first: the order of the "Featured" row on /projects. */
export const FEATURED_REPOS = [
  "hookflow",
  "ragemp-rp-server",
  "miniscript",
  "swarm-arena-netcode",
  "fivem-rp-inventory",
  "ragemp-discord-bridge",
] as const;

export type Project = {
  name: string;
  description: string;
  tags: string[];
  /** Areas of work the project belongs to, for the filters on /projects. */
  areas: Area[];
  /** Repository name under github.com/ChevvyOkK. */
  repo: string;
  demo?: string;
  /** Test counts from the repository README / CI: unit first, then integration. */
  tests?: number[];
};

export type Category = {
  /** Short in-world name, shown on the shard and in the window header. */
  key: string;
  icon: string;
  title: string;
  sub: string;
  projects: Project[];
};

export type SkillNode = { name: string; level: number; chained?: boolean };

export type Content = {
  meta: { title: string; description: string; ogTagline: string };
  ui: {
    skip: string;
    languageLabel: string;
    languageSwitchTo: string;
    sceneLabel: string;
    staticAlt: string;
    brand: string;
    hire: string;
    menuLabel: string;
    keys: { select: string; open: string; back: string };
    status: { passing: string; tests: string };
    close: string;
    closeWindow: string;
    category: string;
    demo: string;
    code: string;
    projectForms: PluralForms;
    testForms: PluralForms;
    allProjects: string;
  };
  projectsPage: {
    title: string;
    description: string;
    role: string;
    back: string;
    featured: string;
    all: string;
    filterLabel: string;
    allAreas: string;
    areas: Record<Area, string>;
    githubLabel: string;
  };
  hero: { name: string; accent: string; lead: string };
  menu: Record<SectionId, string>;
  preview: Record<SectionId, { mode: string; text: string; chips: string[] }>;
  projects: { sub: string; categories: Category[] };
  skills: {
    sub: string;
    branches: { title: string; nodes: SkillNode[] }[];
    achievements: { value: string; label: string }[];
  };
  about: { sub: string; paragraphs: string[] };
  contact: { sub: string; links: { label: string; value: string; href: string }[] };
};

/** Data that does not depend on the language: repositories, tags, links, test counts. */
type ProjectBase = Omit<Project, "name" | "description">;

const PROJECTS: ProjectBase[][] = [
  [
    {
      repo: "ragemp-rp-server",
      areas: ["backend", "gtarp"],
      tags: ["TypeScript", "Kysely", "Redis", "RabbitMQ"],
      tests: [244, 44],
    },
    {
      repo: "fivem-rp-economy",
      areas: ["backend", "gtarp"],
      tags: ["TypeScript", "oxmysql", "Lua"],
      tests: [35, 17],
    },
    {
      repo: "fivem-rp-inventory",
      areas: ["backend", "fullstack", "gtarp"],
      tags: ["TypeScript", "oxmysql", "Vue 3", "Lua"],
      tests: [79, 38],
    },
    {
      repo: "ragemp-discord-bridge",
      areas: ["backend", "networking", "gtarp"],
      tags: ["discord.js", "RabbitMQ", "zod"],
      tests: [79, 27],
    },
    {
      repo: "ragemp-admin-panel",
      areas: ["fullstack", "backend", "gtarp"],
      tags: ["NestJS", "Kysely", "RabbitMQ", "Vue 3"],
      tests: [49, 56, 2],
    },
    {
      repo: "menyoo-map-converter",
      areas: ["gtarp"],
      tags: ["TypeScript", "Node.js", "XML"],
      tests: [24],
    },
    {
      repo: "rp-loadtest",
      areas: ["backend", "networking", "gtarp"],
      tags: ["TypeScript", "MariaDB", "Redis", "RabbitMQ"],
      tests: [39, 2],
    },
    {
      repo: "rp-anticheat-analytics",
      areas: ["backend", "fullstack", "networking", "gtarp"],
      tags: ["Fastify", "RabbitMQ", "ClickHouse", "Vue 3"],
      tests: [49, 3],
    },
  ],
  [
    {
      repo: "swarm-arena-server",
      areas: ["systems", "networking", "gamedev", "backend"],
      tags: ["Rust", "axum", "WebSocket"],
    },
    {
      repo: "swarm-arena-client",
      areas: ["networking", "gamedev", "web"],
      tags: ["JavaScript", "Canvas"],
      demo: "https://swarm-arena-client-am3r0wwh7-chevvy-okda.vercel.app",
    },
    {
      repo: "evosim",
      areas: ["systems", "gamedev", "web"],
      tags: ["Rust", "WASM", "React"],
      demo: "https://evosim-chevvy-okda.vercel.app",
    },
    {
      repo: "glowshard",
      areas: ["gamedev", "web"],
      tags: ["TypeScript", "Canvas", "Vite", "WebAudio"],
      tests: [57],
    },
    {
      repo: "swarm-arena-netcode",
      areas: ["systems", "networking", "gamedev"],
      tags: ["C++20", "UDP", "CMake", "lock-free"],
      tests: [24, 7],
    },
  ],
  [
    {
      repo: "cafe-website",
      areas: ["web"],
      tags: ["React 19", "TypeScript", "Vite", "Tailwind 4"],
      demo: "https://cafe-website-psi-pied.vercel.app",
    },
    {
      repo: "aether-agency",
      areas: ["web"],
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://aether-agency-green.vercel.app",
    },
    {
      repo: "nexuspc",
      areas: ["web"],
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://nexuspc-kappa.vercel.app",
    },
  ],
  [
    {
      repo: "skillforge",
      areas: ["web"],
      tags: ["TypeScript"],
      demo: "https://skillforge-rouge-six.vercel.app",
    },
    {
      repo: "statusforge",
      areas: ["web"],
      tags: ["JavaScript", "GitHub Actions"],
      demo: "https://statusforge-one.vercel.app",
    },
    {
      repo: "rp-server-manager",
      areas: ["systems", "fullstack", "gtarp"],
      tags: ["Tauri 2", "Rust", "Vue 3"],
      tests: [32],
    },
    { repo: "devflow-studio", areas: ["systems"], tags: ["C++20", "Qt 6"] },
    { repo: "envcheck", areas: ["systems"], tags: ["Rust", "CLI"] },
    {
      repo: "contextguard",
      areas: ["web"],
      tags: ["JavaScript", "CLI"],
      demo: "https://contextguard.tech/",
    },
    {
      repo: "hookflow",
      areas: ["backend", "fullstack", "networking"],
      tags: ["TypeScript", "Fastify", "PostgreSQL", "RabbitMQ", "Next.js"],
      tests: [199, 150, 2],
    },
    {
      repo: "miniscript",
      areas: ["systems"],
      tags: ["C++20", "CMake", "Bytecode VM", "GC"],
      tests: [94],
    },
  ],
];

const CATEGORY_ICONS = ["RP", "GM", "WEB", "APP"];

type CategoryCopy = Omit<Category, "icon" | "projects"> & {
  projects: [name: string, description: string][];
};

function categories(copy: CategoryCopy[]): Category[] {
  return copy.map((category, i) => ({
    ...category,
    icon: CATEGORY_ICONS[i],
    projects: category.projects.map(([name, description], j) => ({
      name,
      description,
      ...PROJECTS[i][j],
    })),
  }));
}

/** Levels count how much a skill is used in the repositories above, out of five. */
function branches(titles: string[]) {
  const nodes: SkillNode[][] = [
    [
      { name: "JavaScript", level: 4 },
      { name: "TypeScript", level: 4, chained: true },
      { name: "Node.js", level: 4, chained: true },
    ],
    [
      { name: "RAGE MP", level: 3 },
      { name: "FiveM", level: 3 },
      { name: "Lua", level: 1 },
    ],
    [
      { name: "SQL", level: 4 },
      { name: "MariaDB", level: 3, chained: true },
      { name: "Kysely", level: 3, chained: true },
      { name: "Redis", level: 2 },
    ],
    [
      { name: "Rust", level: 2 },
      { name: "React", level: 2 },
      { name: "C++ / Qt", level: 2 },
    ],
    [
      { name: "RabbitMQ", level: 2 },
      { name: "GitHub Actions", level: 3 },
      { name: "Vitest", level: 3 },
      { name: "Vue 3", level: 2 },
    ],
  ];
  return titles.map((title, i) => ({ title, nodes: nodes[i] }));
}

function contactLinks(email: string, cv: string, cvUrl: string) {
  return [
    { label: "Telegram", value: "@Chevvyxd", href: "https://t.me/Chevvyxd" },
    { label: email, value: "paveldounar@gmail.com", href: "mailto:paveldounar@gmail.com" },
    { label: "GitHub", value: "ChevvyOkK", href: GITHUB_URL },
    { label: cv, value: "PDF", href: cvUrl },
  ];
}

const ru: Content = {
  meta: {
    title: "Павел Довнар — игры, серверы, веб",
    description:
      "Разработчик: серверы GTA5 RP, мультиплеерные игры, сайты и приложения. TypeScript, Node.js, Rust, SQL. 24 открытых проекта, 1352 теста в CI.",
    ogTagline: "Серверы GTA5 RP, игры, сайты и приложения",
  },
  ui: {
    skip: "Перейти к меню",
    languageLabel: "Язык интерфейса",
    languageSwitchTo: "Переключить на {name}",
    sceneLabel:
      "Сцена: долина в горах на закате, над ней парит кристалл-сервер, рядом четыре осколка — категории проектов, в небе созвездие навыков.",
    staticAlt: "Долина на закате с парящим кристаллом и четырьмя осколками-категориями",
    brand: "PAVEL DOUNAR · DEVELOPER",
    hire: "Открыт к предложениям",
    menuLabel: "Главное меню",
    keys: { select: "выбор", open: "открыть", back: "назад" },
    status: { passing: "passing", tests: "1352 теста" },
    close: "ESC",
    closeWindow: "Закрыть",
    category: "КАТЕГОРИЯ",
    demo: "Демо ↗",
    code: "Код",
    projectForms: { one: "проект", few: "проекта", many: "проектов" },
    testForms: { one: "тест", few: "теста", many: "тестов" },
    allProjects: "Все проекты →",
  },
  projectsPage: {
    title: "Все проекты — Павел Довнар",
    description:
      "24 открытых проекта: серверы GTA5 RP, HookFlow, MiniScript, сетевой код на C++, игры и сайты. Фильтры по направлениям, тесты в CI, ссылки на GitHub и демо.",
    role: "Разработчик: серверы GTA5 RP, мультиплеерные игры, сайты и приложения. TypeScript, Node.js, Rust, C++.",
    back: "← 3D-меню",
    featured: "Главное",
    all: "Все проекты",
    filterLabel: "Направление",
    allAreas: "Все",
    areas: {
      backend: "Backend",
      fullstack: "Full-Stack",
      systems: "Системное (C/C++/Rust)",
      networking: "Сети и реальное время",
      gamedev: "Разработка игр",
      gtarp: "GTA RP",
      web: "Веб",
    },
    githubLabel: "GitHub",
  },
  hero: {
    name: "Павел Довнар",
    accent: "игры, серверы, веб",
    lead: "Разработчик: серверы GTA5 RP, мультиплеерные игры, сайты и приложения. TypeScript, Node.js, Rust, SQL.",
  },
  menu: { projects: "Проекты", skills: "Навыки", about: "Обо мне", contact: "Контакты" },
  preview: {
    projects: {
      mode: "РЕЖИМ 01",
      text: "Четыре категории: серверы GTA5 RP, игры, сайты и приложения. Открой любую, и всплывёт окно с проектами.",
      chips: ["24 проекта", "4 категории"],
    },
    skills: {
      mode: "РЕЖИМ 02",
      text: "Дерево прокачки: язык, игровые платформы, данные и инфраструктура. Только то, что есть в реальном коде.",
      chips: ["17 навыков", "1352 теста"],
    },
    about: {
      mode: "РЕЖИМ 03",
      text: "Студент Politechnika Wrocławska. Делаю ту часть игры, которую игрок не видит, но чувствует.",
      chips: ["Вроцлав", "EN B2+"],
    },
    contact: {
      mode: "РЕЖИМ 04",
      text: "Telegram, почта, GitHub и резюме в PDF. Открыт к стажировке и работе.",
      chips: ["Telegram", "GitHub", "CV"],
    },
  },
  projects: {
    sub: "Выбери категорию или кликни по осколку в мире",
    categories: categories([
      {
        key: "GTA5 RP",
        title: "Серверы GTA5 RP",
        sub: "RAGE MP и FiveM: сервер, экономика, админка, Discord и инструменты",
        projects: [
          [
            "RP-сервер на RAGE MP",
            "Ролевой сервер на TypeScript: экономика без дюпов, серверный античит, интерфейс на Vue, тесты на реальной MariaDB.",
          ],
          [
            "Экономика для FiveM",
            "Наличные, банк, предметы и переводы без дюпов через oxmysql, экспорты для Lua-скриптов.",
          ],
          [
            "Инвентарь для FiveM",
            "Серверный инвентарь: слоты, вес, стаки, багажники и хранилища без дюпов, интерфейс на Vue, экспорты для Lua.",
          ],
          [
            "Discord-мост",
            "Бот для RP-сервера: репорты, статистика тикетов, ленты античита, привязка аккаунтов через RabbitMQ.",
          ],
          ["Админ-панель", "Веб-админка для RP-сервера поверх той же базы и очередей."],
          [
            "Конвертер карт Menyoo",
            "CLI: превращает карты Menyoo (XML) в ресурсы FiveM, скрипты RAGE MP и JSON.",
          ],
          [
            "Нагрузочный тест RP-сервера",
            "Сотни виртуальных игроков против кода сервера: p50/p95/p99, проверка инварианта денег. Нашёл, что bcrypt в основном потоке раздувает задержки.",
          ],
          [
            "Аналитика античита",
            "События из игры через RabbitMQ в ClickHouse, правила на спидхак, телепорт и всплеск денег, флаги обратно в Discord, дашборд.",
          ],
        ],
      },
      {
        key: "ИГРЫ",
        title: "Разработка игр",
        sub: "Мультиплеер в реальном времени и симуляции",
        projects: [
          [
            "Swarm Arena · сервер",
            "Сервер мультиплеерной арены в реальном времени: авторитарный тик 20 раз в секунду, WebSocket.",
          ],
          [
            "Swarm Arena · клиент",
            "Клиент арены на Canvas и чистом JS, подключается к серверу по WebSocket.",
          ],
          [
            "evosim",
            "Симулятор искусственной жизни: существа с нейросетями эволюционируют естественным отбором.",
          ],
          [
            "Glowshard",
            "Браузерный рогалик: волны врагов, босс, апгрейды, ежедневный забег по общему сиду. Детерминированная симуляция с тестами.",
          ],
          [
            "SwarmArena 2.0 · сетевой код",
            "Авторитарный сервер на C++20 поверх UDP: свой протокол с подтверждениями, предсказание и сверка на клиенте, интерполяция, компенсация лага. Тесты при 20% потерь, 500 ботов — тик p99 3.6 мс.",
          ],
        ],
      },
      {
        key: "САЙТЫ",
        title: "Сайты",
        sub: "Лендинги и магазины, все открываются вживую",
        projects: [
          ["Кофейня", "Сайт европейского бренда specialty-кофе."],
          [
            "Aether Agency",
            "Лендинг креативного агентства: анимации при прокрутке, калькулятор цен, кейсы.",
          ],
          [
            "NexusPC",
            "Прототип магазина комплектующих: фильтры каталога, страницы товаров, корзина.",
          ],
        ],
      },
      {
        key: "ПРИЛОЖЕНИЯ",
        title: "Приложения и инструменты",
        sub: "Веб-приложения, десктоп и CLI",
        projects: [
          [
            "SkillForge",
            "Платформа учебных роадмапов: зависимые этапы, автоматический прогресс, публичные роадмапы.",
          ],
          [
            "StatusForge",
            "Статус-страница для сервисов: проверки по cron в GitHub Actions, git вместо базы, без сервера.",
          ],
          [
            "Менеджер игрового сервера",
            "Десктоп-приложение на Tauri: запуск и остановка сервера FiveM, живые логи с фильтром, редактор конфига с проверкой, бэкапы базы, CPU и память.",
          ],
          [
            "DevFlow Studio",
            "Десктоп-приложение: задачи, заметки и сниппеты, полнотекстовый поиск, undo/redo по всему приложению.",
          ],
          [
            "envcheck",
            "CLI проверяет переменные окружения по схеме до того, как ошибка всплывёт в продакшене.",
          ],
          ["ContextGuard", "CLI для локального аудита расхода токенов и стоимости Claude Code."],
          [
            "HookFlow",
            "Платформа надёжной доставки webhooks: transactional outbox, подпись HMAC, ретраи через TTL-очереди RabbitMQ, защита от SSRF, дашборд на Next.js и E2E в CI.",
          ],
          [
            "MiniScript",
            "Язык программирования на C++20: лексер, парсер с восстановлением после ошибок, tree-walking интерпретатор и компилятор в байткод со стековой VM, замыканиями и собственным mark-and-sweep сборщиком мусора. В CI: три компилятора, санитайзеры, режим GC-стресса и бенчмарки VM против дерева.",
          ],
        ],
      },
    ]),
  },
  skills: {
    sub: "Дерево прокачки. Уровень — сколько это использовано в реальных проектах",
    branches: branches(["ЯЗЫК", "ИГРОВЫЕ ПЛАТФОРМЫ", "ДАННЫЕ", "ЕЩЁ", "ИНФРАСТРУКТУРА"]),
    achievements: [
      { value: "1352", label: "теста проходят в CI" },
      { value: "24", label: "открытых проекта" },
      { value: "2", label: "мультиплеерные платформы" },
      { value: "B2+", label: "английский" },
    ],
  },
  about: {
    sub: "Вроцлав, Польша",
    paragraphs: [
      "Учусь на 2 курсе Technical Computer Science в Politechnika Wrocławska. Делаю серверную часть игр: то, что игрок не видит, но из-за чего у него не пропадают деньги, а сервер не падает в пиковый онлайн.",
      "Люблю, когда правила игры живут на сервере, а не на клиенте, когда у каждой операции есть тест, а у каждого решения — причина, которую можно объяснить.",
    ],
  },
  contact: {
    sub: "Отвечаю быстрее всего в Telegram",
    links: contactLinks("Почта", "Резюме", "/cv/Pavel_Dounar_CV_RU.pdf"),
  },
};

const en: Content = {
  meta: {
    title: "Pavel Dounar — games, servers, web",
    description:
      "Developer: GTA5 RP servers, multiplayer games, websites and apps. TypeScript, Node.js, Rust, SQL. 24 public projects, 1352 tests in CI.",
    ogTagline: "GTA5 RP servers, games, websites and apps",
  },
  ui: {
    skip: "Skip to menu",
    languageLabel: "Interface language",
    languageSwitchTo: "Switch to {name}",
    sceneLabel:
      "Scene: a mountain valley at sunset with a floating server crystal, four shards for the project categories nearby and a constellation of skills in the sky.",
    staticAlt: "A valley at sunset with a floating crystal and four category shards",
    brand: "PAVEL DOUNAR · DEVELOPER",
    hire: "Open to offers",
    menuLabel: "Main menu",
    keys: { select: "select", open: "open", back: "back" },
    status: { passing: "passing", tests: "1352 tests" },
    close: "ESC",
    closeWindow: "Close",
    category: "CATEGORY",
    demo: "Demo ↗",
    code: "Code",
    projectForms: { one: "project", few: "projects", many: "projects" },
    testForms: { one: "test", few: "tests", many: "tests" },
    allProjects: "All projects →",
  },
  projectsPage: {
    title: "All projects — Pavel Dounar",
    description:
      "24 open-source projects: GTA5 RP servers, HookFlow, MiniScript, C++ netcode, games and websites. Filter by area, with CI test counts and links to GitHub and demos.",
    role: "Developer: GTA5 RP servers, multiplayer games, websites and apps. TypeScript, Node.js, Rust, C++.",
    back: "← 3D menu",
    featured: "Featured",
    all: "All projects",
    filterLabel: "Area",
    allAreas: "All",
    areas: {
      backend: "Backend",
      fullstack: "Full-Stack",
      systems: "Systems (C/C++/Rust)",
      networking: "Networking & Real-time",
      gamedev: "Game Dev",
      gtarp: "GTA RP",
      web: "Web",
    },
    githubLabel: "GitHub",
  },
  hero: {
    name: "Pavel Dounar",
    accent: "games, servers, web",
    lead: "Developer: GTA5 RP servers, multiplayer games, websites and apps. TypeScript, Node.js, Rust, SQL.",
  },
  menu: { projects: "Projects", skills: "Skills", about: "About", contact: "Contact" },
  preview: {
    projects: {
      mode: "MODE 01",
      text: "Four categories: GTA5 RP servers, games, websites and apps. Open any of them and a window with the projects pops up.",
      chips: ["24 projects", "4 categories"],
    },
    skills: {
      mode: "MODE 02",
      text: "A skill tree: language, game platforms, data and infrastructure. Only what is in real code.",
      chips: ["17 skills", "1352 tests"],
    },
    about: {
      mode: "MODE 03",
      text: "A student at Politechnika Wrocławska. I build the part of a game the player never sees but always feels.",
      chips: ["Wrocław", "EN B2+"],
    },
    contact: {
      mode: "MODE 04",
      text: "Telegram, email, GitHub and a PDF CV. Open to internships and jobs.",
      chips: ["Telegram", "GitHub", "CV"],
    },
  },
  projects: {
    sub: "Pick a category or click a shard in the world",
    categories: categories([
      {
        key: "GTA5 RP",
        title: "GTA5 RP servers",
        sub: "RAGE MP and FiveM: server, economy, admin panel, Discord and tooling",
        projects: [
          [
            "RP server on RAGE MP",
            "A roleplay server in TypeScript: a dupe-proof economy, server-side anti-cheat, a Vue UI, tests against a real MariaDB.",
          ],
          [
            "FiveM economy",
            "Cash, bank, items and transfers without dupes via oxmysql, with exports for Lua scripts.",
          ],
          [
            "FiveM inventory",
            "A server-authoritative inventory: slots, weight, stacks, trunks and stashes without dupes, a Vue UI, exports for Lua.",
          ],
          [
            "Discord bridge",
            "A bot for an RP server: reports, ticket stats, anti-cheat feeds and account linking over RabbitMQ.",
          ],
          [
            "Admin panel",
            "A web admin panel for the RP server on top of the same database and queues.",
          ],
          [
            "Menyoo map converter",
            "A CLI that turns Menyoo maps (XML) into FiveM resources, RAGE MP scripts and JSON.",
          ],
          [
            "RP server load test",
            "Hundreds of virtual players against the server code: p50/p95/p99 and a money invariant check. Found that bcrypt on the main thread inflates every latency.",
          ],
          [
            "Anticheat analytics",
            "Game events through RabbitMQ into ClickHouse, rules for speed hacks, teleports and money spikes, flags back to Discord, a dashboard.",
          ],
        ],
      },
      {
        key: "GAMES",
        title: "Game development",
        sub: "Real-time multiplayer and simulations",
        projects: [
          [
            "Swarm Arena · server",
            "Server for a real-time multiplayer arena: an authoritative tick 20 times a second, WebSocket.",
          ],
          [
            "Swarm Arena · client",
            "The arena client in Canvas and plain JS, connected to the server over WebSocket.",
          ],
          [
            "evosim",
            "An artificial life simulator: creatures with neural networks evolve by natural selection.",
          ],
          [
            "Glowshard",
            "A browser roguelite: enemy waves, a boss, upgrades and a daily run on a shared seed. Deterministic simulation with tests.",
          ],
          [
            "SwarmArena 2.0 · netcode",
            "An authoritative C++20 server over UDP: own protocol with acks, client prediction and reconciliation, interpolation, lag compensation. Tested at 20% packet loss; 500 bots at 3.6 ms p99 tick.",
          ],
        ],
      },
      {
        key: "WEBSITES",
        title: "Websites",
        sub: "Landing pages and stores, all of them live",
        projects: [
          ["Coffee shop", "Website for a European specialty coffee brand."],
          [
            "Aether Agency",
            "Landing page for a creative agency: scroll animations, a price calculator, case studies.",
          ],
          ["NexusPC", "Prototype of a PC parts store: catalog filters, product pages, a cart."],
        ],
      },
      {
        key: "APPS",
        title: "Apps and tools",
        sub: "Web apps, desktop and CLI",
        projects: [
          [
            "SkillForge",
            "A platform for learning roadmaps: dependent milestones, automatic progress, public roadmaps.",
          ],
          [
            "StatusForge",
            "A status page for services: cron checks in GitHub Actions, git instead of a database, no server.",
          ],
          [
            "Game server manager",
            "A Tauri desktop app: start and stop a FiveM server, live logs with a filter, a validated config editor, database backups, CPU and memory.",
          ],
          [
            "DevFlow Studio",
            "A desktop app for tasks, notes and snippets with full-text search and app-wide undo/redo.",
          ],
          [
            "envcheck",
            "A CLI that checks environment variables against a schema before the error shows up in production.",
          ],
          ["ContextGuard", "A CLI for auditing Claude Code token usage and cost locally."],
          [
            "HookFlow",
            "A reliable webhook delivery platform: transactional outbox, HMAC signatures, retries through RabbitMQ TTL queues, SSRF protection, a Next.js dashboard and E2E in CI.",
          ],
          [
            "MiniScript",
            "A programming language in C++20: a lexer, a parser with error recovery, a tree-walking interpreter and a bytecode compiler with a stack VM, closures and its own mark-and-sweep garbage collector. CI runs three compilers, sanitizers, a GC stress mode and VM-versus-tree benchmarks.",
          ],
        ],
      },
    ]),
  },
  skills: {
    sub: "A skill tree. The level shows how much each one is used in real projects",
    branches: branches(["LANGUAGE", "GAME PLATFORMS", "DATA", "MORE", "INFRASTRUCTURE"]),
    achievements: [
      { value: "1352", label: "tests passing in CI" },
      { value: "24", label: "public projects" },
      { value: "2", label: "multiplayer platforms" },
      { value: "B2+", label: "English" },
    ],
  },
  about: {
    sub: "Wrocław, Poland",
    paragraphs: [
      "I'm a second-year Technical Computer Science student at Politechnika Wrocławska. I build the server side of games: the part the player never sees, but the reason their money doesn't vanish and the server doesn't go down at peak online.",
      "I like game rules that live on the server rather than the client, a test for every operation, and a reason behind every decision that I can explain.",
    ],
  },
  contact: {
    sub: "Telegram is the fastest way to reach me",
    links: contactLinks("Email", "CV", "/cv/Pavel_Dounar_CV_EN.pdf"),
  },
};

const CONTENT: Record<Locale, Content> = { ru, en };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}

/** Every project once, in category order. */
export function allProjects(locale: Locale): Project[] {
  return getContent(locale).projects.categories.flatMap((category) => category.projects);
}

export function featuredProjects(locale: Locale): Project[] {
  const all = allProjects(locale);
  return FEATURED_REPOS.map((repo) => {
    const project = all.find((p) => p.repo === repo);
    if (!project) throw new Error(`Featured project not found: ${repo}`);
    return project;
  });
}

export function repoUrl(repo: string): string {
  return `${GITHUB_URL}/${repo}`;
}
