import type { FactionRecord } from '@/lib/schema';

export const FACTIONS: FactionRecord[] = [
  {
    id: 'dawn-accord',
    slug: 'dawn-accord',
    nameRu: 'Соглашение Рассвета (Dawn Accord)',
    nameEn: 'Dawn Accord',
    focus: 'Универсальные корабли старта и балансная основа флота',
    description:
      'Галактическая инициатива, обеспечивающая пионеров первыми чертежами (FG300, AC721, CAS066, KCCPV2.0, CV3000, ST59) и системой Dawn Points.',
    notableShips: ['fg300-multirole', 'ac721-aircraft', 'cas066-generic', 'st59-defensive', 'cv3000-carrier'],
    agreementLink: '/guides/seasons-agreements/',
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-wiki', 'official-site'],
    },
  },
  {
    id: 'jupiter-industries',
    slug: 'jupiter-industries',
    nameRu: 'Jupiter Industries',
    nameEn: 'Jupiter Industries',
    focus: 'Тяжёлые энергоорудия, ионные крейсеры и флагманы',
    description:
      'Одна из ведущих военных корпораций: производит линейки Io, Eternal Storm, Eternal Heavens, Eris I, Carilion и поддерживает соглашение Interlocutor.',
    notableShips: ['io-ion', 'eternal-storm', 'eternal-heavens-carrier', 'eris-heavy-cannon'],
    agreementLink: '/guides/interlocutor-diplomacy/',
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-wiki', 'fandom-interlocutor'],
    },
  },
  {
    id: 'noma-shipping',
    slug: 'noma-shipping',
    nameRu: 'NOMA Shipping Group',
    nameEn: 'NOMA Shipping Group',
    focus: 'Осадные корабли, поддержка, экспедиции в Angulum',
    description:
      'Крупнейший логистический конгломерат, курирующий кластер Angulum и производящий мощные вспомогательные, осадные и ремонтные корабли (Ediacaran, Taurus, NOMA M470, Chimera, Solar Whale).',
    notableShips: ['ediacaran', 'taurus-pulse', 'taurus-assault', 'chimera-heavy', 'solar-whale', 'noma-m470-support'],
    agreementLink: '/guides/angulum-cluster/',
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-wiki', 'fandom-angulum'],
    },
  },
  {
    id: 'antonios-consortium',
    slug: 'antonios-consortium',
    nameRu: 'Консорциум Антониос (Antonios Consortium)',
    nameEn: 'Antonios Consortium',
    focus: 'Высокоточные торпеды, авианесущие и ударные корабли',
    description:
      'Финансово-промышленный гигант с упором на элитное вооружение, торпедные платформы и авиацию (Callisto, Constantine the Great, Spear of Uranus, Reliat, Winged Hussar).',
    notableShips: ['constantine-the-great', 'spear-of-uranus', 'callisto-torpedo', 'marshal-crux', 'reliat-stealth'],
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-wiki'],
    },
  },
  {
    id: 'hayreddin-clan',
    slug: 'hayreddin-clan',
    nameRu: 'Клан Хайреддин (Hayreddin Clan)',
    nameEn: 'Hayreddin Clan',
    focus: 'Геологоразведка, плазма и соглашение Prospector',
    description:
      'Независимое объединение исследователей, курирующее Prospector Agreement (Blast Mining и эксклюзивный модуль «Voyage»).',
    notableShips: ['conamara-plasma', 'ranger-ion'],
    agreementLink: '/guides/seasons-agreements/',
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-prospector', 'official-patch-2024-12-31'],
    },
  },
  {
    id: 'sacrum-chu',
    slug: 'sacrum-chu',
    nameRu: 'Империя Сакрум Чу (Sacrum Chu Imperium)',
    nameEn: 'Sacrum Chu Imperium',
    focus: 'Древние реликвии, LGLR-активы и линкор Warspite',
    description:
      'Исчезнувшая империя, чьи реликвии, крепости и чертежи (включая единственный линкор Warspite) можно найти в треугольнике кластера Angulum.',
    notableShips: ['warspite'],
    agreementLink: '/guides/angulum-cluster/',
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['fandom-angulum', 'fandom-warspite', 'bwiki-ships'],
    },
  },
  {
    id: 'pangu-extension',
    slug: 'pangu-extension',
    nameRu: 'Пангу Экстеншн (Pangu Extension)',
    nameEn: 'Pangu Extension & Development',
    focus: 'Инфраструктура звёздных врат, десантные и тяжёлые промышленные корабли',
    description:
      'Одна из шести крупнейших корпораций галактики Лагранжа (префикс вооружения E по номенклатуре BWIKI). Контролирует ключевые узлы инфраструктуры и выпускает специализированные корабли экспансии.',
    notableShips: ['mare-nubium-anti-aircraft-frigate', 'mare-serenitatis-heavy-frigate'],
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['bwiki-ships', 'bwiki-weapon-naming', 'moegirl-star-hunter'],
    },
  },
  {
    id: 'thunderbolt-group',
    slug: 'thunderbolt-group',
    nameRu: 'Тандерболт Текнолоджи (Thunderbolt Group)',
    nameEn: 'Thunderbolt Technology',
    focus: 'Штурмовые корабли, арсенальные БК, авианосцы БПЛА и тяжёлая огневая мощь',
    description:
      'Одна из шести крупнейших корпораций галактики Лагранжа (префикс вооружения H по номенклатуре BWIKI). Производитель линейки Thunderbolt Star, Thunderbolt V055, Thunderbolt V022 и Thunderous Radiance.',
    notableShips: ['thunderbolt-star', 'thunderbolt-v055-missile-assault-ship', 'thunderous-radiance-uav-carrier'],
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['bwiki-ships', 'bwiki-weapon-naming', 'moegirl-star-hunter'],
    },
  },
  {
    id: 'unaffiliated',
    slug: 'unaffiliated',
    nameRu: 'Независимые и Изгнанники',
    nameEn: 'Independent / Exiles',
    focus: 'Независимые технологии, каперские и прочие неаффилированные суда',
    description:
      'Сводная категория для кораблей независимых производителей, каперов, изгнанников и служебных NPC-формирований вне шести основных корпораций.',
    notableShips: ['xt20-support', 'x8-utility', 'x10-utility', 'x20-utility'],
    meta: {
      status: 'community_tested',
      lastVerifiedAt: '2026-12-26',
      sourceIds: ['bwiki-ships'],
    },
  },
];
