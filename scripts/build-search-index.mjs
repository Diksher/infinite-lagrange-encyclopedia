import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

// Build slim search index directly from canonical JSON datasets + compact extraction for TS catalogs
const ships = readJson('src/data/ships.json');
const guides = readJson('src/data/guides.json');
const glossary = readJson('src/data/glossary.json');

function parseTsObjects(filePath, mapper) {
  const src = fs.readFileSync(path.join(root, filePath), 'utf8');
  const docs = [];
  const blockRe = /\{\s*id:\s*'([^']+)'([\s\S]*?)(?=\n  \},?\n|\n\];)/g;
  let m;
  while ((m = blockRe.exec(src)) !== null) {
    const body = m[0];
    const getStr = (key) => {
      const rx = new RegExp(`${key}:\\s*'([^']*)'`);
      const hit = body.match(rx);
      return hit ? hit[1] : '';
    };
    const item = mapper({ id: m[1], getStr, body });
    if (item) docs.push(item);
  }
  return docs;
}

const modules = parseTsObjects('src/data/modules.ts', ({ id, getStr }) => {
  const nameRu = getStr('nameRu');
  const slug = getStr('slug');
  if (!nameRu || !slug) return null;
  const eff = getStr('effectSummary');
  return {
    id: `mod-${id}`,
    type: 'module',
    typeLabel: 'Модуль',
    title: nameRu,
    subtitle: eff,
    href: `/modules/#${slug}`,
    tokens: `${nameRu} ${getStr('nameEn')} ${eff} ${getStr('category')}`.toLowerCase(),
  };
});

const mechanics = parseTsObjects('src/data/mechanics.ts', ({ id, getStr }) => {
  const title = getStr('title');
  const slug = getStr('slug');
  if (!title || !slug) return null;
  const summary = getStr('summary');
  return {
    id: `mech-${id}`,
    type: 'mechanic',
    typeLabel: 'Механика',
    title,
    subtitle: summary,
    href: `/mechanics/${slug}/`,
    tokens: `${title} ${summary} ${getStr('group')}`.toLowerCase(),
  };
});

const builds = parseTsObjects('src/data/fleet-builds.ts', ({ id, getStr, body }) => {
  const title = getStr('title');
  const slug = getStr('slug');
  if (!title || !slug) return null;
  const summary = getStr('summary');
  const cpMatch = body.match(/cpCap:\s*(\d+)/);
  return {
    id: `build-${id}`,
    type: 'build',
    typeLabel: 'Сборка флота',
    title,
    subtitle: summary,
    href: `/fleet/#${slug}`,
    badge: cpMatch ? `${cpMatch[1]} ОК` : undefined,
    tokens: `${title} ${summary} ${getStr('tactic')} ${getStr('category')}`.toLowerCase(),
  };
});

const factions = parseTsObjects('src/data/factions.ts', ({ id, getStr }) => {
  const nameRu = getStr('nameRu');
  const slug = getStr('slug');
  if (!nameRu || !slug) return null;
  const focus = getStr('focus');
  return {
    id: `fac-${id}`,
    type: 'faction',
    typeLabel: 'Фракция',
    title: nameRu,
    subtitle: focus,
    href: `/factions/#${slug}`,
    tokens: `${nameRu} ${getStr('nameEn')} ${focus} ${getStr('description')}`.toLowerCase(),
  };
});

const updates = parseTsObjects('src/data/updates.ts', ({ id, getStr }) => {
  const title = getStr('title');
  const slug = getStr('slug');
  if (!title || !slug) return null;
  const date = getStr('date');
  const summary = getStr('summary');
  return {
    id: `upd-${id}`,
    type: 'update',
    typeLabel: 'Патч',
    title,
    subtitle: `${date} · ${summary}`,
    href: `/updates/#${slug}`,
    badge: date ? date.slice(0, 7) : undefined,
    tokens: `${title} ${summary} ${date}`.toLowerCase(),
  };
});

const docs = [
  ...ships.map((s) => ({
    id: `ship-${s.id}`,
    type: 'ship',
    typeLabel: 'Корабль',
    title: s.nameRu,
    subtitle: `${s.nameEn} · ${s.cp !== null ? `${s.cp} ОК` : 'ОК ?'} · ${s.role}`,
    href: `/ships/${s.slug}/`,
    badge: s.f2pRating,
    tokens: `${s.code ?? ''} ${s.nameRu} ${s.nameEn} ${s.variantRu} ${s.variantEn} ${s.hullKey ?? ''} ${s.variantCode ? `тип ${s.variantCode} type ${s.variantCode}` : ''} ${s.factionId} ${(s.aliases ?? []).join(' ')} ${s.role} ${s.shipClass}`.toLowerCase(),
  })),
  ...modules,
  ...mechanics,
  ...guides.map((g) => ({
    id: `guide-${g.id}`,
    type: 'guide',
    typeLabel: 'Гайд',
    title: g.title,
    subtitle: g.summary,
    href: `/guides/${g.slug}/`,
    badge: g.code,
    tokens: `${g.code} ${g.title} ${g.summary} ${(g.tags ?? []).join(' ')}`.toLowerCase(),
  })),
  ...builds,
  ...factions,
  ...updates,
  ...glossary.map((t) => ({
    id: `glo-${t.id}`,
    type: 'glossary',
    typeLabel: 'Термин',
    title: t.term,
    subtitle: t.shortDef,
    href: `/glossary/#${t.id}`,
    badge: t.code,
    tokens: `${t.code} ${t.term} ${t.termEn} ${t.shortDef} ${(t.aliases ?? []).join(' ')}`.toLowerCase(),
  })),
];

const outPath = path.join(root, 'public/search-index.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(docs));
const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`Built public/search-index.json: ${docs.length} docs (${kb} KB)`);
