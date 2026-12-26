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
  energyShield: number | null;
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
