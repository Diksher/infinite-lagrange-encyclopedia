export type Locale = 'ru' | 'en';

export type NavTab =
  | 'overview'
  | 'guides'
  | 'ships'
  | 'fleet'
  | 'checklist'
  | 'glossary';

export interface LocalizedText {
  ru: string;
  en: string;
}

export interface SourceLink {
  label: string;
  url: string;
}

export type GuideCategory = 'start' | 'economy' | 'combat' | 'systems' | 'equipment' | 'template';
export type GuideLevel = 'beginner' | 'intermediate' | 'advanced';
export type GuideStatus = 'sample' | 'verified' | 'template';

export type GuideBlock =
  | { type: 'paragraph'; text: LocalizedText }
  | { type: 'list'; items: LocalizedText[]; ordered?: boolean }
  | {
      type: 'callout';
      variant: 'tip' | 'warning' | 'info';
      title: LocalizedText;
      text: LocalizedText;
    }
  | {
      type: 'table';
      headers: LocalizedText[];
      rows: LocalizedText[][];
    };

export interface GuideSection {
  id: string;
  heading: LocalizedText;
  blocks: GuideBlock[];
}

export interface GuideArticle {
  id: string;
  code: string;
  category: GuideCategory;
  level: GuideLevel;
  status: GuideStatus;
  readMinutes: number;
  updated: string;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  sources?: SourceLink[];
  sections: GuideSection[];
}

export type ShipClass =
  | 'utility'
  | 'fighter'
  | 'corvette'
  | 'frigate'
  | 'destroyer'
  | 'cruiser'
  | 'battlecruiser'
  | 'carrier';
export type ShipRow = 'front' | 'mid' | 'back' | 'utility';
export type F2PRating = 'S' | 'A' | 'B' | 'C';

export interface ShipCardData {
  id: string;
  code: string;
  variant: LocalizedText;
  name: LocalizedText;
  shipClass: ShipClass;
  row: ShipRow;
  canSwapFront?: boolean;
  cp: number;
  hp: number | null;
  armor: number | null;
  energyShield: number;
  storage: number;
  cruise?: number;
  warp?: number;
  storageNote?: LocalizedText;
  f2pRating: F2PRating;
  starterGuaranteed: boolean;
  role: LocalizedText;
  verdict: LocalizedText;
  tpPriority: LocalizedText[];
  pros: LocalizedText[];
  cons: LocalizedText[];
  source: LocalizedText;
  isExample: boolean;
}

export type GlossaryCategory = 'mechanics' | 'combat' | 'economy' | 'ships' | 'seasons';

export interface GlossaryTerm {
  id: string;
  code: string;
  category: GlossaryCategory;
  term: LocalizedText;
  shortDef: LocalizedText;
  fullDef: LocalizedText;
  aliases: string[];
}

export interface ChecklistTask {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  priority: 'critical' | 'recommended' | 'optional';
  linkGuideId?: string;
}

export interface ChecklistPhase {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  tasks: ChecklistTask[];
}
