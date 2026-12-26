import { loadWorkspaceDataset, validateDataset } from './lib/data-validator.mjs';

const asJson = process.argv.includes('--json');
const result = validateDataset(loadWorkspaceDataset(process.cwd()));

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
}

const warnings = result.findings.filter((f) => f.level === 'WARNING');
const infos = result.findings.filter((f) => f.level === 'INFO');
const errors = result.findings.filter((f) => f.level === 'ERROR');

if (warnings.length > 0) {
  console.log(`⚠️  Warnings (${warnings.length}, non-blocking):`);
  for (const w of warnings.slice(0, 6)) console.log(`   - [${w.code}] ${w.message}`);
  if (warnings.length > 6) console.log(`   ... and ${warnings.length - 6} more (use --json for full list)`);
}
for (const i of infos) console.log(`ℹ️  [${i.code}] ${i.message}`);

if (errors.length > 0) {
  console.error(`\n❌ Validation failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`   - [${e.code}] ${e.message}`);
  process.exit(1);
}

console.log(
  `✅ Validation passed: ${result.summary.ships} ships, ${result.summary.guides} guides, ${result.summary.glossary} terms, ${result.summary.sources} sources, ${result.summary.factions} factions, ${result.summary.mechanics} mechanics — ${result.counts.errors} ERROR, ${result.counts.warnings} WARNING, ${result.counts.infos} INFO.`,
);
