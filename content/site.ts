import type { Locale } from "@/lib/i18n";

export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  stat: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  shots?: Shot[];
};

export type OtherProject = { name: string; description: string; tech: string; url: string };

export type Content = {
  meta: { title: string; description: string; ogTagline: string };
  ui: {
    skip: string;
    navLabel: string;
    nav: { work: string; other: string; craft: string; stack: string; contact: string };
    languageLabel: string;
    languageSwitchTo: string;
    sourceLabel: string;
    sceneLabel: string;
    scrollHint: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    line: string;
    sub: string;
    cta: { github: string; telegram: string; email: string };
    facts: { value: string; label: string }[];
  };
  chapters: { id: string; node: string; title: string; text: string; tag: string }[];
  featured: { kicker: string; title: string; lead: string; items: Project[] };
  others: { kicker: string; title: string; lead: string; items: OtherProject[] };
  craft: { kicker: string; title: string; lead: string; items: { title: string; text: string }[] };
  stack: { kicker: string; title: string; groups: { label: string; items: string[] }[] };
  contact: { kicker: string; title: string; text: string; about: string; note: string };
  footer: { text: string; top: string };
};

const GH = "https://github.com/ChevvyOkK";

const ru: Content = {
  meta: {
    title: "Павел Довнар — backend-разработчик (Node.js, TypeScript)",
    description:
      "Backend-разработчик для игровых серверов: Node.js, TypeScript, MariaDB, RabbitMQ. Сервер не доверяет клиенту, деньги не дюпаются, всё покрыто тестами на настоящей БД.",
    ogTagline: "Backend для игровых серверов: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Перейти к содержимому",
    navLabel: "Основная навигация",
    nav: {
      work: "Проекты",
      other: "Ещё",
      craft: "Подход",
      stack: "Стек",
      contact: "Контакты",
    },
    languageLabel: "Язык интерфейса",
    languageSwitchTo: "Переключить на {name}",
    sourceLabel: "Исходники на GitHub",
    sceneLabel:
      "Абстрактная 3D-схема: игровой сервер, RabbitMQ, Discord и MariaDB, между которыми летят пакеты данных",
    scrollHint: "Листайте: камера пролетит по архитектуре",
  },
  hero: {
    eyebrow: "backend / node.js / typescript",
    name: "Павел Довнар",
    role: "Backend-разработчик для игровых серверов",
    line: "Сервер не доверяет клиенту. Деньги и предметы не дюпаются, а это проверено тестами на настоящей MariaDB.",
    sub: "Студент Technical Computer Science, Politechnika Wrocławska. English B2+. Ищу работу backend-разработчика на RP-проекте.",
    cta: { github: "GitHub", telegram: "Telegram", email: "Написать на почту" },
    facts: [
      { value: "464", label: "теста в 4 проектах, всё гоняется в CI" },
      { value: "8", label: "игровых систем в ragemp-rp-server" },
      { value: "3", label: "движка: RAGE MP, FiveM, Discord" },
    ],
  },
  chapters: [
    {
      id: "server",
      node: "Игровой сервер",
      tag: "events → service → repository",
      title: "Тонкие события, чистая бизнес-логика",
      text: "Обработчик события только проверяет вход и зовёт сервис. Сервис не знает про mp и тестируется без игры. SQL живёт в репозиториях.",
    },
    {
      id: "queue",
      node: "RabbitMQ",
      tag: "at-least-once + идемпотентность",
      title: "Доставка с подтверждениями",
      text: "ack после полной обработки, publisher confirms, dead-letter для битых сообщений. Повторная доставка не создаёт второй тикет и не ломает данные.",
    },
    {
      id: "discord",
      node: "Discord",
      tag: "репорты, ленты, привязка",
      title: "Ответ админа возвращается в игру",
      text: "Игрок пишет /report, админ отвечает в Discord. Все входящие сообщения валидируются схемами, упоминания отключены.",
    },
    {
      id: "db",
      node: "MariaDB",
      tag: "row locks + ledger",
      title: "Деньги переживают гонки",
      text: "Транзакции с блокировкой строк в фиксированном порядке, условные UPDATE, журнал каждого изменения баланса и сверка журнала с балансами.",
    },
  ],
  featured: {
    kicker: "01 / проекты",
    title: "Что я сделал",
    lead: "Четыре репозитория, которые я бы показал техлиду. У каждого есть CI и тесты на реальной БД.",
    items: [
      {
        slug: "ragemp-rp-server",
        name: "ragemp-rp-server",
        tagline: "Ролевой сервер для RAGE MP: сервер не доверяет клиенту",
        stat: "238 unit + 44 integration",
        description:
          "Node.js и TypeScript, MariaDB через Kysely, Redis, интерфейс на Vue 3 в CEF. Вход, персонаж, инвентарь, работа курьера, банк, админка, тюрьма и серверный античит.",
        highlights: [
          "Деньги и предметы не дюпаются: параллельные передачи и переводы идут в транзакциях с блокировкой строк.",
          "Каждое изменение баланса пишется в журнал, сервер регулярно сверяет журнал с балансами.",
          "Архитектура events → service → repository, бизнес-логика не зависит от mp и покрыта юнит-тестами.",
        ],
        tech: ["Node.js 14", "TypeScript", "MariaDB", "Kysely", "Redis", "RabbitMQ", "Vue 3"],
        github: `${GH}/ragemp-rp-server`,
        shots: [
          { src: "/shots/auth.png", alt: "Экран входа в игру" },
          { src: "/shots/creator.png", alt: "Создание персонажа" },
          { src: "/shots/inventory.png", alt: "Инвентарь игрока" },
          { src: "/shots/bank.png", alt: "Интерфейс банка" },
        ],
      },
      {
        slug: "ragemp-discord-bridge",
        name: "ragemp-discord-bridge",
        tagline: "Discord-бот для RP-сервера, связь с игрой через RabbitMQ",
        stat: "79 unit + 27 integration",
        description:
          "Игрок пишет /report в игре, админ отвечает в Discord, ответ возвращается игроку. Ещё: статистика тикетов, ленты античита и админ-действий, привязка Discord к аккаунту.",
        highlights: [
          "At-least-once доставка: ack после обработки, publisher confirms, невалидные сообщения уходят в dead-letter.",
          "Идемпотентные обработчики: повтор не создаёт второй тикет, пост в ленте или привязку.",
          "Гонки закрыты в SQL: два админа не возьмут один тикет, код привязки одноразовый (условный UPDATE).",
        ],
        tech: ["TypeScript", "discord.js", "RabbitMQ", "MariaDB", "Kysely", "zod"],
        github: `${GH}/ragemp-discord-bridge`,
      },
      {
        slug: "fivem-rp-economy",
        name: "fivem-rp-economy",
        tagline: "Экономика для FiveM, которую нельзя задюпать",
        stat: "35 unit + 17 integration",
        description:
          "Ресурс на TypeScript: наличные, банк, предметы и передачи между игроками. Работает из Lua через exports, без привязки к ESX и QBCore.",
        highlights: [
          "Одна транзакция на операцию, строки блокируются в детерминированном порядке. Тесты: 20 одновременных переводов, встречные переводы без дедлока.",
          "Схема как последний рубеж: INT UNSIGNED, CHECK на размер стека, внешние ключи.",
          "Найден подвох oxmysql: исключение в startTransaction проглатывается и выглядит как бизнес-отказ. Адаптер их различает.",
        ],
        tech: ["TypeScript", "oxmysql", "Lua exports", "MariaDB 11.4"],
        github: `${GH}/fivem-rp-economy`,
      },
      {
        slug: "menyoo-map-converter",
        name: "menyoo-map-converter",
        tagline: "CLI: карты Menyoo в ресурс FiveM, скрипт RAGE MP или JSON",
        stat: "24 теста",
        description:
          "Превращает XML SpoonerPlacements в готовый код для мультиплеерных серверов GTA V. Формат разобран по исходникам и описан в документации.",
        highlights: [
          "Один вход, три выхода: ресурс FiveM, серверный JS для RAGE MP, нормализованный JSON.",
          "Формат Menyoo исследован по исходникам, включая перевод хэшей uint32 в int32.",
          "Честные ограничения: педы, транспорт и вложения не переносятся, CLI предупреждает с номером Placement.",
        ],
        tech: ["TypeScript", "Node.js", "XML", "CLI"],
        github: `${GH}/menyoo-map-converter`,
      },
    ],
  },
  others: {
    kicker: "02 / ещё",
    title: "Другие репозитории",
    lead: "Не про GTA, но показывают, что я пишу и вне одной ниши.",
    items: [
      {
        name: "statusforge",
        description:
          "Статус-страница сервисов: пинги из GitHub Actions по cron, git как хранилище, без сервера.",
        tech: "JavaScript, GitHub Actions",
        url: `${GH}/statusforge`,
      },
      {
        name: "swarm-arena-server",
        description: "Сервер real-time аренной игры: axum, WebSocket, авторитетный тик 20 Гц.",
        tech: "Rust, axum, WebSocket",
        url: `${GH}/swarm-arena-server`,
      },
      {
        name: "swarm-arena-client",
        description: "Клиент SwarmArena на canvas и ванильном JS.",
        tech: "JavaScript, Canvas",
        url: `${GH}/swarm-arena-client`,
      },
      {
        name: "envcheck",
        description: "CLI, проверяющий переменные окружения по схеме до того, как упадёт прод.",
        tech: "Rust, CLI",
        url: `${GH}/envcheck`,
      },
      {
        name: "evosim",
        description:
          "Симулятор искусственной жизни: существа с нейросетью эволюционируют через отбор.",
        tech: "Rust, WASM, React",
        url: `${GH}/evosim`,
      },
      {
        name: "skillforge",
        description: "Платформа учебных дорожных карт: зависимые вехи, автоматический прогресс.",
        tech: "TypeScript",
        url: `${GH}/skillforge`,
      },
      {
        name: "devflow-studio",
        description:
          "Нативное десктоп-приложение: задачи, заметки и сниппеты с полнотекстовым поиском.",
        tech: "C++20, Qt 6",
        url: `${GH}/devflow-studio`,
      },
      {
        name: "cafe-website",
        description: "Сайт кофейного бренда, пример фриланс-работы.",
        tech: "React 19, Vite, Tailwind 4",
        url: `${GH}/cafe-website`,
      },
    ],
  },
  craft: {
    kicker: "03 / подход",
    title: "Как я пишу код",
    lead: "Короткие правила, которые я применяю в каждом из проектов выше.",
    items: [
      {
        title: "Слои: events → service → repository",
        text: "Событие только проверяет вход. Сервис содержит правила и не знает про игровой API. Репозиторий отвечает за SQL. Так бизнес-логику можно тестировать без запущенного сервера.",
      },
      {
        title: "Транзакции и условные UPDATE",
        text: "Не «прочитал, потом записал», а блокировка строк в одном порядке и UPDATE с условием в WHERE. Дюп возникает именно в зазоре между чтением и записью.",
      },
      {
        title: "Клиент всегда недоверенный",
        text: "Всё, что пришло от клиента, проверяется на сервере: типы, диапазоны, права, расстояние, частота. Лимиты на частоту событий стоят на самих обработчиках.",
      },
      {
        title: "Тесты на настоящей БД",
        text: "Конкурентные переводы мок не проверит. Интеграционные тесты идут на живой MariaDB, Redis и RabbitMQ в GitHub Actions на каждый пуш.",
      },
    ],
  },
  stack: {
    kicker: "04 / стек",
    title: "Чем я пользуюсь",
    groups: [
      {
        label: "язык",
        items: ["TypeScript", "Node.js", "Lua (exports)", "Rust (учебные проекты)"],
      },
      { label: "данные", items: ["MariaDB", "Kysely", "mysql2", "oxmysql", "Redis"] },
      { label: "очереди", items: ["RabbitMQ", "amqplib", "dead-letter", "publisher confirms"] },
      { label: "платформы", items: ["RAGE MP", "FiveM", "discord.js", "Vue 3 (CEF)"] },
      {
        label: "качество",
        items: ["zod", "unit + integration тесты", "GitHub Actions", "ESLint, Prettier"],
      },
    ],
  },
  contact: {
    kicker: "05 / контакты",
    title: "Давайте поговорим",
    text: "Лучше всего отвечаю в Telegram. Если команде нужен backend-разработчик на Node.js и TypeScript, напишите.",
    about:
      "Студент Technical Computer Science, Politechnika Wrocławska. Английский B2+. Есть опыт фриланса.",
    note: "Telegram",
  },
  footer: {
    text: "Сайт собран на Next.js и three.js. Сцена процедурная, без сторонних моделей.",
    top: "Наверх",
  },
};

