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
    notableShips: ['io-ion', 'eternal-storm', 'eternal-heavens-carrier', 'eris-i-cannon', 'carilion-special'],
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
    notableShips: ['ediacaran', 'taurus-pulse', 'taurus-assault', 'chimera-heavy', 'solar-whale-carrier', 'noma-m470-siege'],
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
    notableShips: ['constantine-the-great', 'spear-of-uranus', 'callisto-torpedo', 'marshal-crux-carrier', 'reliat-stealth'],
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
      sourceIds: ['fandom-angulum', 'fandom-warspite'],
    },
  },
];
