import type { SignLabels } from "@/components/city/kit";
import type { DistrictId } from "@/lib/city/layout";
import type { Locale } from "@/lib/i18n";

export type Tests = { unit?: number; integration?: number; total?: number };

export type Case = {
  repo: string;
  title: string;
  lead: string;
  highlights: string[];
  tech: string[];
  tests: Tests;
  github: string;
};

export type OtherProject = { name: string; description: string; tech: string; url: string };

export type Content = {
  meta: { title: string; description: string; ogTagline: string };
  ui: {
    skip: string;
    languageLabel: string;
    languageSwitchTo: string;
    sceneLabel: string;
    staticAlt: string;
    status: { online: string; services: string; ci: string };
    cv: string;
    cvUrl: string;
    loading: { title: string; tipLabel: string; tips: string[] };
    controls: string;
    mapLabel: string;
    mapJump: string;
    hidePanels: string;
    showPanels: string;
    floor: string;
    underground: string;
    source: string;
    tests: string;
    unit: string;
    integration: string;
    total: string;
    tech: string;
    districtNav: string;
  };
  districts: Record<DistrictId, { zone: string; sub: string; key: string }>;
  intro: { name: string; role: string; line: string; routeTitle: string; scrollHint: string };
  server: Case & {
    systems: string[];
    systemsTitle: string;
    foundation: { tables: string[] };
  };
  depot: {
    title: string;
    lead: string;
    from: string;
    to: string;
    topicsOut: string[];
    topicsIn: string[];
    legend: { pending: string; acked: string; dead: string };
    highlights: string[];
    adminNote: string;
    adminRepo: string;
    honest: string;
  };
  antenna: Case;
  bank: Case & { ledger: string };
  construction: Case & { blueprint: string[] };
  overview: {
    title: string;
    about: string;
    stackTitle: string;
    stack: { label: string; items: string[] }[];
    othersTitle: string;
    others: OtherProject[];
    contactTitle: string;
    contactText: string;
    cvRu: string;
    cvEn: string;
    email: string;
  };
  signs: SignLabels;
};

const GH = "https://github.com/ChevvyOkK";

const BLUEPRINT = [
  "<SpoonerPlacements>",
  "  <Placement>",
  "    <ModelHash>0x…</ModelHash>",
  "    <PositionRotation>",
  "      <X>-72.0</X> <Y>144.0</Y>",
  "  </Placement>",
  "→ fxmanifest.lua",
  "→ mp.objects.new(…)",
  "→ placements.json",
];

const TABLES = [
  "accounts",
  "characters",
  "inventory_items",
  "money_transactions",
  "jail_sentences",
  "admin_audit",
];

const LEDGER =
  "+500 cash → bank · ok | transfer 42 → 77 · FOR UPDATE · ok | -500 · insufficient_funds · rejected | +120 courier payout · ok | ledger = balance ✓";

const URL = {
  admin: `${GH}/ragemp-admin-panel`,
  statusforge: `${GH}/statusforge`,
  arenaServer: `${GH}/swarm-arena-server`,
  arenaClient: `${GH}/swarm-arena-client`,
  envcheck: `${GH}/envcheck`,
  evosim: `${GH}/evosim`,
  skillforge: `${GH}/skillforge`,
  devflow: `${GH}/devflow-studio`,
  cafe: `${GH}/cafe-website`,
};

