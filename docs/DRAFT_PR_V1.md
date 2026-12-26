# Draft PR: `feat/portal-v1` → `main`

## Что сделано
Полная сборка русскоязычного портала-энциклопедии **Infinite Lagrange (Star Hunter)** на **Next.js 15 App Router + TypeScript + Tailwind CSS** (SSG, 131 статическая страница).

### 1. Стек и архитектура
- Next.js 15.5 (`App Router`, `trailingSlash: true`, `poweredByHeader: false`), React 18, TypeScript (`strict: true`), Tailwind CSS 3.4, Zod, Lucide React.
- Вынесена строгая схема данных (`src/lib/schema.ts`), 3-уровневый реестр источников (`src/data/sources.ts`), 4 статуса достоверности (`official`, `community_tested`, `needs_verification`, `outdated`), флаги конфликтов и история изменений (`StatRevision`).
- Старый Vite SPA полностью сохранён на ветке **`archive/vite-spa`** (`c8fe868`); ветка **`main` не изменялась**.

### 2. База данных (с проверкой целостности)
- **74 уникальных корабля** (удалены 3 дубликата из старой миграции: `eternal-storm`, `thunderbolt-star`, `ruby-railgun`).
  - `Taurus` (Assault/Pulse): исправлено **`CP: 8 → 11`** по официальному патчноуту `2024-06-25`, сохранена история ревизии и помечено расхождение со старой Wiki.
  - `Jaeger` и `XT-20`: выставлен статус `needs_verification` с открытым конфликтом источников.
  - `FSV830`, `Ediacaran`, `Warspite`: честные `null` (отображаются как `Н/Д`) вместо выдуманных характеристик.
- **14 модулей и ядерных частей** (8 категорий), **6 фракций**, **10 механик**, **14 гайдов**, **5 готовых сборок флота**, **28 терминов глоссария**, **3 фазы чек-листа**, **11 обновлений 2023–2026** (с автоматической привязкой затронутых кораблей и механик).

### 3. Реализованные разделы и инструменты
- Главная (`/`), Каталог кораблей (`/ships/`, 10 страниц классов `/ships/class/[classSlug]/`, 74 entity-страницы `/ships/[slug]/`).
- **Конструктор флота (`/tools/builder/`)** — лимит CP 200/300/400/500, готовые шаблоны, экспорт текста, автоматический разбор слабых мест на русском (фронт, ПВО, ремонт, скорость, предупреждения о `Н/Д` и конфликтах).
- **Сравнение кораблей (`/tools/compare/`)**, **Калькулятор брони и TP (`/tools/tp-calc/`)**, **Поиск контрмер (`/tools/counters/`)**.
- **Чертежи и Apex (`/blueprints/`)**, **Модули (`/modules/`)**, **Флот и тактика (`/fleet/`)**, **Механики (`/mechanics/[slug]/`)**, **Гайды (`/guides/[slug]/`)**, **Фракции (`/factions/`)**, **Обновления (`/updates/`)**, **Чек-лист (`/checklist/`)**, **Глоссарий (`/glossary/`)**, **Поиск (`/search/` + `Ctrl+K`)**, **Правовая информация (`/disclaimer/`)**.
- **Панель аудита данных (`/admin/`, `noindex, nofollow`)** — очередь проверок, экспорт CSV/JSON, валидация черновика JSON без автопубликации.

### 4. SEO и метаданные
- Уникальные `<title>`, `<meta name="description">`, `canonical`, Open Graph, `BreadcrumbList` / `TechArticle` JSON-LD.
- Автогенерируемые `/sitemap.xml` и `/robots.txt` (с `Disallow: /admin/`).
- Подготовлены хуки для GSC, Яндекс Вебмастер, GA4 и Яндекс Метрики (активируются через переменные окружения).

## Проверки
- `npm run validate`: **PASS** (74 корабля, 14 гайдов, 28 терминов; `Taurus=11 CP`, честные `null` для `FSV830`/`Ediacaran`/`Warspite`).
- `npm run typecheck`: **0 ошибок**.
- `npm run build`: **131/131 SSG страниц**, `103 kB` shared First Load JS.
- Smoke-тест живого сервера (`0.0.0.0:3000`): **25/25 маршрутов HTTP `200`**, `/admin/` имеет `noindex`, `/ships/taurus-pulse/` отображает `11`, `/sitemap.xml` включает entity-страницы.

## Ограничения и следующий шаг
- В песочнице нет учётных данных GitHub и коннектор GitHub недоступен — ветка готова локально для пуша в удалённый репозиторий и создания Draft PR вручную.
- Для деплоя (Vercel / Netlify / Cloudflare) рекомендуется обновить `.github/workflows/deploy.yml` под Next.js static export или подключить репозиторий напрямую к Vercel, а также выставить `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_YANDEX_METRIKA_ID`.
- В следующих итерациях: расширение карточек до 150–195 кораблей из проверенных скриншотов клиента игры (включая модули и Apex 0–20), подключение Supabase/Postgres для полноценной CMS.
