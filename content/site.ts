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

export type DupeLabContent = {
  kicker: string;
  title: string;
  lead: string;
  modes: {
    naive: { label: string; badge: string; sql: string; verdict: string; verdictDetail: string };
    safe: { label: string; badge: string; sql: string; verdict: string; verdictDetail: string };
  };
  runButton: string;
  runningButton: string;
  resetButton: string;
  initialLabel: string;
  balanceLabel: string;
  ledgerLabel: string;
  paidOutLabel: string;
  txALabel: string;
  txBLabel: string;
  steps: {
    naive: string[];
    safe: string[];
  };
};

export type Content = {
  meta: { title: string; description: string; ogTagline: string };
  ui: {
    skip: string;
    navLabel: string;
    nav: {
      work: string;
      lab: string;
      other: string;
      craft: string;
      stack: string;
      contact: string;
    };
    languageLabel: string;
    languageSwitchTo: string;
    sourceLabel: string;
    sceneLabel: string;
    scrollHint: string;
    statusBadge: string;
    shotsLabel: string;
    closePreview: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    line: string;
    sub: string;
    cvUrl: string;
    cta: { github: string; telegram: string; email: string; cv: string };
    facts: { value: string; label: string }[];
  };
  chapters: { id: string; node: string; title: string; text: string; tag: string }[];
  dupeLab: DupeLabContent;
  featured: { kicker: string; title: string; lead: string; items: Project[] };
  others: { kicker: string; title: string; lead: string; items: OtherProject[] };
  craft: { kicker: string; title: string; lead: string; items: { title: string; text: string }[] };
  stack: { kicker: string; title: string; groups: { label: string; items: string[] }[] };
  contact: {
    kicker: string;
    title: string;
    text: string;
    about: string;
    note: string;
    cvRu: string;
    cvEn: string;
  };
  footer: { text: string; top: string };
};

const GH = "https://github.com/ChevvyOkK";

