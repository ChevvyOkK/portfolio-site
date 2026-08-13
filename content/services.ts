import type { Localized } from "@/lib/i18n";
import type { ProjectSlug } from "./projects";

/**
 * Everything money-related lives here — the six homepage service cards and the
 * full pricing catalog on /services. All prices are USD starting estimates,
 * never a fixed quote; the disclaimer copy lives in the i18n dictionary.
 */

export type ServiceCard = {
  slug: string;
  title: Localized<string>;
  description: Localized<string>;
  startingPrice: number;
  examples: Localized<string[]>;
  /** A shipped project that backs this category up — shown as quiet proof, not a badge. */
  proofProject?: ProjectSlug;
};

export const SERVICE_CARDS: ServiceCard[] = [
  {
    slug: "websites",
    title: { ru: "Сайты", en: "Websites" },
    description: {
      ru: "Лендинги, сайты для бизнеса и индивидуальные сайты компаний.",
      en: "Landing pages, business websites and custom company websites.",
    },
    startingPrice: 120,
    examples: {
      ru: ["Лендинг", "Сайт компании", "Индивидуальный дизайн"],
      en: ["Landing page", "Business website", "Custom design"],
    },
    proofProject: "aether-agency",
  },
  {
    slug: "web-apps",
    title: { ru: "Веб-приложения и MVP", en: "Web Applications & MVPs" },
    description: {
      ru: "Дашборды, админ-панели, личные кабинеты, SaaS и MVP.",
      en: "Dashboards, admin panels, user accounts, SaaS and MVP development.",
    },
    startingPrice: 300,
    examples: {
      ru: ["Дашборд", "Личный кабинет", "SaaS / MVP"],
      en: ["Dashboard", "User account", "SaaS / MVP"],
    },
    proofProject: "skillforge",
  },
  {
    slug: "backend",
    title: { ru: "Backend и API", en: "Backend & APIs" },
    description: {
      ru: "Backend на Node.js/NestJS, PostgreSQL, авторизация, API и интеграции.",
      en: "Node.js/NestJS backend, PostgreSQL, authentication, APIs and integrations.",
    },
    startingPrice: 100,
    examples: {
      ru: ["REST API", "Авторизация", "Интеграции"],
      en: ["REST API", "Authentication", "Integrations"],
    },
    proofProject: "contextguard",
  },
  {
    slug: "telegram-bots",
    title: { ru: "Telegram-боты и автоматизация", en: "Telegram Bots & Automation" },
    description: {
      ru: "Боты, уведомления, парсеры, алерты и автоматизация рутинных задач.",
      en: "Bots, notifications, parsers, alerts and business automation.",
    },
    startingPrice: 70,
    examples: {
      ru: ["Бот с командами", "Парсер данных", "Автоматизация процесса"],
      en: ["Command bot", "Data parser", "Process automation"],
    },
    proofProject: "statusforge",
  },
  {
    slug: "fixes",
    title: { ru: "Багфиксы и доработки", en: "Bug Fixes & Improvements" },
    description: {
      ru: "Баги, новые функции, рефакторинг, деплой и работа с чужим кодом.",
      en: "Bugs, new features, refactoring, deployment and work with existing codebases.",
    },
    startingPrice: 25,
    examples: {
      ru: ["Исправление бага", "Новая функция", "Деплой"],
      en: ["Bug fix", "New feature", "Deployment"],
    },
  },
  {
    slug: "ai-rescue",
    title: { ru: "Спасение AI-проектов", en: "AI-Built App Rescue" },
    description: {
      ru: "Довожу до рабочего состояния проекты, собранные в Cursor, Claude, Lovable, Bolt и похожих инструментах.",
      en: "Fixing and finishing projects built with Cursor, Claude, Lovable, Bolt and other AI coding tools.",
    },
    startingPrice: 80,
    examples: {
      ru: ["Разобраться в коде", "Починить и доделать", "Задеплоить"],
      en: ["Untangle the codebase", "Fix and finish", "Deploy it"],
    },
  },
];

export type PricingItem = {
  slug: string;
  title: Localized<string>;
  startingPrice: number;
  description?: Localized<string>;
};

export type PricingGroup = {
  id: string;
  title: Localized<string>;
  items: PricingItem[];
};

