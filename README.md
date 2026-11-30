# portfolio-site

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)

**Демо:** https://portfolio-site-tau-three-91.vercel.app

Двуязычное (RU / EN) портфолио на Next.js 16 (App Router), TypeScript и Tailwind CSS 4.
Все страницы генерируются статически, в рантайме нет ни одного запроса к API или базе.

## Запуск

```bash
npm install
npm run dev     # http://localhost:3000 → редирект на /ru или /en
```

Полезные команды: `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`
(Vitest), `npm run test:e2e` (Playwright), `npm run format`.

Единственная переменная окружения — `NEXT_PUBLIC_SITE_URL` (см. `.env.example`):
абсолютный адрес сайта для метаданных, Open Graph, `sitemap.xml` и `robots.txt`.

## Языки

Локаль — часть маршрута: `/ru/...` и `/en/...`. Обе версии рендерятся одними и теми же
компонентами, тексты приходят из словарей.

- `proxy.ts` — запрос без префикса локали (`/`, `/projects`, старые ссылки) редиректится
  на язык из заголовка `Accept-Language`, по умолчанию русский.
- `lib/i18n.ts` — список локалей, `localePath`, `switchLocalePath`, множественные формы
  (`pluralize`) и подстановка `{placeholder}` (`format`).
- `content/i18n/ru.ts` — словарь интерфейса и **источник типа** `Dictionary`;
  `content/i18n/en.ts` типизирован по нему, поэтому пропущенный или лишний ключ в
  английской версии — ошибка сборки, а не пустое место на странице.
- Словарь интерфейса уезжает на клиент через `LocaleProvider`; длинные тексты страниц
  (`content/projects.*.ts`, `content/about.ts`) остаются на сервере.

## Контент

| Файл                                                | Что внутри                                                                |
| --------------------------------------------------- | ------------------------------------------------------------------------- |
| `content/projects.ts`                               | языконезависимая часть проекта: slug, тип, стек, ссылки, файлы скриншотов |
| `content/projects.ru.ts` / `content/projects.en.ts` | тексты проектов по slug'ам                                                |
| `content/about.ts`                                  | профиль (`PROFILE`) и тексты страницы «Обо мне» на обоих языках           |
| `content/skills.ts`                                 | технологии и проекты, в которых они применялись                           |
| `content/i18n/`                                     | строки интерфейса                                                         |

**Добавить проект:** одна запись в `PROJECT_BASE` и по одному блоку текста в каждый
`projects.*.ts`. Карточка, фильтр, страница проекта и `sitemap.xml` подхватят её сами —
TypeScript не даст забыть перевод.

В текстах проектов можно писать `` `идентификаторы` `` в обратных кавычках: компонент
`RichText` превращает их в инлайн-код.

## Тесты

- `tests/unit` — Vitest + Testing Library: словари, i18n-хелперы, полнота контента на
  обоих языках, поведение переключателей.
- `tests/e2e` — Playwright: навигация, фильтр проектов, тема, перспектива, переключение
  языка и редирект по `Accept-Language`.

## Деплой

Vercel. Проект собирается статически (35 страниц: 4 общие + 10 проектов × 2 языка,
плюс OG-картинки, `robots.txt` и `sitemap.xml` с `hreflang`).
