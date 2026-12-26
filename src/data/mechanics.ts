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
    relatedShips: ['cv3000-carrier', 'solar-whale-carrier'],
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
          'Начиная с патча 2024-11-05 (с доработками ноября 2025 и ноября 2026), игроки могут применять Authentication Credentials в городе Antontas для открытия Apex Level выбранного чертежа.',
          'Прокачка Apex Proficiency идёт через серии миссий Path to Apex / Beyond Apex, а также через конвертацию неиспользуемых Generic/Exclusive Tech Points (и с 2025-11 — прямую конвертацию дубликатов SP-кораблей на макс. Apex).',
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
    relatedShips: ['taurus-pulse', 'taurus-assault', 'solar-whale-carrier', 'ac721-aircraft'],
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
    summary: 'Explorer, Interlocutor, Prospector (2025-01-02), а также Purification Protocol, Treasure Hunt и Eternal Battleground S1.',
    sections: [
      {
        heading: 'Актуальная экосистема режимов',
        bullets: [
          'Explorer (бывш. Individual Rating): модуль «Shuttle», переезд базы.',
          'Interlocutor (бывш. Neutrals): до 400 Dawn Points, Negotiate Control, передача построек (2025-04-16), модуль «Friendship».',
          'Prospector: до 400 Dawn Points, Blast Mining, модуль «Voyage».',
          'Новые режимы 2025–2026: Purification Protocol (окт. 2025), стартовый Treasure Hunt (дек. 2025), межсерверный PvP-ладдер Eternal Battleground S1 (фев. 2026).',
        ],
        paragraphs: ['Выбор личного соглашения делается в первые 48 часов стандартной системы.'],
      },
    ],
    relatedShips: ['d20-data', 'st59-defensive'],
    relatedGuides: ['seasons-agreements', 'interlocutor-diplomacy'],
    meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-patch-2024-12-31', 'appstore-releases'] },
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
    relatedShips: ['spear-of-uranus', 'io-siege', 'noma-m470-siege', 'warspite'],
    relatedGuides: ['city-siege-orgs'],
    meta: { status: 'community_tested', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-station'] },
  },
];
