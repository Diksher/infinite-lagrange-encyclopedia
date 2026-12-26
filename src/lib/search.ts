import {
  FACTIONS,
  FLEET_BUILDS,
  GLOSSARY,
  GUIDES,
  MECHANICS,
  MODULES,
  PATCH_UPDATES,
  SHIPS,
} from '@/data';

export interface SearchDoc {
  id: string;
  type: 'ship' | 'module' | 'mechanic' | 'guide' | 'build' | 'faction' | 'update' | 'glossary';
  typeLabel: string;
  title: string;
  subtitle: string;
  href: string;
  tokens: string;
  badge?: string;
}

const SYNONYMS: Record<string, string[]> = {
  бк: ['battlecruiser', 'лин. крейсер', 'st59', 'constantine', 'spear'],
  ктг: ['constantine', 'ctg'],
  ст59: ['st59'],
  соу: ['spear of uranus', 'sou'],
  таурус: ['taurus', 'телец'],
  каллисто: ['callisto'],
  химера: ['chimera'],
  ио: ['io'],
  пво: ['aa', 'anti-air', 'mistral', 'sandrake', 'cv-t800', 'light cone'],
  бпла: ['uav', 'eternal heavens', 'cst-6'],
  варп: ['warp', 'скорость'],
  ок: ['cp', 'command points'],
  шахтер: ['utility', 'x8', 'x10', 'x20', 'добыча'],
  шахтёр: ['utility', 'x8', 'x10', 'x20', 'добыча'],
  ангулум: ['angulum', 'warspite', 'lglr'],
  флагман: ['flagship', 'strategic strike', 'focus fire', 'fsv830'],
  flagship: ['флагман', 'strategic strike', 'focus fire', 'combat insertion'],
  суббаза: ['sub-base', 'sub-bases', 'суб-база', 'fsv830', 'ediacaran'],
  'суб-база': ['sub-base', 'sub-bases', 'суббаза', 'expand into outpost'],
  апекс: ['apex', 'path to apex', 'beyond apex'],
  apex: ['апекс', 'path to apex', 'beyond apex'],
  осада: ['siege', 'осад', 'warspite', 'io-siege', 'spear'],
  ремонт: ['support', 'repair', 'ediacaran', 'fsv830', 'guardian', 'noma'],
  уклонение: ['evasion', 'emergency evasion', 'крейсер'],
  модули: ['module', 'core parts', 'c2', 'b2'],
};

let cachedDocs: SearchDoc[] | null = null;

