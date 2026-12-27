import type { ModuleCategory, ShipClass, VerificationStatus } from './schema';

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://lagrange-portal.ru';

export const SITE_NAME = 'LAGRANGE BASE';
export const SITE_TITLE_SUFFIX = ' — База знаний Infinite Lagrange';

export const CLASS_META: Record<
  ShipClass,
  { slug: string; labelRu: string; pluralRu: string; labelEn: string; evasionDefault: string }
> = {
  frigate: { slug: 'frigates', labelRu: 'Фрегат', pluralRu: 'Фрегаты', labelEn: 'Frigates', evasionDefault: '~5–10%' },
  destroyer: { slug: 'destroyers', labelRu: 'Эсминец', pluralRu: 'Эсминцы', labelEn: 'Destroyers', evasionDefault: '20%' },
  cruiser: { slug: 'cruisers', labelRu: 'Крейсер', pluralRu: 'Крейсеры', labelEn: 'Cruisers', evasionDefault: '30%' },
  battlecruiser: { slug: 'battlecruisers', labelRu: 'Лин. крейсер', pluralRu: 'Лин. крейсеры (БК)', labelEn: 'Battlecruisers', evasionDefault: '40%' },
  battleship: { slug: 'battleships', labelRu: 'Линкор', pluralRu: 'Линкоры', labelEn: 'Battleships', evasionDefault: '—' },
  carrier: { slug: 'carriers', labelRu: 'Авианосец', pluralRu: 'Авианосцы', labelEn: 'Carriers', evasionDefault: '—' },
  corvette: { slug: 'corvettes', labelRu: 'Корвет', pluralRu: 'Корветы', labelEn: 'Corvettes', evasionDefault: '10% (при живом носителе)' },
  fighter: { slug: 'fighters', labelRu: 'Истребитель', pluralRu: 'Истребители', labelEn: 'Fighters', evasionDefault: '0%' },
  auxiliary: { slug: 'auxiliary', labelRu: 'Вспомогательный', pluralRu: 'Вспомогательные', labelEn: 'Auxiliary', evasionDefault: '—' },
  utility: { slug: 'utility', labelRu: 'Служебный', pluralRu: 'Служебные (шахтёры)', labelEn: 'Utility', evasionDefault: '—' },
};

export const CLASS_BY_SLUG: Record<string, ShipClass> = Object.fromEntries(
  Object.entries(CLASS_META).map(([k, v]) => [v.slug, k as ShipClass])
);

export const MODULE_CATEGORY_LABELS: Record<ModuleCategory, string> = {
  weapon: 'Оружие',
  defense: 'Защита и броня',
  propulsion: 'Двигатели',
  command: 'Системы управления и флагман',
  ew: 'РЭБ и помехи',
  aircraft: 'Авиационные ангары',
  support: 'Поддержка и ремонт',
  special: 'Специальные системы',
};

export const VERIFICATION_META: Record<
  VerificationStatus,
  { label: string; short: string; className: string; desc: string }
> = {
  official: {
    label: 'Подтверждено официально',
    short: 'Офиц.',
    className: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    desc: 'Сверено с официальным патчноутом NetEase или клиентом игры.',
  },
  community_tested: {
    label: 'Подтверждено тестами / Wiki',
    short: 'Тесты',
    className: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    desc: 'Кросс-проверка по актуальным таблицам Wiki, JP Wiki или скриншотам игроков.',
  },
  needs_verification: {
    label: 'Требует проверки',
    short: 'Проверить',
    className: 'border-amber-400/45 bg-amber-500/15 text-amber-300',
    desc: 'Есть неполные данные или расхождение между источниками — сверьте в клиенте.',
  },
  outdated: {
    label: 'Устаревшие данные',
    short: 'Устарело',
    className: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
    desc: 'Сохранено для истории изменений; не использовать для актуальной сборки.',
  },
};

export const FACTION_LABELS: Record<string, string> = {
  'dawn-accord': 'Соглашение Рассвета',
  'jupiter-industries': 'Юпитер Индастриз',
  'noma-shipping': 'НОМА Шиппинг',
  'antonios-consortium': 'Консорциум Антониос',
  'hayreddin-clan': 'Клан Хайреддина',
  'sacrum-chu': 'Империум Сакрум Чу',
  'pangu-extension': 'Пангу Экстеншн',
  'thunderbolt-group': 'Тандерболт Текнолоджи',
  unaffiliated: 'Независимые / Изгнанники',
};

export const CATALOG_STATUS_LABELS: Record<string, string> = {
  active: 'Активные',
  temporary_te: 'Временные (TE)',
  beta_archived: 'Бета / архив / гражд.',
  npc: 'NPC / крепости',
  unreleased: 'Нереализованные',
};

export const POOL_LABELS: Record<string, string> = {
  starter: 'Стартовый (1★)',
  permanent: 'Постоянный (2★)',
  re: 'Звёздносистемный RE (3★–4★)',
  te: 'Временный (TE)',
  sp: 'Специальный SP (5★)',
  beta: 'Бета / архив (6★)',
  civilian: 'Гражданский (6★)',
  npc: 'NPC / учебная цель',
};

export const CONFIDENCE_META: Record<string, { label: string; className: string }> = {
  high: { label: 'Высокая (BWIKI + Fandom)', className: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300' },
  medium_prefer_newer: { label: 'Средняя (свежий BWIKI)', className: 'border-sky-400/40 bg-sky-500/15 text-sky-300' },
  conflict: { label: 'Конфликт источников', className: 'border-amber-400/45 bg-amber-500/15 text-amber-300' },
  single_source: { label: '1 источник', className: 'border-slate-500/40 bg-slate-700/40 text-slate-300' },
};

export const FLEET_CATEGORY_LABELS: Record<string, string> = {
  pvp: 'PvP',
  pve: 'PvE / фарм',
  'anti-capital': 'Против БК и тяж. кораблей',
  'anti-air': 'Противовоздушный (ПВО)',
  'anti-small': 'Против малых целей',
  defense: 'Оборона',
  siege: 'Осада',
  support: 'Поддержка / ремонт',
  economy: 'Экономика и добыча',
};

export const GUIDE_CATEGORY_LABELS: Record<string, string> = {
  start: 'Старт',
  economy: 'Экономика',
  combat: 'Бой и флот',
  systems: 'Системы игры',
  equipment: 'Снаряжение',
  template: 'Шаблон',
};

export const GUIDE_LEVEL_LABELS: Record<string, string> = {
  beginner: 'Для новичка',
  intermediate: 'Средний уровень',
  advanced: 'Продвинутый',
};

export const GLOSSARY_CATEGORY_LABELS: Record<string, string> = {
  mechanics: 'Механики',
  combat: 'Бой',
  economy: 'Экономика',
  ships: 'Корабли',
  seasons: 'Сезоны',
};

export const VARIANT_BADGE_STYLES: Record<string, string> = {
  A: 'border-sky-400/45 bg-sky-500/15 text-sky-300',
  B: 'border-amber-400/45 bg-amber-500/15 text-amber-300',
  C: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300',
};

export const CONFIDENCE_LABELS: Record<string, string> = {
  high: 'Высокая (несколько источников)',
  medium_prefer_newer: 'Средняя (свежие данные)',
  single_source: 'Один источник',
};

