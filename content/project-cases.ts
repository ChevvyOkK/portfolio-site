import type { Localized } from "@/lib/i18n";

type CaseCopy = {
  summary: string;
  design: string;
  limits: string;
};

type ProjectCase = {
  repo: string;
  title: string;
  source: string;
  ci: string;
  copy: Localized<CaseCopy>;
  measurement?: { url: string; copy: Localized<string> };
  ecosystem?: Localized<{ permissions: string; messaging: string; audit: string }>;
};

export const projectCases: readonly ProjectCase[] = [
  {
    repo: "hookflow",
    title: "HookFlow",
    source:
      "/blob/090d7f6bb764fb48f980a86fcbf3be942a9a2b72/docs/adr/0004-retry-jitter-and-delivery-guarantees.md",
    ci: "46777814354",
    copy: {
      en: {
        summary:
          "A webhook delivery service built around a transactional outbox and explicit delivery guarantees.",
        design:
          "The API writes the event and its outbox record in the same PostgreSQL transaction. A relay publishes work to RabbitMQ, and a worker signs outbound webhook requests and retries failures. Integration tests exercise PostgreSQL, RabbitMQ, and Redis. The browser suite covers the dashboard flow.",
        limits:
          "A receiver can see the same event again if the HTTP request succeeds before the worker records the delivery. Each attempt carries a stable delivery identifier that the receiver can use to deduplicate its own side effects.",
      },
      ru: {
        summary: "Сервис доставки вебхуков с транзакционным outbox и явными гарантиями доставки.",
        design:
          "API сохраняет событие и запись outbox в одной транзакции PostgreSQL. Ретранслятор отправляет задания в RabbitMQ, а воркер подписывает исходящие запросы и повторяет неудачные попытки. Интеграционные тесты используют PostgreSQL, RabbitMQ и Redis. Браузерные тесты проходят сценарий работы с панелью.",
        limits:
          "Получатель может увидеть событие повторно, если HTTP-запрос прошёл до записи результата воркером. Стабильный идентификатор доставки позволяет получателю отсеять повторную обработку.",
      },
    },
  },
  {
    repo: "miniscript",
    title: "MiniScript",
    source: "/blob/b6d870458b736da0a71638f8a6eb2dcc6f5a845e/docs/bytecode.md",
    ci: "46875757332",
    copy: {
      en: {
        summary:
          "A C++20 scripting language with a tree-walking interpreter and a stack-based bytecode VM.",
        design:
          "A shared lexer and parser feed both execution paths. The interpreter evaluates the syntax tree directly. The compiler emits bytecode for the VM, which implements lexical closures and mark-and-sweep garbage collection. A disassembler exposes the emitted instructions. CI compiles and tests the project with GCC, Clang, and MSVC.",
        limits:
          "The repository provides a language specification, source, and CMake instructions. The CI run demonstrates those toolchains and sanitizer checks. Trying the language locally starts with a source build.",
      },
      ru: {
        summary:
          "Скриптовый язык на C++20 с интерпретатором дерева и стековой виртуальной машиной.",
        design:
          "Оба режима используют общий лексер и парсер. Интерпретатор обходит синтаксическое дерево напрямую. Компилятор генерирует байткод для виртуальной машины с лексическими замыканиями и сборщиком мусора mark-and-sweep. Дизассемблер показывает сгенерированные инструкции. CI собирает и тестирует проект на GCC, Clang и MSVC.",
        limits:
          "В репозитории есть спецификация языка, исходники и инструкции для CMake. В CI видны результаты для этих компиляторов и санитайзеров. Для локального запуска язык нужно собрать из исходников.",
      },
    },
  },
  {
    repo: "swarm-arena-netcode",
    title: "SwarmArena Netcode",
    source: "/blob/3ff52ccdb369180ff8c210e6ef9c8c1008f5a661/docs/protocol.md",
    ci: "46881927981",
    copy: {
      en: {
        summary:
          "An authoritative UDP game server in C++20 with client prediction and delta snapshots.",
        design:
          "The server owns simulation state and sends snapshots that can reference an acknowledged baseline. The client predicts its own movement and reconciles it when authoritative state arrives. A network conditioner lets the headless client exercise packet loss and delay. The CI run includes network tests, sanitizers, and benchmarks.",
        limits:
          "The headless client exercises the protocol and simulation without a graphical interface. The controlled network scenarios and CI benchmarks document their own test conditions. The earlier Rust/WebSocket project is a separate implementation.",
      },
      ru: {
        summary:
          "Авторитетный игровой UDP-сервер на C++20 с предсказанием на клиенте и дельта-снимками.",
        design:
          "Состояние симуляции хранится на сервере. Снимки могут ссылаться на подтверждённое базовое состояние. Клиент прогнозирует своё движение и согласует его с данными сервера. Эмулятор сети добавляет задержку и потери пакетов для headless-клиента. В CI есть сетевые тесты, санитайзеры и бенчмарки.",
        limits:
          "Headless-клиент проверяет протокол и симуляцию без графического интерфейса. Сетевые сценарии и бенчмарки отражают условия конкретного прогона. Более ранний сервер на Rust и WebSocket представляет собой отдельную реализацию.",
      },
    },
  },
  {
    repo: "stratadb",
    title: "StrataDB",
    source: "/blob/8a9fe21698d0da9a4c8aebca56f57bbd647cc66c/docs/format.md",
    ci: "47646509189",
    copy: {
      en: {
        summary:
          "An embedded LSM-tree key-value store in C++20 with a write-ahead log and crash-recovery tests.",
        design:
          "Writes go to a CRC32C-checked WAL and a memtable, which is flushed to immutable SSTables with index blocks and Bloom filters. Tiered compaction merges tables, and an atomically replaced MANIFEST lists the live ones. Recovery replays the valid log prefix. Tests truncate the log at every byte, inject a crash after each of 872 file operations and SIGKILL a writer process.",
        limits:
          "It is a learning-grade engine with no block cache, synchronous flush and compaction, and no lock file. On-disk format version 1 is not stable. CI benchmarks ran on a shared 4-vCPU runner, and no comparison with other engines was performed.",
      },
      ru: {
        summary:
          "Встраиваемое хранилище ключ-значение на C++20 (LSM-дерево) с журналом WAL и тестами восстановления после сбоев.",
        design:
          "Записи попадают в WAL с проверкой CRC32C и в memtable, которая сбрасывается в неизменяемые SSTable с индексом и Bloom-фильтрами. Tiered-компактация сливает таблицы, а атомарно заменяемый MANIFEST перечисляет актуальные. Восстановление проигрывает корректный префикс журнала. Тесты обрезают журнал по каждому байту, имитируют сбой после каждой из 872 файловых операций и убивают процесс записи через SIGKILL.",
        limits:
          "Это учебный движок: нет блочного кэша, сброс и компактация выполняются синхронно, нет lock-файла. Формат на диске версии 1 не стабилен. Бенчмарки CI запускались на общем раннере с 4 vCPU, сравнение с другими движками не проводилось.",
      },
    },
  },
  {
    repo: "ragemp-rp-server",
    title: "RAGE MP Roleplay Ecosystem",
    source: "/blob/a5b69b9253e0cd9fb19a6c48bc41d3f8745a964a/README.md#архитектура",
    ci: "46733695515",
    ecosystem: {
      en: {
        permissions:
          "The admin panel verifies the JWT and reads the current admin level from MariaDB on every protected request. Level 1 can view records and use kick or jail, level 2 can ban, and level 3 can grant money. Kick, ban, and jail also enforce the hierarchy between admins. Ticket moderation in Discord requires a separate Discord role.",
        messaging:
          "The game sends reports and alerts to bridge.inbox. The bot sends replies and link confirmations to game.inbox. The panel uses that same queue for online moderation after its database transaction. A publisher confirm shows RabbitMQ accepted the command. The game validates the message shape and relies on RabbitMQ to control who can publish.",
        audit:
          "The admin panel shows executed actions from admin_audit and reconciles balances against money_transactions. The game logs broker disconnections and sends invalid messages to dead-letters. Committed sanctions and audit rows survive a broker outage in MariaDB. Applying a sanction to an active session depends on delivery of a separate command.",
      },
      ru: {
        permissions:
          "Панель проверяет JWT и читает актуальный уровень администратора из MariaDB на каждом защищённом запросе. Уровень 1 даёт просмотр, кик и тюрьму, уровень 2 — бан, уровень 3 — начисление денег. Кик, бан и тюрьма также проверяют иерархию администраторов. Для модерации тикетов нужна отдельная роль Discord.",
        messaging:
          "Игра отправляет репорты и алерты в bridge.inbox. Бот отправляет ответы и подтверждения привязки в game.inbox. Панель пишет туда же онлайн-команды после транзакции. Publisher confirm означает приём команды RabbitMQ. Игра проверяет форму сообщения и опирается на права издателей в RabbitMQ.",
        audit:
          "Панель показывает выполненные действия из admin_audit и сверяет балансы с money_transactions. Игра пишет разрывы связи с брокером в лог и отклоняет невалидные сообщения в dead-letters. При сбое брокера сохранённые санкции и аудит остаются в MariaDB. Применение санкции в активной сессии требует доставки отдельной команды.",
      },
    },
    measurement: {
      url: "https://github.com/ChevvyOkK/rp-loadtest/actions/runs/46727528981",
      copy: {
        en: "In one GitHub Actions run with 50 virtual players, p95 gameplay latency fell from 190 ms to 4.8 ms when bcrypt moved from the main thread to two workers at the same cost factor. The scenarios used a 5-second ramp-up and 20 seconds of steady load. The harness called backend services with MariaDB, Redis, and RabbitMQ and checked that transfers balanced and inventory quantities were conserved. These figures describe that benchmark run.",
        ru: "В одном прогоне GitHub Actions с 50 виртуальными игроками p95 игровых операций снизился со 190 до 4,8 мс после переноса bcrypt из основного потока в два воркера при том же числе раундов. Сценарий включал 5 секунд разгона и 20 секунд нагрузки. Стенд вызывал сервисы с MariaDB, Redis и RabbitMQ и проверял баланс переводов и сохранность предметов. Цифры относятся к этому прогону.",
      },
    },
    copy: {
      en: {
        summary: "A TypeScript game backend with transactional economy and inventory operations.",
        design:
          "A transfer locks the two character rows in ID order, then commits the debit, credit, and ledger entries together. Inventory locks the owners in the same order, including when a destination slot is empty. The game server owns online sessions. The admin panel writes sanctions, grants, and audit records to the shared MariaDB database.",
        limits:
          "The linked CI run covers backend checks and service integration. Running the game client and validating the embedded Node.js runtime require a RAGE MP installation. The separate load-test repository documents its own measurement setup.",
      },
      ru: {
        summary: "Игровой сервер на TypeScript с транзакциями для экономики и инвентаря.",
        design:
          "Перевод блокирует строки обоих персонажей по порядку ID, затем фиксирует списание, зачисление и записи журнала одной транзакцией. Инвентарь блокирует владельцев в том же порядке, даже если целевой слот пуст. Игровому серверу принадлежат активные сессии. Веб-панель пишет санкции, начисления и аудит в общую MariaDB.",
        limits:
          "Приведённый прогон CI покрывает проверки бэкенда и интеграцию сервисов. Для запуска игрового клиента и проверки встроенного Node.js нужна установка RAGE MP. Условия нагрузочного теста описаны в отдельном репозитории.",
      },
    },
  },
];

