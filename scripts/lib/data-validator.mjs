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

const CJK_RE = /[\u4e00-\u9fff\u3040-\u30ff]/;
const catalogStatusEnum = z.enum(['active', 'temporary_te', 'beta_archived', 'npc', 'unreleased']);
const shipPoolEnum = z.enum(['starter', 'permanent', 're', 'te', 'sp', 'beta', 'civilian', 'npc']);
const nameRuStatusEnum = z.enum(['verified', 'needs_verification']);
const confidenceEnum = z.enum(['high', 'medium_prefer_newer', 'conflict', 'single_source']);

const provenanceSchema = z.object({
  confidence: confidenceEnum,
  verifiedAt: isoDate,
  sources: z
    .array(
      z.object({
        wiki: z.enum(['bwiki', 'fandom', 'moegirlpedia', 'official']),
        url: z.string().refine(isValidHttpUrl, 'Expected valid provenance URL'),
        revisionDate: isoDate,
        fields: z.array(z.string().min(1)).min(1),
      }),
    )
    .min(1),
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
  energyResistancePct: z.number().finite().min(0).max(100).nullable(),
  storage: z.number().finite().min(0),
  cruise: nonNegNullable.optional(),
  warp: nonNegNullable.optional(),
  antiShip: nonNegNullable.optional(),
  antiAir: nonNegNullable.optional(),
  siege: nonNegNullable.optional(),
  f2pRating: z.enum(['S', 'A', 'B', 'C']),
  starterGuaranteed: z.boolean(),
  variantCode: z.enum(['A', 'B', 'C']).optional(),
  hullKey: z.string().min(1),
  catalogStatus: catalogStatusEnum,
  pool: shipPoolEnum,
  releaseDate: isoDate.nullable().optional(),
  nameRuStatus: nameRuStatusEnum,
  provenance: provenanceSchema,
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
    unreleased: fs.existsSync(`${rootDir}/src/data/unreleased-ships.json`)
      ? readJson('src/data/unreleased-ships.json')
      : null,
    guides: readJson('src/data/guides.json'),
    glossary: readJson('src/data/glossary.json'),
    checklist: readJson('src/data/checklist.json'),
    sourcesRawText: readText('src/data/sources.ts'),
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
    const allowedBlockTypes = new Set(['paragraph', 'list', 'callout', 'table']);
    for (const sec of g.sections ?? []) {
      for (const b of sec.blocks ?? []) {
        if (!allowedBlockTypes.has(b?.type)) {
          err('GUIDE_BLOCK_TYPE', `Guide "${g.slug}" section "${sec.id ?? '?'}" has unsupported block type "${b?.type}"`);
        }
      }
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

  for (const s of ds.ships) {
    if (Array.isArray(s.tpPriority)) {
      for (const step of s.tpPriority) {
        if (typeof step === 'string' && /^\d+\.\s/.test(step)) {
          err('TP_PREFIX', `Ship "${s.slug}" tpPriority item has leading numbering: "${step.slice(0, 40)}"`);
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

  // CJK prohibition gate across all data payloads
  for (const [label, content] of [
    ['ships.json', JSON.stringify(ds.ships)],
    ['unreleased-ships.json', ds.unreleased ? JSON.stringify(ds.unreleased) : ''],
    ['guides.json', JSON.stringify(ds.guides)],
    ['glossary.json', JSON.stringify(ds.glossary)],
    ['sources.ts', ds.sourcesRawText ?? ''],
    ['factions.ts', ds.factionsText],
  ]) {
    if (CJK_RE.test(content)) err('CJK_FORBIDDEN', `Forbidden CJK character detected in ${label}`);
  }

  // Unreleased separation gate
  if (ds.unreleased?.items) {
    for (const u of ds.unreleased.items) {
      if (u.status !== 'unreleased') err('UNRELEASED_STATUS', `Unreleased entry "${u.slug}" must have status "unreleased"`);
      if (shipSlugs.has(u.slug)) warn('UNRELEASED_SLUG_OVERLAP', `Unreleased slug "${u.slug}" also appears in ships.json`);
    }
  }

  // Domain regression guards
  if (ds.ships.length > 5) {
    for (const id of ['taurus-pulse', 'taurus-assault']) {
      const s = ds.ships.find((x) => x.id === id);
      if (s && s.cp !== 11) err('REGRESSION_TAURUS_CP', `${id} CP must be 11 (official 2024-06-25), got ${s.cp}`);
    }
    const taurusB = ds.ships.find((x) => x.id === 'taurus-assault');
    if (taurusB && taurusB.hp !== 40030) err('REGRESSION_TAURUS_B_HP', `taurus-assault base HP must be 40030 (not buffed 48036), got ${taurusB.hp}`);
    const slevy = ds.ships.find((x) => x.id === 's-levy9');
    if (slevy && slevy.hp !== 6000) err('REGRESSION_SLEVY9_HP', `s-levy9 HP must be 6000 (BWIKI + Fandom), got ${slevy.hp}`);
    const jaeger = ds.ships.find((x) => x.id === 'jaeger-antiship');
    if (jaeger && jaeger.cp !== 20) err('REGRESSION_JAEGER_CP', `jaeger-antiship CP must be 20 (BWIKI + Fandom), got ${jaeger.cp}`);
    const callistoB = ds.ships.find((x) => x.id === 'callisto-antiship');
    if (callistoB && callistoB.cp !== 18) err('REGRESSION_CALLISTO_B_CP', `callisto-antiship CP must be 18 (BWIKI), got ${callistoB.cp}`);
    const chimeraB = ds.ships.find((x) => x.id === 'chimera-heavy');
    if (chimeraB && chimeraB.cp !== 18) err('REGRESSION_CHIMERA_B_CP', `chimera-heavy CP must be 18 (BWIKI + Fandom), got ${chimeraB.cp}`);
    const tb = ds.ships.find((x) => x.id === 'thunderbolt-star');
    if (tb && tb.cp !== 32) err('REGRESSION_THUNDERBOLT_CP', `thunderbolt-star CP must be 32 (BWIKI), got ${tb.cp}`);
    const warspite = ds.ships.find((x) => x.id === 'warspite');
    if (warspite && warspite.catalogStatus !== 'beta_archived') {
      err('REGRESSION_WARSPITE_STATUS', `warspite must remain catalogStatus="beta_archived", got ${warspite.catalogStatus}`);
    }
    for (const s of ds.ships) {
      if (s.catalogStatus === 'active' && (s.pool === 'npc' || s.pool === 'beta')) {
        err('POOL_STATUS_MISMATCH', `Ship "${s.slug}" cannot be active with pool="${s.pool}"`);
      }
    }
    for (const dup of ['spear-uranus', 'constantine-great']) {
      if (shipSlugs.has(dup)) err('REGRESSION_DUP_BC', `Duplicate battlecruiser slug "${dup}" should remain removed`);
    }
    // Non-blocking warning for prose HP / CP drift against structured stats
    for (const s of ds.ships) {
      const prose = [s.role, s.verdict, ...(s.pros ?? []), ...(s.cons ?? [])].filter(Boolean).join(' | ');
      if (s.hp != null) {
        const hpRe = /(\d[\d\s\u00a0]{2,})\s*HP/gi;
        let m;
        while ((m = hpRe.exec(prose)) !== null) {
          const val = Number(m[1].replace(/[\s\u00a0]+/g, ''));
          if (val >= 1000 && Math.abs(val - s.hp) > 100 && !prose.includes('против')) {
            warn('PROSE_HP_MISMATCH', `Ship "${s.slug}" prose cites ${val} HP, structured ship.hp=${s.hp}`);
          }
        }
      }
      if (s.cp != null) {
        const cpRe = /за\s+(\d+)\s*ОК/gi;
        let m;
        while ((m = cpRe.exec(prose)) !== null) {
          const val = Number(m[1]);
          if (val !== s.cp) {
            warn('PROSE_CP_MISMATCH', `Ship "${s.slug}" prose cites "${m[0]}", structured ship.cp=${s.cp}`);
          }
        }
      }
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