const en: Content = {
  meta: {
    title: "Pavel Dounar — backend developer (Node.js, TypeScript)",
    description:
      "Backend developer for game servers: Node.js, TypeScript, MariaDB, RabbitMQ. The server never trusts the client, money does not dupe, everything is tested against a real database.",
    ogTagline: "Backend for game servers: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Skip to content",
    navLabel: "Main navigation",
    nav: { work: "Projects", other: "More", craft: "Approach", stack: "Stack", contact: "Contact" },
    languageLabel: "Interface language",
    languageSwitchTo: "Switch to {name}",
    sourceLabel: "Source on GitHub",
    sceneLabel:
      "Abstract 3D diagram: game server, RabbitMQ, Discord and MariaDB with data packets flowing between them",
    scrollHint: "Scroll: the camera flies through the architecture",
  },
  hero: {
    eyebrow: "backend / node.js / typescript",
    name: "Pavel Dounar",
    role: "Backend developer for game servers",
    line: "The server never trusts the client. Money and items do not dupe, and that is proven by tests on a real MariaDB.",
    sub: "Technical Computer Science student at Politechnika Wrocławska. English B2+. Looking for a backend role on an RP project.",
    cta: { github: "GitHub", telegram: "Telegram", email: "Email me" },
    facts: [
      { value: "464", label: "tests across 4 projects, all run in CI" },
      { value: "8", label: "game systems in ragemp-rp-server" },
      { value: "3", label: "targets: RAGE MP, FiveM, Discord" },
    ],
  },
  chapters: [
    {
      id: "server",
      node: "Game server",
      tag: "events → service → repository",
      title: "Thin events, pure business logic",
      text: "An event handler only validates input and calls a service. The service knows nothing about mp and is tested without the game. SQL lives in repositories.",
    },
    {
      id: "queue",
      node: "RabbitMQ",
      tag: "at-least-once + idempotency",
      title: "Delivery with acknowledgements",
      text: "Ack after full processing, publisher confirms, dead-letter for malformed messages. A redelivery never creates a second ticket or corrupts data.",
    },
    {
      id: "discord",
      node: "Discord",
      tag: "reports, feeds, linking",
      title: "An admin reply returns to the game",
      text: "A player types /report, an admin answers in Discord. Every incoming message is schema-validated and mentions are disabled.",
    },
    {
      id: "db",
      node: "MariaDB",
      tag: "row locks + ledger",
      title: "Money survives races",
      text: "Transactions with row locks in a fixed order, conditional UPDATEs, a ledger entry for every balance change and a periodic ledger-to-balance reconciliation.",
    },
  ],
  featured: {
    kicker: "01 / projects",
    title: "What I built",
    lead: "Four repositories I would show a tech lead. Each has CI and tests on a real database.",
    items: [
      {
        slug: "ragemp-rp-server",
        name: "ragemp-rp-server",
        tagline: "A RAGE MP roleplay server where the server does not trust the client",
        stat: "238 unit + 44 integration",
        description:
          "Node.js and TypeScript, MariaDB through Kysely, Redis, a Vue 3 UI in CEF. Login, character, inventory, courier job, bank, admin tools, prison and a server-side anticheat.",
        highlights: [
          "Money and items do not dupe: concurrent transfers and payments run in transactions with row locks.",
          "Every balance change is written to a ledger, and the server regularly reconciles the ledger with balances.",
          "events → service → repository: business logic does not depend on mp and is covered by unit tests.",
        ],
        tech: ["Node.js 14", "TypeScript", "MariaDB", "Kysely", "Redis", "RabbitMQ", "Vue 3"],
        github: `${GH}/ragemp-rp-server`,
        shots: [
          { src: "/shots/auth.png", alt: "Login screen" },
          { src: "/shots/creator.png", alt: "Character creator" },
          { src: "/shots/inventory.png", alt: "Player inventory" },
          { src: "/shots/bank.png", alt: "Bank interface" },
        ],
      },
      {
        slug: "ragemp-discord-bridge",
        name: "ragemp-discord-bridge",
        tagline: "A Discord bot for an RP server, linked to the game through RabbitMQ",
        stat: "79 unit + 27 integration",
        description:
          "A player types /report in game, an admin answers in Discord, the answer returns to the player. Plus ticket stats, anticheat and admin feeds, and Discord-to-account linking.",
        highlights: [
          "At-least-once delivery: ack after processing, publisher confirms, invalid messages go to a dead-letter queue.",
          "Idempotent handlers: a redelivery never creates a second ticket, feed post or link.",
          "Races closed in SQL: two admins cannot claim one ticket, a link code is single-use (conditional UPDATE).",
        ],
        tech: ["TypeScript", "discord.js", "RabbitMQ", "MariaDB", "Kysely", "zod"],
        github: `${GH}/ragemp-discord-bridge`,
      },
      {
        slug: "fivem-rp-economy",
        name: "fivem-rp-economy",
        tagline: "A FiveM economy that cannot be duped",
        stat: "35 unit + 17 integration",
        description:
          "A TypeScript resource: cash, bank, items and player-to-player transfers. Usable from Lua through exports, not tied to ESX or QBCore.",
        highlights: [
          "One transaction per operation, rows locked in a deterministic order. Tests: 20 concurrent transfers, opposite transfers without deadlock.",
          "Schema as the last line of defence: INT UNSIGNED, CHECK on stack size, foreign keys.",
          "Found an oxmysql pitfall: an exception in startTransaction is swallowed and looks like a business refusal. The adapter tells them apart.",
        ],
        tech: ["TypeScript", "oxmysql", "Lua exports", "MariaDB 11.4"],
        github: `${GH}/fivem-rp-economy`,
      },
      {
        slug: "menyoo-map-converter",
        name: "menyoo-map-converter",
        tagline: "CLI: Menyoo maps to a FiveM resource, a RAGE MP script or JSON",
        stat: "24 tests",
        description:
          "Turns SpoonerPlacements XML into ready code for GTA V multiplayer servers. The format was researched from source and documented.",
        highlights: [
          "One input, three outputs: a FiveM resource, server-side JS for RAGE MP, normalised JSON.",
          "The Menyoo format was researched from source, including uint32 to int32 hash conversion.",
          "Honest limits: peds, vehicles and attachments are not carried over, and the CLI warns with the Placement number.",
        ],
        tech: ["TypeScript", "Node.js", "XML", "CLI"],
        github: `${GH}/menyoo-map-converter`,
      },
    ],
  },
  others: {
    kicker: "02 / more",
    title: "Other repositories",
    lead: "Not about GTA, but they show what I build outside one niche.",
    items: [
      {
        name: "statusforge",
        description:
          "Live status page for services: GitHub Actions cron pings, git as the datastore, no server.",
        tech: "JavaScript, GitHub Actions",
        url: `${GH}/statusforge`,
      },
      {
        name: "swarm-arena-server",
        description: "Real-time arena game server: axum, WebSocket, 20 Hz authoritative tick.",
        tech: "Rust, axum, WebSocket",
        url: `${GH}/swarm-arena-server`,
      },
      {
        name: "swarm-arena-client",
        description: "Canvas and vanilla JS client for SwarmArena.",
        tech: "JavaScript, Canvas",
        url: `${GH}/swarm-arena-client`,
      },
      {
        name: "envcheck",
        description: "CLI that validates env vars against a schema before production fails.",
        tech: "Rust, CLI",
        url: `${GH}/envcheck`,
      },
      {
        name: "evosim",
        description:
          "Artificial life simulator: neural-network creatures evolve through natural selection.",
        tech: "Rust, WASM, React",
        url: `${GH}/evosim`,
      },
      {
        name: "skillforge",
        description:
          "Learning roadmap platform: dependent milestones, automatic progress tracking.",
        tech: "TypeScript",
        url: `${GH}/skillforge`,
      },
      {
        name: "devflow-studio",
        description: "Native desktop app: tasks, notes and snippets with full-text search.",
        tech: "C++20, Qt 6",
        url: `${GH}/devflow-studio`,
      },
      {
        name: "cafe-website",
        description: "Website for a coffee brand, a freelance-style piece.",
        tech: "React 19, Vite, Tailwind 4",
        url: `${GH}/cafe-website`,
      },
    ],
  },
  craft: {
    kicker: "03 / approach",
    title: "How I write code",
    lead: "Short rules I apply in every project above.",
    items: [
      {
        title: "Layers: events → service → repository",
        text: "An event only validates input. A service holds the rules and knows nothing about the game API. A repository owns SQL. Business logic is testable without a running server.",
      },
      {
        title: "Transactions and conditional UPDATEs",
        text: "Not read-then-write, but row locks in one order and an UPDATE with a condition in WHERE. A dupe lives in the gap between the read and the write.",
      },
      {
        title: "The client is always untrusted",
        text: "Everything from the client is checked on the server: types, ranges, permissions, distance, frequency. Rate limits sit on the handlers themselves.",
      },
      {
        title: "Tests on a real database",
        text: "A mock cannot catch concurrent transfers. Integration tests run on live MariaDB, Redis and RabbitMQ in GitHub Actions on every push.",
      },
    ],
  },
  stack: {
    kicker: "04 / stack",
    title: "What I use",
    groups: [
      {
        label: "language",
        items: ["TypeScript", "Node.js", "Lua (exports)", "Rust (side projects)"],
      },
      { label: "data", items: ["MariaDB", "Kysely", "mysql2", "oxmysql", "Redis"] },
      { label: "queues", items: ["RabbitMQ", "amqplib", "dead-letter", "publisher confirms"] },
      { label: "platforms", items: ["RAGE MP", "FiveM", "discord.js", "Vue 3 (CEF)"] },
      {
        label: "quality",
        items: ["zod", "unit + integration tests", "GitHub Actions", "ESLint, Prettier"],
      },
    ],
  },
  contact: {
    kicker: "05 / contact",
    title: "Let's talk",
    text: "I answer fastest on Telegram. If your team needs a Node.js and TypeScript backend developer, write to me.",
    about:
      "Technical Computer Science student at Politechnika Wrocławska. English B2+. Freelance experience.",
    note: "Telegram",
  },
  footer: {
    text: "Built with Next.js and three.js. The scene is procedural, no third-party models.",
    top: "Back to top",
  },
};

const CONTENT: Record<Locale, Content> = { ru, en };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
