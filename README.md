# LAGRANGE BASE — Энциклопедия и конструктор флота Infinite Lagrange

Русскоязычный портал-энциклопедия по **Infinite Lagrange (Star Hunter)** на **Next.js 15 App Router + TypeScript + Tailwind CSS** (131 статическая SSG-страница).

## Основные разделы и инструменты
- **База кораблей (`/ships/`)** — 72 уникальных корабля и модификации со статусами достоверности (`official`, `community_tested`, `needs_verification`, `outdated`), сравнением типов `A / B / C`, историей изменений (`Taurus CP: 8 → 11` после `2024-06-25`), честными `Н/Д` для отсутствующих данных (`FSV830`, `Ediacaran`, `Warspite`) и 10 страницами классов.
- **Инструменты:** Конструктор флота (`/tools/builder/`), Сравнение кораблей (`/tools/compare/`), Калькулятор брони и TP (`/tools/tp-calc/`), Поиск контрмер (`/tools/counters/`).
- **Энциклопедия:** Модули и Core Parts (`/modules/`), Чертежи и Apex (`/blueprints/`), Готовые сборки (`/fleet/`), Механики (`/mechanics/`), Гайды (`/guides/`), Фракции (`/factions/`), Обновления 2023–2026 (`/updates/`), Чек-лист (`/checklist/`), Глоссарий (`/glossary/`), Глобальный поиск (`Ctrl+K` / `/search/`).
- **Панель аудита данных (`/admin/`, `noindex, nofollow`)** — очередь проверок, экспорт CSV/JSON и валидация черновиков JSON.
- **SEO:** уникальные `title`, `description`, `canonical`, Open Graph, `BreadcrumbList` / `TechArticle` JSON-LD, `/sitemap.xml`, `/robots.txt`, хуки под GSC, Яндекс Вебмастер, GA4 и Яндекс Метрику.

## Локальные команды
```bash
npm install
npm run validate    # проверка целостности базы данных
npm run typecheck   # TypeScript (tsc --noEmit)
npm run dev         # локальный сервер на 0.0.0.0:3000
npm run build       # продакшн-сборка Next.js
```

## Публикация на GitHub Pages
Workflow `.github/workflows/deploy.yml` уже настроен на статический экспорт Next.js 15 (`output: 'export'`, `out/` + `.nojekyll`, `basePath: /infinite-lagrange-encyclopedia`).

1. Откройте **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. После слияния ветки **`feat/portal-v1`** в **`main`** сайт автоматически соберётся и будет доступен по адресу:  
   `https://diksher.github.io/infinite-lagrange-encyclopedia/`

> Для кастомного домена или деплоя на Vercel / Cloudflare Pages оставьте `NEXT_PUBLIC_BASE_PATH` пустым и задайте `NEXT_PUBLIC_SITE_URL` равным вашему домену.
