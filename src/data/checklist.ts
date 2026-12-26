import type { ChecklistPhase } from '../types';

export const CHECKLIST_PHASES: ChecklistPhase[] = [
  {
    id: 'phase-opening',
    code: 'P-01',
    title: { ru: 'Первые 2 часа', en: 'First 2 Hours' },
    subtitle: {
      ru: 'Быстрый старт базы, первые шахтёры и миссии.',
      en: 'Base rush, first utility ships, and early missions.',
    },
    tasks: [
      {
        id: 'p1-missions',
        title: { ru: 'Пройти стартовую цепочку обучения', en: 'Finish the starter tutorial missions' },
        detail: {
          ru: 'Следуйте заданиям: они полностью оплачивают первые уровни базы.',
          en: 'Follow mission prompts — they fund your initial base upgrades.',
        },
        priority: 'critical',
        linkGuideId: 'first-2-hours',
      },
      {
        id: 'p1-base2',
        title: {
          ru: 'Подготовить базу к 2 уровню (Верфь 4 / Склад 4 / Порт 3)',
          en: 'Prep Base Lv.2 (Shipyard 4 / Warehouse 4 / Port 3)',
        },
        detail: {
          ru: 'Открывает вторую зону расширения примерно за 40 минут.',
          en: 'Unlocks Base Expansion Zone 2 efficiently.',
        },
        priority: 'critical',
      },
      {
        id: 'p1-utility-dock',
        title: {
          ru: 'Построить док служебных кораблей 1 ур. и 2 шахтёра',
          en: 'Build Utility Dockyard Lv.1 and rush 2 miners',
        },
        detail: {
          ru: 'Сразу поставьте добывать металл и пыль рядом с базой.',
          en: 'Immediately assign them to nearby metal and dust deposits.',
        },
        priority: 'critical',
      },
      {
        id: 'p1-tp-miners',
        title: {
          ru: 'Вложить первые тех-очки шахтёров в скорость добычи',
          en: 'Spend first utility TP on Mining Speed',
        },
        detail: {
          ru: 'Приоритет для служебных кораблей: Скорость добычи → Варп → Трюм.',
          en: 'Utility TP order: Mining Speed → Warp Speed → Cargo Space.',
        },
        priority: 'recommended',
      },
      {
        id: 'p1-autoreturn',
        title: {
          ru: 'Отключить автовозврат при фарме ближайших каперов',
          en: 'Disable Auto-Return when farming nearby privateers',
        },
        detail: {
          ru: 'Экономит минуты полёта на каждом бое рядом с базой.',
          en: 'Saves travel downtime between consecutive NPC fights.',
        },
        priority: 'recommended',
      },
    ],
  },
  {
    id: 'phase-day1',
    code: 'P-02',
    title: { ru: 'До 3–4 уровня базы', en: 'Base Level 3–4' },
    subtitle: {
      ru: 'Укрепление экономики, фрегаты и первые эсминцы.',
      en: 'Economy scaling, scouting, and early destroyer roster.',
    },
    tasks: [
      {
        id: 'p2-port2',
        title: {
          ru: 'Прокачать Generic Port II до 5 уровня',
          en: 'Upgrade Generic Port II to Level 5',
        },
        detail: {
          ru: 'Ускорьте остатками инженерных префабов — это главное узкое место к 3 уровню.',
          en: 'Use leftover prefabs here — main bottleneck toward Base Lv.3.',
        },
        priority: 'critical',
      },
      {
        id: 'p2-recon',
        title: {
          ru: 'Открыть и построить пару FG300 Recon',
          en: 'Unlock and build a few FG300 Recon frigates',
        },
        detail: {
          ru: 'Нужны для быстрой разведки, варпа и торговых маршрутов.',
          en: 'Essential for scouting, warp beacons, and transport tasks.',
        },
        priority: 'recommended',
      },
      {
        id: 'p2-ac721-pair',
        title: {
          ru: 'Подключить AC721 Logistics к шахтёрам X8/X10',
          en: 'Pair AC721 Logistics with X8/X10 utility ships',
        },
        detail: {
          ru: 'Увеличивает вместимость трюма добывающего флота (18 000 базы).',
          en: 'Boosts mining fleet haul capacity significantly (+18,000 base cargo).',
        },
        priority: 'recommended',
      },
      {
        id: 'p2-150box',
        title: {
          ru: 'Покупать скидочные техфайлы за 150 Проксима',
          en: 'Grab discounted 150 Proxima Tech Files',
        },
        detail: {
          ru: 'Не сливайте Проксима на мелкие ускорения постройки.',
          en: 'Save Proxima from impatient speedups for long-term blueprints.',
        },
        priority: 'critical',
        linkGuideId: 'f2p-economy',
      },
    ],
  },
  {
    id: 'phase-week1',
    code: 'P-03',
    title: { ru: 'Первая неделя и дальше', en: 'First Week & Beyond' },
    subtitle: {
      ru: 'Крейсеры, союз и подготовка к финалу первого сезона.',
      en: 'Cruisers, squad play, and Phase I milestones.',
    },
    tasks: [
      {
        id: 'p3-cas066',
        title: {
          ru: 'Выполнить условия и забрать крейсер CAS066',
          en: 'Unlock the guaranteed CAS066 Generic Cruiser',
        },
        detail: {
          ru: 'Нужен Cruiser Dockyard 1 ур. и исследование KCCPV2.0 — лучший бесплатный танк старта.',
          en: 'Requires Cruiser Dockyard Lv.1 + KCCPV2.0 research — top starter cruiser.',
        },
        priority: 'critical',
        linkGuideId: 'combat-basics',
      },
      {
        id: 'p3-squad',
        title: {
          ru: 'Вступить в активный союз / сквад',
          en: 'Join an active squad / alliance',
        },
        detail: {
          ru: 'Даёт защиту, совместные осады городов и ответы на живые вопросы.',
          en: 'Unlocks protection, city sieges, and veteran mentorship.',
        },
        priority: 'recommended',
      },
      {
        id: 'p3-st59',
        title: {
          ru: 'Дойти до 50 уровня Partnership Agreement и забрать ST59',
          en: 'Hit Partnership Agreement Lv.50 to claim ST59',
        },
        detail: {
          ru: 'Обязательно до закрытия стартового сервера Dawn — потом этот бесплатный чертёж недоступен!',
          en: 'Must be claimed before Phase I ends — this free ST59 is Beginner System exclusive!',
        },
        priority: 'critical',
      },
      {
        id: 'p3-reset-check',
        title: {
          ru: 'При необходимости перенести TP в конце сезона',
          en: 'Check if you need the 1x seasonal TP Restoration',
        },
        detail: {
          ru: 'Доступно 1 раз за сезон в магазине Dawn Point за 500 Проксима.',
          en: 'Available once per season in the Dawn Point Store for 500 Proxima.',
        },
        priority: 'optional',
      },
    ],
  },
];
