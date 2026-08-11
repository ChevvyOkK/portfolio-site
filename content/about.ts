import type { Locale, Localized } from "@/lib/i18n";
import type { ProjectSlug } from "./projects";

/**
 * Личные данные для страницы «Обо мне». Всё здесь — факты, которые можно проверить;
 * если что-то меняется (курс, город, доступность), правится только этот блок.
 */
export type Profile = {
  name: string;
  headline: Localized<string>;
  location: Localized<string>;
  status: Localized<string>;
  availability: Localized<string>;
  languages: Localized<{ name: string; level: string }[]>;
  handle: string;
};

export const PROFILE: Profile = {
  name: "Pavel Dounar",
  handle: "ChevvyOkK",
  headline: {
    ru: "Разработчик и студент технической информатики",
    en: "Developer and computer engineering student",
  },
  location: {
    ru: "Вроцлав, Польша",
    en: "Wrocław, Poland",
  },
  status: {
    ru: "Учусь на технической информатике (Informatyka Techniczna) в Политехнике Вроцлавской и параллельно веду собственные проекты",
    en: "Studying Computer Engineering (Informatyka Techniczna) at Wrocław University of Science and Technology while building my own projects",
  },
  availability: {
    ru: "Стажировки, part-time и разовые проекты",
    en: "Internships, part-time work and one-off projects",
  },
  languages: {
    ru: [
      { name: "Русский", level: "родной" },
      { name: "Польский", level: "B2" },
      { name: "Английский", level: "базовый; техническую документацию читаю свободно" },
    ],
    en: [
      { name: "Russian", level: "native" },
      { name: "Polish", level: "B2" },
      { name: "English", level: "basic; I read technical documentation comfortably" },
    ],
  },
};

export type AboutContent = {
  title: string;
  lead: string[];
  story: string[];
  principles: { title: string; body: string }[];
  practices: { title: string; body: string }[];
  path: { stage: string; body: string; projects: ProjectSlug[] }[];
  next: string[];
};

