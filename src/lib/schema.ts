export type VerificationStatus =
  | 'official'
  | 'community_tested'
  | 'needs_verification'
  | 'outdated';

export interface SourceRef {
  id: string;
  tier: 1 | 2 | 3;
  title: string;
  url: string;
  accessedAt: string;
  note?: string;
}

export interface ConflictFlag {
  field: string;
  summary: string;
  sourceIds: string[];
  resolved: boolean;
}

export interface StatRevision {
  field: string;
  oldValue: string | number | null;
  newValue: string | number | null;
  effectiveDate: string;
  patchSlug?: string;
  sourceId: string;
  reason: string;
}

export interface EntityMeta {
  status: VerificationStatus;
  lastVerifiedAt: string;
  sourceIds: string[];
  conflicts?: ConflictFlag[];
  revisions?: StatRevision[];
}

export type ShipClass =
  | 'frigate'
  | 'destroyer'
  | 'cruiser'
  | 'battlecruiser'
  | 'battleship'
  | 'carrier'
  | 'corvette'
  | 'fighter'
  | 'auxiliary'
  | 'utility';

export type ShipRow = 'front' | 'mid' | 'back' | 'utility';

export type CatalogStatus = 'active' | 'temporary_te' | 'beta_archived' | 'npc' | 'unreleased';

export type ShipPool =
  | 'starter'
  | 'permanent'
  | 're'
  | 'te'
  | 'sp'
  | 'beta'
  | 'civilian'
  | 'npc';

export type NameRuStatus = 'verified' | 'needs_verification';

export type ConfidenceLevel = 'high' | 'medium_prefer_newer' | 'conflict' | 'single_source';

export interface ShipProvenanceSource {
  wiki: 'bwiki' | 'fandom' | 'moegirlpedia' | 'official';
  url: string;
  revisionDate: string;
  fields: string[];
}

export interface ShipProvenance {
  confidence: ConfidenceLevel;
  verifiedAt: string;
  sources: ShipProvenanceSource[];
}