export const PRICING_GROUPS: PricingGroup[] = [
  {
    id: "websites",
    title: { ru: "Сайты", en: "Websites" },
    items: [
      {
        slug: "landing",
        title: { ru: "Лендинг", en: "Landing Page" },
        startingPrice: 120,
        description: {
          ru: "1 страница, 5–8 секций, адаптив, форма связи, базовое SEO, деплой.",
          en: "1 page, 5–8 sections, responsive layout, contact form, basic SEO, deployment.",
        },
      },
      {
        slug: "business",
        title: { ru: "Сайт для бизнеса", en: "Business Website" },
        startingPrice: 180,
        description: {
          ru: "До 5 страниц: главная, услуги, о компании, контакты, формы, карта.",
          en: "Up to 5 pages: home, services, about, contact, forms, map.",
        },
      },
      {
        slug: "custom",
        title: { ru: "Индивидуальный сайт", en: "Custom / Premium Website" },
        startingPrice: 250,
        description: {
          ru: "Свой визуальный стиль, кастомные секции, анимации, проработанный UI/UX.",
          en: "Custom visual style, bespoke sections, animation, more detailed UI/UX.",
        },
      },
      {
        slug: "corporate",
        title: { ru: "Корпоративный сайт", en: "Corporate Website" },
        startingPrice: 350,
        description: {
          ru: "5–10+ страниц: команда, кейсы, FAQ, блог, аналитика, SEO.",
          en: "5–10+ pages: team, case studies, FAQ, blog, analytics, SEO.",
        },
      },
    ],
  },
  {
    id: "web-apps",
    title: { ru: "Веб-приложения", en: "Web Applications" },
    items: [
      {
        slug: "dashboard",
        title: { ru: "Дашборд / админ-панель", en: "Dashboard / Admin Panel" },
        startingPrice: 200,
        description: {
          ru: "Таблицы, поиск, фильтры, графики, CRUD, управление пользователями.",
          en: "Tables, search, filters, charts, CRUD, user management.",
        },
      },
      {
        slug: "account",
        title: { ru: "Личный кабинет", en: "User Account / Personal Cabinet" },
        startingPrice: 150,
        description: {
          ru: "Регистрация, вход, профиль, настройки, история, уведомления.",
          en: "Registration, login, profile, settings, history, notifications.",
        },
      },
      {
        slug: "mvp",
        title: { ru: "Простой MVP", en: "Simple MVP" },
        startingPrice: 500,
        description: {
          ru: "Frontend, backend, база данных, авторизация, API, деплой.",
          en: "Frontend, backend, database, authentication, API, deployment.",
        },
      },
      {
        slug: "saas",
        title: { ru: "SaaS / продвинутый MVP", en: "SaaS / Advanced MVP" },
        startingPrice: 900,
        description: {
          ru: "Пользователи, роли, биллинг, дашборд, email — для крупных систем оценка индивидуально.",
          en: "Users, roles, billing, dashboard, email — larger systems get a custom quote.",
        },
      },
    ],
  },
  {
    id: "ecommerce",
    title: { ru: "E-commerce", en: "E-commerce" },
    items: [
      {
        slug: "storefront",
        title: { ru: "Витрина магазина", en: "Store Frontend" },
        startingPrice: 200,
        description: {
          ru: "Каталог, карточки товаров, категории, поиск, фильтры, корзина.",
          en: "Catalog, product cards, categories, search, filters, cart.",
        },
      },
      {
        slug: "full-store",
        title: { ru: "Полноценный магазин", en: "Full Online Store" },
        startingPrice: 500,
        description: {
          ru: "+ backend, аккаунты, заказы, оплата, admin-панель, email-уведомления.",
          en: "+ backend, accounts, orders, payments, admin panel, email notifications.",
        },
      },
    ],
  },
  {
    id: "backend",
    title: { ru: "Backend", en: "Backend" },
    items: [
      {
        slug: "rest-api",
        title: { ru: "REST API", en: "REST API" },
        startingPrice: 100,
        description: {
          ru: "Эндпоинты, CRUD, валидация, работа с базой, обработка ошибок.",
          en: "Endpoints, CRUD, validation, database integration, error handling.",
        },
      },
      {
        slug: "backend-db",
        title: { ru: "Backend + база данных", en: "Backend + Database" },
        startingPrice: 200,
        description: {
          ru: "Node.js/NestJS, PostgreSQL, Prisma, REST API, Docker.",
          en: "Node.js / NestJS, PostgreSQL, Prisma, REST API, Docker.",
        },
      },
      {
        slug: "auth",
        title: { ru: "Авторизация", en: "Authentication" },
        startingPrice: 80,
        description: {
          ru: "Регистрация, вход, JWT, refresh-токены, сброс пароля, защищённые маршруты.",
          en: "Registration, login, JWT, refresh tokens, password reset, protected routes.",
        },
      },
      {
        slug: "roles",
        title: { ru: "Роли и права доступа", en: "Roles & Permissions" },
        startingPrice: 50,
        description: {
          ru: "Пользователи, менеджеры, админы, проверки доступа на backend.",
          en: "Users, managers, admins, backend-enforced access control.",
        },
      },
    ],
  },
  {
    id: "addons",
    title: { ru: "Интеграции и дополнения", en: "Integrations & Add-ons" },
    items: [
      {
        slug: "api-integration",
        title: { ru: "Интеграция с API", en: "API Integration" },
        startingPrice: 50,
        description: { ru: "OpenAI, Telegram, Google, CRM и другие внешние API.", en: "OpenAI, Telegram, Google, CRM and other external APIs." },
      },
      {
        slug: "payments",
        title: { ru: "Stripe / платежи", en: "Stripe / Payments" },
        startingPrice: 100,
        description: { ru: "Оплата, Checkout, подписки, webhooks.", en: "Payments, Checkout, subscriptions, webhooks." },
      },
      { slug: "maps", title: { ru: "Google Maps", en: "Google Maps" }, startingPrice: 40, description: { ru: "Карта, метки, локации, фильтры.", en: "Map, markers, locations, filters." } },
      { slug: "email", title: { ru: "Email-интеграция", en: "Email Integration" }, startingPrice: 30, description: { ru: "Форма связи, письма при регистрации, уведомления.", en: "Contact form, registration emails, notifications." } },
      { slug: "telegram-notify", title: { ru: "Telegram-уведомления", en: "Telegram Notifications" }, startingPrice: 30 },
      { slug: "search", title: { ru: "Поиск и фильтры", en: "Search & Filters" }, startingPrice: 50 },
      { slug: "charts", title: { ru: "Графики и аналитика", en: "Charts / Analytics" }, startingPrice: 50 },
      { slug: "uploads", title: { ru: "Загрузка файлов", en: "File Uploads" }, startingPrice: 40 },
      { slug: "i18n", title: { ru: "Мультиязычность", en: "Multi-language" }, startingPrice: 50 },
      { slug: "websockets", title: { ru: "WebSockets / live-обновления", en: "WebSockets / Live Updates" }, startingPrice: 100 },
      { slug: "admin", title: { ru: "Админ-панель", en: "Admin Panel" }, startingPrice: 150 },
      { slug: "database", title: { ru: "База данных", en: "Database" }, startingPrice: 80 },
      { slug: "deployment", title: { ru: "Деплой", en: "Deployment" }, startingPrice: 30 },
      { slug: "seo", title: { ru: "Базовое SEO", en: "Basic SEO" }, startingPrice: 30 },
    ],
  },
  {
    id: "telegram-bots",
    title: { ru: "Telegram-боты", en: "Telegram Bots" },
    items: [
      {
        slug: "simple-bot",
        title: { ru: "Простой бот", en: "Simple Telegram Bot" },
        startingPrice: 70,
        description: { ru: "Команды, кнопки, меню, уведомления.", en: "Commands, buttons, menus, notifications." },
      },
      {
        slug: "bot-db",
        title: { ru: "Бот с базой данных", en: "Bot + Database" },
        startingPrice: 150,
        description: { ru: "Пользователи, PostgreSQL, история, функции для администратора.", en: "Users, PostgreSQL, history, admin functions." },
      },
      {
        slug: "bot-automation",
        title: { ru: "Бот с API и автоматизацией", en: "Bot + APIs / Automation" },
        startingPrice: 200,
        description: { ru: "Внешние API, расписания, webhooks, backend.", en: "External APIs, schedules, webhooks, backend." },
      },
      {
        slug: "alert-bot",
        title: { ru: "Бот-монитор / алерты", en: "Monitoring / Alert Bot" },
        startingPrice: 150,
        description: { ru: "Данные по API/WebSocket, отслеживание условий, защита от дублей.", en: "API/WebSocket data, condition tracking, duplicate protection." },
      },
    ],
  },
  {
    id: "automation",
    title: { ru: "Автоматизация и данные", en: "Automation & Data" },
    items: [
      {
        slug: "parser",
        title: { ru: "Парсер", en: "Parser / Scraper" },
        startingPrice: 70,
        description: { ru: "Сбор данных, обработка, CSV/JSON, база данных, запуск по расписанию.", en: "Data collection, processing, CSV/JSON, database, scheduled runs." },
      },
      {
        slug: "business-automation",
        title: { ru: "Автоматизация процесса", en: "Business Automation" },
        startingPrice: 100,
        description: { ru: "Например: форма → API → база → Telegram → email.", en: "For example: Form → API → Database → Telegram → Email." },
      },
      {
        slug: "data-script",
        title: { ru: "Обработка данных", en: "Data Processing Script" },
        startingPrice: 50,
        description: { ru: "CSV, JSON, Excel, автоматические отчёты, повторяющиеся задачи.", en: "CSV, JSON, Excel, automated reports, repeating tasks." },
      },
    ],
  },
  {
    id: "existing",
    title: { ru: "Работа с существующим проектом", en: "Existing Projects" },
    items: [
      {
        slug: "bugfix",
        title: { ru: "Исправление бага", en: "Bug Fix" },
        startingPrice: 25,
        description: { ru: "От небольшой правки до полноценного дебага.", en: "From a small fix to a full debugging session." },
      },
      {
        slug: "feature",
        title: { ru: "Новая функция", en: "New Feature" },
        startingPrice: 50,
        description: { ru: "Страница, фильтр, форма, API-эндпоинт, модуль дашборда.", en: "A page, filter, form, API endpoint, dashboard module." },
      },
      {
        slug: "improvements",
        title: { ru: "Улучшения проекта", en: "Project Improvements" },
        startingPrice: 50,
        description: { ru: "Рефакторинг, адаптив, UI, производительность, чистка кода.", en: "Refactoring, responsive fixes, UI, performance, cleanup." },
      },
      {
        slug: "deploy-fix",
        title: { ru: "Проблемы с деплоем", en: "Deployment Fix" },
        startingPrice: 40,
        description: { ru: "Vercel, Docker, VPS, переменные окружения, домены, SSL, база данных.", en: "Vercel, Docker, VPS, ENV, domains, SSL, database connectivity." },
      },
    ],
  },
];
