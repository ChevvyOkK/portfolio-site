import type { Localized } from "@/lib/i18n";

export type LiveDemo = {
  id: string;
  name: string;
  href: string;
  /** File name without extension under /media: `<media>.mp4` and `<media>.jpg`. */
  media: string;
  copy: Localized<{ try: string; alt: string }>;
};

export const liveDemoCopy = {
  en: { title: "Try it live", open: "Open live demo", sub: "Runs in the browser, no install." },
  ru: {
    title: "Попробовать вживую",
    open: "Открыть демо",
    sub: "Работает в браузере, без установки.",
  },
} as const;

export const liveDemos: readonly LiveDemo[] = [
  {
    id: "swarm-arena-netcode",
    name: "SwarmArena Netcode",
    href: "https://chevvyokk.github.io/swarm-arena-netcode/",
    media: "swarm-netcode",
    copy: {
      en: {
        try: "Raise packet loss and latency, then switch client-side prediction off and on to see the difference. The server and client are the C++ sources compiled to WebAssembly.",
        alt: "Screen recording of the netcode demo: the player circle is steered with the mouse while packet loss is raised to 20% and prediction is toggled",
      },
      ru: {
        try: "Поднимите потери пакетов и задержку, затем выключите и включите предсказание на клиенте и сравните. Сервер и клиент — исходники на C++, собранные в WebAssembly.",
        alt: "Запись экрана демо сетевого кода: круг игрока ведут мышью, потери пакетов подняты до 20%, предсказание переключается",
      },
    },
  },
  {
    id: "glowshard",
    name: "Glowshard",
    href: "https://chevvyokk.github.io/glowshard/",
    media: "glowshard",
    copy: {
      en: {
        try: "Start a free run or the daily seed: move, shoot waves of enemies, pick upgrades. Keyboard and mouse, sound included.",
        alt: "Screen recording of Glowshard: a ship moves and shoots enemies on a dark neon arena",
      },
      ru: {
        try: "Запустите свободный забег или ежедневный сид: двигайтесь, стреляйте по волнам врагов, выбирайте апгрейды. Клавиатура и мышь, со звуком.",
        alt: "Запись экрана Glowshard: корабль движется и стреляет по врагам на тёмной неоновой арене",
      },
    },
  },
  {
    id: "evosim",
    name: "EvoSim",
    href: "https://evosim-chevvy-okda.vercel.app",
    media: "evosim",
    copy: {
      en: {
        try: "Watch neural-network creatures evolve; click one to inspect its genome and brain. Rust compiled to WebAssembly.",
        alt: "Screen recording of EvoSim: coloured triangle creatures move across a dark field and collect food",
      },
      ru: {
        try: "Наблюдайте, как эволюционируют существа с нейросетью; клик по существу покажет его геном и мозг. Rust, собранный в WebAssembly.",
        alt: "Запись экрана EvoSim: цветные треугольные существа перемещаются по тёмному полю и собирают еду",
      },
    },
  },
  {
    id: "backend-dojo",
    name: "Backend Dojo",
    href: "https://chevvyokk.github.io/backend-dojo/",
    media: "backend-dojo",
    copy: {
      en: {
        try: "An interactive trainer built on the engineering of these projects: step two concurrent transfers until they deadlock, break a webhook pipeline, step a bytecode VM, crash an LSM store. Interface in Russian.",
        alt: "Screen recording of Backend Dojo: two concurrent bank transfers are stepped one statement at a time with lock and invariant checks",
      },
      ru: {
        try: "Интерактивный тренажёр по инженерии этих проектов: прогоните два параллельных перевода до дедлока, сломайте доставку webhooks, пройдите байткод-VM по шагам, уроните LSM-хранилище.",
        alt: "Запись экрана Backend Dojo: два параллельных банковских перевода выполняются по одной инструкции с проверкой блокировок и инвариантов",
      },
    },
  },
];
