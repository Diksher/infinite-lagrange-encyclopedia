import type { GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'cp',
    code: 'CP',
    category: 'ships',
    term: { ru: 'Очки командования (ОК / CP)', en: 'Command Points (CP)' },
    shortDef: {
      ru: 'Лимит размера флота. Каждый корабль занимает фиксированное число ОК.',
      en: 'Fleet size capacity limit. Every ship occupies a fixed CP cost.',
    },
    fullDef: {
      ru: 'Каждый корабль требует определённое количество очков командования (например, фрегат FG300 — 3 ОК, крейсер CAS066 — 18 ОК, линейный крейсер ST59 — 28 ОК). Максимальный лимит флота растёт по мере прокачки порта и центрального района базы.',
      en: 'Every hull consumes Command Points (e.g., FG300 frigate costs 3 CP, CAS066 cruiser 18 CP, ST59 battlecruiser 28 CP). Your max fleet CP expands as you upgrade your Port and Central District.',
    },
    aliases: ['ok', 'ок', 'cp', 'command points', 'очки командования', 'командование'],
  },
  {
    id: 'tp',
    code: 'TP',
    category: 'ships',
    term: { ru: 'Тех-очки (TP)', en: 'Tech Points (TP)' },
    shortDef: {
      ru: 'Очки для улучшения модулей конкретного чертежа корабля.',
      en: 'Points spent to upgrade weapons, armor, engines, or utility systems on a blueprint.',
    },
    fullDef: {
      ru: 'Бывают двух типов: временные (набираются опытом в бою и добыче, сбрасываются при переходе в новый сезон) и постоянные (получаются из дубликатов чертежей и техфайлов, сохраняются навсегда и общие для всех вариантов одной модели).',
      en: 'Comes in two types: temporary TP (earned via combat/mining XP, reset between star systems) and permanent TP (from duplicate blueprints/tech files, kept permanently and shared across variants of the same hull).',
    },
    aliases: ['tp', 'тех очки', 'тех-очки', 'tech points', 'очки технологий'],
  },
  {
    id: 'tp-reset',
    code: 'RST',
    category: 'economy',
    term: { ru: 'Сброс тех-очков', en: 'Tech Point Restoration' },
    shortDef: {
      ru: 'Предмет в магазине Dawn Point (500 Проксима), доступный 1 раз за сезон.',
      en: 'Dawn Point Store item (500 Proxima) available once per star system season.',
    },
    fullDef: {
      ru: 'Позволяет снять все постоянные тех-очки с одной модели корабля и перераспределить их на другие корабли того же класса (например, с эсминца на другой эсминец). В магазине доступен только 1 раз за сезон.',
      en: 'Resets all permanent Tech Points invested in one ship model so you can reallocate them to another ship of the same class. Limited to 1 purchase per season for 500 Proxima Coin.',
    },
    aliases: ['reset', 'ресет', 'сброс', 'restoration'],
  },
  {
    id: 'armor',
    code: 'ARM',
    category: 'combat',
    term: { ru: 'Броня (физическая защита)', en: 'Armor (Physical Defense)' },
    shortDef: {
      ru: 'Вычитает фиксированное число урона из каждого физического попадания (минимум 10% проходит).',
      en: 'Subtracts a flat value from each incoming physical hit (minimum 10% damage floor).',
    },
    fullDef: {
      ru: 'Физическая броня снижает урон каждого отдельного снаряда/ракеты/торпеды на своё значение. Поэтому пушки с мелким уроном за выстрел (например, 30 у FG300) почти не пробивают крейсер с бронёй 50 — всегда проходит минимум 10% базового урона.',
      en: 'Armor reduces physical damage per individual hit. Rapid-fire guns with low alpha (like FG300’s 30 per shot) struggle badly against cruisers with 50 armor — hits are clamped down to a 10% minimum damage floor.',
    },
    aliases: ['armor', 'броня', 'физ броня'],
  },
  {
    id: 'energy-shield',
    code: 'EM%',
    category: 'combat',
    term: { ru: 'Энергощит / сопротивление энергии', en: 'Energy Shield / Resistance' },
    shortDef: {
      ru: 'Процентное снижение урона от ионных, плазменных и лучевых орудий.',
      en: 'Percentage damage reduction against energy weapons (ion, plasma, beam).',
    },
    fullDef: {
      ru: 'В отличие от физической брони, сопротивление энергии работает в процентах от входящего урона. Некоторые тяжёлые корабли (например, ST59 с модулем C2) способны разогнать энергощит очень высоко.',
      en: 'Unlike flat physical armor, energy resistance reduces energy damage by a percentage. Certain capital ships (such as the ST59 with its C2 armor module) can stack this very high.',
    },
    aliases: ['shield', 'щит', 'энергощит', 'energy resist'],
  },
  {
    id: 'alpha',
    code: 'DPH',
    category: 'combat',
    term: { ru: 'Альфа-урон (DPH)', en: 'Alpha Damage (DPH)' },
    shortDef: {
      ru: 'Урон за один выстрел/торпеду. Ключевой параметр для пробития брони.',
      en: 'Damage per single hit/shell/torpedo. Crucial for overcoming armor.',
    },
    fullDef: {
      ru: 'Высокий DPH позволяет оружию терять меньше процентов урона на броне цели. Поэтому в поздней игре ценится не только общий ДПМ, но и разовый урон каждого попадания.',
      en: 'High DPH loses a smaller fraction of damage to flat armor reduction. That is why late-game DPS comparisons always look at both raw DPM and Damage Per Hit.',
    },
    aliases: ['alpha', 'dph', 'альфа', 'разовый урон'],
  },
  {
    id: 'row',
    code: 'ROW',
    category: 'combat',
    term: { ru: 'Ряды построения (Перед / Сред / Зад)', en: 'Combat Rows (Front / Mid / Back)' },
    shortDef: {
      ru: 'Позиция корабля в бою. Прямое оружие сначала бьёт по ближнему ряду.',
      en: 'Default battle formation slot. Direct weapons generally engage the nearest row first.',
    },
    fullDef: {
      ru: 'Корабли автоматически встают в передний, средний или задний ряд согласно характеристике чертежа. Прочные корабли переднего ряда (например, FG300 Armored или CAS066) принимают удар на себя и при низком HP могут отступить в средний ряд.',
      en: 'Every blueprint has a fixed row (with rare exceptions like ST59’s strategy swap). Front-row tanks absorb fire first to shield fragile mid- and back-row damage dealers.',
    },
    aliases: ['row', 'ряды', 'ряд', 'передний ряд', 'задний ряд', 'front row'],
  },
  {
    id: 'evasion',
    code: 'EVA',
    category: 'combat',
    term: { ru: 'Аварийное уклонение (Эвазия)', en: 'Emergency Evasion' },
    shortDef: {
      ru: 'Шанс корабля сбежать из боя при падении прочности до критической отметки.',
      en: 'Chance for a heavily damaged player ship to retreat instead of being destroyed.',
    },
    fullDef: {
      ru: 'Шанс срабатывания зависит от класса корабля (например, у крейсеров он около 30%). Выживший корабль возвращается на базу и его можно починить за ресурсы вместо полной перестройки.',
      en: 'Triggered when a ship drops near zero HP, saving you the full rebuild time/cost. Different ship classes have different base evasion rates (e.g., cruisers ~30%).',
    },
    aliases: ['evasion', 'эвазия', 'уклонение', 'аварийное уклонение'],
  },
  {
    id: 'warp',
    code: 'WRP',
    category: 'mechanics',
    term: { ru: 'Варп (гиперпрыжок)', en: 'Warp Drive' },
    shortDef: {
      ru: 'Быстрое перемещение флота между операциями на дальней дистанции.',
      en: 'High-speed travel mode used over longer routes inside star systems.',
    },
    fullDef: {
      ru: 'Скорость флота определяется самым медленным кораблём в составе! Если отправить быстрые разведчики (FG300 Recon) на точку, другие флоты смогут прыгать к этой операции по варпу.',
      en: 'A fleet travels at the speed of its slowest ship. Sending a fast recon hull ahead lets your heavier combat fleets warp directly into an operation zone.',
    },
    aliases: ['warp', 'варп', 'прыжок'],
  },
  {
    id: 'utility',
    code: 'UTL',
    category: 'economy',
    term: { ru: 'Служебные корабли (X8 / X10 / X20)', en: 'Utility Ships (X8 / X10 / X20)' },
    shortDef: {
      ru: 'Шахтёры, которые добывают металл, кристалл и дейтерий из астероидов.',
      en: 'Mining ships that harvest Metal, Crystal, and Deuterium from asteroid belts.',
    },
    fullDef: {
      ru: 'Основа вашей экономики. При прокачке служебных кораблей в первую очередь качают скорость добычи. На ранних этапах к малым (X8) и средним (X10) шахтёрам выгодно добавлять грузовой AC721 Logistics для увеличения трюма.',
      en: 'The backbone of your economy. Prioritize Mining Speed tech upgrades first. Early on, pairing X8 or X10 utility ships with an AC721 Heavy Logistics destroyer boosts haul efficiency.',
    },
    aliases: ['utility', 'шахтеры', 'шахтёры', 'майнеры', 'x8', 'x10', 'x20'],
  },
  {
    id: 'privateer',
    code: 'PVE',
    category: 'combat',
    term: { ru: 'Каперы (пираты / Privateers)', en: 'Privateers (NPC Pirates)' },
    shortDef: {
      ru: 'Нейтральные флоты ИИ для фарма опыта, ресурсов и квестов на старте.',
      en: 'AI enemy fleets farmed for combat XP, tech points, and early missions.',
    },
    fullDef: {
      ru: 'Уничтожение каперов — основной способ быстро прокачать временные тех-очки боевых кораблей. Важный лайфхак новичка: отключайте автовозврат после боя, чтобы не тратить время и операции на полёты туда-сюда.',
      en: 'Fighting privateers is the main early source of temporary Tech Points. Tip: disable Auto-Return when clearing clusters nearby to save travel time.',
    },
    aliases: ['privateer', 'каперы', 'пираты', 'npc'],
  },
  {
    id: 'peace-shield',
    code: 'SHD',
    category: 'mechanics',
    term: { ru: 'Мирный щит (Peace Shield)', en: 'Peace Shield' },
    shortDef: {
      ru: 'Временная защита базы от атак игроков. Ручной щит длится 3 часа.',
      en: 'Temporary base protection against player attacks. Manual shield lasts 3 hours.',
    },
    fullDef: {
      ru: 'Ручной щит действует 3 часа с перезарядкой 5 часов. Пока активен ручной щит, вы не можете запускать атаки даже против ИИ-каперов (но корабли в полёте можно вернуть на базу).',
      en: 'The manual Peace Shield lasts 3 hours with a 5-hour cooldown. Unlike the starter shield, activating it blocks you from launching any attacks — even against NPC privateers.',
    },
    aliases: ['shield', 'мирный щит', 'щит базы', 'peace shield'],
  },
  {
    id: 'proxima',
    code: 'PRX',
    category: 'economy',
    term: { ru: 'Проксима-монеты (Proxima Coin)', en: 'Proxima Coin' },
    shortDef: {
      ru: 'Главная премиум-валюта игры. Для F2P основной расход — ящики по 150.',
      en: 'Primary premium currency. For F2P, mostly saved for discounted 150-coin tech files.',
    },
    fullDef: {
      ru: 'Добывается из Dawn Financial Plan, соглашений партнёрства и рейтингов. Самая выгодная регулярная трата для игроков без доната — скидочные Black Market Tech Files за 150 Проксима.',
      en: 'Earned through the Dawn Financial Plan, Partnership Agreements, and seasonal rewards. Best recurring F2P value is the daily 150 Proxima discounted Black Market Tech File.',
    },
    aliases: ['proxima', 'проксима', 'кристаллы донат', 'монеты'],
  },
  {
    id: 'tech-file',
    code: 'BP',
    category: 'economy',
    term: { ru: 'Техфайлы / Чертежи (Blueprints)', en: 'Tech Files / Blueprints' },
    shortDef: {
      ru: 'Контейнеры со случайным шансом выбить новый корабль или тех-очки.',
      en: 'Loot boxes granting random ship blueprints, variants, or Tech Points.',
    },
    fullDef: {
      ru: 'Почти все новые корабли открываются случайно из техфайлов. Даже если выпал дубликат — вы получаете тех-очки, которые навсегда усиливают модель корабля.',
      en: 'Blueprints come from tech files with randomized drops. Duplicate pulls convert into permanent Tech Points or unlock extra weapon systems on your existing hulls.',
    },
    aliases: ['tech file', 'техфайл', 'техфайлы', 'чертеж', 'чертёж', 'blueprint'],
  },
  {
    id: 'dawn',
    code: 'PH1',
    category: 'seasons',
    term: { ru: 'Стартовая система (Dawn / Phase I)', en: 'Beginner System (Dawn / Phase I)' },
    shortDef: {
      ru: 'Первый сезон каждого игрока по соглашению Dawn Exploration.',
      en: 'Every player’s first server under the Dawn Exploration Agreement.',
    },
    fullDef: {
      ru: 'Первая система длится ограниченное время (стандартно около 48+ дней до воскресного рейтинга). После закрытия сервера все игроки перемещаются в хаб Pioneers, где выбирают следующую систему и соглашение.',
      en: 'New accounts begin in a Phase I system before moving to the Pioneers Hub system upon server rating. From the hub you choose standard star systems and new identity agreements.',
    },
    aliases: ['dawn', 'phase 1', 'фаза 1', 'стартовая система', 'первый сезон'],
  },
  {
    id: 'hub',
    code: 'HUB',
    category: 'seasons',
    term: { ru: 'Хаб (Pioneers System)', en: 'Hub (Pioneers System)' },
    shortDef: {
      ru: 'Межсезонная система, куда попадают все игроки после завершения сервера.',
      en: 'Inter-season hub system where players regroup after a server closes.',
    },
    fullDef: {
      ru: 'После подсчёта рейтинга системы открываются врата Лагранжа, и аккаунт перелетает в хаб (переход занимает около 2 часов). Отсюда подписываются соглашения на следующий сезон.',
      en: 'After the server rating concludes and the Lagrange Gate opens, factions migrate here (approx. 2-hour transition) to pick their next star system agreement.',
    },
    aliases: ['hub', 'хаб', 'pioneers', 'пионеры'],
  },
  {
    id: 'agreement',
    code: 'AGR',
    category: 'seasons',
    term: { ru: 'Соглашения (Agreements)', en: 'Agreements' },
    shortDef: {
      ru: 'Правила и цели сезона + эксклюзивное оборудование идентичности.',
      en: 'Server rules, scoring criteria, and identity-specific equipment bonuses.',
    },
    fullDef: {
      ru: 'В стандартных системах игроки выбирают не только тип сервера, но и соглашение идентичности (например, Explorer Agreement), которое даёт свои задачи и доступ к эксклюзивному оборудованию и технологиям.',
      en: 'In standard star systems, identity agreements (such as the Explorer Agreement, updated in early 2025) grant specialized tasks, limited techs, and exclusive equipment.',
    },
    aliases: ['agreement', 'соглашение', 'соглашения', 'explorer'],
  },
  {
    id: 'bc',
    code: 'BC',
    category: 'ships',
    term: { ru: 'Лин. крейсер / БК (Battlecruiser)', en: 'Battlecruiser (BC)' },
    shortDef: {
      ru: 'Сверхтяжёлые корабли с модульными отсеками (например, ST59).',
      en: 'Super capital ships with customizable modular slots (e.g., ST59).',
    },
    fullDef: {
      ru: 'Дорогие и живучие корабли, требующие специального дока и много тех-очков для раскрытия потенциала. В стартовой системе ST59 можно гарантированно получить на 50-м уровне Partnership Agreement.',
      en: 'Heavy modular warships that shine once properly upgraded. In Beginner Star Systems only, ST59 is guaranteed from level 50 of the Partnership Agreement.',
    },
    aliases: ['bc', 'бк', 'линкор', 'battlecruiser', 'линейный крейсер'],
  },
];