const ru: Content = {
  meta: {
    title: "Павел Довнар — backend-разработчик для серверов GTA 5 RP",
    description:
      "Node.js и TypeScript для RAGE MP и FiveM: сервер не доверяет клиенту, деньги не дюпаются, сообщения доходят через RabbitMQ. Портфолио в виде ночного города.",
    ogTagline: "Backend для серверов GTA 5 RP: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Перейти к содержимому",
    languageLabel: "Язык интерфейса",
    languageSwitchTo: "Переключить на {name}",
    sceneLabel:
      "Ночной город: каждый район — один из проектов. Небоскрёб сервера, депо RabbitMQ, радиовышка Discord-бота, банковское хранилище и стройка.",
    staticAlt:
      "Ночной процедурный город с небоскрёбом сервера, депо, радиовышкой, хранилищем и стройкой",
    status: { online: "ОНЛАЙН", services: "4 сервиса", ci: "CI" },
    cv: "CV",
    cvUrl: "/cv/Pavel_Dounar_CV_RU.pdf",
    loading: {
      title: "Загрузка города",
      tipLabel: "Совет",
      tips: [
        "Сервер не доверяет клиенту: каждое событие проходит лимит частоты и проверку типов и диапазонов.",
        "Переводы идут в транзакции с SELECT … FOR UPDATE, строки блокируются по возрастанию id. Так деньги не дюпаются.",
        "Каждое изменение баланса пишется в money_transactions, и сервер регулярно сверяет журнал с балансами.",
        "Битое сообщение не роняет бота и не теряется: оно уходит в очередь dead-letters.",
        "Повторная доставка не создаёт второй тикет: обработчики идемпотентны.",
        "Игра работает и без бота: если RabbitMQ недоступен, публикация возвращает false и не мешает игре.",
        "oxmysql проглатывает исключение в startTransaction. Адаптер отличает его от бизнес-отказа.",
        "Menyoo хранит хэши моделей как uint32, а FiveM и RAGE MP ждут int32.",
      ],
    },
    controls: "Колесо — полёт · 1–7 или ← → — районы · Esc — скрыть панели",
    mapLabel: "Карта города",
    mapJump: "Перелететь: {name}",
    hidePanels: "Скрыть панели (Esc)",
    showPanels: "Показать панели",
    floor: "Этажи {from}–{to}",
    underground: "Фундамент · MariaDB 11.4",
    source: "Код на GitHub",
    tests: "Тесты в CI",
    unit: "юнит",
    integration: "интеграционных",
    total: "тестов",
    tech: "Стек",
    districtNav: "Районы города",
  },
  districts: {
    intro: { zone: "Город", sub: "въезд", key: "1" },
    server: { zone: "Даунтаун", sub: "ragemp-rp-server", key: "2" },
    depot: { zone: "Депо", sub: "RabbitMQ", key: "3" },
    antenna: { zone: "Радиовышка", sub: "ragemp-discord-bridge", key: "4" },
    bank: { zone: "Хранилище", sub: "fivem-rp-economy", key: "5" },
    construction: { zone: "Стройка", sub: "menyoo-map-converter", key: "6" },
    overview: { zone: "Над городом", sub: "контакты", key: "7" },
  },
  intro: {
    name: "Павел Довнар",
    role: "Backend-разработчик для серверов GTA 5 RP",
    line: "Node.js и TypeScript для RAGE MP и FiveM. Этот город построен из моих проектов: в небоскрёбе живёт игровой сервер, по улицам едут сообщения RabbitMQ, на окраинах стоят Discord-бот, хранилище и стройка.",
    routeTitle: "Маршрут",
    scrollHint: "Листайте вниз — камера полетит по городу",
  },
  server: {
    repo: "ragemp-rp-server",
    title: "Сервер, который не верит клиенту",
    lead: "Ролевой сервер для RAGE MP. Деньги, предметы, оплату работы и сроки наказаний решает сервер, клиент передаёт только намерение.",
    systemsTitle: "Этажи башни",
    systems: ["Вход", "Персонаж", "Инвентарь", "Курьер", "Банк", "Админка", "Тюрьма", "Античит"],
    highlights: [
      "Каждый onRemote проходит лимит частоты на игрока и проверку числа, типов и диапазонов аргументов. Невалидный вызов логируется как модифицированный клиент.",
      "Передачи и переводы идут в транзакциях с SELECT … FOR UPDATE по возрастанию id, каждое изменение баланса пишется в журнал money_transactions.",
      "Слои events → service → repository: бизнес-логика не знает про mp и тестируется без игры, SQL живёт в репозиториях на Kysely.",
    ],
    tech: [
      "Node.js 14",
      "TypeScript",
      "MariaDB 11.4",
      "Kysely",
      "Redis 7.4",
      "RabbitMQ",
      "Vue 3 (CEF)",
    ],
    tests: { unit: 238, integration: 44 },
    github: `${GH}/ragemp-rp-server`,
    foundation: { tables: TABLES },
  },
  depot: {
    title: "Депо: каждая машина — сообщение",
    lead: "Сервер и Discord-бот общаются через RabbitMQ. Сообщение выезжает из башни, ждёт в очереди, ворота проверяют схему и подтверждают доставку. Битое сообщение эвакуатор увозит на стоянку dead-letters.",
    from: "ragemp-rp-server",
    to: "ragemp-discord-bridge",
    topicsOut: ["report.created", "alert.raised", "admin.action", "link.requested"],
    topicsIn: ["report.reply", "report.closed", "link.confirmed"],
    legend: {
      pending: "в пути и в очереди",
      acked: "ack после полной обработки",
      dead: "не прошло схему → dead-letters",
    },
    highlights: [
      "Доставка «хотя бы один раз»: ack только после обработки, publisher confirms на отправке.",
      "Игра не зависит от бота: без AMQP_URL мост выключен, при недоступном RabbitMQ публикация возвращает false.",
    ],
    adminNote: "В ту же очередь game.inbox приходят санкции из веб-панели на NestJS:",
    adminRepo: "ragemp-admin-panel",
    honest: "Трафик на улицах — визуализация протокола, а не живые данные.",
  },
  antenna: {
    repo: "ragemp-discord-bridge",
    title: "Радиовышка: игра ⇄ Discord",
    lead: "Discord-бот для RP-сервера. Игрок пишет /report, админ отвечает в Discord, ответ возвращается в игру. А ещё статистика тикетов, ленты античита и привязка аккаунта.",
    highlights: [
      "Идемпотентность: повторная доставка не создаёт второй тикет, второй пост в ленте или вторую привязку.",
      "Гонки закрыты в SQL: два админа не возьмут один тикет, код привязки одноразовый — условный UPDATE.",
      "Всё входящее проверяется схемами zod, упоминания в Discord отключены, имена экранируются.",
    ],
    tech: ["TypeScript", "discord.js", "RabbitMQ", "MariaDB", "Kysely", "zod"],
    tests: { unit: 79, integration: 27 },
    github: `${GH}/ragemp-discord-bridge`,
  },
  bank: {
    repo: "fivem-rp-economy",
    title: "Хранилище, которое нельзя задюпать",
    lead: "Ресурс экономики для FiveM на TypeScript: наличные, банк, предметы и передачи между игроками. Вызывается из Lua через exports, без привязки к ESX и QBCore.",
    highlights: [
      "Одна транзакция на операцию, строки блокируются в детерминированном порядке. В тестах 20 одновременных переводов и встречные переводы без дедлока.",
      "Схема как последний рубеж: INT UNSIGNED, CHECK на размер стека, внешние ключи.",
      "Найден подвох oxmysql: исключение в startTransaction проглатывается и выглядит как бизнес-отказ. Адаптер их различает.",
    ],
    tech: ["TypeScript", "oxmysql", "Lua exports", "MariaDB 11.4"],
    tests: { unit: 35, integration: 17 },
    github: `${GH}/fivem-rp-economy`,
    ledger: LEDGER,
  },
  construction: {
    repo: "menyoo-map-converter",
    title: "Стройка по чертежу Menyoo",
    lead: "CLI, который превращает карты Menyoo (XML SpoonerPlacements) в готовый код: ресурс FiveM, серверный скрипт RAGE MP или JSON.",
    highlights: [
      "Один вход, три выхода. Генераторы — чистые функции: возвращают содержимое файлов и тестируются без диска.",
      "Формат Menyoo разобран по исходникам и описан, включая перевод хэшей uint32 в int32.",
      "Честные ограничения: педы, транспорт и вложения не переносятся, CLI предупреждает с номером Placement.",
    ],
    tech: ["TypeScript", "Node.js", "XML", "CLI"],
    tests: { total: 24 },
    github: `${GH}/menyoo-map-converter`,
    blueprint: BLUEPRINT,
  },
  overview: {
    title: "Над городом",
    about:
      "Я Павел Довнар, backend-разработчик на Node.js и TypeScript. Пишу серверную часть для GTA 5 RP на RAGE MP и FiveM. Учусь на Technical Computer Science в Politechnika Wrocławska, английский B2+, делал веб-проекты на фрилансе.",
    stackTitle: "Справочник улиц",
    stack: [
      { label: "Языки", items: ["TypeScript", "Node.js", "SQL", "Lua (exports)", "Rust", "C++20"] },
      { label: "Backend", items: ["NestJS", "Kysely", "zod", "discord.js", "JWT"] },
      { label: "Данные и очереди", items: ["MariaDB", "mysql2", "oxmysql", "Redis", "RabbitMQ"] },
      { label: "GTA MP и UI", items: ["RAGE MP API", "FiveM", "Vue 3 (CEF)", "Next.js", "React"] },
      {
        label: "Качество",
        items: ["Vitest", "Docker Compose", "GitHub Actions", "ESLint, Prettier", "Linux"],
      },
    ],
    othersTitle: "Другие адреса",
    others: [
      {
        name: "ragemp-admin-panel",
        description:
          "Веб-панель админов поверх БД сервера: поиск игроков, санкции через RabbitMQ, дашборд экономики.",
        tech: "NestJS, Vue 3, Kysely",
        url: URL.admin,
      },
      {
        name: "swarm-arena-server",
        description: "Сервер real-time аренной игры: WebSocket, авторитетный тик 20 Гц.",
        tech: "Rust, axum",
        url: URL.arenaServer,
      },
      {
        name: "swarm-arena-client",
        description: "Клиент SwarmArena на canvas и ванильном JS.",
        tech: "JavaScript, Canvas",
        url: URL.arenaClient,
      },
      {
        name: "statusforge",
        description: "Статус-страница: пинги из GitHub Actions по cron, git как хранилище.",
        tech: "JavaScript, GitHub Actions",
        url: URL.statusforge,
      },
      {
        name: "envcheck",
        description: "CLI проверяет переменные окружения по схеме до деплоя.",
        tech: "Rust",
        url: URL.envcheck,
      },
      {
        name: "evosim",
        description: "Симулятор искусственной жизни: существа с нейросетью эволюционируют.",
        tech: "Rust, WASM, React",
        url: URL.evosim,
      },
      {
        name: "skillforge",
        description: "Учебные дорожные карты с зависимыми вехами.",
        tech: "TypeScript",
        url: URL.skillforge,
      },
      {
        name: "devflow-studio",
        description: "Десктоп-приложение: задачи, заметки и сниппеты с полнотекстовым поиском.",
        tech: "C++20, Qt 6",
        url: URL.devflow,
      },
      {
        name: "cafe-website",
        description: "Сайт кофейного бренда, фриланс.",
        tech: "React 19, Vite",
        url: URL.cafe,
      },
    ],
    contactTitle: "Связаться",
    contactText:
      "Быстрее всего отвечаю в Telegram. Если проекту нужен backend на Node.js и TypeScript — напишите.",
    cvRu: "CV на русском (PDF)",
    cvEn: "CV in English (PDF)",
    email: "Почта",
  },
  signs: {
    name: "ПАВЕЛ ДОВНАР",
    role: "BACKEND · NODE.JS · TYPESCRIPT",
    server: "СЕРВЕР",
    depot: "ДЕПО",
    antenna: "РАДИОВЫШКА",
    bank: "ХРАНИЛИЩЕ",
    construction: "СТРОЙКА",
    foundation: "MariaDB 11.4",
    deadLetter: "DEAD LETTERS",
    heroTag: "report.created",
  },
};

