import type { MechanicArticle } from '@/lib/schema';

export const MECHANICS: MechanicArticle[] = [
  {
    id: 'armor-and-damage',
    slug: 'damage-and-armor',
    group: 'Боевая система',
    title: 'Типы урона, плоская броня и порог 10%',
    summary: 'Почему пулемёты фрегатов бессильны против крейсеров, как работает энергоурон и почему важен альфа-урон (DPH).',
    formulas: [
      {
        label: 'Физическое попадание',
        expr: 'Урон = max(DPH × 0.10, DPH − Armor)',
        note: 'Плоская броня вычитается из каждого отдельного выстрела, ракеты или торпеды.',
      },
      {
        label: 'Энергетическое попадание',
        expr: 'Урон = DPH × (1 − EM% / 100)',
        note: 'Ионные и плазменные орудия игнорируют физическую броню и режутся только процентом EM-щита.',
      },
      {
        label: 'Итог Adjustment + Enhancement',
        expr: 'Итог = База × (1 + Enh%) × (1 + Adj%)',
        note: 'Например, +20% от TP и +30% от настройки оружия дают +56%, а не +50%.',
      },
    ],
    sections: [
      {
        heading: 'Пример расчёта',
        paragraphs: [
          'Стартовый фрегат FG300 наносит 30 ед. физического урона за попадание. Против крейсера CAS066 (броня 50) урон падает до минимального порога 10% — всего 3 ед. за выстрел.',
          'Средняя базовая броня по классам: фрегаты ~5, эсминцы ~20, крейсеры ~50, авианосцы ~90–120, лин. крейсеры 90–240.',
        ],
      },
    ],
    relatedShips: ['fg300-multirole', 'cas066-generic', 'ruby-ion', 'st59-defensive'],
    relatedGuides: ['combat-basics'],
    meta: { status: 'community_tested', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-wiki'] },
  },
  {
    id: 'speed-and-warp',
    slug: 'speed-and-warp',
    group: 'Передвижение и логистика',
    title: 'Скорость круиза и новая формула варпа (2023-12-05)',
    summary: 'Варп-скорость флота больше не равна самому медленному кораблю — она считается как среднее по всему составу!',
    formulas: [
      {
        label: 'Варп-скорость флота',
        expr: 'Warp_fleet = Σ(Warp_i) / N',
        note: 'Официальный патч 2023-12-05: среднее арифметическое всех кораблей в строю.',
      },
    ],
    sections: [
      {
        heading: 'Что важно помнить командиру',
        paragraphs: [
          'В старых гайдах (2021–2022, включая HackMD) всё ещё пишут, что один медленный корабль тормозит весь варп до своей скорости. После патча 2023-12-05 варп стал усреднённым, а обычный круиз получил разгон до максимума 1 200.',
          'Чтобы быстро перебрасывать тяжёлый флот, отправляйте вперёд быстрый разведчик (FG300 Recon / Carilion) для открытия точки операции, а затем прыгайте туда по варпу.',
        ],
      },
    ],
    relatedShips: ['fg300-recon', 'fsv830', 'spear-of-uranus'],
    relatedGuides: ['first-2-hours'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-patch-2023-12-05'] },
  },
  {
    id: '3d-space',
    slug: '3d-space',
    group: 'Боевая система',
    title: '3D-пространство и высоты флотов (2024-11-05)',
    summary: 'Флоты распределяются по высоте, избегая столкновений; блокады и осады станций работают на все высоты одновременно.',
    sections: [
      {
        heading: 'Ключевые правила',
        paragraphs: [
          'В патче от 5 ноября 2024 года игра перешла на 3D-позиционирование флотов в космосе. Теперь при осаде космических станций может участвовать больше флотов без заторов.',
          'Блокады (Blockade) и стратегические удары (Strategic Strike) воздействуют на цели на всех высотах. Чтобы сбалансировать штурмы, станции Lv.5/7/9 получили дополнительные слабые флоты обороны (+36/+46/+54 на Dawn и +72/+93/+111 на стандартных системах).',
        ],
      },
    ],
    relatedShips: ['cv3000-carrier', 'solar-whale'],
    relatedGuides: ['city-siege-orgs'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-patch-2024-11-05'] },
  },
  {
    id: 'apex-levels',
    slug: 'apex-levels',
    group: 'Прогрессия и чертежи',
    title: 'Уровни Apex (0–20) и аутентификация чертежей',
    summary: 'Постоянный рост HP, скорости, варпа и повышение потолка улучшений через Path to Apex и конвертацию лишних TP.',
    sections: [
      {
        heading: 'Как открыть и прокачивать Apex',
        paragraphs: [
          'Начиная с официального патча 2024-11-05 (с доработками 2025–2026), игроки тратят Authentication Credentials в городе Antontas (Strategic Assets Identification Center), чтобы активировать Apex Level выбранного чертежа.',
          'Накопление Apex Proficiency идёт через миссии Path to Apex, повторную аутентификацию Beyond Apex EX (не более 1 раза на корабль за экспедицию), а также конвертацию лишних Generic/Exclusive Tech Points (и с ноября 2025 — дубликатов SP-кораблей на макс. Apex).',
        ],
        bullets: [
          'Бонусы действуют сразу на все модификации (A/B/C) этого корпуса: HP, стандартная скорость, скорость варпа, новые улучшения и повышенный лимит усилений.',
          'Награда за первую серию Path to Apex у суперкапитала: 10 Exclusive Tech Points.',
          'На уровнях Apex 5, 10, 15 и 20 открываются косметические награды: титулы, фоны корабля, продвинутые титулы и эксклюзивные ливреи.',
          'Балансный компромисс: каждый уровень Apex увеличивает стоимость постройки и время производства корабля.',
        ],
      },
    ],
    relatedShips: ['st59-defensive', 'constantine-the-great', 'thunderbolt-star'],
    relatedGuides: ['super-capitals-battleship'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-patch-2024-11-05', 'appstore-releases'] },
  },
  {
    id: 'command-points',
    slug: 'command-points',
    group: 'Флот и тактика',
    title: 'Очки командования (ОК / CP) и ребаланс 2024-06-25',
    summary: 'Три отдельных пула лимита (добыча, боевые корабли, авиация) и список кораблей с официально изменённой стоимостью ОК.',
    sections: [
      {
        heading: 'Изменённые ОК (официально)',
        bullets: [
          'Solar Whale: 45 → 55 ОК',
          'Jaeger (Heavy Aircraft Cruiser): 18 → 20 ОК',
          'XT-20 (Aircraft / Escort): 14 → 18 ОК',
          'AC721 (Aircraft / Ion): 8 → 12 ОК',
          'Guardian (Dual-Purpose): 9 → 14 ОК',
          'Taurus (Assault / Pulse Cannon): 8 → 11 ОК (Fandom Wiki всё ещё показывает 8!)',
          'Eris I (Heavy Cannon): 7 → 9 ОК',
          'Ruby (Ion): 5 → 8 ОК; XenoStinger (Special): 6 → 8 ОК; Mare Imbrium (Pulse): 6 → 8 ОК',
        ],
        paragraphs: [
          'Любая база знаний, игнорирующая патч 2024-06-25, ошибочно считает лимит флота — всегда сверяйте дату проверки.',
        ],
      },
    ],
    relatedShips: ['taurus-pulse', 'taurus-assault', 'solar-whale', 'ac721-aircraft'],
    relatedGuides: ['combat-basics'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-patch-2024-06-25'] },
  },
  {
    id: 'aircraft-hangars-mech',
    slug: 'aircraft-and-hangars',
    group: 'Боевая система',
    title: 'Авиация, размеры ангаров и аварийное уклонение',
    summary: 'Матрица Small / Medium / Large, кто возит корветы, Strategic Strike и отличие 0% у истребителей от 10% у корветов.',
    sections: [
      {
        heading: 'Главные правила',
        bullets: [
          'Открывается в 5-й зоне базы (Aircraft Assembly Line).',
          'Истребители имеют 0% аварийного уклонения; корветы — 10% (при выживании носителя).',
          'Значение cruise (3 000 / 2 500) задаёт скорость возврата на перезарядку (RTB) и длительность Strategic Strike.',
          'Корабль из подкрепления не может быть флагманом — ставьте авианосец в основной состав флота.',
        ],
        paragraphs: ['Подробные таблицы размеров ангаров и носителей корветов доступны в гайде G-10.'],
      },
    ],
    relatedShips: ['vitas-b010', 'mistral', 'sandrake', 'cellular-defender', 'cv-t800'],
    relatedGuides: ['aircraft-hangars', 'carriers-aircraft'],
    meta: { status: 'community_tested', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-wiki'] },
  },
  {
    id: 'mining-and-platforms',
    slug: 'mining-and-platforms',
    group: 'Экономика и база',
    title: 'Добыча ресурсов, платформы BMP/IMP/AMP и аванпосты',
    summary: 'Бонусы +4% / +10% / +30%, минимум времени постройки при 3 100 инженерии и пыль старта 2.5M (ноябрь 2025).',
    sections: [
      {
        heading: 'Ключевые числа',
        bullets: [
          'BMP (+4%, зона 6): 150k металл / 10k кристалл.',
          'IMP (+10%, зона 7): 2 флота на руду, −1 ур. узла.',
          'AMP (+30%, зона 8): 2 флота, −2 ур., сдача ресурсов и синхронизация TP на месте.',
          'С 18.12.2024 шахтёры автоматически возвращаются на добычу после ремонта.',
          'С 05.11.2025 запасы Space Dust в стартовом регионе увеличены с 600 000 до 2 500 000.',
        ],
        paragraphs: ['Полные таблицы цен и времени стройки — в гайде G-04.'],
      },
    ],
    relatedShips: ['x8-utility', 'x10-utility', 'x20-utility'],
    relatedGuides: ['mining-platforms-outposts', 'first-2-hours'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-wiki', 'appstore-releases'] },
  },
  {
    id: 'base-zones',
    slug: 'base-zones',
    group: 'Экономика и база',
    title: 'Зоны расширения базы (1–9) и правка 30.09.2025',
    summary: 'Порядок открытия верфей, доков и платформ, удвоение варпа в 6-й зоне (1 500 → 3 000 Gm).',
    sections: [
      {
        heading: 'Важная веха',
        paragraphs: [
          'Зона 6 — главный рубеж сезона: открывает док крейсеров, удваивает дальность варпа (1 500 → 3 000 Gm) и даёт право на награды Dawn Points за личное соглашение идентичности.',
          'На всех не-стартовых серверах, открытых после 30.09.2025, действуют скорректированные параметры строительства базы (Base Construction Adjustments).',
        ],
      },
    ],
    relatedShips: ['fg300-multirole', 'cas066-generic', 'st59-defensive'],
    relatedGuides: ['base-zones'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-wiki', 'appstore-releases'] },
  },
  {
    id: 'seasons-and-agreements',
    slug: 'seasons-and-agreements',
    group: 'Сезоны и режимы',
    title: 'Соглашения идентичности, сезоны и новые режимы 2025–2026',
    summary: 'Explorer, Interlocutor, Prospector (2025-01-02), Purification Protocol, Treasure Hunt, Eternal Battleground S1, Trade Agreement (дек. 2026) и ключевые QoL 2026.',
    sections: [
      {
        heading: 'Актуальная экосистема режимов и соглашений',
        bullets: [
          'Explorer (бывш. Individual Rating): модуль «Shuttle», переезд базы.',
          'Interlocutor (бывш. Neutrals): до 400 Dawn Points, Negotiate Control, передача построек (2025-04-16), модуль «Friendship».',
          'Prospector: до 400 Dawn Points, Blast Mining, модуль «Voyage».',
          'Новые режимы 2025–2026: Purification Protocol (окт. 2025), стартовый Treasure Hunt (дек. 2025), межсерверный PvP-ладдер Eternal Battleground S1 (фев. 2026), Trade Agreement (анонс дек. 2026) и Crux Red vs. Blue Drill в стандартных системах и хабе.',
          'QoL 2026: Smart Lineup Recommendation, сброс опыта чертежа в общие чипы (Ship Combat Microchip Reset), Rally Outposts с прыжком до 2 ч без лимита дистанции варпа.',
          'Ребрендинг: название Star Hunter одобрено регулятором 2026-01-23 и опубликовано 2026-06-30; есть отдельный ПК-клиент и Steam.',
        ],
        paragraphs: ['Выбор личного соглашения делается в первые 48 часов стандартной системы.'],
      },
    ],
    relatedShips: ['st59-defensive'],
    relatedGuides: ['seasons-agreements', 'interlocutor-diplomacy'],
    meta: {
      status: 'official',
      lastVerifiedAt: '2026-12-27',
      sourceIds: ['official-patch-2024-12-31', 'appstore-releases', 'google-play-releases', 'ntgame-star-hunter-2026'],
    },
  },
  {
    id: 'space-stations',
    slug: 'space-stations',
    group: 'Альянсы и осады',
    title: 'Захват космических станций (Stand-Alone vs Composite)',
    summary: 'Как брать составные станции Lv.6–10, почему нельзя атаковать главный узел и когда начисляется Trojite.',
    sections: [
      {
        heading: 'Правило составных городов',
        paragraphs: [
          'Атаковать главную станцию составного города (Lv.6–10) невозможно — одна организация должна одновременно удерживать все её подстанции.',
          'В системах Trojite очки рейтинга начисляются ежедневно в 00:00 UTC и закрепляются за владельцем навсегда.',
        ],
      },
    ],
    relatedShips: ['spear-of-uranus', 'io-siege', 'warspite'],
    relatedGuides: ['city-siege-orgs'],
    meta: { status: 'community_tested', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-station'] },
  },
  {
    id: 'flagship-skills',
    slug: 'flagship-skills',
    group: 'Флот и тактика',
    title: 'Навыки флагмана, синергия флота и корпоративные баффы (2025–2026)',
    summary: 'Как собрать синергию флота: флагманские навыки (включая реворк 2025-06-17), пороги одинаковых корпусов, корпоративные баффы крейсеров (2025-11-25), ПВО-блокады и команда Abort AA (2026-01-06).',
    sections: [
      {
        heading: 'Как работают навыки флагмана и пороги корпусов',
        paragraphs: [
          'Навык флагмана активируется только у корабля, вручную назначенного флагманом в основном строю флота (корабли из подкрепления флагманом быть не могут). По патчу 2022-11-29 базовый Focus Fire есть у всех чертежей и не тратит лимит усилений.',
          'Часть навыков требует минимального количества одинаковых корпусов во флоте (например, ≥3 Mare Tranquillitatis / AC721 / Reliat / KCCPV2.0 или ≥5 Eris I Armored), поэтому разбавлять флот единичными кораблями ради их флагманского эффекта невыгодно.',
        ],
        bullets: [
          'Focus Fire (базовый): приоритезирует долю целей среди доступных на поле боя.',
          'Strategic Strike I / II / III (CV3000, Solar Whale, Marshal Crux, Tundra Tactical, Jaeger Support): дальние удары авиацией; после прокачки до III — 360° и до 5 / 10 / 15 Gm. У Marshal Crux добавлен перк Covering Strike (−16% времени выбора цели по врагу в ближнем бою с союзником, 2025-06-17).',
          'Combat Insertion (Carilion Heavy Cannon, Jaeger Heavy Cannon): против капитальных кораблей до захвата фокуса атакует 5 / 4 / 3 цели с меньшим HP.',
          'Anti-Aircraft Network I / II (Light Cone, Predator AA, Mare Tranquillitatis Interceptor и др.): при проигрыше в воздухе переводит ПВО на авиацию, повышает меткость до +15% и расширяет зону на весь средний ряд (версия II).',
          'Fleet Concealment II: флоты до 10 кораблей могут на 6 ч скрываться в ресурсных точках 4+ уровня и внезапно атаковать при взаимодействии врага.',
          'Sailing Speed Coordination I (FSV830): во флоте только из фрегатов и вспомогательных кораблей выравнивает скорость и варп к 80% / 90% / 100% среднего.',
          'Fleet Docking I / II (FSV830 / Ediacaran): позволяет другим флотам стыковаться для ремонта за uEcoins; Ediacaran дополнительно повышает эффективность ремонта кораблей NOMA на +30%.',
        ],
      },
      {
        heading: 'Реворк флагманских навыков (2025-06-17 и 2025-04-15)',
        paragraphs: [
          'Официальные обновления 2025 года добавили командные навыки, связывающие несколько флотов и поощряющие однородные ядра флота:',
        ],
        bullets: [
          'Strike Assist (Ceres Aircraft, Guardian Support — вместо Strategic Strike I): прикрытие союзного флота в 20 Gm с автоударом авиацией при начале ближнего боя (до 3 флотов поддержки на цель). С 2025-11-25 также отправляет авиацию перехватывать вражеский стратегический удар по цели.',
          'Precision Strike (CAS066 Aircraft, Predator General / Tactical — вместо Strategic Strike II): удар 360° радиусом 1 Gm (до 15 Gm; у Predator Tactical перк +10 Gm) за 20 стратег. очков. С 2025-11-25 фиксируется на выбранной цели и продолжает бить, пока та в радиусе.',
          'Rapid Engagement (Chimera Defensive, Eris I Armored [нужно ≥5 шт.]): при блокаде гарантированный приоритет вступления в бой + первые 30 с корабли прикрывают весь передний ряд.',
          'EMP Blockade (Eternal Storm): при блокаде создаёт ЭМИ-круг; после 120 с боя внутри него время отступления врага увеличивается до +360 с.',
          'Tactical Retreat (Mare Tranquillitatis Missile [≥3], Reliat Anti-Ship [≥3], AC721 Generic): при суммарной вместимости флота <200 ОК на старте боя шанс экстренного уклонения фрегатов и эсминцев повышается до 60%.',
          'Coordinated Focus Fire (Zircon Special, клан Hayreddin, 2025-04-15): каждые 60 с все корабли и авиация клана Hayreddin во флоте фокусируют одну цель на 15 с (ПВО и противокорабельно раздельно).',
        ],
      },
      {
        heading: 'Корпоративные баффы крейсеров и ПВО-блокады (2025-11-25 и 2026-01-06)',
        paragraphs: [
          'Патч 2025-11-25 закрепил полноценную фракционную синергию: крейсера каждой компании автоматически усиливают фрегаты и эсминцы СВОЕЙ же компании в том же флоте. Одновременно переработали стратегическое ПВО для блокад и эскорта.',
        ],
        bullets: [
          'NOMA Shipping Group — Pinpoint Strike (90 с со старта): наводит 20 фрегатов/эсминцев NOMA → 15% шанс крита (+100% по кораблям / +350% по авиации). Light Cone даёт +5 целей с прокачкой.',
          'Antonios Consortium — Attack Assist (90 с со старта): наводит 15 фрегатов/эсминцев Antonios → +15% меткости основного оружия. Predator AA даёт +5 целей.',
          'Jupiter Industries — Emergency Cover: наводит 15 фрегатов/эсминцев Jupiter → при HP <50% снижает попадание по ним на −20% на 60 с. Callisto UAV даёт +5 целей.',
          'Dawn Accord — Evasion Cover (75 с со старта): наводит 15 фрегатов/эсминцев Dawn → −15% к попаданию врага.',
          'Блокада (снижена с 30 до 20 AP): прикрывает все союзные флоты в зоне блокады снарядами ПВО (+2% меткости). Эскорт (Escort): взаимное прикрытие прямым ПВО-огнём от стратегических ударов.',
          'Движение под ударом: флоты под вражеским стратегическим ударом больше не останавливаются, а продолжают идти со скоростью 50%.',
          'Abort AA (2026-01-06): команда за 2 очка мобилизации прерывает помощь ПВО и через 3 с возвращает фокус на врагов в зоне блокады.',
          'Расширенное контр-ПВО по ряду (2026-01-06): Carilion Recon, Helios Heavy Cannon Assault и Shield of Plutus прикрывают союзников в том же ряду, когда сами не атакованы авиацией.',
        ],
      },
    ],
    relatedShips: [
      'cv3000-carrier',
      'solar-whale',
      'marshal-crux',
      'fsv830',
      'ediacaran',
      'chimera-defensive',
      'eternal-storm',
      'light-cone-aa',
      'predator-aa',
      'callisto-heavy-uav-cruiser',
      'shield-of-plutus',
      'zircon-special-frigate',
    ],
    relatedGuides: ['fleet-synergy', 'carriers-aircraft', 'aircraft-hangars'],
    meta: {
      status: 'official',
      lastVerifiedAt: '2026-12-26',
      sourceIds: [
        'official-patch-2022-11-29',
        'official-patch-2024-09-10',
        'official-patch-2025-04-15',
        'official-patch-2025-06-17',
        'official-patch-2025-11-25',
        'official-patch-2026-01-06',
        'steam-meta-2025-12',
      ],
    },
  },
  {
    id: 'sub-bases',
    slug: 'sub-bases',
    group: 'Экономика и база',
    title: 'Суб-базы (Sub-Bases) и вспомогательные корабли',
    summary: 'После патча 2024-09-10 суб-флотные постройки преобразованы в суб-базы: управление флотами, склад ресурсов и префабов, временный ангар и аварийный прыжок.',
    sections: [
      {
        heading: 'Что умеют суб-базы',
        paragraphs: [
          'Официальное обновление 2024-09-10 переименовало здания суб-флота в суб-базы (Sub-Bases) и расширило их роль в дальних и межсистемных операциях.',
        ],
        bullets: [
          'В одной суб-базе можно держать несколько групп суб-флотов, переформировывать и создавать флоты.',
          'Каждая суб-база повышает лимит хранения ресурсов в системе и хранит префаб-модули для ремонта пристыкованных кораблей.',
          'Предоставляет временный ангар для дополнительной авиации (самолёты, закреплённые за авианосцами, не занимают слоты ангара суб-базы).',
          'Здания Sub-Fleet Command Center I/2 и талант организации Sub-Fleet Command Tech переведены на бонус «Max Sub-Bases +1».',
          'Команды Supply и Docking Support вспомогательных кораблей объединены в Moor; при стыковке к руде вспомогательный корабль может выполнить Expand into Outpost, превратившись в суб-базу с передачей своего лимита командных очков.',
          'При разрушении суб-базы с пристыкованным союзным вспомогательным кораблём срабатывает Emergency Evasion: корабль объединяется с уцелевшими судами и прыгает в случайную точку региона (с индивидуальным кулдауном).',
          'Обновление 2026-12-23: флоты на суб-базах теперь поддерживают сохранённые составы (saved compositions) и восстановление в один клик (Quick Supply).',
        ],
      },
    ],
    relatedShips: ['fsv830', 'ediacaran'],
    relatedGuides: ['mining-platforms-outposts', 'base-zones'],
    meta: {
      status: 'official',
      lastVerifiedAt: '2026-12-27',
      sourceIds: ['official-patch-2024-09-10', 'google-play-releases'],
    },
  },
];
