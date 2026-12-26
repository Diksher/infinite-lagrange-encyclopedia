import { BASE_PATH } from '@/lib/site';

export interface SearchDoc {
  id: string;
  type: 'ship' | 'module' | 'mechanic' | 'guide' | 'build' | 'faction' | 'update' | 'glossary';
  typeLabel: string;
  title: string;
  subtitle: string;
  href: string;
  tokens: string;
  badge?: string;
}

const SYNONYMS: Record<string, string[]> = {
  бк: ['battlecruiser', 'лин. крейсер', 'st59', 'constantine', 'spear'],
  ктг: ['constantine', 'ctg'],
  ст59: ['st59'],
  соу: ['spear of uranus', 'sou'],
  таурус: ['taurus', 'телец'],
  каллисто: ['callisto'],
  химера: ['chimera'],
  ио: ['io'],
  пво: ['aa', 'anti-air', 'mistral', 'sandrake', 'cv-t800', 'light cone'],
  бпла: ['uav', 'eternal heavens', 'cst-6'],
  варп: ['warp', 'скорость'],
  ок: ['cp', 'command points'],
  шахтер: ['utility', 'x8', 'x10', 'x20', 'добыча'],
  шахтёр: ['utility', 'x8', 'x10', 'x20', 'добыча'],
  ангулум: ['angulum', 'warspite', 'lglr'],
  флагман: ['flagship', 'strategic strike', 'focus fire', 'fsv830'],
  flagship: ['флагман', 'strategic strike', 'focus fire', 'combat insertion'],
  суббаза: ['sub-base', 'sub-bases', 'суб-база', 'fsv830', 'ediacaran'],
  'суб-база': ['sub-base', 'sub-bases', 'суббаза', 'expand into outpost'],
  апекс: ['apex', 'path to apex', 'beyond apex'],
  apex: ['апекс', 'path to apex', 'beyond apex'],
  осада: ['siege', 'осад', 'warspite', 'io-siege', 'spear'],
  ремонт: ['support', 'repair', 'ediacaran', 'fsv830', 'guardian', 'noma'],
  уклонение: ['evasion', 'emergency evasion', 'крейсер'],
  модули: ['module', 'core parts', 'c2', 'b2'],
};

let cachedDocs: SearchDoc[] | null = null;
let inflight: Promise<SearchDoc[]> | null = null;

export async function loadSearchDocs(): Promise<SearchDoc[]> {
  if (cachedDocs) return cachedDocs;
  if (!inflight) {
    inflight = fetch(`${BASE_PATH}/search-index.json`)
      .then((res) => (res.ok ? (res.json() as Promise<SearchDoc[]>) : []))
      .then((data) => {
        cachedDocs = Array.isArray(data) ? data : [];
        return cachedDocs;
      })
      .catch(() => []);
  }
  return inflight;
}

function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

export function filterSearchDocs(docs: SearchDoc[], rawQuery: string, limit = 24): SearchDoc[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q || docs.length === 0) return [];
  const expanded = [q, ...(SYNONYMS[q] ?? [])];

  const scored: { doc: SearchDoc; score: number }[] = [];
  for (const doc of docs) {
    let score = 0;
    const titleLow = doc.title.toLowerCase();
    for (const term of expanded) {
      if (titleLow === term) score = Math.max(score, 120);
      else if (titleLow.startsWith(term)) score = Math.max(score, 95);
      else if (titleLow.includes(term)) score = Math.max(score, 75);
      else if (doc.tokens.includes(term)) score = Math.max(score, 50);
    }
    if (score === 0 && q.length >= 4) {
      const words = doc.tokens.split(/[\s\-·,./()]+/).filter((w) => w.length >= 3);
      for (const w of words) {
        const dist = levenshtein(q, w);
        if (dist === 1) {
          score = 32;
          break;
        }
        if (dist === 2 && q.length >= 6) {
          score = 20;
          break;
        }
      }
    }
    if (score > 0) {
      if (doc.type === 'ship') score += 4;
      if (doc.type === 'mechanic' || doc.type === 'guide') score += 2;
      scored.push({ doc, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.doc);
}
