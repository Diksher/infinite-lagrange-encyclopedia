import shipsRaw from './ships.json';
import unreleasedRaw from './unreleased-ships.json';
import guidesRaw from './guides.json';
import glossaryRaw from './glossary.json';
import checklistRaw from './checklist.json';
import { MODULES } from './modules';
import { FACTIONS } from './factions';
import { MECHANICS } from './mechanics';
import { FLEET_BUILDS } from './fleet-builds';
import { PATCH_UPDATES } from './updates';
import { SOURCES, getSources } from './sources';
import type {
  ChecklistPhase,
  GlossaryTerm,
  GuideArticle,
  ShipRecord,
  UnreleasedShipRecord,
} from '@/lib/schema';

export const SHIPS = shipsRaw as ShipRecord[];
export const UNRELEASED_SHIPS = (unreleasedRaw as { items: UnreleasedShipRecord[] }).items;
export const UNRELEASED_META = unreleasedRaw as { sourceUrl: string; sourceUpdatedAt: string; fetchedAt: string; count: number; note: string };
export const GUIDES = guidesRaw as GuideArticle[];
export const GLOSSARY = glossaryRaw as GlossaryTerm[];
export const CHECKLIST_PHASES = checklistRaw as ChecklistPhase[];

export { MODULES, FACTIONS, MECHANICS, FLEET_BUILDS, PATCH_UPDATES, SOURCES, getSources };

export function getShipBySlug(slug: string): ShipRecord | undefined {
  return SHIPS.find((s) => s.slug === slug);
}

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getMechanicBySlug(slug: string) {
  return MECHANICS.find((m) => m.slug === slug);
}

export function getFactionById(id: string) {
  return FACTIONS.find((f) => f.id === id);
}

export function getPortalStats() {
  const conflictsCount = SHIPS.reduce(
    (sum, s) => sum + (s.meta.conflicts?.filter((c) => !c.resolved).length ?? 0),
    0
  );
  const resolvedConflictsCount = SHIPS.reduce(
    (sum, s) => sum + (s.meta.conflicts?.filter((c) => c.resolved).length ?? 0),
    0
  );
  const officialCount = SHIPS.filter((s) => s.meta.status === 'official').length;
  const needsCheckCount = SHIPS.filter((s) => s.meta.status === 'needs_verification').length;
  return {
    ships: SHIPS.length,
    modules: MODULES.length,
    guides: GUIDES.length,
    mechanics: MECHANICS.length,
    builds: FLEET_BUILDS.length,
    factions: FACTIONS.length,
    updates: PATCH_UPDATES.length,
    glossary: GLOSSARY.length,
    officialCount,
    needsCheckCount,
    conflictsCount,
    resolvedConflictsCount,
  };
}