export function getSearchDocs(): SearchDoc[] {
  if (cachedDocs) return cachedDocs;
  const docs: SearchDoc[] = [
    ...SHIPS.map((s) => ({
      id: `ship-${s.id}`,
      type: 'ship' as const,
      typeLabel: 'Корабль',
      title: s.nameRu,
      subtitle: `${s.nameEn} · ${s.cp !== null ? `${s.cp} ОК` : 'ОК ?'} · ${s.role}`,
      href: `/ships/${s.slug}/`,
      badge: s.f2pRating,
      tokens: `${s.code} ${s.nameRu} ${s.nameEn} ${s.variantRu} ${s.variantEn} ${s.hullKey ?? ''} ${s.variantCode ? `тип ${s.variantCode} type ${s.variantCode}` : ''} ${s.factionId} ${s.aliases.join(' ')} ${s.role} ${s.shipClass}`.toLowerCase(),
    })),
    ...MODULES.map((m) => ({
      id: `mod-${m.id}`,
      type: 'module' as const,
      typeLabel: 'Модуль',
      title: m.nameRu,
      subtitle: m.effectSummary,
      href: `/modules/#${m.slug}`,
      tokens: `${m.nameRu} ${m.nameEn} ${m.effectSummary} ${m.details} ${m.category}`.toLowerCase(),
    })),
    ...MECHANICS.map((m) => ({
      id: `mech-${m.id}`,
      type: 'mechanic' as const,
      typeLabel: 'Механика',
      title: m.title,
      subtitle: m.summary,
      href: `/mechanics/${m.slug}/`,
      tokens: `${m.title} ${m.summary} ${m.group} ${m.sections.map((s) => `${s.heading} ${(s.bullets ?? []).join(' ')}`).join(' ')}`.toLowerCase(),
    })),
    ...GUIDES.map((g) => ({
      id: `guide-${g.id}`,
      type: 'guide' as const,
      typeLabel: 'Гайд',
      title: g.title,
      subtitle: g.summary,
      href: `/guides/${g.slug}/`,
      badge: g.code,
      tokens: `${g.code} ${g.title} ${g.summary} ${g.tags.join(' ')}`.toLowerCase(),
    })),
    ...FLEET_BUILDS.map((b) => ({
      id: `build-${b.id}`,
      type: 'build' as const,
      typeLabel: 'Сборка флота',
      title: b.title,
      subtitle: b.summary,
      href: `/fleet/#${b.slug}`,
      badge: `${b.cpCap} ОК`,
      tokens: `${b.title} ${b.summary} ${b.tactic} ${b.category}`.toLowerCase(),
    })),
    ...FACTIONS.map((f) => ({
      id: `fac-${f.id}`,
      type: 'faction' as const,
      typeLabel: 'Фракция',
      title: f.nameRu,
      subtitle: f.focus,
      href: `/factions/#${f.slug}`,
      tokens: `${f.nameRu} ${f.nameEn} ${f.focus} ${f.description}`.toLowerCase(),
    })),
    ...PATCH_UPDATES.map((u) => ({
      id: `upd-${u.id}`,
      type: 'update' as const,
      typeLabel: 'Патч',
      title: u.title,
      subtitle: `${u.date} · ${u.summary}`,
      href: `/updates/#${u.slug}`,
      badge: u.date.slice(0, 7),
      tokens: `${u.title} ${u.summary} ${u.date} ${u.changes.join(' ')} ${(u.balanceChanges ?? []).join(' ')} ${(u.newMechanics ?? []).join(' ')}`.toLowerCase(),
    })),
    ...GLOSSARY.map((t) => ({
      id: `glo-${t.id}`,
      type: 'glossary' as const,
      typeLabel: 'Термин',
      title: t.term,
      subtitle: t.shortDef,
      href: `/glossary/#${t.id}`,
      badge: t.code,
      tokens: `${t.code} ${t.term} ${t.termEn} ${t.shortDef} ${t.aliases.join(' ')}`.toLowerCase(),
    })),
  ];
  cachedDocs = docs;
  return docs;
}

function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

export function searchPortal(rawQuery: string, limit = 24): SearchDoc[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const docs = getSearchDocs();
  const expanded = [q, ...(SYNONYMS[q] ?? [])];

  const scored: { doc: SearchDoc; score: number }[] = [];
  for (const doc of docs) {
    let score = 0;
    const titleLow = doc.title.toLowerCase();
    for (const term of expanded) {
      if (titleLow === term) score = Math.max(score, 120);
      else if (titleLow.startsWith(term)) score = Math.max(score, 95);
      else if (titleLow.includes(term)) score = Math.max(score, 75);
      else if (doc.tokens.includes(term)) score = Math.max(score, 50);
    }
    // Lightweight typo tolerance for queries >= 4 chars
    if (score === 0 && q.length >= 4) {
      const words = doc.tokens.split(/[\s\-·,./()]+/).filter((w) => w.length >= 3);
      for (const w of words) {
        const dist = levenshtein(q, w);
        if (dist === 1) {
          score = 32;
          break;
        }
        if (dist === 2 && q.length >= 6) {
          score = 20;
          break;
        }
      }
    }
    if (score > 0) {
      // Slight boost for exact ships & guides
      if (doc.type === 'ship') score += 4;
      if (doc.type === 'mechanic' || doc.type === 'guide') score += 2;
      scored.push({ doc, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.doc);
}