export interface UnreleasedShipRecord {
  slug: string;
  nameEn: string;
  nameRu?: string;
  nameRuStatus: NameRuStatus;
  shipClass: ShipClass;
  factionId: string;
  status: 'unreleased';
  sourceNote: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface ShipRecord {
  id: string;
  slug: string;
  code: string;
  nameRu: string;
  nameEn: string;
  variantRu: string;
  variantEn: string;
  aliases: string[];
  shipClass: ShipClass;
  factionId: string;
  blueprintPool: string;
  row: ShipRow;
  canSwapFront?: boolean;
  cp: number | null;
  hp: number | null;
  armor: number | null;
  energyResistancePct: number | null;
  storage: number;
  cruise?: number | null;
  warp?: number | null;
  antiShip?: number | null;
  antiAir?: number | null;
  siege?: number | null;
  evasionPct?: number;
  hangarNote?: string;
  f2pRating: 'S' | 'A' | 'B' | 'C';
  starterGuaranteed: boolean;
  role: string;
  verdict: string;
  tpPriority: string[];
  pros: string[];
  cons: string[];
  hullKey?: string;
  variantCode?: 'A' | 'B' | 'C';
  variantAdvice?: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  catalogStatus: CatalogStatus;
  pool: ShipPool;
  releaseDate?: string | null;
  nameRuStatus: NameRuStatus;
  provenance: ShipProvenance;
  meta: EntityMeta;
}

export type ModuleCategory =
  | 'weapon'
  | 'defense'
  | 'propulsion'
  | 'command'
  | 'ew'
  | 'aircraft'
  | 'support'
  | 'special';

export interface ModuleRecord {
  id: string;
  slug: string;
  nameRu: string;
  nameEn: string;
  category: ModuleCategory;
  compatibleShips: string[]; // ship slugs
  tpCost?: number;
  effectSummary: string;
  details: string;
  roleHint: string;
  meta: EntityMeta;
}

export interface FactionRecord {
  id: string;
  slug: string;
  nameRu: string;
  nameEn: string;
  focus: string;
  description: string;
  notableShips: string[]; // ship slugs
  agreementLink?: string;
  meta: EntityMeta;
}

export type FleetCategory =
  | 'pvp'
  | 'pve'
  | 'anti-capital'
  | 'anti-air'
  | 'anti-small'
  | 'defense'
  | 'siege'
  | 'support'
  | 'economy';

export interface FleetBuildEntry {
  shipId: string;
  qty: number;
  roleNote?: string;
  reinforced?: boolean;
}

export interface FleetBuild {
  id: string;
  slug: string;
  title: string;
  category: FleetCategory;
  buildStatus: 'tested' | 'experimental';
  difficulty: 'beginner' | 'intermediate' | 'expert';
  cpCap: number;
  flagshipId?: string;
  summary: string;
  tactic: string;
  requirements: string;
  entries: FleetBuildEntry[];
  pendingShips?: { label: string; qty: number; roleNote?: string }[];
  strengths: string[];
  weaknesses: string[];
  counters: string[];
  meta: EntityMeta;
}

export interface MechanicArticle {
  id: string;
  slug: string;
  group: string;
  title: string;
  summary: string;
  formulas?: { label: string; expr: string; note: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  relatedShips: string[];
  relatedGuides: string[];
  meta: EntityMeta;
}

export interface GuideBlock {
  type: 'paragraph' | 'list' | 'callout' | 'table';
  text?: string;
  items?: string[];
  ordered?: boolean;
  variant?: 'tip' | 'warning' | 'info';
  title?: string;
  headers?: string[];
  rows?: string[][];
}

export interface GuideArticle {
  id: string;
  slug: string;
  code: string;
  category: 'start' | 'economy' | 'combat' | 'systems' | 'equipment' | 'template';
  level: 'beginner' | 'intermediate' | 'advanced';
  readMinutes: number;
  title: string;
  summary: string;
  tags: string[];
  sections: { id: string; heading: string; blocks: GuideBlock[] }[];
  meta: EntityMeta;
}

export interface PatchUpdate {
  id: string;
  slug: string;
  date: string;
  title: string;
  tier: 1 | 2 | 3;
  summary: string;
  changes: string[];
  newShips?: string[];
  balanceChanges?: string[];
  newMechanics?: string[];
  affectedShipSlugs: string[];
  affectedMechanicSlugs: string[];
  requiresRecheck: boolean;
  officialUrl?: string;
  sourceId: string;
}

export interface GlossaryTerm {
  id: string;
  code: string;
  category: 'mechanics' | 'combat' | 'economy' | 'ships' | 'seasons';
  term: string;
  termEn: string;
  shortDef: string;
  fullDef: string;
  aliases: string[];
}

export interface ChecklistTask {
  id: string;
  title: string;
  detail: string;
  priority: 'critical' | 'recommended' | 'optional';
  linkGuideSlug?: string;
}

export interface ChecklistPhase {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tasks: ChecklistTask[];
}

/* ---------------------------------------------------------------------------
 * Optional backwards-compatible extension contracts for future encyclopedia
 * systems: weapons, technologies, mods/slots, Apex Levels (0-20), Flagship
 * Skills, Sub-Bases, and component compatibility. No fabricated data stored.
 * ------------------------------------------------------------------------- */

export interface WeaponSystem {
  id: string;
  code?: string;
  nameRu?: string;
  nameEn: string;
  damageType: 'projectile' | 'energy' | 'unknown';
  mounts: number | null;
  cooldownSec?: number | null;
  dph?: number | null;
  antiShipDpm?: number | null;
  antiAirDpm?: number | null;
  siegeDpm?: number | null;
  aaScope?: 'self' | 'row' | 'area' | null;
  meta: EntityMeta;
}

export interface TechUpgradeNode {
  id: string;
  systemName: string;
  nameRu: string;
  nameEn: string;
  maxLevel: number | null;
  tpPerLevel?: number | null;
  effectSummary: string;
  meta: EntityMeta;
}

export interface ShipModSlot {
  slotCode: string; // M1, A1, B1, C1...
  nameEn: string;
  nameRu?: string;
  isDefault: boolean;
  category: ModuleCategory;
  moduleSlug?: string;
  weapons?: WeaponSystem[];
  effectSummary: string;
  meta: EntityMeta;
}

export interface ApexConfig {
  available: boolean;
  maxLevel: number; // 0..20
  sourceIds: string[];
  milestones?: { level: number; summary: string }[];
  meta?: EntityMeta;
}

export interface FlagshipSkill {
  id: string;
  nameEn: string;
  nameRu?: string;
  scope: 'fleet' | 'self' | 'sub_base' | 'alliance';
  summary: string;
  conditions?: string;
  meta: EntityMeta;
}

export interface SubBaseSpec {
  id: string;
  nameRu: string;
  nameEn: string;
  storageLimit?: number | null;
  supportsEmergencyJump?: boolean | null;
  prefabSupport?: boolean | null;
  notes?: string;
  meta: EntityMeta;
}

export interface CompatibilityRule {
  componentId: string;
  componentType: 'module' | 'weapon' | 'mod_slot' | 'aircraft';
  compatibleShipSlugs: string[];
  incompatibleShipSlugs?: string[];
  constraintNote?: string;
  meta: EntityMeta;
}
