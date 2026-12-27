import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDataset } from './lib/data-validator.mjs';

function makeBaseDataset() {
  const sources = new Map([
    ['official-1', { id: 'official-1', tier: 1, url: 'https://www.infinitelagrange.com/news/' }],
    ['fandom-wiki', { id: 'fandom-wiki', tier: 2, url: 'https://infinite-lagrange.fandom.com/' }],
  ]);
  return {
    sources,
    ships: [
      {
        id: 'ship-a',
        slug: 'ship-a',
        nameRu: 'Тест A',
        nameEn: 'Test Ship',
        variantRu: 'Тип A',
        variantEn: 'Type A',
        shipClass: 'frigate',
        factionId: 'dawn-accord',
        row: 'front',
        cp: 6,
        hp: 10000,
        armor: 20,
        energyResistancePct: 5,
        storage: 100,
        antiShip: null,
        antiAir: null,
        siege: null,
        f2pRating: 'A',
        starterGuaranteed: false,
        hullKey: 'test-ship',
        catalogStatus: 'active',
        pool: 'permanent',
        nameRuStatus: 'verified',
        provenance: {
          confidence: 'high',
          verifiedAt: '2026-12-26',
          sources: [
            { wiki: 'official', url: 'https://www.infinitelagrange.com/news/', revisionDate: '2026-12-26', fields: ['cp', 'hp'] },
          ],
        },
        meta: { status: 'official', lastVerifiedAt: '2026-12-26', sourceIds: ['official-1'] },
      },
    ],
    guides: [
      {
        id: 'g1',
        slug: 'guide-one',
        title: 'Гайд 1',
        meta: { status: 'community_tested', lastVerifiedAt: '2026-12-26', sourceIds: ['fandom-wiki'] },
      },
    ],
    glossary: [{ id: 'cp', term: 'CP', shortDef: 'Command Points' }],
    checklist: [{ id: 'p1', tasks: [{ id: 't1', title: 'Task 1', linkGuideSlug: 'guide-one' }] }],
    factionsText: `export const FACTIONS = [\n  {\n    id: 'dawn-accord',\n    slug: 'dawn-accord',\n    notableShips: ['ship-a'],\n    meta: { sourceIds: ['official-1'] },\n  },\n];`,
    modulesText: `export const MODULES = [\n  {\n    id: 'm1',\n    slug: 'mod-1',\n    compatibleShips: ['ship-a'],\n    meta: { sourceIds: ['fandom-wiki'] },\n  },\n];`,
    fleetText: `export const FLEET_BUILDS = [\n  {\n    id: 'b1',\n    entries: [{ shipId: 'ship-a', qty: 1 }],\n    meta: { sourceIds: ['official-1'] },\n  },\n];`,
    mechanicsText: `export const MECHANICS = [\n  {\n    id: 'mech1',\n    slug: 'mech-1',\n    relatedShips: ['ship-a'],\n    relatedGuides: ['guide-one'],\n    meta: { sourceIds: ['official-1'] },\n  },\n];`,
    updatesText: `export const PATCH_UPDATES = [\n  {\n    id: 'u1',\n    affectedShipSlugs: ['ship-a'],\n    affectedMechanicSlugs: ['mech-1'],\n    sourceId: 'official-1',\n  },\n];`,
  };
}

test('valid minimal dataset passes with 0 errors', () => {
  const res = validateDataset(makeBaseDataset());
  assert.equal(res.ok, true);
  assert.equal(res.counts.errors, 0);
});

test('duplicate ship id/slug and nameEn+variantEn trigger ERROR', () => {
  const ds = makeBaseDataset();
  ds.ships.push({ ...ds.ships[0] });
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  const codes = new Set(res.findings.filter((f) => f.level === 'ERROR').map((f) => f.code));
  assert.ok(codes.has('DUPLICATE_ID'));
  assert.ok(codes.has('DUPLICATE_SLUG'));
  assert.ok(codes.has('DUPLICATE_IDENTITY'));
});

test('official status without Tier-1 source triggers ERROR', () => {
  const ds = makeBaseDataset();
  ds.ships[0].meta.sourceIds = ['fandom-wiki'];
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  assert.ok(res.findings.some((f) => f.code === 'OFFICIAL_WITHOUT_TIER1'));
});

test('invalid source URL and bad calendar date trigger ERROR', () => {
  const ds = makeBaseDataset();
  ds.sources.set('bad', { id: 'bad', tier: 2, url: 'not-a-url' });
  ds.ships[0].meta.lastVerifiedAt = '2026-02-30';
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  const codes = new Set(res.findings.map((f) => f.code));
  assert.ok(codes.has('INVALID_URL'));
  assert.ok(codes.has('SHIP_SCHEMA'));
});

test('broken cross-references across TS files trigger ERROR', () => {
  const ds = makeBaseDataset();
  ds.factionsText = ds.factionsText.replace('ship-a', 'ghost-ship');
  ds.updatesText = ds.updatesText.replace('mech-1', 'ghost-mech');
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  const codes = new Set(res.findings.filter((f) => f.level === 'ERROR').map((f) => f.code));
  assert.ok(codes.has('BROKEN_SHIP_REF'));
  assert.ok(codes.has('BROKEN_MECHANIC_REF'));
});

test('single fandom-wiki community_tested ship yields WARNING, not ERROR', () => {
  const ds = makeBaseDataset();
  ds.ships[0].meta.status = 'community_tested';
  ds.ships[0].meta.sourceIds = ['fandom-wiki'];
  const res = validateDataset(ds);
  assert.equal(res.ok, true);
  assert.ok(res.findings.some((f) => f.level === 'WARNING' && f.code === 'TESTED_WIKI_ONLY'));
});

test('CJK character in ships.json triggers blocking ERROR', () => {
  const ds = makeBaseDataset();
  ds.ships[0].nameRu = 'Тест 舰船';
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  assert.ok(res.findings.some((f) => f.level === 'ERROR' && f.code === 'CJK_FORBIDDEN'));
});

test('unsupported guide block type and numbered tpPriority trigger ERROR', () => {
  const ds = makeBaseDataset();
  ds.guides[0].sections = [{ id: 's1', heading: 'H', blocks: [{ type: 'bullets', items: ['x'] }] }];
  ds.ships[0].tpPriority = ['1. Primary weapon'];
  const res = validateDataset(ds);
  assert.equal(res.ok, false);
  const codes = new Set(res.findings.filter((f) => f.level === 'ERROR').map((f) => f.code));
  assert.ok(codes.has('GUIDE_BLOCK_TYPE'));
  assert.ok(codes.has('TP_PREFIX'));
});