const ru: Content = {
  meta: {
    title: "Павел Довнар — backend-разработчик (Node.js, TypeScript)",
    description:
      "Backend-разработчик для игровых серверов: Node.js, TypeScript, NestJS, MariaDB, RabbitMQ. Сервер не доверяет клиенту, деньги не дюпаются, всё проверено тестами на реальной БД.",
    ogTagline: "Backend для игровых серверов: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Перейти к содержимому",
    navLabel: "Основная навигация",
    nav: {
      work: "Проекты",
      lab: "Антидюп",
      other: "Ещё",
      craft: "Подход",
      stack: "Стек",
      contact: "Контакты",
    },
    languageLabel: "Язык интерфейса",
    languageSwitchTo: "Переключить на {name}",
    sourceLabel: "Исходники на GitHub",
    sceneLabel:
      "Интерактивная 3D-топология: игровой сервер, RabbitMQ, Discord и MariaDB с потоками данных",
    scrollHint: "Листайте: камера пролетит по архитектуре",
    statusBadge: "В поиске удалённой работы · GTA 5 RP / Backend",
    shotsLabel: "Интерфейсы Vue 3 CEF (нажмите для увеличения)",
    closePreview: "Закрыть предпросмотр",
  },
  hero: {
    eyebrow: "backend / node.js / typescript",
    name: "Павел Довнар",
    role: "Backend-разработчик для игровых серверов",
    line: "Сервер не доверяет клиенту. Деньги и предметы не дюпаются — это доказано тестами на живой MariaDB, Redis и RabbitMQ.",
    sub: "Студент 2 курса Technical Computer Science в Politechnika Wrocławska. Английский B2+, есть опыт фриланса.",
    cvUrl: "/cv/Pavel_Dounar_CV_RU.pdf",
    cta: {
      github: "GitHub",
      telegram: "Telegram",
      email: "Почта",
      cv: "Скачать CV (PDF)",
    },
    facts: [
      { value: "483", label: "теста в 5 GTA-проектах в CI" },
      { value: "8", label: "игровых систем в ragemp-rp-server" },
      { value: "4", label: "среды: RAGE MP, NestJS, FiveM, Discord" },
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
      node: "Discord + Web Ops",
      tag: "репорты, санкции, привязка",
      title: "Ответы и команды долетают в игру",
      text: "Игрок пишет /report — админ отвечает в Discord; бан или тюрьма из NestJS-панели прилетают в game.inbox с проверкой схем.",
    },
    {
      id: "db",
      node: "MariaDB",
      tag: "row locks + ledger",
      title: "Деньги переживают гонки",
      text: "Транзакции с блокировкой строк в фиксированном порядке, условные UPDATE, журнал каждого изменения баланса и сверка журнала с балансами.",
    },
  ],
  dupeLab: {
    kicker: "Лаборатория гонок",
    title: "Как возникает дюп и как я его закрываю",
    lead: "Запустите симуляцию двух одновременных переводов по $500 с баланса $500 и сравните наивный код с транзакцией на блокировках строк.",
    modes: {
      naive: {
        label: "Наивно: Read → Write",
        badge: "УЯЗВИМОСТЬ ГОНКИ",
        sql: "SELECT bank FROM characters WHERE id = 42;\n-- оба запроса читают 500 до UPDATE\nUPDATE characters SET bank = 0 WHERE id = 42;",
        verdict: "ДЮП ОБНАРУЖЕН: с $500 ушло $1,000",
        verdictDetail:
          "Два параллельных запроса успели прочитать 500 до записи и оба вернули успех.",
      },
      safe: {
        label: "Мой подход: FOR UPDATE + Ledger",
        badge: "ЗАЩИТА ОТ ДЮПА",
        sql: "SELECT id, bank FROM characters WHERE id IN (42, 77) ORDER BY id FOR UPDATE;\nUPDATE characters SET bank = bank - 500 WHERE id = 42 AND bank >= 500;\nINSERT INTO money_transactions (...) VALUES (...);",
        verdict: "ЦЕЛОСТНОСТЬ СОХРАНЕНА: баланс $0, второй перевод отклонён",
        verdictDetail:
          "Поток B ждал row lock, увидел актуальный баланс $0 и получил отказ insufficient_funds.",
      },
    },
    runButton: "Запустить гонку (2 × $500)",
    runningButton: "Выполняется транзакция...",
    resetButton: "Сбросить",
    initialLabel: "Старт: $500 на счёте",
    balanceLabel: "Баланс в БД",
    ledgerLabel: "Сумма по журналу",
    paidOutLabel: "Выплачено игроку B",
    txALabel: "Поток A ($500)",
    txBLabel: "Поток B ($500)",
    steps: {
      naive: [
        "Tx A читает bank = $500",
        "Tx B читает bank = $500 (зазор гонки!)",
        "Tx A списывает $500 → баланс $0, перевод одобрен",
        "Tx B тоже списывает от прочитанных $500 → оба перевода ушли!",
      ],
      safe: [
        "Tx A берёт SELECT ... FOR UPDATE (строки по возрастанию id)",
        "Tx B встаёт в очередь на row lock до коммита Tx A",
        "Tx A списывает $500, пишет в money_transactions и делает COMMIT",
        "Tx B получает lock, видит bank = $0 и отклоняет перевод (0 строк обновлено)",
      ],
    },
  },
  featured: {
    kicker: "Ключевые проекты",
    title: "Что я построил",
    lead: "Пять репозиториев под продакшен-задачи GTA 5 RP. У каждого есть CI, тесты на настоящей базе и заметки к собеседованию.",
    items: [
      {
        slug: "ragemp-rp-server",
        name: "ragemp-rp-server",
        tagline: "Ролевой сервер для RAGE MP: сервер не доверяет клиенту",
        stat: "239 unit + 44 integration",
        description:
          "Node.js и TypeScript, MariaDB через Kysely, Redis, RabbitMQ, интерфейс на Vue 3 в CEF. Вход, персонаж, инвентарь, курьер, банк, админка, тюрьма и серверный античит.",
        highlights: [
          "Деньги и предметы не дюпаются: параллельные передачи и переводы идут в транзакциях с SELECT ... FOR UPDATE по возрастанию id.",
          "Каждое изменение баланса пишется в журнал money_transactions, сервер регулярно сверяет журнал с балансами.",
          "Слои events → service → repository: бизнес-логика не зависит от mp и покрыта юнит-тестами.",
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
        slug: "ragemp-admin-panel",
        name: "ragemp-admin-panel",
        tagline: "Веб-панель админов и аналитика экономики поверх БД сервера",
        stat: "14 unit + 4 integration",
        description:
          "NestJS backend и Vue 3 + Vite frontend поверх схемы ragemp-rp-server. Поиск игроков, досье с инвентарём и журналом, санкции через RabbitMQ в игру и дашборд аномалий экономики.",
        highlights: [
          "JWT в httpOnly-cookie с перепроверкой актуального admin_level в БД на каждом запросе; RBAC-уровни 1–3 и защита старших админов.",
          "Наказания (ban, jail, unjail, givemoney) пишутся в одной транзакции с admin_audit и улетают в очередь game.inbox с publisher confirms.",
          "Дашборд экономики по money_transactions: денежная масса, потоки по причинам, топ доходов и живая SQL-сверка расхождений.",
        ],
        tech: ["NestJS", "Vue 3", "TypeScript", "Kysely", "MariaDB", "RabbitMQ", "JWT"],
        github: `${GH}/ragemp-admin-panel`,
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
    kicker: "Другие репозитории",
    title: "Вне GTA-экосистемы",
    lead: "Не про GTA — показывают ширину стека: Rust, C++20, WebAssembly и web-продукты.",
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
    kicker: "Инженерный подход",
    title: "Как я пишу код",
    lead: "Инженерные правила, которые применяются в каждом проекте.",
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
    kicker: "Технический стек",
    title: "Чем я пользуюсь",
    groups: [
      {
        label: "языки",
        items: ["TypeScript", "Node.js", "SQL", "Lua (exports)", "Rust", "C++20"],
      },
      { label: "backend", items: ["NestJS", "Kysely", "zod", "discord.js", "JWT"] },
      { label: "данные и очереди", items: ["MariaDB", "mysql2", "oxmysql", "Redis", "RabbitMQ"] },
      { label: "gta mp и ui", items: ["RAGE MP API", "FiveM", "Vue 3 (CEF)", "Next.js", "React"] },
      {
        label: "качество и ops",
        items: ["Vitest", "Docker Compose", "GitHub Actions", "ESLint, Prettier", "Linux"],
      },
    ],
  },
  contact: {
    kicker: "Связаться",
    title: "Давайте поговорим",
    text: "Быстрее всего отвечаю в Telegram. Если команде нужен backend-разработчик на Node.js и TypeScript — напишите.",
    about:
      "Студент 2 курса Technical Computer Science, Politechnika Wrocławska. Английский B2+, есть опыт фриланса.",
    note: "Telegram",
    cvRu: "CV (RU PDF)",
    cvEn: "CV (EN PDF)",
  },
  footer: {
    text: "Next.js, Framer Motion и процедурная 3D-сцена на Three.js без сторонних моделей.",
    top: "Наверх",
  },
};

const en: Content = {
  meta: {
    title: "Pavel Dounar — Backend Developer (Node.js, TypeScript)",
    description:
      "Backend developer for multiplayer game servers: Node.js, TypeScript, NestJS, MariaDB, RabbitMQ. Untrusted clients, dupe-proof transactions, tested on real databases in CI.",
    ogTagline: "Backend for game servers: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Skip to content",
    navLabel: "Main navigation",
    nav: {
      work: "Projects",
      lab: "Anti-Dupe",
      other: "More",
      craft: "Approach",
      stack: "Stack",
      contact: "Contact",
    },
    languageLabel: "Interface language",
    languageSwitchTo: "Switch to {name}",
    sourceLabel: "Source on GitHub",
    sceneLabel:
      "Interactive 3D topology: game server, RabbitMQ, Discord and MariaDB with live data flows",
    scrollHint: "Scroll to fly through the server architecture",
    statusBadge: "Open to remote roles · GTA 5 RP / Backend",
    shotsLabel: "Vue 3 CEF screens (click to inspect)",
    closePreview: "Close preview",
  },
  hero: {
    eyebrow: "backend / node.js / typescript",
    name: "Pavel Dounar",
    role: "Backend Developer for Game Servers",
    line: "The server never trusts the client. Money and items cannot be duped — proven by tests running on live MariaDB, Redis, and RabbitMQ.",
    sub: "2nd-year Technical Computer Science student at Politechnika Wrocławska. English B2+, freelance web experience.",
    cvUrl: "/cv/Pavel_Dounar_CV_EN.pdf",
    cta: {
      github: "GitHub",
      telegram: "Telegram",
      email: "Email",
      cv: "Download CV (PDF)",
    },
    facts: [
      { value: "483", label: "automated tests across 5 GTA repos in CI" },
      { value: "8", label: "gameplay systems in ragemp-rp-server" },
      { value: "4", label: "targets: RAGE MP, NestJS, FiveM, Discord" },
    ],
  },
  chapters: [
    {
      id: "server",
      node: "Game Server",
      tag: "events → service → repository",
      title: "Thin events, pure business logic",
      text: "Event handlers only validate input and call a service. Services know nothing about mp and run in unit tests without the game. SQL stays inside repositories.",
    },
    {
      id: "queue",
      node: "RabbitMQ",
      tag: "at-least-once + idempotency",
      title: "Guaranteed delivery with confirms",
      text: "Ack after full processing, publisher confirms, dead-letter queue for invalid payloads. Redeliveries never duplicate tickets or corrupt state.",
    },
    {
      id: "discord",
      node: "Discord + Web Ops",
      tag: "reports, sanctions, linking",
      title: "Admin actions reach the live game",
      text: "Players file /report in game and admins reply from Discord; bans and jail sentences from the NestJS panel arrive via game.inbox with strict schema checks.",
    },
    {
      id: "db",
      node: "MariaDB",
      tag: "row locks + ledger",
      title: "Balances survive race conditions",
      text: "Transactions lock rows in deterministic order, conditional UPDATEs prevent overdrafts, and an append-only money ledger reconciles every dollar.",
    },
  ],
  dupeLab: {
    kicker: "Concurrency Lab",
    title: "How money dupes happen — and how I stop them",
    lead: "Run a simulated race of two simultaneous $500 transfers from a $500 balance and compare naive code against ordered row locks.",
    modes: {
      naive: {
        label: "Naive: Read → Write",
        badge: "RACE VULNERABILITY",
        sql: "SELECT bank FROM characters WHERE id = 42;\n-- both requests read 500 before any UPDATE\nUPDATE characters SET bank = 0 WHERE id = 42;",
        verdict: "DUPE DETECTED: $1,000 paid out from $500",
        verdictDetail:
          "Both concurrent requests read 500 before the write committed and both succeeded.",
      },
      safe: {
        label: "My Approach: FOR UPDATE + Ledger",
        badge: "DUPE-PROOF",
        sql: "SELECT id, bank FROM characters WHERE id IN (42, 77) ORDER BY id FOR UPDATE;\nUPDATE characters SET bank = bank - 500 WHERE id = 42 AND bank >= 500;\nINSERT INTO money_transactions (...) VALUES (...);",
        verdict: "INTEGRITY PRESERVED: balance $0, second transfer rejected",
        verdictDetail:
          "Thread B waited on the row lock, observed the updated $0 balance, and returned insufficient_funds.",
      },
    },
    runButton: "Run Race (2 × $500)",
    runningButton: "Executing transactions...",
    resetButton: "Reset",
    initialLabel: "Initial balance: $500",
    balanceLabel: "DB Balance",
    ledgerLabel: "Ledger Sum",
    paidOutLabel: "Sent to Player B",
    txALabel: "Thread A ($500)",
    txBLabel: "Thread B ($500)",
    steps: {
      naive: [
        "Tx A reads bank = $500",
        "Tx B reads bank = $500 (race window!)",
        "Tx A writes $0 → payout #1 succeeds",
        "Tx B writes $0 from stale read → $1,000 paid out!",
      ],
      safe: [
        "Tx A acquires SELECT ... FOR UPDATE (rows locked by ascending id)",
        "Tx B blocks on the InnoDB row lock until Tx A commits",
        "Tx A deducts $500, logs money_transactions, and commits",
        "Tx B acquires lock, sees bank = $0, and rejects (0 rows affected)",
      ],
    },
  },
  featured: {
    kicker: "Selected Work",
    title: "What I Built",
    lead: "Five repositories built to GTA 5 RP production standards. Every repo ships with CI, real-database integration tests, and interview notes.",
    items: [
      {
        slug: "ragemp-rp-server",
        name: "ragemp-rp-server",
        tagline: "RAGE MP roleplay server built on zero client trust",
        stat: "239 unit + 44 integration",
        description:
          "Node.js and TypeScript, MariaDB via Kysely, Redis, RabbitMQ, and a Vue 3 CEF UI. Covers auth, character creation, drag&drop inventory, courier job, banking, admin tools, jail, and server-side anticheat.",
        highlights: [
          "Dupe-proof economy: concurrent transfers and item trades run inside transactions with SELECT ... FOR UPDATE ordered by id.",
          "Every balance change writes to money_transactions, and periodic checks reconcile the ledger against balances.",
          "events → service → repository layering keeps business rules independent of mp and covered by unit tests.",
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
        slug: "ragemp-admin-panel",
        name: "ragemp-admin-panel",
        tagline: "Web ops dashboard & economy monitor over the server database",
        stat: "14 unit + 4 integration",
        description:
          "NestJS API and Vue 3 + Vite dashboard sharing the ragemp-rp-server MariaDB schema. Player search, inventory/ledger dossiers, live RabbitMQ sanctions, and economy anomaly detection.",
        highlights: [
          "httpOnly JWT auth re-checking live admin_level in MariaDB on every request; level 1–3 RBAC with target hierarchy protection.",
          "Moderation actions (ban, jail, unjail, givemoney) write admin_audit atomically and publish commands to game.inbox with confirms.",
          "Economy monitor tracks total money supply, flows by reason, top earners, and live SQL ledger-to-balance mismatches.",
        ],
        tech: ["NestJS", "Vue 3", "TypeScript", "Kysely", "MariaDB", "RabbitMQ", "JWT"],
        github: `${GH}/ragemp-admin-panel`,
      },
      {
        slug: "ragemp-discord-bridge",
        name: "ragemp-discord-bridge",
        tagline: "Discord bot for an RP server, bridged to the game via RabbitMQ",
        stat: "79 unit + 27 integration",
        description:
          "Players submit /report in game and admins reply from Discord. Also handles SQL ticket analytics, anticheat and admin action feeds, and one-time code Discord account linking.",
        highlights: [
          "At-least-once delivery: post-processing ack, publisher confirms, malformed payloads routed to dead-letter.",
          "Idempotent handlers: redeliveries never duplicate tickets, feed posts, or account links.",
          "SQL race guards: two admins cannot claim the same ticket, and link codes are single-use via conditional UPDATE.",
        ],
        tech: ["TypeScript", "discord.js", "RabbitMQ", "MariaDB", "Kysely", "zod"],
        github: `${GH}/ragemp-discord-bridge`,
      },
      {
        slug: "fivem-rp-economy",
        name: "fivem-rp-economy",
        tagline: "Dupe-proof FiveM economy resource in TypeScript",
        stat: "35 unit + 17 integration",
        description:
          "Standalone resource handling cash, bank accounts, items, and player transfers. Exposed to Lua via exports without tying into ESX or QBCore.",
        highlights: [
          "Single transaction per operation with deterministic row lock ordering; tested under 20 concurrent transfers without deadlocks.",
          "Database schema as final safeguard: INT UNSIGNED balances, CHECK constraints on stack counts, foreign keys.",
          "Built an oxmysql adapter that distinguishes swallowed startTransaction errors from clean business refusals.",
        ],
        tech: ["TypeScript", "oxmysql", "Lua exports", "MariaDB 11.4"],
        github: `${GH}/fivem-rp-economy`,
      },
      {
        slug: "menyoo-map-converter",
        name: "menyoo-map-converter",
        tagline: "CLI: Menyoo XML maps to FiveM resource, RAGE MP script, or JSON",
        stat: "24 tests",
        description:
          "Converts SpoonerPlacements XML into ready-to-run multiplayer map scripts for GTA V. Binary/XML quirks were reverse-engineered from source and documented.",
        highlights: [
          "Single input, three targets: FiveM resource, RAGE MP server-side JS, and normalized JSON.",
          "Researched Menyoo internals directly from source, including uint32-to-int32 model hash conversion.",
          "Explicit warnings with placement index for unsupported entities (peds, vehicles, attachments).",
        ],
        tech: ["TypeScript", "Node.js", "XML", "CLI"],
        github: `${GH}/menyoo-map-converter`,
      },
    ],
  },
  others: {
    kicker: "Other Repositories",
    title: "Beyond GTA Servers",
    lead: "Beyond GTA: systems programming in Rust & C++20, WebAssembly, and web apps.",
    items: [
      {
        name: "statusforge",
        description:
          "Serverless service status page: GitHub Actions cron checks with git as the datastore.",
        tech: "JavaScript, GitHub Actions",
        url: `${GH}/statusforge`,
      },
      {
        name: "swarm-arena-server",
        description: "Real-time multiplayer arena server: Rust, axum, WebSocket, 20 Hz tick loop.",
        tech: "Rust, axum, WebSocket",
        url: `${GH}/swarm-arena-server`,
      },
      {
        name: "swarm-arena-client",
        description: "HTML5 Canvas and vanilla JS client for SwarmArena.",
        tech: "JavaScript, Canvas",
        url: `${GH}/swarm-arena-client`,
      },
      {
        name: "envcheck",
        description: "CLI that validates environment variables against a schema before production.",
        tech: "Rust, CLI",
        url: `${GH}/envcheck`,
      },
      {
        name: "evosim",
        description:
          "Artificial life simulator where neural-network creatures evolve via selection.",
        tech: "Rust, WASM, React",
        url: `${GH}/evosim`,
      },
      {
        name: "skillforge",
        description: "Learning roadmap platform with dependent milestones and progress tracking.",
        tech: "TypeScript",
        url: `${GH}/skillforge`,
      },
      {
        name: "devflow-studio",
        description:
          "Native desktop workspace for tasks, notes, and snippets with full-text search.",
        tech: "C++20, Qt 6",
        url: `${GH}/devflow-studio`,
      },
      {
        name: "cafe-website",
        description: "Coffee brand website, freelance web project.",
        tech: "React 19, Vite, Tailwind 4",
        url: `${GH}/cafe-website`,
      },
    ],
  },
  craft: {
    kicker: "Engineering Approach",
    title: "How I Write Code",
    lead: "Engineering standards enforced across every backend repository.",
    items: [
      {
        title: "Layers: events → service → repository",
        text: "Handlers validate inputs only. Services hold domain rules without game-engine coupling. Repositories own SQL, so core logic unit-tests without spinning up a server.",
      },
      {
        title: "Row locks & conditional UPDATEs",
        text: "Never read-then-write. Lock rows in deterministic ID order and guard mutations in WHERE so dupes cannot slip between read and commit.",
      },
      {
        title: "Zero trust in the client",
        text: "Types, ranges, permissions, distances, and per-handler rate limits are enforced server-side. Client payloads express intent, never authority.",
      },
      {
        title: "Integration tests on live DBs",
        text: "Mocks hide deadlocks and transaction isolation bugs. CI runs concurrent tests against real MariaDB, Redis, and RabbitMQ on every push.",
      },
    ],
  },
  stack: {
    kicker: "Tech Stack",
    title: "Tools & Runtime",
    groups: [
      {
        label: "languages",
        items: ["TypeScript", "Node.js", "SQL", "Lua (exports)", "Rust", "C++20"],
      },
      { label: "backend", items: ["NestJS", "Kysely", "zod", "discord.js", "JWT"] },
      { label: "data & queues", items: ["MariaDB", "mysql2", "oxmysql", "Redis", "RabbitMQ"] },
      { label: "gta mp & ui", items: ["RAGE MP API", "FiveM", "Vue 3 (CEF)", "Next.js", "React"] },
      {
        label: "quality & ops",
        items: ["Vitest", "Docker Compose", "GitHub Actions", "ESLint, Prettier", "Linux"],
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let's Talk",
    text: "Fastest reply on Telegram. If your team is hiring a Node.js / TypeScript backend developer, reach out.",
    about:
      "2nd-year Technical Computer Science student at Politechnika Wrocławska. English B2+, freelance web experience.",
    note: "Telegram",
    cvRu: "CV (RU PDF)",
    cvEn: "CV (EN PDF)",
  },
  footer: {
    text: "Next.js, Framer Motion, and a procedural Three.js scene with zero external models.",
    top: "Back to top",
  },
};

const CONTENT: Record<Locale, Content> = { ru, en };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
