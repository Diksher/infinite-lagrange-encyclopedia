import type { Locale } from '../types';

export const UI_TEXT = {
  brandSub: {
    ru: 'База знаний · Русская локализация (Star Hunter)',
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
    ru: 'Ничего не найдено. Попробуйте другой запрос (например: ST59, броня, платформа).',
    en: 'No matches found. Try another query (e.g. ST59, armor, platform).',
  },
  searchGroups: {
    guides: { ru: 'Гайды', en: 'Guides' },
    ships: { ru: 'Корабли', en: 'Ships' },
    glossary: { ru: 'Глоссарий', en: 'Glossary' },
    checklist: { ru: 'Чек-лист', en: 'Checklist' },
  },
  hero: {
    badge: {
      ru: 'АКТУАЛЬНАЯ БАЗА 2025–2026 · RU / EN',
      en: 'UPDATED 2025–2026 KB · RU / EN',
    },
    title: {
      ru: 'Понятный старт в Infinite Lagrange',
      en: 'Clear Start Guide for Infinite Lagrange',
    },
    subtitle: {
      ru: 'Переведённая и проверенная по официальным патчам и Wiki база знаний: гайды, соглашения, оборудование, платформы добычи, корабли, сборщик флота и глоссарий.',
      en: 'Translated and verified against current patch notes & Wiki: starter guides, agreements, strategic equipment, mining platforms, ships, fleet builder, and glossary.',
    },
    ctaStart: {
      ru: 'Открыть чек-лист старта',
      en: 'Open Starter Checklist',
    },
    ctaGuides: {
      ru: 'Читать гайды',
      en: 'Browse Guides',
    },
    ctaFleet: {
      ru: 'Собрать флот',
      en: 'Build a Fleet',
    },
  },
  overview: {
    telemetryTitle: { ru: 'Сводка базы знаний', en: 'Knowledge Base Snapshot' },
    metrics: {
      guides: { ru: 'Актуальных гайдов', en: 'Verified Guides' },
      ships: { ru: 'Карточек кораблей', en: 'Ship Cards' },
      terms: { ru: 'Терминов в словаре', en: 'Glossary Terms' },
      checklist: { ru: 'Ваш прогресс', en: 'Checklist Progress' },
    },
    roadmapTitle: { ru: 'Маршрут новичка', en: 'Beginner Roadmap' },
    roadmapSub: {
      ru: 'Навигация построена по шагам игрока — от первых минут в системе до осознанного флота и перехода в хаб.',
      en: 'Structured around the real player journey — from minute one to your first fleet and entering the hub.',
    },
    modulesTitle: { ru: 'Интерактивные модули', en: 'Interactive Modules' },
    skeletonNoteTitle: {
      ru: 'Источники и актуальность данных (Волна 4)',
      en: 'Sources & Update Status (Wave 4)',
    },
    skeletonNoteText: {
      ru: 'Сайт ориентирован на русскую локализацию игры (Star Hunter — Infinite Lagrange), а данные собираются и проверяются по актуальным мировым источникам и патчам 2025–2026 (удаление Research Agreement 11.06.2025, обновление Enhancement UI 25.03.2025, переименование соглашений 02.01.2025, дипломатия Interlocutor 16.04.2025, правки базы 30.09.2025). Сейчас загружено 56 кораблей и авиации, 13 гайдов и 27 терминов.',
      en: 'Focused on the Russian localization terminology (Star Hunter — Infinite Lagrange) using verified global sources and 2025–2026 patch notes (RA retirement 2025-06-11, Enhancement UI 2025-03-25, Identity renaming 2025-01-02, Interlocutor transfer patch 2025-04-16, base construction patch 2025-09-30). Currently loaded: 56 ships & aircraft, 13 guides, and 27 terms.',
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
      systems: { ru: 'Сезоны и соглашения', en: 'Seasons & Agreements' },
      equipment: { ru: 'Оборудование', en: 'Equipment' },
      template: { ru: 'Шаблон', en: 'Template' },
    },
    levels: {
      beginner: { ru: 'Новичок', en: 'Beginner' },
      intermediate: { ru: 'Средний', en: 'Intermediate' },
      advanced: { ru: 'Продвинутый', en: 'Advanced' },
    },
    statuses: {
      sample: { ru: 'Пример', en: 'Sample' },
      verified: { ru: 'Проверено (Wiki)', en: 'Verified (Wiki)' },
      template: { ru: 'Шаблон автора', en: 'Author Template' },
    },
    minRead: { ru: 'мин чтения', en: 'min read' },
    updated: { ru: 'Проверено', en: 'Verified' },
    toc: { ru: 'Содержание', en: 'Contents' },
    sourcesTitle: { ru: 'Источники (Wiki / патчи)', en: 'Sources (Wiki / patches)' },
    backToList: { ru: 'К списку гайдов', en: 'All Guides' },
    placeholderTag: {
      ru: 'Перевод и адаптация с открытых источников',
      en: 'Translated & adapted from community Wiki sources',
    },
  },
  ships: {
    title: { ru: 'Каталог кораблей', en: 'Ship Catalog' },
    subtitle: {
      ru: 'Проверенные характеристики кораблей и авиации (утилити, истребители, корветы, фрегаты, эсминцы, крейсеры, БК и авианосцы).',
      en: 'Verified stats across ships and aircraft (utility, fighters, corvettes, frigates, destroyers, cruisers, battlecruisers, and carriers).',
    },
    filterClass: { ru: 'Класс', en: 'Class' },
    filterRow: { ru: 'Ряд', en: 'Row' },
    filterF2P: { ru: 'Только стартовые (гарант.)', en: 'Starter guaranteed only' },
    searchShip: { ru: 'Поиск по названию или коду...', en: 'Filter by name or code...' },
    all: { ru: 'Все', en: 'All' },
    classes: {
      utility: { ru: 'Служебный', en: 'Utility' },
      fighter: { ru: 'Истребитель', en: 'Fighter' },
      corvette: { ru: 'Корвет', en: 'Corvette' },
      frigate: { ru: 'Фрегат', en: 'Frigate' },
      destroyer: { ru: 'Эсминец', en: 'Destroyer' },
      cruiser: { ru: 'Крейсер', en: 'Cruiser' },
      battlecruiser: { ru: 'Лин. крейсер', en: 'Battlecruiser' },
      carrier: { ru: 'Авианосец', en: 'Carrier' },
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
      speed: { ru: 'Круиз / Варп', en: 'Cruise / Warp' },
    },
    guaranteedBadge: { ru: 'Стартовый', en: 'Starter' },
    addToFleet: { ru: 'Во флот', en: 'Add to Fleet' },
    details: { ru: 'Подробнее', en: 'Inspect' },
    tpTitle: { ru: 'Приоритет тех-очков', en: 'TP Upgrade Priority' },
    pros: { ru: 'Плюсы', en: 'Strengths' },
    cons: { ru: 'Минусы', en: 'Limitations' },
    emptyShips: { ru: 'По выбранным фильтрам кораблей нет.', en: 'No ships match the selected filters.' },
  },
  fleet: {
    title: { ru: 'Сборщик флота', en: 'Fleet Builder' },
    subtitle: {
      ru: 'Калькулятор очков командования (ОК) и распределения кораблей по рядам. Состав сохраняется автоматически.',
      en: 'Command Point (CP) and row-distribution planner. Your composition saves automatically.',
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
      ru: 'Неофициальная фанатская база знаний по Infinite Lagrange (данные переведены с открытых источников Wiki). Не связана с NetEase Games.',
      en: 'Unofficial fan knowledge base for Infinite Lagrange (adapted from public Wiki sources). Not affiliated with NetEase Games.',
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
