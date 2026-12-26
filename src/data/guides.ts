import type { GuideArticle } from '../types';

export const GUIDES: GuideArticle[] = [
  {
    id: 'first-2-hours',
    code: 'G-01',
    category: 'start',
    level: 'beginner',
    status: 'sample',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Первые 2 часа в системе: быстрый старт',
      en: 'First 2 Hours in a System: Fast Start',
    },
    summary: {
      ru: 'Пример стартового гайда: приоритеты первых уровней базы, запуск добычи и безопасный фарм каперов.',
      en: 'Sample starter guide covering early base upgrades, mining setup, and safe privateer farming.',
    },
    tags: ['start', 'base', 'mining', 'privateers'],
    sections: [
      {
        id: 'base-rush',
        heading: {
          ru: '1. Что качать на базе в первую очередь',
          en: '1. First Base Upgrade Priorities',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'На старте игры ресурсы почти полностью идут из сюжетных миссий, поэтому главная задача — не распыляться на лишние здания и быстрее открыть расширение базы. Как только появятся первые [[utility|служебные корабли]], сразу отправляйте их на ближайшие астероиды с металлом.',
              en: 'Early resources come mostly from starter missions, so avoid unnecessary buildings and rush base expansion unlocks. As soon as your first [[utility|utility ships]] finish, deploy them on nearby metal nodes immediately.',
            },
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                ru: 'Для перехода на 2 уровень базы сфокусируйтесь на верфи (Capital Shipyard I до 4 ур.), складе (Warehouse I до 4 ур.) и порте (Generic Port I до 3 ур.).',
                en: 'To reach Base Level 2, prioritize Capital Shipyard I (Lv.4), Warehouse I (Lv.4), and Generic Port I (Lv.3).',
              },
              {
                ru: 'Постройте док служебных кораблей 1 уровня — больше 1 уровня на старте не требуется.',
                en: 'Build a Utility Ship Dockyard Lv.1 — you do not need to push it past Lv.1 right away.',
              },
              {
                ru: 'Отправьте 2 первых шахтёра (при желании добавьте FG300 Recon для быстрого [[warp|варпа]]) на пыль и металл.',
                en: 'Deploy your first 2 utility ships (optionally paired with FG300 Recon for faster [[warp|warp]]) on dust and metal.',
              },
              {
                ru: 'Приоритет ресурсов на старте: Металл → Пыль → Кристалл → Дейтерий.',
                en: 'Early resource priority: Metal → Dust → Crystal → Deuterium.',
              },
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            title: { ru: 'Лайфхак новичка', en: 'Beginner Tip' },
            text: {
              ru: 'Когда фармите [[privateer|каперов]] рядом с базой, отключайте автовозврат флота (Auto-Return). Флот останется на точке, и вы сэкономите кучу времени на перелётах.',
              en: 'When clearing nearby [[privateer|privateers]], turn off Auto-Return. Your fleet stays on site and saves significant travel time.',
            },
          },
        ],
      },
      {
        id: 'shield-and-pve',
        heading: {
          ru: '2. Мирный щит и первые бои',
          en: '2. Peace Shield & First Battles',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'После завершения обучения вы получите базовый [[peace-shield|мирный щит]]. Помните: ручной щит (3 часа работы / 5 часов откат) блокирует любые ваши атаки, включая нападение на ИИ-каперов. Не включайте его перед фармом.',
              en: 'Once the tutorial shield expires, remember that the manual [[peace-shield|Peace Shield]] (3h duration / 5h cooldown) prevents launching any attacks — even against AI privateers.',
            },
          },
          {
            type: 'callout',
            variant: 'info',
            title: { ru: 'Заметка к каркасу', en: 'Skeleton Note' },
            text: {
              ru: 'Этот раздел служит примером. Здесь можно позже добавить ваши собственные скриншоты, таблицы времени постройки и советы вашего союза.',
              en: 'This guide is a starter example. Later we can enrich it with your own screenshots, build timers, and squad recommendations.',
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
    status: 'sample',
    readMinutes: 3,
    updated: '2026-12',
    title: {
      ru: 'Проксима, техфайлы и F2P-стратегия',
      en: 'Proxima, Tech Files & F2P Strategy',
    },
    summary: {
      ru: 'На что тратить премиум-валюту без доната, как работают дубликаты чертежей и сброс тех-очков раз в сезон.',
      en: 'Where free-to-play players should spend Proxima Coin, how blueprint duplicates work, and the seasonal TP reset.',
    },
    tags: ['economy', 'proxima', 'f2p', 'tech-files'],
    sections: [
      {
        id: 'proxima-spending',
        heading: {
          ru: 'Куда тратить Проксима-монеты',
          en: 'Best Ways to Spend Proxima Coin',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Главная цель новичка без доната — стабильно собирать новые [[tech-file|техфайлы]], не сливая [[proxima|Проксима-монеты]] на дорогие ускорения или случайные разовые покупки.',
              en: 'For free-to-play accounts, steady access to [[tech-file|tech files]] matters far more than spending [[proxima|Proxima Coin]] on impatience speedups.',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Покупка', en: 'Item' },
              { ru: 'Цена', en: 'Cost' },
              { ru: 'Совет для новичка', en: 'F2P Verdict' },
            ],
            rows: [
              [
                { ru: 'Скидочный Black Market Tech File', en: 'Discounted Black Market Tech File' },
                { ru: '150 Proxima', en: '150 Proxima' },
                { ru: 'Лучшая ежедневная покупка', en: 'Best recurring daily value' },
              ],
              [
                { ru: 'Tech Point Restoration', en: 'Tech Point Restoration' },
                { ru: '500 Proxima', en: '500 Proxima' },
                { ru: '1 раз за сезон, если нужно перенести TP', en: '1 per season for resetting permanent TP' },
              ],
              [
                { ru: 'Dawn Financial Plan', en: 'Dawn Financial Plan' },
                { ru: '1000 Proxima (возврат >)', en: 'Investment plan' },
                { ru: 'Окупается при регулярной игре', en: 'High return if playing actively' },
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Важно про Phase I (стартовый сервер)', en: 'Important Phase I Notice' },
            text: {
              ru: 'Не забудьте забрать бесплатный чертёж [[bc|ST59]] на 50-м уровне Partnership Agreement в стартовой системе [[dawn|Dawn]] — этот гарантированный ящик выдаётся только в первом сезоне!',
              en: 'Be sure to claim the guaranteed [[bc|ST59]] blueprint at Level 50 of the Partnership Agreement during your [[dawn|Beginner System]] — it is Phase I exclusive!',
            },
          },
        ],
      },
      {
        id: 'tp-reset-guide',
        heading: {
          ru: 'Временные и постоянные тех-очки',
          en: 'Temporary vs Permanent Tech Points',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Ошибки с [[tp|тех-очками]] не страшны: опыт из боёв (временные очки) всегда можно перераспределить, а постоянные очки из дубликатов можно сбросить через [[tp-reset|Tech Point Restoration]] в магазине Dawn Point (строго 1 раз за сезон, перенос только внутри одного класса кораблей).',
              en: 'Early [[tp|Tech Point]] mistakes are recoverable: combat XP points can be reallocated, and permanent points can be refunded with [[tp-reset|Tech Point Restoration]] once per season within the same ship class.',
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
    status: 'sample',
    readMinutes: 4,
    updated: '2026-12',
    title: {
      ru: 'Ряды, броня и почему «большой ДПМ» обманывает',
      en: 'Rows, Armor & Why Raw DPM Misleads',
    },
    summary: {
      ru: 'Базовая математика боя: передний/средний/задний ряд, плоская физическая броня против процентного энергощита и эвазия.',
      en: 'Core combat math: front/mid/back rows, flat armor vs percentage energy resist, and emergency evasion.',
    },
    tags: ['combat', 'armor', 'rows', 'dph'],
    sections: [
      {
        id: 'armor-math',
        heading: {
          ru: 'Почему пушки FG300 почти не пробивают крейсеры',
          en: 'Why FG300 Cannons Barely Scratch Cruisers',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Физическая [[armor|броня]] вычитается из каждого отдельного выстрела. Например, пушка FG300 наносит 30 [[alpha|разового урона (DPH)]], а у крейсера CAS066 броня равна 50. Из-за этого урон падает до минимального порога 10% (всего 3 урона за выстрел!).',
              en: 'Physical [[armor|armor]] reduces every hit by a flat amount. FG300 cannons deal 30 [[alpha|alpha damage (DPH)]], while a CAS066 cruiser has 50 armor — clamping hits straight down to the 10% minimum floor (just 3 damage per shot!).',
            },
          },
          {
            type: 'table',
            headers: [
              { ru: 'Класс корабля', en: 'Ship Class' },
              { ru: 'Типичная база брони', en: 'Typical Base Armor' },
              { ru: 'Что лучше пробивает', en: 'Effective Counter' },
            ],
            rows: [
              [
                { ru: 'Фрегат', en: 'Frigate' },
                { ru: '~5', en: '~5' },
                { ru: 'Скорострельные пушки', en: 'Rapid-fire weapons' },
              ],
              [
                { ru: 'Эсминец', en: 'Destroyer' },
                { ru: '~20', en: '~20' },
                { ru: 'Средний калибр / ракеты', en: 'Medium guns / missiles' },
              ],
              [
                { ru: 'Крейсер', en: 'Cruiser' },
                { ru: '~50', en: '~50' },
                { ru: 'Торпеды, рельсотроны, энергия', en: 'Torpedoes, railguns, energy' },
              ],
              [
                { ru: 'Лин. крейсер', en: 'Battlecruiser' },
                { ru: '160–240', en: '160–240' },
                { ru: 'Высокий DPH и [[energy-shield|энергооружие]]', en: 'High DPH & energy weapons' },
              ],
            ],
          },
        ],
      },
      {
        id: 'rows-and-evasion',
        heading: {
          ru: 'Ряды построения и аварийное уклонение',
          en: 'Formation Rows & Emergency Evasion',
        },
        blocks: [
          {
            type: 'paragraph',
            text: {
              ru: 'Все корабли занимают фиксированный [[row|ряд]]: передний, средний или задний. Корабли переднего ряда принимают прямой огонь на себя, защищая хрупкий урон позади. При падении здоровья до критического уровня может сработать [[evasion|аварийное уклонение]] — корабль вернётся на базу под ремонт.',
              en: 'Ships occupy fixed [[row|combat rows]]. Frontline hulls shield mid- and back-row damage dealers from direct fire. When critically damaged, [[evasion|emergency evasion]] can save a ship for repair instead of full destruction.',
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
      ru: 'Шаблон новой статьи (для ваших будущих гайдов)',
      en: 'Article Template (For Your Future Guides)',
    },
    summary: {
      ru: 'Демонстрация всех блоков оформления: списков, таблиц, предупреждений, подсказок и ссылок на словарь.',
      en: 'Showcases all available article components: lists, tables, callouts, warnings, and inline glossary chips.',
    },
    tags: ['template', 'author', 'wip'],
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
              ru: 'Здесь пишется 2–3 простых предложения без воды. Любой термин из словаря (например, [[cp]], [[tp]], [[hub]], [[agreement]]) автоматически превращается во всплывающую подсказку.',
              en: 'Write 2–3 clear sentences here. Any glossary ID (e.g., [[cp]], [[tp]], [[hub]], [[agreement]]) automatically becomes an interactive inline tooltip.',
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
              ru: 'Зелёный блок для полезных приёмов и рекомендаций от опытных игроков.',
              en: 'Emerald callout used for pro tips and practical shortcuts.',
            },
          },
          {
            type: 'callout',
            variant: 'warning',
            title: { ru: 'Частая ошибка (warning)', en: 'Warning Callout' },
            text: {
              ru: 'Янтарный блок для вещей, на которых новички чаще всего теряют ресурсы или время.',
              en: 'Amber callout highlighting common traps where new players waste resources.',
            },
          },
          {
            type: 'list',
            items: [
              { ru: 'Обычный маркированный пункт с ключевой мыслью', en: 'Bullet item with a concise takeaway' },
              { ru: 'Пункт, который позже легко перевести или дополнить', en: 'Easy to translate, edit, or reorder later' },
            ],
          },
        ],
      },
    ],
  },
];
