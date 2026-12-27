# Участие в проекте

Спасибо за желание улучшить русскоязычную энциклопедию Infinite Lagrange / Star Hunter.

## Требования и запуск

- Node.js 22 или новее.
- npm (версия из поставки Node.js).

```bash
npm ci
npm run dev
```

## Проверки перед Pull Request

Запустите из корня репозитория:

```bash
npm audit --audit-level=moderate
npm run validate
npm run test:validate
npm run typecheck
npm run lint
npm run build:catalog
git diff --exit-code -- src/data/ships.json src/data/unreleased-ships.json
npm run build:search
git diff --exit-code -- public/search-index.json
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/infinite-lagrange-encyclopedia NEXT_PUBLIC_SITE_URL=https://diksher.github.io/infinite-lagrange-encyclopedia npm run build
```

Если каталог или поисковый индекс изменились после сборки, не коммитьте их вслепую. Разберитесь, почему исходные данные и сгенерированные файлы расходятся.

## Правила данных и детерминизма

- Не редактируйте `src/data/ships.json` и `src/data/unreleased-ships.json` вручную.
- Изменения каталога вносите через исходные слои `data-pipeline/` и скрипт `scripts/build-ship-catalog.mjs`.
- `npm run build:catalog` должен быть детерминированным: одинаковые входные данные должны давать идентичный результат.
- `npm run build:search` должен детерминированно обновлять `public/search-index.json`.
- Не придумывайте отсутствующие характеристики. Для спорных данных указывайте источник и степень уверенности.
- Не удаляйте архивные ветки без отдельной проверки.

## Формат Pull Request

1. Создайте отдельную ветку `feat/*`, `fix/*` или `chore/*`.
2. Делайте небольшие тематические изменения.
3. В описании PR укажите проблему, решение, затронутые области и выполненные проверки.
4. Для изменений данных перечислите источники и объясните расхождения.
5. Не включайте секреты, токены или персональные данные.
6. Дождитесь обязательных проверок CI и проверьте публикацию GitHub Pages после слияния.

Все изменения в `main` выполняются через Pull Request.