const RU: AboutContent = {
  title: "Пишу код, разбираюсь в технологиях и довожу проекты до конца",
  lead: [
    "Меня зовут Pavel Dounar. Я учусь на технической информатике в Политехнике Вроцлавской и параллельно строю собственное портфолио из проектов, каждый из которых доведён до работающего состояния, а не до наброска.",
    "Мне интереснее всего то место, где сходятся алгоритмы и продукт: когда решение нужно не просто придумать, а объяснить, протестировать, задеплоить и потом за него отвечать.",
  ],
  story: [
    "Учиться программированию по туториалам легко ровно до момента, когда нужно принять первое собственное решение — какую структуру данных выбрать, где провести границу между слоями, что делать, если пользователь закроет приложение посреди записи в базу. Ни один туториал этого не показывает, потому что в туториале ничего не ломается.",
    "Поэтому я строю портфолио не из однотипных проектов на одном стеке, а из задач, каждая из которых заставляет разбираться в чём-то новом: нативный десктоп на C++ и Qt, full-stack сервис с настоящей авторизацией, симуляция на Rust и WebAssembly, авторитетный игровой сервер с real-time протоколом, CLI-инструменты и мониторинг без единого сервера.",
    "Почти каждый из этих проектов породил следующий. Час, потерянный на молчаливую ошибку конфигурации при деплое SkillForge, превратился в CLI `envcheck`. Опыт деплоя на бесплатные тарифы, где сервисы засыпают от простоя, превратился в StatusForge с его 60-секундным таймаутом. Работа с ИИ-инструментами и непрозрачный счёт за токены — в ContextGuard.",
  ],
  principles: [
    {
      title: "Проект считается сделанным, когда он работает у пользователя",
      body: "Не когда «запускается локально». Восемь из десяти проектов портфолио имеют живое демо или релиз, который можно скачать и запустить; остальное — деплой, конфигурация, дистрибутив и всё, что обычно откладывают на потом.",
    },
    {
      title: "Тесты пишутся ради багов, а не ради процента покрытия",
      body: "Я специально описываю в README, что именно поймал каждый набор тестов: null-строку Qt, которая превращалась в SQL NULL; quad-tree, дублировавший точки на границе квадрантов; serde, переименовавший теги вариантов, но не поля внутри них. Тест, который никогда ничего не поймал, — просто ещё один код на поддержку.",
    },
    {
      title: "Простое решение — тоже решение",
      body: "В EvoSim стоит quad-tree, потому что там тысячи агентов. В SwarmArena столкновения намеренно оставлены квадратичными, потому что одновременных игроков будет десятки. Усложнение ради масштаба, которого не будет, — это не запас прочности, а лишний код.",
    },
    {
      title: "Границам системы нельзя доверять",
      body: "Валидация живёт на сервере, а не в интерфейсе: зависимости этапов в SkillForge проверяются в API, физику и исход столкновений в SwarmArena считает сервер, входящие метрики в ContextGuard проходят схему. Клиент может только предлагать.",
    },
    {
      title: "Ограничения записываются явно",
      body: "В README каждого инструмента есть раздел о том, чего он намеренно не делает и почему был отвергнут «более умный» вариант. Это дешевле, чем через полгода объяснять самому себе, почему здесь не сделано красиво.",
    },
    {
      title: "Приватность — это конструкция, а не обещание",
      body: "ContextGuard физически не читает код и промпты, а сеть использует только по явному флагу. Access-токен в SkillForge живёт в памяти вкладки, а не в localStorage, чтобы одному XSS нечего было украсть.",
    },
  ],
  practices: [
    {
      title: "Тесты и CI",
      body: "`cargo test`, `cargo fmt` и `clippy -D warnings` на каждый пуш в Rust-проектах; Jest на бэкенде SkillForge; Vitest и Playwright на этом сайте; Qt Test, гоняющий реальные виджеты, в DevFlow Studio. Проверки входят в обычную сборку, а не запускаются вручную по настроению.",
    },
    {
      title: "Деплой и инфраструктура",
      body: "Vercel для статики и Next.js, Render для API и Docker-контейнеров, управляемый PostgreSQL, GitHub Actions как cron. Перед выкатом конфигурация проверяется собственным `envcheck`, а состояние всех сервисов видно на дашборде StatusForge.",
    },
    {
      title: "Работа с данными",
      body: "Схема проектируется до кода: транзакции вместе с обновлением поискового индекса в SQLite, миграции через Prisma в PostgreSQL, общие Zod-схемы для валидации на клиенте и сервере одним и тем же кодом.",
    },
    {
      title: "Документация как часть проекта",
      body: "README каждого репозитория объясняет не только как запустить, но и какие решения были приняты, какие отвергнуты и какой баг это в итоге поймало. Проекту это стоит вечера, читающему — экономит часы.",
    },
  ],
  path: [
    {
      stage: "Нативный десктоп",
      body: "C++20 и Qt 6: собственная модель данных поверх SQLite, транзакционное автосохранение, undo/redo на уровне приложения и сборка портативного дистрибутива для машины, где ничего не установлено.",
      projects: ["devflow-studio"],
    },
    {
      stage: "Фронтенд без фреймворков",
      body: "Браузерные API руками: Canvas, IntersectionObserver, CSS custom properties, состояние и персистентность без единой зависимости — фундамент, на котором стоит любой фреймворк.",
      projects: ["aether-agency", "nexuspc"],
    },
    {
      stage: "Full-stack веб",
      body: "NestJS, PostgreSQL и Prisma на бэкенде, Next.js на фронте, JWT с ротацией refresh-токенов, rate limiting, общие схемы валидации и деплой всех частей в интернет.",
      projects: ["skillforge", "portfolio-site"],
    },
    {
      stage: "Rust и системная часть",
      body: "Алгоритмы и производительность: нейросеть и генетический алгоритм с нуля, компиляция в WebAssembly, авторитетный игровой сервер на axum с тиком 20 Гц и интерполяцией на клиенте.",
      projects: ["evosim", "swarm-arena"],
    },
    {
      stage: "Инструменты и инфраструктура",
      body: "То, что растёт из собственной боли: проверка конфигурации перед деплоем, мониторинг без единого сервера и продукт с API, дашбордом и биллингом.",
      projects: ["envcheck", "statusforge", "contextguard"],
    },
  ],
  next: [
    "Углубляюсь в Rust и системное программирование — это направление, в котором мне интереснее всего работать дальше.",
    "Довожу ContextGuard от рабочего инструмента до продукта с реальными пользователями: сейчас это CLI, API, дашборд и плагин для IDE.",
    "Ищу стажировку или part-time, где можно писать код в команде и отвечать за результат, а не только за задачу.",
  ],
};

