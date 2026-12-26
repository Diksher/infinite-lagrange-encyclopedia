import fs from 'node:fs';

const ships = JSON.parse(fs.readFileSync('src/data/ships.json', 'utf8'));
const guides = JSON.parse(fs.readFileSync('src/data/guides.json', 'utf8'));
const glossary = JSON.parse(fs.readFileSync('src/data/glossary.json', 'utf8'));

let errors = 0;
function fail(msg) {
  console.error('❌ FAIL:', msg);
  errors++;
}

// 1. Unique slugs
const shipSlugs = new Set();
for (const s of ships) {
  if (shipSlugs.has(s.slug)) fail(`Duplicate ship slug: ${s.slug}`);
  shipSlugs.add(s.slug);
  if (!s.meta?.status || !s.meta?.lastVerifiedAt || !s.meta?.sourceIds?.length) {
    fail(`Missing verification meta on ship: ${s.id}`);
  }
}

// 2. Taurus official 2024-06-25 CP fix check
for (const id of ['taurus-pulse', 'taurus-assault']) {
  const s = ships.find((x) => x.id === id);
  if (!s) fail(`Missing ship: ${id}`);
  else if (s.cp !== 11) fail(`${id} CP must be 11 (official 2024-06-25), got ${s.cp}`);
  else if (!s.meta?.revisions?.length) fail(`${id} missing StatRevision for 8 -> 11 CP`);
}

// 3. No fabricated values on needs_verification hulls
for (const id of ['fsv830', 'ediacaran', 'warspite']) {
  const s = ships.find((x) => x.id === id);
  if (!s) fail(`Missing ship: ${id}`);
  else if (s.meta.status !== 'needs_verification') fail(`${id} should be needs_verification`);
  else if (s.hp !== null || s.armor !== null || s.cp !== null) {
    fail(`${id} has unverified numeric CP/HP/Armor`);
  }
}

// 4. Unique guide slugs & glossary IDs
const guideSlugs = new Set();
for (const g of guides) {
  if (guideSlugs.has(g.slug)) fail(`Duplicate guide slug: ${g.slug}`);
  guideSlugs.add(g.slug);
}
const glossaryIds = new Set();
for (const t of glossary) {
  if (glossaryIds.has(t.id)) fail(`Duplicate glossary id: ${t.id}`);
  glossaryIds.add(t.id);
}

// 5. Variant metadata & deduplicated battlecruisers
const allowedVariants = new Set(['A', 'B', 'C']);
for (const s of ships) {
  if (s.variantCode && !allowedVariants.has(s.variantCode)) {
    fail(`Invalid variantCode "${s.variantCode}" on ${s.slug}`);
  }
}
for (const dup of ['spear-uranus', 'constantine-great']) {
  if (shipSlugs.has(dup)) fail(`Duplicate battlecruiser slug should be removed: ${dup}`);
}
for (const canon of ['spear-of-uranus', 'constantine-the-great']) {
  if (!shipSlugs.has(canon)) fail(`Canonical battlecruiser slug missing: ${canon}`);
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(
  `✅ Validation passed: ${ships.length} ships, ${guides.length} guides, ${glossary.length} terms (Taurus=11 CP verified, FSV830/Ediacaran/Warspite honest nulls).`
);
