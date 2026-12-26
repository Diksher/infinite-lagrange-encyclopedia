import type { Locale } from '../types';

export const UI_TEXT = {
  brandSub: {
    ru: 'База знаний для новичков',
    en: 'New Player Knowledge Base',
  },
  nav: {
    overview: { ru: 'Главная', en: 'Overview' },
    guides: { ru: 'Гайды', en: 'Guides' },
    ships: { ru: 'Корабли', en: 'Ships' },
    fleet: { ru: 'Флот', en: 'Fleet Builder' },
    checklist: { ru: 'Чек-лист', en: 'Checklist' },
    glossary: { ru: 'Глоссарий', en: 'Glossary' },
  },
  searchPlaceholder: {
    ru: 'Поиск по базе...',
    en: 'Search knowledge base...',
  },
  searchModalPlaceholder: {
    ru: 'Искать гайды, корабли, термины или задачи...',
    en: 'Search guides, ships, terms, or checklist tasks...',
  },
  searchEmpty: {
    ru: 'Ничего не найдено. Попробуйте другой запрос (например: FG300, броня, варп).',
    en: 'No matches found. Try another query (e.g. FG300, armor, warp).',
  },
  searchGroups: {
    guides: { ru: 'Гайды', en: 'Guides' },
    ships: { ru: 'Корабли', en: 'Ships' },
    glossary: { ru: 'Глоссарий', en: 'Glossary' },
    checklist: { ru: 'Чек-лист', en: 'Checklist' },
  },
  hero: {
    badge: {
      ru: 'КАРКАС БАЗЫ ЗНАНИЙ · v0.1 · RU / EN',
      en: 'KNOWLEDGE BASE SKELETON · v0.1 · RU / EN',
    },
    title: {
      ru: 'Понятный старт в Infinite Lagrange',
      en: 'Clear Start Guide for Infinite Lagrange',
    },
    subtitle: {
      ru: 'Структурированный каркас сайта с примерами гайдов, базовыми кораблями, сборщиком флота, чек-листом новичка и интерактивным глоссарием. Готов к наполнению вашими материалами.',
      en: 'A structured website skeleton featuring sample guides, starter ships, a fleet builder, beginner checklist, and interactive glossary. Ready for your own content.',
    },
    ctaStart: {
      ru: 'Открыть чек-лист старта',
      en: 'Open Starter Checklist',
    },
    ctaGuides: {
      ru: 'Смотреть примеры гайдов',
      en: 'Browse Sample Guides',
    },
    ctaFleet: {
      ru: 'Собрать флот',
      en: 'Build a Fleet',
    },
  },
  overview: {
    telemetryTitle: { ru: 'Статус каркаса базы', en: 'Knowledge Base Snapshot' },
    metrics: {
      guides: { ru: 'Примеров гайдов', en: 'Sample Guides' },
      ships: { ru: 'Карточек кораблей', en: 'Ship Cards' },
      terms: { ru: 'Терминов в словаре', en: 'Glossary Terms' },
      checklist: { ru: 'Ваш прогресс', en: 'Checklist Progress' },
    },
    roadmapTitle: { ru: 'Маршрут новичка', en: 'Beginner Roadmap' },
    roadmapSub: {
      ru: 'Навигация построена по шагам игрока — от первых минут в системе до осознанного флота.',
      en: 'Structured around the real player journey — from minute one to your first effective fleet.',
    },
    modulesTitle: { ru: 'Интерактивные модули', en: 'Interactive Modules' },
    skeletonNoteTitle: {
      ru: 'Как мы будем наполнять сайт',
      en: 'How Content Will Be Added',
    },
    skeletonNoteText: {
      ru: 'Сейчас в разделах размещены выверенные стартовые примеры и один готовый шаблон статьи. Присылайте свои тексты, заметки или правки — я буду сразу добавлять их в оба языка (RU/EN), обновлять карточки кораблей и расширять чек-листы.',
      en: 'Current sections contain verified starter examples and a ready-to-use article template. Send your notes, drafts, or corrections and they can be plugged right into both RU and EN datasets.',
    },
  },
  guides: {
    title: { ru: 'База гайдов', en: 'Guide Library' },
    subtitle: {
      ru: 'Нажимайте на подчёркнутые термины внутри статей — откроется мгновенная подсказка из глоссария.',
      en: 'Click any dashed term inside an article to see an instant glossary definition.',
    },
    allCategories: { ru: 'Все разделы', en: 'All Sections' },
    categories: {
      start: { ru: 'Старт', en: 'Starter' },
      economy: { ru: 'Экономика', en: 'Economy' },
      combat: { ru: 'Бой и флот', en: 'Combat' },
      systems: { ru: 'Сезоны', en: 'Seasons' },
      template: { ru: 'Шаблон', en: 'Template' },
    },
    levels: {
      beginner: { ru: 'Новичок', en: 'Beginner' },
      intermediate: { ru: 'Средний', en: 'Intermediate' },
      advanced: { ru: 'Продвинутый', en: 'Advanced' },
    },
    statuses: {
      sample: { ru: 'Пример', en: 'Sample' },
      verified: { ru: 'База', en: 'Core' },
      template: { ru: 'Шаблон автора', en: 'Author Template' },
    },
    minRead: { ru: 'мин чтения', en: 'min read' },
    updated: { ru: 'Обновлено', en: 'Updated' },
    toc: { ru: 'Содержание', en: 'Contents' },
    backToList: { ru: 'К списку гайдов', en: 'All Guides' },
    placeholderTag: {
      ru: 'Пример структуры — можно заменить вашим текстом',
      en: 'Sample structure — ready to replace with your text',
    },
  },
  ships: {
    title: { ru: 'Каталог кораблей (примеры)', en: 'Ship Catalog (Examples)' },
    subtitle: {
      ru: 'Подборка базовых кораблей из старта с проверенными характеристиками. Позже сюда добавится полный список чертежей.',
      en: 'Core starter ships with verified base stats. Ready to scale up to the full blueprint roster.',
    },
    filterClass: { ru: 'Класс', en: 'Class' },
    filterRow: { ru: 'Ряд', en: 'Row' },
    filterF2P: { ru: 'Только стартовые (гарант.)', en: 'Starter guaranteed only' },
    searchShip: { ru: 'Поиск по названию или коду...', en: 'Filter by name or code...' },
    all: { ru: 'Все', en: 'All' },
    classes: {
      utility: { ru: 'Служебный', en: 'Utility' },
      frigate: { ru: 'Фрегат', en: 'Frigate' },
      destroyer: { ru: 'Эсминец', en: 'Destroyer' },
      cruiser: { ru: 'Крейсер', en: 'Cruiser' },
      battlecruiser: { ru: 'Лин. крейсер', en: 'Battlecruiser' },
    },
    rows: {
      front: { ru: 'Передний', en: 'Front' },
      mid: { ru: 'Средний', en: 'Mid' },
      back: { ru: 'Задний', en: 'Back' },
      utility: { ru: 'Добыча', en: 'Mining' },
    },
    stats: {
      cp: { ru: 'Очки команд.', en: 'Command Pts' },
      hp: { ru: 'Прочность', en: 'HP' },
      armor: { ru: 'Броня', en: 'Armor' },
      shield: { ru: 'Энергощит', en: 'Energy Resist' },
      storage: { ru: 'Трюм', en: 'Storage' },
    },
    guaranteedBadge: { ru: 'Стартовый', en: 'Starter' },
    addToFleet: { ru: 'Во флот', en: 'Add to Fleet' },
    details: { ru: 'Подробнее', en: 'Inspect' },
    tpTitle: { ru: 'Куда вкладывать тех-очки (пример)', en: 'TP Priority (Example)' },
    pros: { ru: 'Плюсы', en: 'Strengths' },
    cons: { ru: 'Минусы', en: 'Limitations' },
    emptyShips: { ru: 'По выбранным фильтрам кораблей нет.', en: 'No ships match the selected filters.' },
  },
  fleet: {
    title: { ru: 'Сборщик флота', en: 'Fleet Builder' },
    subtitle: {
      ru: 'Прототип калькулятора очков командования (ОК) и распределения кораблей по рядам. Состав сохраняется автоматически.',
      en: 'Prototype Command Point (CP) and row-distribution planner. Your composition saves automatically.',
    },
    capLabel: { ru: 'Лимит очков командования', en: 'Command Point Cap' },
    usedLabel: { ru: 'Использовано', en: 'Used' },
    remainingLabel: { ru: 'Свободно', en: 'Remaining' },
    overCapWarning: {
      ru: 'Превышен лимит очков командования!',
      en: 'Command Point cap exceeded!',
    },
    rowDistribution: { ru: 'Распределение по рядам', en: 'Row Distribution' },
    fleetTotals: { ru: 'Сводка флота', en: 'Fleet Telemetry' },
    totalShips: { ru: 'Кораблей', en: 'Ships' },
    totalHp: { ru: 'Сумм. прочность', en: 'Total HP' },
    totalStorage: { ru: 'Общий трюм', en: 'Total Storage' },
    clearFleet: { ru: 'Очистить', en: 'Clear' },
    loadStarter: { ru: 'Стартовый шаблон', en: 'Load Starter' },
    emptyFleet: {
      ru: 'Флот пока пуст. Нажмите «+» у кораблей слева или загрузите стартовый шаблон.',
      en: 'Fleet is empty. Click “+” on ships to add them, or load the starter preset.',
    },
    availableShips: { ru: 'Доступные корабли', en: 'Available Hulls' },
    activeRoster: { ru: 'Текущий состав', en: 'Active Roster' },
  },
  checklist: {
    title: { ru: 'Интерактивный чек-лист новичка', en: 'Interactive Starter Checklist' },
    subtitle: {
      ru: 'Отмечайте выполненные шаги. Прогресс хранится локально прямо в вашем браузере — без регистрации.',
      en: 'Check off tasks as you progress. Saved locally in your browser — no account required.',
    },
    completed: { ru: 'Выполнено', en: 'Completed' },
    reset: { ru: 'Сбросить прогресс', en: 'Reset Progress' },
    openGuide: { ru: 'Открыть гайд', en: 'Open Guide' },
    priorities: {
      critical: { ru: 'Важно', en: 'Critical' },
      recommended: { ru: 'Совет', en: 'Recommended' },
      optional: { ru: 'По желанию', en: 'Optional' },
    },
  },
  glossary: {
    title: { ru: 'Словарь терминов (Глоссарий)', en: 'Terminology Glossary' },
    subtitle: {
      ru: 'Расшифровка механик и игрового сленга Infinite Lagrange. Эти же определения показываются при нажатии на термины в гайдах.',
      en: 'Definitions for Infinite Lagrange mechanics and slang. The same entries power inline tooltips across guides.',
    },
    searchPlaceholder: { ru: 'Найти термин или сокращение...', en: 'Search term or abbreviation...' },
    allCategories: { ru: 'Все категории', en: 'All Categories' },
    categories: {
      mechanics: { ru: 'Механики', en: 'Mechanics' },
      combat: { ru: 'Бой', en: 'Combat' },
      economy: { ru: 'Экономика', en: 'Economy' },
      ships: { ru: 'Корабли', en: 'Ships' },
      seasons: { ru: 'Сезоны', en: 'Seasons' },
    },
    empty: { ru: 'Термин не найден.', en: 'No matching terms.' },
  },
  footer: {
    note: {
      ru: 'Неофициальный фанатский каркас базы знаний по Infinite Lagrange. Не связан с NetEase Games.',
      en: 'Unofficial fan knowledge base skeleton for Infinite Lagrange. Not affiliated with NetEase Games.',
    },
    savedNotice: {
      ru: 'Прогресс чек-листа, флот и язык сохраняются в localStorage браузера.',
      en: 'Checklist progress, fleet, and language are saved in your browser localStorage.',
    },
  },
} as const;

export function t(entry: { ru: string; en: string }, locale: Locale): string {
  return entry[locale];
}