const EN: AboutContent = {
  title: "I write code, dig into how things work, and finish what I start",
  lead: [
    "My name is Pavel Dounar. I study Computer Engineering at Wrocław University of Science and Technology and build a portfolio of projects on the side — each one taken to a working state rather than left as a sketch.",
    "What interests me most is where algorithms meet product: when a solution has to be not only invented but explained, tested, deployed and then lived with.",
  ],
  story: [
    "Learning to program from tutorials is easy right up to the first decision that is genuinely yours — which data structure to pick, where to draw the line between layers, what happens if the user closes the app mid-write. No tutorial shows you that, because nothing in a tutorial ever breaks.",
    "So I build my portfolio out of problems that each force something new rather than out of ten variations of the same stack: a native C++/Qt desktop app, a full-stack service with real authentication, a Rust and WebAssembly simulation, an authoritative game server with a real-time protocol, CLI tooling, and monitoring with no server at all.",
    "Almost every one of these projects produced the next. An hour lost to a silent misconfiguration while deploying SkillForge became the `envcheck` CLI. Deploying to free tiers where services fall asleep became StatusForge and its 60-second timeout. Working with AI tooling and an opaque token bill became ContextGuard.",
  ],
  principles: [
    {
      title: "A project is done when it works for a user",
      body: 'Not when it "runs locally". Eight of the ten projects here have a live demo or a downloadable release; the rest of the work is deployment, configuration and distribution — the part usually postponed forever.',
    },
    {
      title: "Tests exist to catch bugs, not to raise a coverage number",
      body: "I deliberately write down what each test suite actually caught: a Qt null string that became SQL NULL, a quad-tree duplicating points on quadrant boundaries, serde renaming variant tags but not the fields inside them. A test that has never caught anything is just more code to maintain.",
    },
    {
      title: "The simple solution is a solution",
      body: "EvoSim uses a quad-tree because it simulates thousands of agents. SwarmArena deliberately keeps collision checks quadratic because concurrent players number in the dozens. Complexity bought for scale that will never arrive isn't headroom, it's dead weight.",
    },
    {
      title: "System boundaries can't be trusted",
      body: "Validation lives on the server, not in the UI: SkillForge checks milestone dependencies in the API, SwarmArena computes physics and collision outcomes server-side, ContextGuard validates incoming metrics against a schema. The client only ever proposes.",
    },
    {
      title: "Constraints get written down",
      body: 'Every tool\'s README has a section on what it deliberately does not do and which "smarter" option was rejected. That costs an evening now and saves explaining it to yourself six months later.',
    },
    {
      title: "Privacy is structural, not a promise",
      body: "ContextGuard physically never reads code or prompts and only touches the network behind an explicit flag. SkillForge keeps its access token in tab memory rather than localStorage, so a single XSS has nothing to take.",
    },
  ],
  practices: [
    {
      title: "Tests and CI",
      body: "`cargo test`, `cargo fmt` and `clippy -D warnings` on every push in the Rust projects; Jest on the SkillForge backend; Vitest and Playwright on this site; a Qt Test suite driving real widgets in DevFlow Studio. Checks are part of the normal build rather than something you remember to run.",
    },
    {
      title: "Deployment and infrastructure",
      body: "Vercel for static sites and Next.js, Render for APIs and Docker containers, managed PostgreSQL, GitHub Actions as cron. Configuration is verified by my own `envcheck` before a rollout, and every service's health is visible on the StatusForge dashboard.",
    },
    {
      title: "Working with data",
      body: "The schema is designed before the code: SQLite transactions that update the search index atomically, Prisma migrations against PostgreSQL, and shared Zod schemas so the client and the server validate with the same code.",
    },
    {
      title: "Documentation is part of the project",
      body: "Each repository's README explains not just how to run it but which decisions were made, which were rejected, and what bug that ultimately caught. An evening for me, hours saved for anyone reading.",
    },
  ],
  path: [
    {
      stage: "Native desktop",
      body: "C++20 and Qt 6: a custom data model over SQLite, transactional autosave, application-wide undo/redo, and a portable build that starts on a machine with nothing installed.",
      projects: ["devflow-studio"],
    },
    {
      stage: "Frontend without frameworks",
      body: "Browser APIs by hand: Canvas, IntersectionObserver, CSS custom properties, state and persistence with zero dependencies — the foundation every framework stands on.",
      projects: ["aether-agency", "nexuspc"],
    },
    {
      stage: "Full-stack web",
      body: "NestJS, PostgreSQL and Prisma on the backend, Next.js on the front, JWT with refresh-token rotation, rate limiting, shared validation schemas, and every part deployed to the internet.",
      projects: ["skillforge", "portfolio-site"],
    },
    {
      stage: "Rust and systems work",
      body: "Algorithms and performance: a neural network and genetic algorithm from scratch, compiled to WebAssembly, plus an authoritative axum game server ticking at 20Hz with client-side interpolation.",
      projects: ["evosim", "swarm-arena"],
    },
    {
      stage: "Tooling and infrastructure",
      body: "The things that grew out of my own pain: config validation before deploy, monitoring with no server, and a product with an API, a dashboard and billing.",
      projects: ["envcheck", "statusforge", "contextguard"],
    },
  ],
  next: [
    "Going deeper into Rust and systems programming — that's the direction I most want to keep working in.",
    "Taking ContextGuard from a working tool to a product with real users: today it's a CLI, an API, a dashboard and an IDE plugin.",
    "Looking for an internship or part-time role where I can write code in a team and own an outcome, not just a ticket.",
  ],
};

const ABOUT: Record<Locale, AboutContent> = { ru: RU, en: EN };

export function getAboutContent(locale: Locale): AboutContent {
  return ABOUT[locale];
}
