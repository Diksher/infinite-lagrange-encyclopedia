import fs from 'node:fs';
import { z } from 'zod';

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;

function isRealIsoDate(val) {
  if (typeof val !== 'string' || !isoDateRe.test(val)) return false;
  const [y, m, d] = val.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isValidHttpUrl(val) {
  try {
    const u = new URL(val);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

const isoDate = z.string().refine(isRealIsoDate, 'Expected real YYYY-MM-DD date');
const statusEnum = z.enum(['official', 'community_tested', 'needs_verification', 'outdated']);
const shipClassEnum = z.enum([
  'frigate',
  'destroyer',
  'cruiser',
  'battlecruiser',
  'battleship',
  'carrier',
  'corvette',
  'fighter',
  'auxiliary',
  'utility',
]);
const nonNegNullable = z.number().finite().min(0).nullable();

const metaSchema = z.object({
  status: statusEnum,
  lastVerifiedAt: isoDate,
  sourceIds: z.array(z.string().min(1)).min(1),
  conflicts: z
    .array(
      z.object({
        field: z.string().min(1),
        summary: z.string().min(1),
        sourceIds: z.array(z.string().min(1)).min(1),
        resolved: z.boolean(),
      }),
    )
    .optional(),
  revisions: z
    .array(
      z.object({
        field: z.string().min(1),
        oldValue: z.union([z.string(), z.number(), z.null()]),
        newValue: z.union([z.string(), z.number(), z.null()]),
        effectiveDate: isoDate,
        sourceId: z.string().min(1),
        reason: z.string().min(1),
      }),
    )
    .optional(),
});

const shipSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(slugRe),
  nameRu: z.string().min(1),
  nameEn: z.string().min(1),
  variantRu: z.string().min(1),
  variantEn: z.string().min(1),
  shipClass: shipClassEnum,
  factionId: z.string().min(1),
  row: z.enum(['front', 'mid', 'back', 'utility']),
  cp: nonNegNullable,
  hp: nonNegNullable,
  armor: nonNegNullable,
  energyShield: z.number().finite().min(0).max(100).nullable(),
  storage: z.number().finite().min(0),
  cruise: nonNegNullable.optional(),
  warp: nonNegNullable.optional(),
  antiShip: nonNegNullable.optional(),
  antiAir: nonNegNullable.optional(),
  siege: nonNegNullable.optional(),
  f2pRating: z.enum(['S', 'A', 'B', 'C']),
  starterGuaranteed: z.boolean(),
  variantCode: z.enum(['A', 'B', 'C']).optional(),
  meta: metaSchema,
});

const guideSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(slugRe),
  title: z.string().min(1),
  meta: metaSchema,
});

const glossarySchema = z.object({
  id: z.string().min(1),
  term: z.string().min(1),
  shortDef: z.string().min(1),
});

const checklistSchema = z.array(
  z.object({
    id: z.string().min(1),
    tasks: z.array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        linkGuideSlug: z.string().optional(),
      }),
    ),
  }),
);

export function parseSourcesTs(tsText) {
  const map = new Map();
  const re = /\{\s*id:\s*'([^']+)'[\s\S]*?tier:\s*([123])[\s\S]*?url:\s*'([^']+)'[\s\S]*?\}/g;
  for (const m of tsText.matchAll(re)) {
    map.set(m[1], { id: m[1], tier: Number(m[2]), url: m[3] });
  }
  return map;
}

const extractTopIds = (tsText) => [...tsText.matchAll(/^\s{4}id:\s*'([^']+)'/gm)].map((m) => m[1]);
const extractTopSlugs = (tsText) => [...tsText.matchAll(/^\s{4}slug:\s*'([^']+)'/gm)].map((m) => m[1]);

function checkUnique(values, label, addError) {
  const seen = new Set();
  for (const v of values) {
    if (seen.has(v)) addError('DUPLICATE_ID', `Duplicate ${label}: "${v}"`);
    seen.add(v);
  }
  return seen;
}

export function loadWorkspaceDataset(rootDir = process.cwd()) {
  const readJson = (rel) => JSON.parse(fs.readFileSync(`${rootDir}/${rel}`, 'utf8'));
  const readText = (rel) => fs.readFileSync(`${rootDir}/${rel}`, 'utf8');
  return {
    ships: readJson('src/data/ships.json'),
    guides: readJson('src/data/guides.json'),
    glossary: readJson('src/data/glossary.json'),
    checklist: readJson('src/data/checklist.json'),
    sources: parseSourcesTs(readText('src/data/sources.ts')),
    factionsText: readText('src/data/factions.ts'),
    modulesText: readText('src/data/modules.ts'),
    fleetText: readText('src/data/fleet-builds.ts'),
    mechanicsText: readText('src/data/mechanics.ts'),
    updatesText: readText('src/data/updates.ts'),
  };
}