const en: Content = {
  meta: {
    title: "Pavel Dounar — backend developer for GTA 5 RP servers",
    description:
      "Node.js and TypeScript for RAGE MP and FiveM: the server never trusts the client, money cannot be duplicated, messages get through over RabbitMQ. A portfolio built as a night city.",
    ogTagline: "Backend for GTA 5 RP servers: Node.js, TypeScript, MariaDB, RabbitMQ",
  },
  ui: {
    skip: "Skip to content",
    languageLabel: "Interface language",
    languageSwitchTo: "Switch to {name}",
    sceneLabel:
      "A night city where every district is one of the projects: the server tower, the RabbitMQ depot, the Discord bot's radio tower, the bank vault and the construction site.",
    staticAlt:
      "Procedural night city with the server tower, depot, radio tower, vault and construction site",
    status: { online: "ONLINE", services: "4 services", ci: "CI" },
    cv: "CV",
    cvUrl: "/cv/Pavel_Dounar_CV_EN.pdf",
    loading: {
      title: "Loading the city",
      tipLabel: "Tip",
      tips: [
        "The server never trusts the client: every event passes a rate limit and a type and range check.",
        "Transfers run in a transaction with SELECT … FOR UPDATE, rows locked in ascending id order. That is why money does not dupe.",
        "Every balance change is written to money_transactions, and the server regularly reconciles the ledger with balances.",
        "A malformed message neither crashes the bot nor gets lost: it goes to the dead-letters queue.",
        "Redelivery does not open a second ticket: the handlers are idempotent.",
        "The game runs without the bot: if RabbitMQ is down, publishing returns false and gameplay goes on.",
        "oxmysql swallows an exception inside startTransaction. The adapter tells it apart from a business refusal.",
        "Menyoo stores model hashes as uint32, while FiveM and RAGE MP expect int32.",
      ],
    },
    controls: "Scroll to fly · 1–7 or ← → for districts · Esc hides panels",
    mapLabel: "City map",
    mapJump: "Fly to: {name}",
    hidePanels: "Hide panels (Esc)",
    showPanels: "Show panels",
    floor: "Floors {from}–{to}",
    underground: "Foundations · MariaDB 11.4",
    source: "Code on GitHub",
    tests: "Tests in CI",
    unit: "unit",
    integration: "integration",
    total: "tests",
    tech: "Stack",
    districtNav: "City districts",
  },
  districts: {
    intro: { zone: "City", sub: "entry", key: "1" },
    server: { zone: "Downtown", sub: "ragemp-rp-server", key: "2" },
    depot: { zone: "Depot", sub: "RabbitMQ", key: "3" },
    antenna: { zone: "Radio tower", sub: "ragemp-discord-bridge", key: "4" },
    bank: { zone: "Vault", sub: "fivem-rp-economy", key: "5" },
    construction: { zone: "Construction site", sub: "menyoo-map-converter", key: "6" },
    overview: { zone: "Above the city", sub: "contacts", key: "7" },
  },
  intro: {
    name: "Pavel Dounar",
    role: "Backend developer for GTA 5 RP servers",
    line: "Node.js and TypeScript for RAGE MP and FiveM. This city is built from my projects: the game server lives in the tower, RabbitMQ messages drive the streets, and the Discord bot, the vault and the construction site sit on the outskirts.",
    routeTitle: "Route",
    scrollHint: "Scroll down and the camera flies through the city",
  },
  server: {
    repo: "ragemp-rp-server",
    title: "A server that does not trust the client",
    lead: "A roleplay server for RAGE MP. Money, items, job pay and sentences are decided by the server; the client only sends intent.",
    systemsTitle: "Tower floors",
    systems: ["Login", "Character", "Inventory", "Courier", "Bank", "Admin", "Jail", "Anticheat"],
    highlights: [
      "Every onRemote passes a per-player rate limit and a check of argument count, types and ranges. An invalid call is logged as a modified client.",
      "Transfers run in transactions with SELECT … FOR UPDATE in ascending id order, and every balance change goes to the money_transactions ledger.",
      "Layers events → service → repository: business logic does not know about mp and is tested without the game; SQL lives in Kysely repositories.",
    ],
    tech: [
      "Node.js 14",
      "TypeScript",
      "MariaDB 11.4",
      "Kysely",
      "Redis 7.4",
      "RabbitMQ",
      "Vue 3 (CEF)",
    ],
    tests: { unit: 238, integration: 44 },
    github: `${GH}/ragemp-rp-server`,
    foundation: { tables: TABLES },
  },
  depot: {
    title: "The depot: every vehicle is a message",
    lead: "The server and the Discord bot talk over RabbitMQ. A message leaves the tower, waits in the queue, the gate checks its schema and acknowledges delivery. A malformed one is towed to the dead-letters lot.",
    from: "ragemp-rp-server",
    to: "ragemp-discord-bridge",
    topicsOut: ["report.created", "alert.raised", "admin.action", "link.requested"],
    topicsIn: ["report.reply", "report.closed", "link.confirmed"],
    legend: {
      pending: "in transit and queued",
      acked: "ack after full processing",
      dead: "failed the schema → dead-letters",
    },
    highlights: [
      "At-least-once delivery: ack only after processing, publisher confirms on send.",
      "The game does not depend on the bot: without AMQP_URL the bridge is off; with RabbitMQ down, publish returns false.",
    ],
    adminNote: "Sanctions from the NestJS web panel arrive in the same game.inbox queue:",
    adminRepo: "ragemp-admin-panel",
    honest: "Street traffic visualises the protocol; it is not live data.",
  },
  antenna: {
    repo: "ragemp-discord-bridge",
    title: "Radio tower: game ⇄ Discord",
    lead: "A Discord bot for an RP server. A player types /report, an admin answers in Discord, the reply goes back into the game. Plus ticket stats, anticheat feeds and account linking.",
    highlights: [
      "Idempotency: redelivery does not create a second ticket, a second feed post or a second link.",
      "Races are closed in SQL: two admins cannot claim one ticket, a link code is single-use via a conditional UPDATE.",
      "Everything incoming is validated with zod schemas; Discord mentions are disabled and names are escaped.",
    ],
    tech: ["TypeScript", "discord.js", "RabbitMQ", "MariaDB", "Kysely", "zod"],
    tests: { unit: 79, integration: 27 },
    github: `${GH}/ragemp-discord-bridge`,
  },
  bank: {
    repo: "fivem-rp-economy",
    title: "A vault you cannot dupe",
    lead: "A FiveM economy resource in TypeScript: cash, bank, items and player-to-player transfers. Called from Lua through exports, not tied to ESX or QBCore.",
    highlights: [
      "One transaction per operation, rows locked in a deterministic order. Tests run 20 simultaneous transfers and opposite transfers without deadlock.",
      "The schema is the last line of defence: INT UNSIGNED, a CHECK on stack size, foreign keys.",
      "Found an oxmysql pitfall: an exception inside startTransaction is swallowed and looks like a business refusal. The adapter tells them apart.",
    ],
    tech: ["TypeScript", "oxmysql", "Lua exports", "MariaDB 11.4"],
    tests: { unit: 35, integration: 17 },
    github: `${GH}/fivem-rp-economy`,
    ledger: LEDGER,
  },
  construction: {
    repo: "menyoo-map-converter",
    title: "Built from a Menyoo blueprint",
    lead: "A CLI that turns Menyoo maps (SpoonerPlacements XML) into ready code: a FiveM resource, a RAGE MP server script or JSON.",
    highlights: [
      "One input, three outputs. Generators are pure functions that return file contents, so they are tested without touching the disk.",
      "The Menyoo format was worked out from its source and documented, including the uint32 to int32 hash conversion.",
      "Honest limits: peds, vehicles and attachments are not carried over, and the CLI warns with the Placement number.",
    ],
    tech: ["TypeScript", "Node.js", "XML", "CLI"],
    tests: { total: 24 },
    github: `${GH}/menyoo-map-converter`,
    blueprint: BLUEPRINT,
  },
  overview: {
    title: "Above the city",
    about:
      "I am Pavel Dounar, a backend developer in Node.js and TypeScript. I build the server side of GTA 5 RP on RAGE MP and FiveM. I study Technical Computer Science at Politechnika Wrocławska, speak English at B2+ and have done freelance web work.",
    stackTitle: "Street directory",
    stack: [
      {
        label: "Languages",
        items: ["TypeScript", "Node.js", "SQL", "Lua (exports)", "Rust", "C++20"],
      },
      { label: "Backend", items: ["NestJS", "Kysely", "zod", "discord.js", "JWT"] },
      { label: "Data and queues", items: ["MariaDB", "mysql2", "oxmysql", "Redis", "RabbitMQ"] },
      {
        label: "GTA MP and UI",
        items: ["RAGE MP API", "FiveM", "Vue 3 (CEF)", "Next.js", "React"],
      },
      {
        label: "Quality",
        items: ["Vitest", "Docker Compose", "GitHub Actions", "ESLint, Prettier", "Linux"],
      },
    ],
    othersTitle: "Other addresses",
    others: [
      {
        name: "ragemp-admin-panel",
        description:
          "Admin web panel over the server database: player search, sanctions over RabbitMQ, economy dashboard.",
        tech: "NestJS, Vue 3, Kysely",
        url: URL.admin,
      },
      {
        name: "swarm-arena-server",
        description: "Real-time arena game server: WebSocket, authoritative 20 Hz tick.",
        tech: "Rust, axum",
        url: URL.arenaServer,
      },
      {
        name: "swarm-arena-client",
        description: "SwarmArena client on canvas and vanilla JS.",
        tech: "JavaScript, Canvas",
        url: URL.arenaClient,
      },
      {
        name: "statusforge",
        description: "Status page: cron pings from GitHub Actions, git as the datastore.",
        tech: "JavaScript, GitHub Actions",
        url: URL.statusforge,
      },
      {
        name: "envcheck",
        description: "CLI that validates environment variables against a schema before deploy.",
        tech: "Rust",
        url: URL.envcheck,
      },
      {
        name: "evosim",
        description: "Artificial life simulator: neural-network creatures evolve.",
        tech: "Rust, WASM, React",
        url: URL.evosim,
      },
      {
        name: "skillforge",
        description: "Learning roadmaps with dependent milestones.",
        tech: "TypeScript",
        url: URL.skillforge,
      },
      {
        name: "devflow-studio",
        description: "Desktop app: tasks, notes and snippets with full-text search.",
        tech: "C++20, Qt 6",
        url: URL.devflow,
      },
      {
        name: "cafe-website",
        description: "Coffee brand website, freelance.",
        tech: "React 19, Vite",
        url: URL.cafe,
      },
    ],
    contactTitle: "Get in touch",
    contactText:
      "Telegram is the fastest way to reach me. If your project needs a Node.js and TypeScript backend developer, write to me.",
    cvRu: "CV in Russian (PDF)",
    cvEn: "CV in English (PDF)",
    email: "Email",
  },
  signs: {
    name: "PAVEL DOUNAR",
    role: "BACKEND · NODE.JS · TYPESCRIPT",
    server: "SERVER",
    depot: "DEPOT",
    antenna: "RADIO TOWER",
    bank: "VAULT",
    construction: "SITE",
    foundation: "MariaDB 11.4",
    deadLetter: "DEAD LETTERS",
    heroTag: "report.created",
  },
};

const CONTENT: Record<Locale, Content> = { ru, en };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