export const caseLabels = {
  en: {
    open: "Case study",
    catalog: "All projects",
    design: "Design",
    limits: "Scope",
    source: "Technical documentation",
    ci: "CI run",
    measurement: "Load test",
    ecosystem: "Service boundaries",
    permissions: "Permissions",
    messaging: "RabbitMQ delivery",
    audit: "Audit and failure handling",
    panel: "Admin panel",
    bridge: "Discord bridge",
    reproduction: "Reproduced on Windows",
    reproductionContext:
      "The original load-test commit was run again on Windows with Node.js 20.20.2 and the same scenario. Both runs completed with zero errors and passed all 11 invariants.",
    reproductionData: "Windows benchmark data (JSON)",
    inline: "Main thread",
    workers: "Two workers",
    milliseconds: "ms",
  },
  ru: {
    open: "Разбор",
    catalog: "Все проекты",
    design: "Архитектура",
    limits: "Границы решения",
    source: "Техническая документация",
    ci: "Прогон CI",
    measurement: "Нагрузочный тест",
    ecosystem: "Границы сервисов",
    permissions: "Права доступа",
    messaging: "Доставка через RabbitMQ",
    audit: "Аудит и сбои",
    panel: "Админ-панель",
    bridge: "Discord-бот",
    reproduction: "Повторный замер на Windows",
    reproductionContext:
      "Тот же сценарий запущен на Windows с Node.js 20.20.2 и исходным коммитом стенда. Оба прогона завершились без ошибок и выполнили все 11 инвариантов.",
    reproductionData: "Данные замера Windows (JSON)",
    inline: "Основной поток",
    workers: "Два воркера",
    milliseconds: "мс",
  },
} satisfies Localized<Record<string, string>>;

export function getProjectCase(repo: string) {
  return projectCases.find((item) => item.repo === repo);
}

export function casePath(repo: string) {
  return `/projects/${repo}`;
}
