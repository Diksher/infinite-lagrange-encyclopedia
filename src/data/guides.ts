import type { GuideArticle } from '../types';

export const GUIDES: GuideArticle[] = [
  {
    id: 'first-2-hours',
    code: 'G-01',
    category: 'start',
    level: 'beginner',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Первые 2 часа в системе: быстрый старт',
      en: 'First 2 Hours in a System: Fast Start',
    },
    summary: {
      ru: 'Оптимальный порядок апгрейдов базы до 2–3 уровня, запуск шахтёров, отключение автовозврата и важные патчи.',
      en: 'Optimal base upgrade rush toward Lv.2–3, miner setup, auto-return tip, and recent QoL patches.',
    },
    tags: ['start', 'base', 'mining', 'privateers'],
    sources: [
      {
        label: 'Early game strategy — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Early_game_strategy',
      },
      {
        label: 'Official Patch Notes',
        url: 'https://www.infinitelagrange.com/news/en/',
      },
    ],
    sections: [
      {
        id: 'base-rush',
        heading: {
          ru: '1. Приоритеты первых уровней базы',
          en: '1. First Base Upgrade Priorities',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'На старте ресурсы почти полностью идут из сюжетных миссий, поэтому не тратьте их на лишние постройки — ускоряйте ключевые условия расширения. Как только появятся первые [[utility|служебные корабли]], сразу ставьте их на ближайшие астероиды.',
              en: 'Early resources come mainly from starter missions, so avoid distractions and rush base expansion requirements. Deploy your first [[utility|utility ships]] on nearby nodes right away.',
            },
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                ru: 'Для 2 уровня базы: Capital Shipyard I (4 ур.), Warehouse I (4 ур.), Generic Port I (3 ур.) — открывает 2-ю зону примерно за 40 минут.',
                en: 'For Base Lv.2: Capital Shipyard I (Lv.4), Warehouse I (Lv.4), Generic Port I (Lv.3) — unlocks Zone 2 in ~40 minutes.',
              },
              {
                ru: 'Постройте док служебных кораблей 1 уровня (выше 1 ур. на старте не нужно) и сразу выведите 2 шахтёра X8 (1 на пыль, 1 на металл).',
                en: 'Build Utility Ship Dockyard Lv.1 (no need to push past Lv.1 early) and place 2 X8 miners (1 dust, 1 metal).',
              },
              {
                ru: 'Приоритет ресурсов: Металл → Пыль → Кристалл → Дейтерий. Тех-очки шахтёров: Скорость добычи → Варп → Трюм.',
                en: 'Resource priority: Metal → Dust → Crystal → Deuterium. Utility TP: Mining Speed → Warp → Cargo Space.',
              },
              {
                ru: 'Для 3 уровня базы: ускорьте Generic Port II с 1 до 5 уровня остатками инженерных префабов.',
                en: 'For Base Lv.3: rush Generic Port II (Lv.1→5) with leftover engineering prefabs.',
              },
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: { ru: 'Актуальные QoL-улучшения (2024–2026)', en: 'QoL Updates You Should Know' },
            text: {
              ru: 'После патча 18.12.2024 шахтёры автоматически возвращаются на добычу после ремонта! А с 25.12.2024 в модуле управления есть пресеты автораспределения (Balanced / Metal / Crystal / Deuterium) и сохранение списка любимых чертежей (Star Blueprint) между сезонами.',
              en: 'Since the 2024-12-18 patch, utility ships automatically resume mining after repair! Since 2024-12-25, smart pre-allocation presets (Balanced / Metal / Crystal / Deuterium) and cross-season Star Blueprint lists are also built in.',
            },
          },
        ],
      },
      {
        id: 'shield-and-pve',
        heading: {
          ru: '2. Фарм каперов и мирный щит',
          en: '2. Privateers & Peace Shield',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'При фарме [[privateer|каперов]] рядом с базой обязательно отключайте автовозврат (Auto-Return) — флот останется на точке между боями. Помните про ручной [[peace-shield|мирный щит]] (3 ч действия / 5 ч откат): он полностью запрещает запускать атаки даже против ИИ-пиратов.',
              en: 'When farming nearby [[privateer|privateers]], turn off Auto-Return so your fleet stays on site. Remember the manual [[peace-shield|Peace Shield]] (3h active / 5h cooldown) blocks launching any attacks — even against AI pirates.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'f2p-economy',
    code: 'G-02',
    category: 'economy',
    level: 'beginner',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Экономика F2P, Проксима и техфайлы (2025–2026)',
      en: 'F2P Economy, Proxima & Tech Files (2025–2026)',
    },
    summary: {
      ru: 'Актуальные способы получения чертежей после удаления Research Agreement (июнь 2025), траты Проксима и сброс тех-очков.',
      en: 'Current blueprint sources after Research Agreement retirement (June 2025), Proxima spending, and TP resets.',
    },
    tags: ['economy', 'proxima', 'f2p', 'tech-files'],
    sources: [
      {
        label: 'Tech files — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Tech_files',
      },
      {
        label: 'Research Agreement (retired 2025-06-11)',
        url: 'https://infinite-lagrange.fandom.com/wiki/Research_Agreement',
      },
    ],
    sections: [
      {
        id: 'ra-retired',
        heading: {
          ru: 'Важное изменение: старое Research Agreement удалено',
          en: 'Important Update: Research Agreement Retired',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Патч 11.06.2025', en: '2025-06-11 Patch Notice' },
            text: {
              ru: 'Во многих старых гайдах в интернете советуют крутить «Исследовательское соглашение» (Research Agreement за 25 очков). Это устарело — механизм был выведен из игры патчем 11 июня 2025 года! Основной путь получения чертежей — [[tech-file|техфайлы]].',
              en: 'Older online guides still recommend the 25-point Research Agreement. That advice is outdated — it was retired from the game on 2025-06-11. Randomized [[tech-file|Tech Files]] are now the primary blueprint source.',
            },
          },
        ],
      },
      {
        id: 'proxima-spending',
        heading: {
          ru: 'Куда тратить Проксима-монеты без доната',
          en: 'Best F2P Proxima Coin Purchases',
        },
        blocks: [
          {
            type: 'table',
            headers: [
              { ru: 'Покупка', en: 'Item' },
              { ru: 'Цена', en: 'Cost' },
              { ru: 'Ценность', en: 'Verdict' },
            ],
            rows: [
              [
                { ru: 'Скидочный Black Market Tech File', en: 'Discounted Black Market Tech File' },
                { ru: '150 Proxima', en: '150 Proxima' },
                { ru: 'Лучшая ежедневная покупка (1 раз в день)', en: 'Best recurring daily value (1/day)' },
              ],
              [
                { ru: 'Компанейский ящик (в начале Phase II)', en: 'Star System Limited File (first 3 days)' },
                { ru: '450 Proxima', en: '450 Proxima' },
                { ru: 'Даёт 2 TP + 10% шанс чертежа (ограниченные корабли)', en: '2 TP + 10% BP chance for limited hulls' },
              ],
              [
                { ru: 'Tech Point Restoration', en: 'Tech Point Restoration' },
                { ru: '500 Proxima', en: '500 Proxima' },
                { ru: 'Сброс постоянных TP (1 шт. за сезон)', en: 'Refunds permanent TP within class (1/season)' },
              ],
              [
                { ru: 'Generic Tech File 2.0 (за uEcoins)', en: 'Generic Tech File 2.0 (uEcoins)' },
                { ru: '10 000 uEcoins', en: '10,000 uEcoins' },
                { ru: '10% шанс тех-очка, 3% шанс generic-чертежа', en: '10% generic TP, 3% generic BP chance' },
              ],
            ],
          },
          {
            type: 'paragraph',
            text: {
              ru: 'Не забудьте также в стартовой системе [[dawn|Dawn (Phase I)]] закрыть 50-й уровень Partnership Agreement и забрать бесплатный гарантированный [[bc|ST59]] до закрытия сервера!',
              en: 'Also remember to reach Level 50 of the Partnership Agreement in your [[dawn|Dawn (Phase I)]] server to claim your guaranteed free [[bc|ST59]] before migration!',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'combat-basics',
    code: 'G-03',
    category: 'combat',
    level: 'beginner',
    status: 'verified',
    readMinutes: 5,
    updated: '2026-12',
    title: {
      ru: 'Ряды, броня, энергощит и корректировка оружия',
      en: 'Rows, Armor, Energy Shield & Adjustment',
    },
    summary: {
      ru: 'Полная базовая математика боя: плоская броня против 10% порога, разница между Enhancement и Adjustment, и актуальная броня по классам.',
      en: 'Core combat math: flat armor reduction and the 10% floor, Enhancement vs Adjustment, and base armor by class.',
    },
    tags: ['combat', 'armor', 'rows', 'adjustment'],
    sources: [
      {
        label: 'Armor — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Armor',
      },
      {
        label: 'Enhancement — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Enhancement',
      },
    ],
    sections: [
      {
        id: 'armor-math',
        heading: {
          ru: '1. Плоская броня и минимальный порог 10%',
          en: '1. Flat Armor & the 10% Damage Floor',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Физическая [[armor|броня]] вычитается из каждого отдельного выстрела, ракеты или торпеды. Например, FG300 бьёт по 30 [[alpha|разового урона]], а броня крейсера CAS066 равна 50 — поэтому урон падает до минимума 10% (всего 3 ед. за попадание!).',
              en: 'Physical [[armor|armor]] subtracts from every single round, missile, or torpedo. FG300 deals 30 [[alpha|alpha damage]], while CAS066 has 50 armor — clamping hits down to the 10% minimum floor (only 3 damage per hit!).',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Класс корабля', en: 'Ship Class' },
              { ru: 'Средняя база брони', en: 'Base Armor Avg' },
              { ru: 'Примеры исключений', en: 'Notable Examples' },
            ],
            rows: [
              [
                { ru: 'Фрегат', en: 'Frigate' },
                { ru: '5', en: '5' },
                { ru: 'FG300 Armored — 15 брони', en: 'FG300 Armored — 15 armor' },
              ],
              [
                { ru: 'Эсминец', en: 'Destroyer' },
                { ru: '20', en: '20' },
                { ru: 'AC721 Logistics — 5 брони', en: 'AC721 Logistics — 5 armor' },
              ],
              [
                { ru: 'Крейсер', en: 'Cruiser' },
                { ru: '50', en: '50' },
                { ru: 'Callisto — 40 брони', en: 'Callisto — 40 armor' },
              ],
              [
                { ru: 'Авианосец', en: 'Carrier' },
                { ru: '120', en: '120' },
                { ru: 'Marshal Crux — 90 брони', en: 'Marshal Crux — 90 armor' },
              ],
              [
                { ru: 'Лин. крейсер', en: 'Battlecruiser' },
                { ru: '190 (90–240)', en: '190 (90–240)' },
                { ru: 'Spear of Uranus — 240, ST59 — 180', en: 'Spear of Uranus — 240, ST59 — 180' },
              ],
            ],
          },
        ],
      },
      {
        id: 'enhancement-vs-adjustment',
        heading: {
          ru: '2. Enhancement vs Adjustment (и патч 25.03.2025)',
          en: '2. Enhancement vs Adjustment (2025 Overhaul)',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Улучшения [[tp|тех-очками]] (Enhancement) меняют перезарядку, броню, HP и точность, и работают только после возврата корабля на базу (или к платформе AMP). [[adjustment|Корректировка (Adjustment)]] повышает именно разовый урон орудия и **перемножается** поверх TP: +20% × +30% = +56% итогового урона.',
              en: '[[tp|TP Enhancements]] upgrade cooldowns, armor, HP, and hit rate, applying only after a ship docks at your base (or an AMP). [[adjustment|Weapon Adjustment]] boosts raw DPH **multiplicatively** on top: +20% × +30% = +56% total.',
            },
          },
          {
            type: 'callout',
            variant: 'info',
            title: { ru: 'Обновление дерева улучшений (25.03.2025)', en: '2025-03-25 Enhancement UI Update' },
            text: {
              ru: 'После патча 25 марта 2025 года интерфейс улучшений переработан, а у некоторых узлов появились обязательные предварительные условия (prerequisites). Также помните: сброс TP снимает бонусы мгновенно со всех кораблей, даже если они вдали от базы!',
              en: 'Since 2025-03-25, the Enhancement UI has been redesigned and certain upgrades now require prerequisite nodes first. Resetting TP strips bonuses immediately from every active ship — even mid-battle!',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'mining-platforms-outposts',
    code: 'G-04',
    category: 'economy',
    level: 'intermediate',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Платформы добычи (BMP/IMP/AMP) и аванпосты',
      en: 'Mining Platforms (BMP/IMP/AMP) & Outposts',
    },
    summary: {
      ru: 'Точная таблица бонусов, цен, времени стройки и очков инженерии (3 100 для мин. времени). Все 4 типа аванпостов.',
      en: 'Verified table of mining bonuses, build costs, engineering caps (3,100 min time), and all 4 outpost types.',
    },
    tags: ['mining', 'platform', 'amp', 'outpost'],
    sources: [
      {
        label: 'Mining Platforms — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Mining_Platforms',
      },
      {
        label: 'Outpost — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Outpost',
      },
    ],
    sections: [
      {
        id: 'platforms-table',
        heading: {
          ru: '1. Сравнение платформ добычи',
          en: '1. Mining Platform Comparison',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Каждая [[mining-platform|платформа добычи]] даёт личную операцию 20×20 Gm и точку [[warp|варпа]] для союза. Минимальное время постройки достигается при сумме **3 100 очков инженерии** (один X20 даёт 3 500 и строит за минимальное время в одиночку; X10 = 1 000, X8 = 300).',
              en: 'Each [[mining-platform|mining platform]] provides a free 20×20 Gm operation and a [[warp|warp]] anchor for your squad. Minimum build time hits at **3,100 engineering points** (a single X20 has 3,500; X10 = 1,000, X8 = 300).',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Тип платформы', en: 'Platform Type' },
              { ru: 'Бонус', en: 'Bonus' },
              { ru: 'Цена (М / К)', en: 'Cost (M / C)' },
              { ru: 'Время (мин–макс)', en: 'Build Time' },
              { ru: 'Особые эффекты', en: 'Key Perks' },
            ],
            rows: [
              [
                { ru: 'Basic (BMP) · Зона 6', en: 'Basic (BMP) · Zone 6' },
                { ru: '+4%', en: '+4%' },
                { ru: '150k / 10k', en: '150k / 10k' },
                { ru: '0:45 – 2:18', en: '0:45 – 2:18' },
                { ru: 'Точка варпа и зона 20×20 Gm', en: 'Warp anchor & 20×20 Gm zone' },
              ],
              [
                { ru: 'Intermediate (IMP) · Зона 7', en: 'Intermediate (IMP) · Zone 7' },
                { ru: '+10%', en: '+10%' },
                { ru: '500k / 20k', en: '500k / 20k' },
                { ru: '1:00 – 3:04', en: '1:00 – 3:04' },
                { ru: '2 флота на руду, −1 ур. узла', en: '2 fleets/node, −1 node level' },
              ],
              [
                { ru: 'Advanced (AMP) · Зона 8', en: 'Advanced (AMP) · Zone 8' },
                { ru: '+30%', en: '+30%' },
                { ru: '1M / 50k', en: '1M / 50k' },
                { ru: '1:15 – 3:50', en: '1:15 – 3:50' },
                { ru: '2 флота, −2 ур., сдача и TP на месте', en: '2 fleets, −2 lvl, local dropoff & TP' },
              ],
            ],
          },
        ],
      },
      {
        id: 'outposts',
        heading: {
          ru: '2. Типы аванпостов и стыковка',
          en: '2. Outpost Types & Docking',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Обычный [[outpost|аванпост]] (10×10 Gm) открывается в зоне 4 базы. Стыковка к рудным узлам 1–2 ур. доступна сразу, 3–4 ур. — с 5 уровня Outpost Command Center, 5–6 ур. — с Docking Command Center (зона 8).',
              en: 'Regular [[outpost|outposts]] (10×10 Gm) unlock in Zone 4. Docking to Lv.1–2 nodes has no extra requirement; Lv.3–4 needs Outpost Command Center Lv.5; Lv.5–6 needs Docking Command Center (Zone 8).',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Тип аванпоста', en: 'Type' },
              { ru: 'Металл', en: 'Metal' },
              { ru: 'Кристалл', en: 'Crystal' },
              { ru: 'Дейтерий', en: 'Deuterium' },
            ],
            rows: [
              [
                { ru: 'Обычный (Regular)', en: 'Regular Outpost' },
                { ru: '50k', en: '50k' },
                { ru: '1.5k', en: '1.5k' },
                { ru: '0', en: '0' },
              ],
              [
                { ru: 'Большой (Large, SE)', en: 'Large Outpost (SE)' },
                { ru: '150k', en: '150k' },
                { ru: '1.5k', en: '1.5k' },
                { ru: '0', en: '0' },
              ],
              [
                { ru: 'Вооружённый (Armed, SE)', en: 'Armed Outpost (SE)' },
                { ru: '100k', en: '100k' },
                { ru: '3k', en: '3k' },
                { ru: '0', en: '0' },
              ],
              [
                { ru: 'Быстрый (Quick, SE)', en: 'Quick Outpost (SE)' },
                { ru: '75k', en: '75k' },
                { ru: '2k', en: '2k' },
                { ru: '800', en: '800' },
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'seasons-agreements',
    code: 'G-05',
    category: 'systems',
    level: 'intermediate',
    status: 'verified',
    readMinutes: 5,
    updated: '2026-12',
    title: {
      ru: 'Сезоны, серверы и соглашения идентичности (2025)',
      en: 'Seasons, Star Systems & Identity Agreements (2025)',
    },
    summary: {
      ru: 'Как устроен цикл Dawn → Хаб Pioneers → стандартные системы, что сохраняется при переходе и переименование соглашений от 02.01.2025.',
      en: 'Full loop from Dawn → Pioneers Hub → standard systems, what carries over, and the 2025-01-02 identity overhaul.',
    },
    tags: ['seasons', 'hub', 'agreements', 'explorer', 'interlocutor', 'prospector'],
    sources: [
      {
        label: 'Star System Development Agreements — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Star_System_Development_Agreements',
      },
      {
        label: 'Identity Agreements — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Identity_Agreements',
      },
    ],
    sections: [
      {
        id: 'server-types',
        heading: {
          ru: '1. Типы звёздных систем (режимы серверов)',
          en: '1. Star System Development Agreements',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'После завершения стартового сервера [[dawn|Dawn Exploration (Phase I)]] (48+ дней) аккаунт перелетает в [[hub|хаб Pioneers]] (~2 часа). Оттуда вы подписываете соглашение на стандартный сервер:',
              en: 'After your [[dawn|Dawn Exploration (Phase I)]] server closes (48+ days), your faction moves to the [[hub|Pioneers Hub]] (~2h transition) to sign your next server agreement:',
            },
          },
          {
            type: 'list',
            items: [
              { ru: 'Dawn Exploration 2.0 — аналог старта, но с более агрессивными ИИ-пиратами и городами.', en: 'Dawn Exploration 2.0 — Phase I format with more aggressive NPC factions.' },
              { ru: 'Node Recovery / GMC — классический контроль городов 6–10 ур. и Врат Лагранжа.', en: 'Node Recovery / GMC — classic occupancy rating (Lv.6–10 cities) and Lagrange Gate.' },
              { ru: 'Trojite Mining Agreement — соревнование по добыче трожита и контролю Врат.', en: 'Trojite Mining Agreement — rating based on Trojite crystal collection + Gate.' },
              { ru: 'Data Rescue Agreement — сбор данных из руин (корабли вроде ST59/D20 особенно полезны).', en: 'Data Rescue Agreement — focused on collecting fragile data from ruins.' },
              { ru: 'Star System Rescue — кооперативная защита Врат Лагранжа и уничтожение волн ИИ.', en: 'Star System Rescue — focused on defending the Gate against NPC threats.' },
            ],
          },
        ],
      },
      {
        id: 'identity-2025',
        heading: {
          ru: '2. Соглашения идентичности (обновление 02.01.2025)',
          en: '2. Identity Agreements (2025-01-02 Update)',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'В первые 48 часов стандартной системы выбирается личное [[agreement|соглашение идентичности]] (иначе автоматически подпишется Explorer). Чтобы получить награды Dawn Points, нужно открыть **6-ю зону базы**.',
              en: 'Within 48 hours of entering a standard system, choose one [[agreement|Identity Agreement]] (or Explorer auto-signs). Earning Dawn Point rewards requires unlocking **Base Expansion Zone 6**.',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Соглашение', en: 'Agreement' },
              { ru: 'Старое название', en: 'Former Name' },
              { ru: 'Эксклюзивное оборудование (2025)', en: 'Exclusive Core Parts (2025)' },
            ],
            rows: [
              [
                { ru: 'Explorer Agreement', en: 'Explorer Agreement' },
                { ru: 'Individual Rating', en: 'Individual Rating' },
                { ru: '«Shuttle» — Explorer Core Parts (префабы)', en: '“Shuttle” — Explorer Core Parts' },
              ],
              [
                { ru: 'Interlocutor Agreement', en: 'Interlocutor Agreement' },
                { ru: 'Neutrals’ Agreement', en: 'Neutrals’ Agreement' },
                { ru: '«Friendship» — Core Parts (дипломатия с ИИ)', en: '“Friendship” — Interlocutor Core Parts' },
              ],
              [
                { ru: 'Prospector Agreement', en: 'Prospector Agreement' },
                { ru: 'Prospector (без изм.)', en: 'Prospector (unchanged)' },
                { ru: '«Voyage» — Core Parts (бонус геологоразведки)', en: '“Voyage” — Prospector Core Parts' },
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'strategic-equipment',
    code: 'G-06',
    category: 'equipment',
    level: 'advanced',
    status: 'verified',
    readMinutes: 3,
    updated: '2026-12',
    title: {
      ru: 'Стратегическое оборудование (SE) и подготовка в хабе',
      en: 'Strategic Equipment (SE) & Hub Preparation',
    },
    summary: {
      ru: 'Грейды LGLR / A / B / C, лимит 3 слота на сезон, 30 ед. транспортировки и идентификация ящиков в хабе.',
      en: 'LGLR / A / B / C grades, 3-slot seasonal limit, 30 transport capacity, and Hub asset identification.',
    },
    tags: ['equipment', 'se', 'lglr', 'angulum', 'hub'],
    sources: [
      {
        label: 'Strategic Equipment — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Strategic_Equipment',
      },
    ],
    sections: [
      {
        id: 'se-basics',
        heading: {
          ru: 'Как работает Strategic Equipment',
          en: 'How Strategic Equipment Works',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: '[[strategic-eq|Стратегическое оборудование]] делится на 5 категорий (логистика, эффективность, инженерия, бой, информация) и 4 грейда: **C → B → A → LGLR** (высший, добывается в кластере Angulum). На аккаунт доступно до 50 шт.',
              en: '[[strategic-eq|Strategic Equipment]] spans 5 categories (logistics, efficiency, engineering, combat, information) and 4 grades: **C → B → A → LGLR** (highest, mainly from the Angulum Cluster). Account cap is 50 pieces.',
            },
          },
          {
            type: 'list',
            items: [
              {
                ru: 'Неопознанные ящики активов открываются **только в хабе Pioneers** и только в первые 2 недели после входа.',
                en: 'Unidentified asset boxes can only be identified **in the Pioneers Hub** within the first 2 weeks of entering.',
              },
              {
                ru: 'Перед вылетом в новую систему можно надеть **ровно 3 модуля SE** (общий лимит транспортировки — 30 ед.).',
                en: 'Load **up to 3 SE modules** via Exploration Preparation before entering your next system (30 total transport storage).',
              },
              {
                ru: 'Постоянные SE прокачиваются тех-опытом (+1/день + 20 за уровень настройки + 150 за макс. уровень) и поглощением дубликатов (C=+1, B=+2, A=+5 TP).',
                en: 'Permanent SE earns tech XP (+1/day, +20 per main level adjust, +150 at max) and upgrades by consuming duplicates (C=+1, B=+2, A=+5 TP).',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'carriers-aircraft',
    code: 'G-07',
    category: 'combat',
    level: 'intermediate',
    status: 'verified',
    readMinutes: 3,
    updated: '2026-12',
    title: {
      ru: 'Авианосцы, авиация и флагманский удар',
      en: 'Carriers, Aircraft Loading & Flagship Strikes',
    },
    summary: {
      ru: 'Сравнение CV3000, Marshal Crux и Solar Whale, правила размеров ангаров и механика Strategic Strike.',
      en: 'Comparing CV3000, Marshal Crux, and Solar Whale, hangar size rules, and Strategic Strike mechanics.',
    },
    tags: ['carriers', 'aircraft', 'flagship', 'cv3000', 'solar-whale'],
    sources: [
      {
        label: 'Carrier — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Carrier',
      },
      {
        label: 'Transporting Fighters & Corvettes — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Transporting_Fighters_and_Corvettes',
      },
    ],
    sections: [
      {
        id: 'carrier-compare',
        heading: {
          ru: '1. Сравнение основных авианосцев',
          en: '1. Main Carrier Comparison',
        },
        blocks: [
          {
            type: 'table',
            headers: [
              { ru: 'Авианосец', en: 'Carrier' },
              { ru: 'ОК', en: 'CP' },
              { ru: 'HP / Броня / EM%', en: 'HP / Armor / EM%' },
              { ru: 'Скорость', en: 'Cruise / Warp' },
              { ru: 'Особенность', en: 'Strength' },
            ],
            rows: [
              [
                { ru: 'CV3000', en: 'CV3000' },
                { ru: '40', en: '40' },
                { ru: '278 340 / 120 / 15%', en: '278,340 / 120 / 15%' },
                { ru: '400 / 2 000', en: '400 / 2,000' },
                { ru: 'Generic пул, 5 истр. + 3 корв. база', en: 'Generic pool, 5 fighters + 3 corv. base' },
              ],
              [
                { ru: 'Marshal Crux', en: 'Marshal Crux' },
                { ru: '40', en: '40' },
                { ru: '278 340 / 90 / 15%', en: '278,340 / 90 / 15%' },
                { ru: '400 / 2 000', en: '400 / 2,000' },
                { ru: 'Бафф энерго-авиации, урон 16 080', en: 'Buffs energy aircraft, 16,080 firepower' },
              ],
              [
                { ru: 'Solar Whale («Солнечный кит»)', en: 'Solar Whale' },
                { ru: '55', en: '55' },
                { ru: '329 430 / 120 / 15%', en: '329,430 / 120 / 15%' },
                { ru: '250 / 1 250', en: '250 / 1,250' },
                { ru: 'До 16 авиации с модулями (топ-1)', en: 'Up to 16 aircraft with modules (#1)' },
              ],
              [
                { ru: 'Eternal Heavens («Вечные небеса»)', en: 'Eternal Heavens' },
                { ru: '40', en: '40' },
                { ru: '298 690 / 105 / 15%', en: '298,690 / 105 / 15%' },
                { ru: '350 / 1 750', en: '350 / 1,750' },
                { ru: 'Лучшее своё вооружение (18 002 / 3 130 AA)', en: 'Strongest built-in guns (18,002 / 3,130 AA)' },
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: { ru: 'Важно про флагман (Strategic Strike)', en: 'Flagship Strategic Strike Rule' },
            text: {
              ru: '[[flagship|Корабль из подкрепления]] **не может** быть флагманом флота! Чтобы запускать дальние стратегические удары авиацией, поставьте хотя бы один авианосец в основной состав флота и назначьте его флагманом.',
              en: 'A reinforced ship **cannot** become Fleet Flagship! Place at least one carrier in your main fleet roster and assign it Flagship to unlock remote Strategic Strikes.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'base-zones',
    code: 'G-08',
    category: 'systems',
    level: 'beginner',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Зоны расширения базы (1–9): карта ключевых построек',
      en: 'Base Expansion Zones (1–9): Key Unlocks Map',
    },
    summary: {
      ru: 'Что открывается в каждой зоне базы от старта до Super Capital Shipyard, почему важна 6-я зона (дальность 3 000 Gm) и пометка о патче 30.09.2025.',
      en: 'Every major dockyard and platform unlock across Zones 1–9, why Zone 6 doubles warp range (3,000 Gm), and the 2025-09-30 construction update.',
    },
    tags: ['base', 'zones', 'dockyard', 'shipyard'],
    sources: [
      {
        label: 'Base — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Base',
      },
      {
        label: 'Expansion zone 9 — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Expansion_zone_9',
      },
    ],
    sections: [
      {
        id: 'zones-overview',
        heading: {
          ru: 'Ключевые вехи по зонам (1–9)',
          en: 'Key Milestones by Zone (1–9)',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: { ru: 'Обновление строительства (30.09.2025)', en: '2025-09-30 Construction Update' },
            text: {
              ru: 'На всех новых серверах, открытых с 1 октября 2025 года, стоимость и параметры части апгрейдов базы были скорректированы. Структура ключевых доков и вех по зонам остаётся главным ориентиром для планирования.',
              en: 'Servers opened since 2025-10-01 use adjusted base construction values from the 2025-09-30 patch. Use the zone map below as your core unlock roadmap.',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Зона', en: 'Zone' },
              { ru: 'Главные постройки / Доки', en: 'Major Unlocks / Dockyards' },
              { ru: 'Зачем это важно', en: 'Why It Matters' },
            ],
            rows: [
              [
                { ru: 'Зона 1', en: 'Zone 1' },
                { ru: 'Док фрегатов, док X8, Совместная верфь', en: 'Frigate Dock, X8 Dock, Joint Shipyard' },
                { ru: 'Старт добычи и первые FG300', en: 'First miners & FG300 frigates' },
              ],
              [
                { ru: 'Зона 2', en: 'Zone 2' },
                { ru: 'Ремонтный док, Generic Port II, Цех префабов', en: 'Repair Dock, Generic Port II, Prefab Workshop' },
                { ru: 'Производство инженерных префабов', en: 'Prefab module production begins' },
              ],
              [
                { ru: 'Зона 3', en: 'Zone 3' },
                { ru: 'Док эсминцев, Капитальная верфь I, Торг. центр', en: 'Destroyer Dock, Capital Shipyard I, Trading Center' },
                { ru: 'Открываются эсминцы и торговля', en: 'Unlocks destroyers & NPC trading' },
              ],
              [
                { ru: 'Зона 4', en: 'Zone 4' },
                { ru: 'Центр аванпостов, Док X10, Склад II', en: 'Outpost Command, X10 Dock, Warehouse II' },
                { ru: '[[outpost|Аванпосты]] и средние шахтёры X10', en: 'Unlocks [[outpost|outposts]] & X10 miners' },
              ],
              [
                { ru: 'Зона 5', en: 'Zone 5' },
                { ru: 'Линия сборки авиации, Ангар I, Военный порт I', en: 'Aircraft Line, Hangar I, Military Port I' },
                { ru: 'Старт постройки истребителей и корветов', en: 'Unlocks fighters & corvettes' },
              ],
              [
                { ru: 'Зона 6 ★', en: 'Zone 6 ★' },
                { ru: 'Док крейсеров, Док вспомог. кораблей, BMP', en: 'Cruiser Dock, Aux Dock, BMP Center' },
                { ru: 'Дальность [[warp|варпа]] **1500 → 3000 Gm** + награды Dawn!', en: 'Doubles [[warp|warp]] range **1500→3000 Gm** + Dawn rewards!' },
              ],
              [
                { ru: 'Зона 7', en: 'Zone 7' },
                { ru: 'Super Capital Shipyard I, Док БК, IMP', en: 'Super Capital I, BC Dock, IMP Center' },
                { ru: 'Постройка линейных крейсеров (ST59 и др.)', en: 'Battlecruiser production begins' },
              ],
              [
                { ru: 'Зона 8', en: 'Zone 8' },
                { ru: 'Док X20, Док авианосцев, AMP, Стыковка', en: 'X20 Dock, Carrier Dock, AMP, Docking Cmd' },
                { ru: '[[mining-platform|Платформа AMP (+30%)]], X20 и авианосцы', en: '[[mining-platform|AMP (+30%)]], X20 & carriers' },
              ],
              [
                { ru: 'Зона 9', en: 'Zone 9' },
                { ru: 'Field Command, Sub-Fleet II, Super Capital II', en: 'Field Command, Sub-Fleet II, Super Capital II' },
                { ru: 'Условие личного достижения (Glory Pioneer)', en: 'Solo victory milestone eligibility' },
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'auxiliary-ships',
    code: 'G-09',
    category: 'combat',
    level: 'advanced',
    status: 'verified',
    readMinutes: 3,
    updated: '2026-12',
    title: {
      ru: 'Вспомогательные корабли: FSV830 и Ediacaran',
      en: 'Auxiliary Ships: FSV830 & Ediacaran',
    },
    summary: {
      ru: 'Как работают мобильные ремонтные базы, лимит 1 корабля на флот, стыковка с подфлотами и почему их нет в первом сезоне.',
      en: 'How mobile repair/production bases work, the 1-per-fleet limit, sub-fleet docking, and Phase II+ availability.',
    },
    tags: ['auxiliary', 'fsv830', 'ediacaran', 'repair'],
    sources: [
      {
        label: 'Auxiliary Ship — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Auxiliary_Ship',
      },
      {
        label: 'FSV830 — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/FSV830_-_Fast_Combat_Support_Ship',
      },
      {
        label: 'Ediacaran — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Ediacaran_-_Heavy_Firepower_Auxiliary_Ship',
      },
    ],
    sections: [
      {
        id: 'aux-overview',
        heading: {
          ru: 'Зачем нужны вспомогательные корабли',
          en: 'Why Auxiliary Ships Matter',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Только со стандартных серверов (Phase II+)', en: 'Standard Star Systems (Phase II+) Only' },
            text: {
              ru: 'Все чертежи [[aux-ship|вспомогательных кораблей]] относятся к ограниченным чертежам Phase II+. В стартовом сервере Dawn (Phase I) док вспомогательных кораблей строить не нужно — использовать его там нечем.',
              en: 'All [[aux-ship|Auxiliary Ship]] blueprints are Phase II+ limited. Do not waste resources on the Auxiliary Ship Dockyard during your Beginner System (Phase I).',
            },
          },
          {
            type: 'list',
            items: [
              {
                ru: 'Строго **не более 1 вспомогательного корабля** в одном флоте. Внутри состава строятся «автономные» (self-held) корабли, не занимающие лимит портов базы.',
                en: 'Maximum **1 auxiliary ship per fleet**. Self-held ships built inside do not consume base port capacity.',
              },
              {
                ru: 'При максимальных улучшениях скорость ремонта составляет **90% скорости базы у FSV830** и **110% у Ediacaran** (оплата ремонта союзников идёт в uEcoins).',
                en: 'At max enhancements, repair speed reaches **90% of base speed on FSV830** and **110% on Ediacaran** (paid in uEcoins).',
              },
              {
                ru: 'Начиная с обновления от мая 2024 года, вспомогательные корабли можно стыковать к зданиям **подфлотов (sub-fleets)**, резко ускоряя восстановление кораблей вне основной базы.',
                en: 'Since the May 2024 feature update, auxiliary ships can dock with **sub-fleet buildings** to accelerate remote fleet repairs.',
              },
              {
                ru: 'Если ваш альянс контролирует высокоуровневый город (6+) с центром исследований вспомогательных кораблей, к нему можно пристыковаться и получить временный чертёж **FSV830 TE**.',
                en: 'Docking at an Auxiliary Ship Tech Research Center (Lv.6+ city) grants temporary access to the **FSV830 TE** blueprint.',
              },
            ],
          },
        ],
      },
      {
        id: 'aux-compare',
        heading: {
          ru: 'FSV830 vs Ediacaran — короткое сравнение',
          en: 'FSV830 vs Ediacaran',
        },
        blocks: [
          {
            type: 'table',
            headers: [
              { ru: 'Модель', en: 'Model' },
              { ru: 'Главная роль', en: 'Primary Role' },
              { ru: 'Производство в поле', en: 'Field Production' },
              { ru: 'Ремонт (макс.)', en: 'Max Repair Rate' },
            ],
            rows: [
              [
                { ru: 'FSV830', en: 'FSV830' },
                { ru: 'Быстрая тактическая поддержка (Generic)', en: 'Fast Tactical Support (Generic)' },
                { ru: 'Фрегаты / корветы / истребители', en: 'Frigates / Corvettes / Fighters' },
                { ru: '90% от базы', en: '90% of Base' },
              ],
              [
                { ru: 'Ediacaran', en: 'Ediacaran' },
                { ru: 'Тяжёлая огневая мощь + БПЛА (NOMA)', en: 'Heavy Firepower + UAVs (NOMA)' },
                { ru: 'Фрегаты / корветы / эсминцы', en: 'Frigates / Corvettes / Destroyers' },
                { ru: '110% от базы', en: '110% of Base' },
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'aircraft-hangars',
    code: 'G-10',
    category: 'combat',
    level: 'intermediate',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Истребители и корветы: размеры ангаров и ПВО',
      en: 'Fighters & Corvettes: Hangar Sizes & AA',
    },
    summary: {
      ru: 'Полная таблица размеров истребителей (Small / Medium / Large), список носителей корветов и правила выживаемости (0% vs 10%).',
      en: 'Exact fighter size matrix (Small / Medium / Large), verified corvette dock carriers, and emergency evasion rules (0% vs 10%).',
    },
    tags: ['aircraft', 'fighter', 'corvette', 'hangar', 'aa'],
    sources: [
      {
        label: 'Fighter — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Fighter',
      },
      {
        label: 'Corvette — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Corvette',
      },
      {
        label: 'Transporting Fighters & Corvettes — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Transporting_Fighters_and_Corvettes',
      },
    ],
    sections: [
      {
        id: 'air-rules',
        heading: {
          ru: '1. Как работают истребители и корветы',
          en: '1. Core Aircraft Rules',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: '[[aircraft|Истребители и корветы]] открываются в **5-й зоне базы** (Aircraft Assembly Line). Они не занимают обычные [[cp|очки командования]] флота — лимит задаётся ангарами и отдельным пулом авиации, причём все модели имеют только один вариант (`A`).',
              en: '[[aircraft|Fighters and corvettes]] unlock in **Base Zone 5** (Aircraft Assembly Line). They use carrier hangars and a separate aircraft pool rather than normal [[cp|capital CP]], and each fighter model has only one variant (`A`).',
            },
          },
          {
            type: 'list',
            items: [
              {
                ru: 'Аварийное уклонение: **0% у всех истребителей**, **10% у всех корветов** (при условии, что корабль-носитель выжил в бою).',
                en: 'Emergency Evasion: **0% for all fighters**, **10% for all corvettes** (only if the carrier survives the battle).',
              },
              {
                ru: 'Значение `cruise` (3 000 у истребителей, 2 500 у большинства корветов) не позволяет летать самостоятельно, но влияет на скорость возвращения на перезарядку (RTB) и длительность [[flagship|Strategic Strike]]. Параметр `warp` у истребителей удалён патчем.',
                en: 'Listed `cruise` speed (3,000 fighters, 2,500 most corvettes) affects RTB turnaround between attack runs and [[flagship|Strategic Strike]] duration. Fighter `warp` speed was removed in a patch.',
              },
            ],
          },
        ],
      },
      {
        id: 'fighter-sizes',
        heading: {
          ru: '2. Таблица размеров истребителей (подбор под ангар)',
          en: '2. Fighter Hangar Size Matrix',
        },
        blocks: [
          {
            type: 'table',
            headers: [
              { ru: 'Large (Большой ангар)', en: 'Large Hangar' },
              { ru: 'Medium (Средний ангар)', en: 'Medium Hangar' },
              { ru: 'Small (Малый ангар)', en: 'Small Hangar' },
            ],
            rows: [
              [
                { ru: 'Vitas-B010 (Топ-бомбардировщик)', en: 'Vitas-B010 (Top Bomber)' },
                { ru: 'Mistral, Spore A404 (ПВО)', en: 'Mistral, Spore A404 (AA)' },
                { ru: 'Sandrake (Топ-перехватчик ПВО)', en: 'Sandrake (Top AA Interceptor)' },
              ],
              [
                { ru: 'Stingray (Стелс-торпедоносец)', en: 'Stingray (Stealth Torpedo)' },
                { ru: 'Vitas-A021, Strix A100', en: 'Vitas-A021, Strix A100' },
                { ru: 'Balancer Anderson SC020', en: 'Balancer Anderson SC020' },
              ],
              [
                { ru: 'Bullfrog (Осадный бомбардировщик)', en: 'Bullfrog (Siege Bomber)' },
                { ru: 'B192 Newland, Janbiya Aer410, A101', en: 'B192 Newland, Janbiya Aer410, A101' },
                { ru: 'SC002 (Разведчик)', en: 'SC002 (Scout)' },
              ],
            ],
          },
        ],
      },
      {
        id: 'corvette-carriers',
        heading: {
          ru: '3. Кто возит корветы (Corvette Dock)',
          en: '3. Corvette Transport Carriers',
        },
        blocks: [
          {
            type: 'list',
            items: [
              { ru: 'Авианосцы: **Solar Whale** (M1: 6 + B2: 3), **Marshal Crux** (A2: 6), **CV3000** (M1: 3 + B2: 3).', en: 'Carriers: **Solar Whale** (M1: 6 + B2: 3), **Marshal Crux** (A2: 6), **CV3000** (M1: 3 + B2: 3).' },
              { ru: 'Лин. крейсеры / AUX: **Spear of Uranus** (B2: 3), **Indefatigable** (B1: 2), **Ediacaran** (C2: 3).', en: 'BCs / Aux: **Spear of Uranus** (B2: 3), **Indefatigable** (B1: 2), **Ediacaran** (C2: 3).' },
              { ru: 'Крейсеры: **Jaeger** (4), **XT-20** (4), **CAS066 Aircraft** (2).', en: 'Cruisers: **Jaeger** (4), **XT-20** (4), **CAS066 Aircraft** (2).' },
              { ru: 'Эсминцы (доступно на старте!): **AC721 Aircraft** (2), **Guardian Dual-Purpose** (2).', en: 'Destroyers (early access!): **AC721 Aircraft** (2), **Guardian Dual-Purpose** (2).' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'angulum-cluster',
    code: 'G-11',
    category: 'systems',
    level: 'advanced',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Кластер Ангулум (Angulum Cluster): правила и добыча LGLR',
      en: 'Angulum Cluster: Rules, Ruins & LGLR Assets',
    },
    summary: {
      ru: 'Особенности треугольника из трёх звёзд: нет майнеров, нет варпа вне зелёных зон, обязательный FSV830, сбор обломков и торговля.',
      en: 'Tri-star mechanics: no utility ships, warp restricted to green stability zones, mandatory FSV830, wreckages, and camp trade.',
    },
    tags: ['angulum', 'se', 'lglr', 'ruins', 'fsv830'],
    sources: [
      {
        label: 'Angulum Cluster — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Angulum_Cluster',
      },
    ],
    sections: [
      {
        id: 'angulum-env',
        heading: {
          ru: '1. Чем Ангулум отличается от обычного сезона',
          en: '1. Key Differences From Standard Systems',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: '[[angulum|Кластер Ангулум]] — особый экспедиционный режим от NOMA Shipping Group. У вас **всего один флот**, а перенесённые сюда чертежи временно блокируются в других звёздных системах до окончания вылазки.',
              en: 'The [[angulum|Angulum Cluster]] is a special NOMA expedition agreement. Explorers operate **one fleet only**, and blueprints assigned to the Cluster are locked from other star systems until extraction.',
            },
          },
          {
            type: 'list',
            items: [
              { ru: '**Нет служебных кораблей:** ресурсы добываются не на астероидах, а из плавающих обломков (**Floating Wreckages**) и руин.', en: '**No Utility Ships:** resupply comes from collecting **Floating Wreckages** and clearing ruins.' },
              { ru: '**Обязательный вспомогательный корабль:** каждый флот начинает с выданным [[aux-ship|FSV830]] (при желании на торговой станции можно купить **Ediacaran**).', en: '**Mandatory Auxiliary Ship:** NOMA provides a starting [[aux-ship|FSV830]] (you can purchase an **Ediacaran** at trading stations).' },
              { ru: '**Нет варпа вне зелёных кругов:** из-за сбоя пространства обычный варп не работает — безопасная эвакуация без потери добычи возможна только из зелёных **Warping Stability Zones**.', en: '**No Warp outside Stability Zones:** chaotic warping disables warp drives; extract valuables through green **Warping Stability Zones** without losing loot.' },
              { ru: '**Опасности среды:** высокоскоростные астероиды (2–7 км, нужно сбивать мощным оружием), потоки радиации трёх звёзд и десант на планету **Angulustone**.', en: '**Environmental hazards:** fast 2–7 km asteroids (destroyable by heavy weapons), tri-star radiation jets, and **Angulustone** planetary landings.' },
            ],
          },
        ],
      },
      {
        id: 'angulum-loot',
        heading: {
          ru: '2. Руины, торговля и главная награда',
          en: '2. Ruins, Trading & Rewards',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'tip',
            title: { ru: 'Берите десантные корабли!', en: 'Bring Siege / Control Ships!' },
            text: {
              ru: 'Военные руины (Eros Military Ruins) используют механику захвата — чтобы добить их и забрать лут, нужны корабли с осадным/десантным захватом вроде **NOMA M470** или **Mare Nubium (Assault)**.',
              en: 'Eros Military Ruins use the Control & Occupy mechanic — bring ships like **NOMA M470** or **Mare Nubium (Light Landing Ship)** to finish them off and claim drops.',
            },
          },
          {
            type: 'paragraph',
            text: {
              ru: 'С обломков и руин падают [[strategic-eq|стратегические активы]] империи Sacrum Chu (включая редкий грейд **LGLR**), ливреи, файлы линкоров и редкие архивы **Angulum Nameless**. Участие в уничтожении боевой крепости (Major Threat) даёт эмблему **Suppressor**.',
              en: 'Ruins and wreckages drop Sacrum Chu [[strategic-eq|Strategic Assets]] (including **LGLR** grade), liveries, damaged battleship data files, and rare **Angulum Nameless Archives**. Taking down the Major Threat battle fortress grants the **Suppressor** emblem.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'interlocutor-diplomacy',
    code: 'G-12',
    category: 'systems',
    level: 'advanced',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Дипломатия с каперами: соглашение Interlocutor (2025)',
      en: 'Privateer Diplomacy: Interlocutor Agreement (2025)',
    },
    summary: {
      ru: 'Максимум 400 Dawn Points, таблица очков сотрудничества, способность Negotiate Control, передача построек (апрель 2025) и модуль «Friendship».',
      en: 'Up to 400 Dawn Points, cooperation points table, Negotiate Control, building transfer patch (2025-04-16), and “Friendship” Core Parts.',
    },
    tags: ['interlocutor', 'agreement', 'diplomacy', 'privateers', 'dawn-points'],
    sources: [
      {
        label: 'Interlocutor Agreement — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Interlocutor_Agreement',
      },
      {
        label: 'Official Patch Update (2024-12-31 / 2025-01-02)',
        url: 'https://www.infinitelagrange.com/news/update/20241231/35106_1203454.html',
      },
    ],
    sections: [
      {
        id: 'interlocutor-mechanics',
        heading: {
          ru: '1. Новые возможности после обновлений 2025 года',
          en: '1. Key 2025 Mechanics & Updates',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Бывшее **Neutrals’ Agreement** (переименовано **02.01.2025**) вместе с Prospector даёт **самый высокий потолок наград — до 400 Dawn Points** (при условии открытия **6-й зоны базы**). Подписывается в первые 48 часов стандартной системы.',
              en: 'Formerly **Neutrals’ Agreement** (renamed **2025-01-02**), Interlocutor ties with Prospector for the **highest reward cap: 400 Dawn Points** (requires unlocking **Base Zone 6**). Signed within the first 48 hours.',
            },
          },
          {
            type: 'list',
            items: [
              { ru: '**Encrypted Comm Command Center (TE):** открывает **+2 слота операций флота**. На **4 уровне** позволяет просить [[privateer|каперов]] помочь в атаке за очки сотрудничества.', en: '**Encrypted Comm Command Center (TE):** adds **+2 max fleet operations**. At **Lv.4**, unlocks calling allied [[privateer|privateers]] to assist attacks.' },
              { ru: '**Negotiate Control (02.01.2025):** стыкуйтесь к дружелюбному или нейтральному объекту и за ускорения + uEcoins временно перехватывайте его эффекты (дивиденды добычи, паки ресурсов) без войны.', en: '**Negotiate Control (2025-01-02):** moor at neutral/cordial objects and spend Speedups + uEcoins to temporarily borrow their control effects without combat.' },
              { ru: '**Патч 16.04.2025:** позволяет передавать **собственные постройки** каперам, создавая новые базы для сотрудничества (стартовый уровень до **Lv.4**).', en: '**Patch 2025-04-16:** allows transferring **your own buildings** to privateers to establish new cooperative outposts (starting up to **Lv.4**).' },
              { ru: '**Модуль «Friendship» — Interlocutor Core Parts:** +50% длительность Negotiate Control, +5 аванпостов связи, скидки −10 очков/ускорений и спецэффект **Assist Guard** (охрана построек союзника флотом аванпоста Lv.5+).', en: '**“Friendship” Core Parts:** +50% Negotiate Control duration, +5 liaison outposts, −10 point/speedup costs, and **Assist Guard** (dispatch Lv.5+ outpost fleet to guard ally buildings).' },
            ],
          },
        ],
      },
      {
        id: 'interlocutor-table',
        heading: {
          ru: '2. Таблица очков сотрудничества → Dawn Points',
          en: '2. Cooperation Points → Dawn Points',
        },
        blocks: [
          {
            type: 'table',
            headers: [
              { ru: 'Очки (серверы после 19.06.2024)', en: 'Points (Post 2024-06-19)' },
              { ru: 'Старые пороги', en: 'Legacy Threshold' },
              { ru: 'Dawn Points', en: 'Dawn Points' },
            ],
            rows: [
              [{ ru: '50', en: '50' }, { ru: '100', en: '100' }, { ru: '50', en: '50' }],
              [{ ru: '120', en: '120' }, { ru: '200', en: '200' }, { ru: '100', en: '100' }],
              [{ ru: '200', en: '200' }, { ru: '500', en: '500' }, { ru: '150', en: '150' }],
              [{ ru: '400', en: '400' }, { ru: '1 000', en: '1,000' }, { ru: '200', en: '200' }],
              [{ ru: '750', en: '750' }, { ru: '1 500', en: '1,500' }, { ru: '250', en: '250' }],
              [{ ru: '1 200', en: '1,200' }, { ru: '2 000', en: '2,000' }, { ru: '300', en: '300' }],
              [{ ru: '2 500', en: '2,500' }, { ru: '3 000', en: '3,000' }, { ru: '350', en: '350' }],
              [{ ru: '4 000', en: '4,000' }, { ru: '4 000', en: '4,000' }, { ru: '400 ★', en: '400 ★' }],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'city-siege-orgs',
    code: 'G-13',
    category: 'systems',
    level: 'intermediate',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Осады городов (Space Stations) и организации',
      en: 'Space Station Sieges & Organizations',
    },
    summary: {
      ru: 'Чем одиночные города отличаются от составных (Lv.6–10), составы гарнизонов, цвета на карте и лимиты Union / Guild / Clan.',
      en: 'Stand-Alone vs Composite stations (Lv.6–10), defense fleets, ownership color codes, and Union / Guild / Clan limits.',
    },
    tags: ['city', 'siege', 'station', 'union', 'community'],
    sources: [
      {
        label: 'Space Station — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Space_Station',
      },
    ],
    sections: [
      {
        id: 'station-types',
        heading: {
          ru: '1. Одиночные vs Составные станции (правила захвата)',
          en: '1. Stand-Alone vs Composite Stations',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: '[[space-station|Космические станции]] (бывшие «города») делятся на два типа: **Stand-Alone** (тренировка осад и ресурсы) и **Composite** (главная станция + 2 или более подстанций). В рейтинг оккупации засчитываются **только составные станции**.',
              en: '[[space-station|Space stations]] (formerly “space cities”) are either **Stand-Alone** (resource & practice targets) or **Composite** (main station + 2+ sub-stations). Only composite stations count toward occupancy ratings.',
            },
          },
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Главную станцию нельзя бить напрямую!', en: 'Main Station Cannot Be Attacked Directly!' },
            text: {
              ru: 'Чтобы захватить главную станцию составного города (Lv.6–10), **одна и та же организация** должна одновременно контролировать **все её подстанции**. Только тогда права владения (включая Врата Лагранжа или маяки внутри города) перейдут к вам.',
              en: 'To flip a Composite main station (Lv.6–10), **one single union** must simultaneously occupy **all sub-stations**. Only then does ownership of the main hub (and any Lagrange Gate inside) transfer.',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Уровень', en: 'Level' },
              { ru: 'Структура', en: 'Structure' },
              { ru: 'Охрана (Wiki)', en: 'Defense Fleets (Wiki)' },
            ],
            rows: [
              [{ ru: 'Lv. 2', en: 'Lv. 2' }, { ru: 'Всегда одиночная', en: 'Always stand-alone' }, { ru: '8× флотов Lv.16 (фрегаты + эсминцы)', en: '8× Lv.16 (frigates & destroyers)' }],
              [{ ru: 'Lv. 3', en: 'Lv. 3' }, { ru: 'Всегда одиночная (столица старта)', en: 'Always stand-alone (starter capital)' }, { ru: '16× флотов Lv.24 (+ крейсеры)', en: '16× Lv.24 (+ cruisers)' }],
              [{ ru: 'Lv. 5', en: 'Lv. 5' }, { ru: 'Одиночная или подстанция Lv.6', en: 'Stand-alone or Lv.6 sub-station' }, { ru: 'Авиация, эсминцы, крейсеры и БК', en: 'Aircraft, destroyers, cruisers & BCs' }],
              [{ ru: 'Lv. 6', en: 'Lv. 6' }, { ru: 'Главная + 2+ подстанции Lv.5', en: 'Main + 2+ Lv.5 sub-stations' }, { ru: 'Засчитывается в рейтинг', en: 'Counts toward occupancy' }],
              [{ ru: 'Lv. 7', en: 'Lv. 7' }, { ru: 'Всегда составная (главная + суб. Lv.7)', en: 'Composite (main + Lv.7 subs)' }, { ru: 'Тяжёлые гарнизоны', en: 'Heavy garrison fleets' }],
              [{ ru: 'Lv. 9–10', en: 'Lv. 9–10' }, { ru: 'Суб. Lv.9 → единственная Lv.10 на сервер', en: 'Lv.9 subs → unique Lv.10 per system' }, { ru: 'Максимальная награда и контроль', en: 'System centerpiece' }],
            ],
          },
        ],
      },
      {
        id: 'colors-and-orgs',
        heading: {
          ru: '2. Цвета на карте и виды организаций',
          en: '2. Map Colors & Organization Types',
        },
        blocks: [
          {
            type: 'list',
            items: [
              { ru: '**Цвета городов:** Жёлтый — нейтральные ИИ; Красный — враги / каперы; Оранжевый — чужой нейтральный союз; Бирюзовый — союзник; Синий — ваш союз.', en: '**Ownership colors:** Yellow (neutral NPC), Red (hostile/privateers/enemies), Orange (other unions), Teal (ally), Blue (your union).' },
              { ru: '**Трожит (Trojite):** очки рейтинга со станций в системах Trojite начисляются ежедневно в **00:00 UTC** и остаются за владельцем навсегда.', en: '**Trojite scoring:** active Trojite composite stations award permanent rating points daily at **00:00 UTC**.' },
              { ru: '**Форматы [[org|организаций]]:** Юнион (`100` чел.), Гильдия (`50` чел.), Клан (`30` чел.) до 50 уровня; объединяются в **Community** (варп по чужим стройкам внутри Community отключён).', en: '**[[org|Organizations]]:** Union (`100`), Guild (`50`), Clan (`30`), max Lv.50; can link into **Communities** (note: cross-org warp to structures stays disabled).' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'super-capitals-battleship',
    code: 'G-14',
    category: 'combat',
    level: 'advanced',
    status: 'verified',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Сверхтяжёлые корабли: модули БК и линкор Warspite',
      en: 'Super Capitals: BC Modules & Warspite Battleship',
    },
    summary: {
      ru: 'Зона 7, уклонение 40%, сменные модули вместо вариантов, временный Indefatigable и единственный в игре линкор Warspite из Ангулума.',
      en: 'Zone 7 Super Capital Shipyard, 40% BC evasion, modular swapping, temporary Indefatigable, and the Angulum-exclusive Warspite battleship.',
    },
    tags: ['battlecruiser', 'battleship', 'warspite', 'modules', 'super-capital'],
    sources: [
      {
        label: 'Battlecruiser — Infinite Lagrange Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Battlecruiser',
      },
      {
        label: 'Warspite & Battleships — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Warspite',
      },
      {
        label: 'Battleships — Wiki',
        url: 'https://infinite-lagrange.fandom.com/wiki/Battleships',
      },
    ],
    sections: [
      {
        id: 'bc-rules',
        heading: {
          ru: '1. Особенности линейных крейсеров (БК)',
          en: '1. Battlecruiser Core Rules',
        },
        blocks: [
          {
            type: 'list',
            items: [
              { ru: 'Постройка возможна только с **7-й зоны базы**: требуются `Battlecruiser Dockyard` + `Super Capital Shipyard I` (или II через стыковку).', en: 'Built starting in **Base Zone 7** via `Battlecruiser Dockyard` + `Super Capital Shipyard I` (or docked II).' },
              { ru: 'Базовое **аварийное уклонение всех БК — 40%** (выше крейсеров 30%, эсминцев 20% и корветов 10%).', en: 'All battlecruisers share **40% emergency evasion** (above cruisers 30%, destroyers 20%, corvettes 10%).' },
              { ru: 'Вместо вариантов (A/B/C) у всех сверхтяжёлых кораблей стоят **сменные модули** (`Ultra Type`), разблокировка небазового модуля стоит 10 тех-очков.', en: 'Instead of variants (A/B/C), super capitals equip **swappable modules** (`Ultra Type`).' },
              { ru: '**Indefatigable** выдаётся только как временный чертёж на серверах GMC/Node и не имеет модулей.', en: '**Indefatigable** is available only as a temporary blueprint in GMC/Node servers without modules.' },
            ],
          },
        ],
      },
      {
        id: 'warspite-bb',
        heading: {
          ru: '2. Линкор Warspite — единственный корабль класса Battleship',
          en: '2. Warspite — The Game’s Only Battleship',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: { ru: 'Эксклюзив кластера Angulum', en: 'Angulum Cluster Exclusive' },
            text: {
              ru: '[[angulum|Кластер Ангулум]] — единственный способ собрать **Warspite - Assault Battleship** по фрагментам. Базовая огневая мощь по Wiki: **`53 656` анти-корабельный**, **`1 530` ПВО**, **`21 760` осада** (плюс 4 осадных БПЛА CST-6 и +15% ионного урона).',
              en: 'The [[angulum|Angulum Cluster]] is the sole source of **Warspite - Assault Battleship** fragments. Verified Wiki firepower: **`53,656` anti-ship**, **`1,530` AA**, **`21,760` siege** (plus 4 CST-6 Siege UAVs & +15% ion damage).',
            },
          },
          {
            type: 'paragraph',
            text: {
              ru: 'Для ремонта Warspite на базе обязателен `Battlecruiser Dockyard`. Постоянные тех-очки для класса Battleship нельзя выбить из обычных техфайлов — они получаются **только при повторной сборке полного чертежа** из фрагментов.',
              en: 'Repairing Warspite requires the `Battlecruiser Dockyard`. Permanent Battleship Tech Points cannot drop from standard tech files — you must **reassemble a duplicate full blueprint** from fragments.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'author-template',
    code: 'TPL-01',
    category: 'template',
    level: 'intermediate',
    status: 'template',
    readMinutes: 2,
    updated: '2026-12',
    title: {
      ru: 'Шаблон новой статьи (для ваших авторских гайдов)',
      en: 'Article Template (For Your Custom Guides)',
    },
    summary: {
      ru: 'Демонстрация всех блоков оформления: списков, таблиц, предупреждений, подсказок и ссылок на словарь.',
      en: 'Showcases all available article components: lists, tables, callouts, warnings, and inline glossary chips.',
    },
    tags: ['template', 'author'],
    sections: [
      {
        id: 'intro',
        heading: {
          ru: '1. Короткий вводный блок (зачем это новичку)',
          en: '1. Short Intro (Why a Beginner Needs This)',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Любой термин из словаря — например [[cp]], [[adjustment]], [[mining-platform]], [[strategic-eq]] или [[org]] — автоматически превращается в интерактивную подсказку прямо внутри текста.',
              en: 'Any glossary ID — e.g. [[cp]], [[adjustment]], [[mining-platform]], [[strategic-eq]], or [[org]] — automatically renders as an inline clickable tooltip.',
            },
          },
        ],
      },
      {
        id: 'blocks',
        heading: {
          ru: '2. Примеры врезок и советов',
          en: '2. Callout Block Styles',
        },
        blocks: [
          {
            type: 'callout',
            variant: 'tip',
            title: { ru: 'Совет (tip)', en: 'Tip Callout' },
            text: {
              ru: 'Зелёный блок для полезных приёмов и рекомендаций вашего союза.',
              en: 'Emerald callout used for pro tips and squad shortcuts.',
            },
          },
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Частая ошибка (warning)', en: 'Warning Callout' },
            text: {
              ru: 'Янтарный блок для ловушек, на которых новички чаще всего теряют ресурсы.',
              en: 'Amber callout highlighting common resource traps.',
            },
          },
        ],
      },
    ],
  },
];