export function validateDataset(ds) {
  const findings = [];
  const add = (level, code, message) => findings.push({ level, code, message });
  const err = (code, msg) => add('ERROR', code, msg);
  const warn = (code, msg) => add('WARNING', code, msg);
  const info = (code, msg) => add('INFO', code, msg);

  if (!ds.sources || ds.sources.size === 0) err('MISSING_SOURCES', 'Sources registry is empty');
  for (const src of ds.sources.values()) {
    if (!isValidHttpUrl(src.url)) err('INVALID_URL', `Invalid URL for source "${src.id}": ${src.url}`);
  }

  const factionIds = checkUnique(extractTopIds(ds.factionsText), 'faction id', err);
  checkUnique(extractTopIds(ds.modulesText), 'module id', err);
  checkUnique(extractTopSlugs(ds.modulesText), 'module slug', err);
  checkUnique(extractTopIds(ds.fleetText), 'fleet build id', err);
  const mechanicSlugs = checkUnique(extractTopSlugs(ds.mechanicsText), 'mechanic slug', err);
  checkUnique(extractTopIds(ds.updatesText), 'update id', err);

  const shipIds = new Set();
  const shipSlugs = new Set();
  const identities = new Set();
  let missingFirepower = 0;

  for (const s of ds.ships) {
    const parsed = shipSchema.safeParse(s);
    if (!parsed.success) {
      err('SHIP_SCHEMA', `Ship "${s.id ?? s.slug}": ${parsed.error.issues[0].path.join('.')} ${parsed.error.issues[0].message}`);
      continue;
    }
    if (shipIds.has(s.id)) err('DUPLICATE_ID', `Duplicate ship id: "${s.id}"`);
    if (shipSlugs.has(s.slug)) err('DUPLICATE_SLUG', `Duplicate ship slug: "${s.slug}"`);
    shipIds.add(s.id);
    shipSlugs.add(s.slug);

    const idKey = `${s.nameEn.toLowerCase()}::${s.variantEn.toLowerCase()}`;
    if (identities.has(idKey)) err('DUPLICATE_IDENTITY', `Duplicate ship nameEn+variantEn: "${s.nameEn} / ${s.variantEn}"`);
    identities.add(idKey);

    if (!factionIds.has(s.factionId)) err('BROKEN_FACTION_REF', `Ship "${s.slug}" unknown factionId "${s.factionId}"`);

    let hasTier1 = false;
    for (const sid of s.meta.sourceIds) {
      const src = ds.sources.get(sid);
      if (!src) err('BROKEN_SOURCE_REF', `Ship "${s.slug}" unknown sourceId "${sid}"`);
      else if (src.tier === 1) hasTier1 = true;
    }
    if (s.meta.status === 'official' && !hasTier1) {
      err('OFFICIAL_WITHOUT_TIER1', `Ship "${s.slug}" is "official" without Tier-1 source`);
    }
    if (s.meta.status === 'community_tested' && s.meta.sourceIds.length === 1 && s.meta.sourceIds[0] === 'fandom-wiki') {
      warn('TESTED_WIKI_ONLY', `Ship "${s.slug}" is community_tested relying only on fandom-wiki`);
    }
    if (s.antiShip == null || s.antiAir == null || s.siege == null) missingFirepower++;

    for (const rev of s.meta.revisions ?? []) {
      if (!ds.sources.has(rev.sourceId)) err('BROKEN_SOURCE_REF', `Ship "${s.slug}" revision unknown sourceId "${rev.sourceId}"`);
    }
    for (const c of s.meta.conflicts ?? []) {
      if (!c.resolved) warn('OPEN_CONFLICT', `Unresolved conflict on "${s.slug}" field "${c.field}"`);
    }
  }

  // Guides
  const guideIds = new Set();
  const guideSlugs = new Set();
  for (const g of ds.guides) {
    const parsed = guideSchema.safeParse(g);
    if (!parsed.success) {
      err('GUIDE_SCHEMA', `Guide "${g.id ?? g.slug}": ${parsed.error.issues[0].message}`);
      continue;
    }
    if (guideIds.has(g.id)) err('DUPLICATE_ID', `Duplicate guide id: "${g.id}"`);
    if (guideSlugs.has(g.slug)) err('DUPLICATE_SLUG', `Duplicate guide slug: "${g.slug}"`);
    guideIds.add(g.id);
    guideSlugs.add(g.slug);
    for (const sid of g.meta.sourceIds) {
      if (!ds.sources.has(sid)) err('BROKEN_SOURCE_REF', `Guide "${g.slug}" unknown sourceId "${sid}"`);
    }
  }

  // Glossary & Checklist
  const glossaryIds = new Set();
  for (const t of ds.glossary) {
    const parsed = glossarySchema.safeParse(t);
    if (!parsed.success) {
      err('GLOSSARY_SCHEMA', `Glossary "${t.id}": ${parsed.error.issues[0].message}`);
      continue;
    }
    if (glossaryIds.has(t.id)) err('DUPLICATE_ID', `Duplicate glossary id: "${t.id}"`);
    glossaryIds.add(t.id);
  }

  const parsedChecklist = checklistSchema.safeParse(ds.checklist);
  if (!parsedChecklist.success) {
    err('CHECKLIST_SCHEMA', `Checklist: ${parsedChecklist.error.issues[0].message}`);
  } else {
    const taskIds = new Set();
    for (const phase of ds.checklist) {
      for (const task of phase.tasks) {
        if (taskIds.has(task.id)) err('DUPLICATE_ID', `Duplicate checklist task id: "${task.id}"`);
        taskIds.add(task.id);
        if (task.linkGuideSlug && !guideSlugs.has(task.linkGuideSlug)) {
          err('BROKEN_GUIDE_REF', `Checklist task "${task.id}" unknown guide slug "${task.linkGuideSlug}"`);
        }
      }
    }
  }

  // TS cross-references (blocking ERROR)
  const checkShipList = (text, key, file) => {
    for (const m of text.matchAll(new RegExp(`${key}:\\s*\\[([\\s\\S]*?)\\]`, 'g'))) {
      for (const ref of [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])) {
        if (!shipSlugs.has(ref) && !shipIds.has(ref)) {
          err('BROKEN_SHIP_REF', `Broken ship ref "${ref}" in ${file} (${key})`);
        }
      }
    }
  };
  checkShipList(ds.factionsText, 'notableShips', 'factions.ts');
  checkShipList(ds.modulesText, 'compatibleShips', 'modules.ts');
  checkShipList(ds.mechanicsText, 'relatedShips', 'mechanics.ts');
  checkShipList(ds.updatesText, 'affectedShipSlugs', 'updates.ts');

  for (const m of ds.fleetText.matchAll(/shipId:\s*'([^']+)'/g)) {
    if (!shipIds.has(m[1]) && !shipSlugs.has(m[1])) err('BROKEN_SHIP_REF', `Broken shipId "${m[1]}" in fleet-builds.ts`);
  }
  for (const m of ds.fleetText.matchAll(/flagshipId:\s*'([^']+)'/g)) {
    if (!shipIds.has(m[1]) && !shipSlugs.has(m[1])) err('BROKEN_SHIP_REF', `Broken flagshipId "${m[1]}" in fleet-builds.ts`);
  }
  for (const m of ds.mechanicsText.matchAll(/relatedGuides:\s*\[([\s\S]*?)\]/g)) {
    for (const ref of [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])) {
      if (!guideSlugs.has(ref)) err('BROKEN_GUIDE_REF', `Broken relatedGuides "${ref}" in mechanics.ts`);
    }
  }
  for (const m of ds.updatesText.matchAll(/affectedMechanicSlugs:\s*\[([\s\S]*?)\]/g)) {
    for (const ref of [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])) {
      if (!mechanicSlugs.has(ref)) err('BROKEN_MECHANIC_REF', `Broken affectedMechanicSlugs "${ref}" in updates.ts`);
    }
  }
  for (const [text, file] of [
    [ds.factionsText, 'factions.ts'],
    [ds.modulesText, 'modules.ts'],
    [ds.fleetText, 'fleet-builds.ts'],
    [ds.mechanicsText, 'mechanics.ts'],
    [ds.updatesText, 'updates.ts'],
  ]) {
    for (const m of text.matchAll(/sourceIds:\s*\[([\s\S]*?)\]/g)) {
      for (const sid of [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])) {
        if (!ds.sources.has(sid)) err('BROKEN_SOURCE_REF', `Unknown sourceId "${sid}" in ${file}`);
      }
    }
    for (const m of text.matchAll(/sourceId:\s*'([^']+)'/g)) {
      if (!ds.sources.has(m[1])) err('BROKEN_SOURCE_REF', `Unknown sourceId "${m[1]}" in ${file}`);
    }
  }

  // Domain regression guards
  if (ds.ships.length > 5) {
    for (const id of ['taurus-pulse', 'taurus-assault']) {
      const s = ds.ships.find((x) => x.id === id);
      if (s && s.cp !== 11) err('REGRESSION_TAURUS_CP', `${id} CP must be 11 (official 2024-06-25), got ${s.cp}`);
    }
    for (const id of ['fsv830', 'ediacaran', 'warspite']) {
      const s = ds.ships.find((x) => x.id === id);
      if (s && (s.hp !== null || s.armor !== null || s.cp !== null)) {
        err('REGRESSION_NULL_GUARD', `${id} has unverified numeric CP/HP/Armor`);
      }
    }
    for (const dup of ['spear-uranus', 'constantine-great']) {
      if (shipSlugs.has(dup)) err('REGRESSION_DUP_BC', `Duplicate battlecruiser slug "${dup}" should remain removed`);
    }
  }

  if (missingFirepower > 0) {
    info('OPTIONAL_NULL_FIREPOWER', `${missingFirepower}/${ds.ships.length} ships have null optional/unverified firepower (allowed).`);
  }

  const errors = findings.filter((f) => f.level === 'ERROR');
  const warnings = findings.filter((f) => f.level === 'WARNING');
  const infos = findings.filter((f) => f.level === 'INFO');

  return {
    ok: errors.length === 0,
    counts: { errors: errors.length, warnings: warnings.length, infos: infos.length },
    summary: {
      ships: ds.ships.length,
      guides: ds.guides.length,
      glossary: ds.glossary.length,
      sources: ds.sources.size,
      factions: factionIds.size,
      mechanics: mechanicSlugs.size,
    },
    findings,
  };
}
