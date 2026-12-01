# Портфолио: Павел Довнар, backend-разработчик

Одностраничный сайт на русском и английском. Сверху сцена three.js: игровой сервер, RabbitMQ, Discord и MariaDB, между которыми летят пакеты, а камера пролетает по ним при скролле. Ниже проекты, подход к коду, стек и контакты.

Живой сайт: https://portfolio-site-tau-three-91.vercel.app

## Стек

Next.js 16 (App Router, статическая генерация), React 19, TypeScript, Tailwind CSS 4, three.js через `@react-three/fiber` и `@react-three/drei`, framer-motion для появления блоков. Шрифты: JetBrains Mono и IBM Plex Sans.

## 3D-сцена

- Полностью процедурная: башни города, стойки серверов, дуги и пакеты строятся в коде. Моделей, текстур и чужих ассетов нет.
- Прогресс скролла (`useScroll`) ведёт камеру по сплайну. Активный узел подсвечивается, пакеты рядом с ним летят быстрее.
- Canvas грузится динамически (`ssr: false`), DPR ограничен, рендер ставится на паузу, когда блок вне экрана или вкладка скрыта.
- `prefers-reduced-motion` и отсутствие WebGL: вместо сцены статичная SVG-схема. На телефонах и слабых CPU сцена легче (меньше башен и пакетов, DPR 1, без сглаживания).

## Разработка

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test
npm run build
npm run test:e2e     # Playwright, ставит свой dev-сервер
```

Контент лежит в `content/site.ts` (ru и en одной структурой), контакты в `lib/contact.ts`.
