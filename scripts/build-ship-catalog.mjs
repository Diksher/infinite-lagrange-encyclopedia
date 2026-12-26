import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'data-pipeline', 'raw');
const SEED_PATH = path.join(ROOT, 'data-pipeline', 'seed', 'ships-seed-72.json');
const STAGING_DIR = path.join(ROOT, 'data-pipeline', 'staging');
const RECON_DIR = path.join(ROOT, 'data-pipeline', 'reconciliation');
const OUT_SHIPS = path.join(ROOT, 'src', 'data', 'ships.json');
const OUT_UNRELEASED = path.join(ROOT, 'src', 'data', 'unreleased-ships.json');

const VERIFIED_DATE = '2026-12-26';
const CJK_RE = /[\u4e00-\u9fff\u3040-\u30ff]/g;

fs.mkdirSync(STAGING_DIR, { recursive: true });
fs.mkdirSync(RECON_DIR, { recursive: true });

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const writeJson = (p, data) => fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');

function stripComments(s) {
  return String(s ?? '').replace(/<!--[\s\S]*?-->/g, '').trim();
}

function parseNum(s) {
  const clean = stripComments(s).replace(/,/g, '');
  if (!clean || ['/', '-', '—', 'N/A', '?', '--'].includes(clean)) return null;
  const m = clean.match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function parseIsoDate(raw) {
  const s = stripComments(raw);
  const m = s.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (!m) return null;
  return `${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}`;
}

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/['’"“”()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function encodeWikiTitle(title) {
  return encodeURIComponent(String(title).replace(/ /g, '_')).replace(/%2F/g, '/');
}

function stripCjk(text) {
  return String(text ?? '').replace(CJK_RE, '').replace(/\s{2,}/g, ' ').trim();
}

function mapBwikiFaction(val) {
  const v = stripComments(val);
  if (v === '诺玛运输') return 'noma-shipping';
  if (v === '神圣群星帝国') return 'sacrum-chu';
  if (v === '木星工业') return 'jupiter-industries';
  if (v === '未央公约') return 'dawn-accord';
  if (v === '安东尼奥斯') return 'antonios-consortium';
  if (v === '盘古拓展与开发') return 'pangu-extension';
  if (v === '雷火科技') return 'thunderbolt-group';
  if (v === '海雷丁家族') return 'hayreddin-clan';
  return 'unaffiliated';
}

function mapBwikiClass(typeRaw) {
  const first = stripComments(typeRaw).split(',')[0].trim();
  const map = {
    '护卫舰': 'frigate',
    '驱逐舰': 'destroyer',
    '巡洋舰': 'cruiser',
    '战列巡洋舰': 'battlecruiser',
    '战列舰': 'battleship',
    '航空母舰': 'carrier',
    '护航艇': 'corvette',
    '战机': 'fighter',
    '支援舰': 'auxiliary',
    '工程舰': 'utility',
    '要塞舰': 'carrier',
    '未知': 'cruiser',
  };
  return map[first] ?? 'cruiser';
}

function mapBwikiRow(posRaw, shipClass) {
  const p = stripComments(posRaw);
  if (p.includes('前排')) return 'front';
  if (p.includes('中排')) return 'mid';
  if (p.includes('后排')) return 'back';
  if (shipClass === 'utility' || shipClass === 'auxiliary') return 'utility';
  if (shipClass === 'carrier' || shipClass === 'corvette' || shipClass === 'fighter') return 'back';
  return 'mid';
}

function extractInfobox(content) {
  const kv = {};
  for (const line of String(content || '').split(/\r?\n/)) {
    const m = line.match(/^\s*\|([^=]+)=(.*)$/);
    if (!m) continue;
    const k = m[1].trim();
    const v = stripComments(m[2]);
    if (!(k in kv) || (!kv[k] && v)) kv[k] = v;
  }
  return kv;
}

function extractLowerInfobox(content) {
  const kv = {};
  for (const line of String(content || '').split(/\r?\n/)) {
    const m = line.match(/^\s*\|([^=]+)=(.*)$/);
    if (!m) continue;
    const k = m[1].trim().toLowerCase();
    const v = stripComments(m[2]);
    if (!(k in kv) || (!kv[k] && v)) kv[k] = v;
  }
  return kv;
}

// Manual ASCII English names for the 11 BWIKI pages that lack an English name field (no Chinese chars leaked!)
const MANUAL_EN_FOR_BLANK = {
  '第十装甲军团防御中枢“净化者”': '10th Armored Legion Defense Core "Purifier" (NPC)',
  '第十装甲军团防御平台': '10th Armored Legion Defense Platform (NPC)',
  '防御平台': 'Exercise Defense Platform (NPC)',
  'NI凯旋军团无人作战大队': 'NI Triumph Legion Unmanned Wing Fortress (NPC)',
  'NI凯旋军团特种大队“第十三皇旗”': 'NI Triumph Legion Special Wing "13th Imperial Banner" (NPC)',
  '私掠者武装要塞': 'Privateer Armed Fortress (NPC)',
  'XXII初创军团“帕拉斯元帅”': 'XXII Founding Legion "Marshal Pallas" (NPC)',
  'XXII合组军团': 'XXII Combined Legion Fortress (NPC)',
  '装甲平台': 'Exercise Armored Platform (NPC)',
  '青石级-干扰护航艇': 'Bluestone - Jamming Corvette (Provisional EN, 2026-12-23)',
  '青石级-反制干扰艇': 'Bluestone - Counter-Jamming Corvette (Provisional EN, 2026-12-23)',
};

// Known BWIKI English-name typo fix (flagged in anomalies!)
const BWIKI_EN_FIXES = {
  'FG300型-侦察护卫舰': 'FG300 - Recon Frigate',
};

// Exact mapping of all 72 existing curated seed slugs -> BWIKI page titles
const SEED_TO_BWIKI = {
  'fg300-multirole': 'FG300型-多用途护卫舰',
  'fg300-armored': 'FG300型-装甲护卫舰',
  'fg300-recon': 'FG300型-侦察护卫舰',
  'ac721-logistics': 'AC721-通用型驱逐舰',
  'ac721-aircraft': 'AC721-重型载机驱逐舰',
  'cas066-generic': 'CAS066级-通用巡洋舰',
  'kccpv2-integrated': 'KCCPV2.0-轻型综合攻击巡洋舰',
  'kccpv2-railgun': 'KCCPV2.0-轻型轨道炮巡洋舰',
  'st59-defensive': 'ST59级-防御战列巡洋舰',
  'cv3000-carrier': 'CV3000级-快速航空母舰',
  'marshal-crux': '南十字星元帅级-武装航空母舰',
  'solar-whale': '太阳鲸-武装战略航空母舰',
  'eternal-heavens-carrier': '永恒苍穹级-无人机航空母舰',
  'eternal-storm': '永恒风暴级-攻击战列巡洋舰',
  'thunderbolt-star': '雷火之星-综合武库舰',
  'x8-utility': 'X8-小型工程舰',
  'x10-utility': 'X10-中型工程舰',
  'x20-utility': 'X20-大型工程舰',
  'noma-m470-support': '诺玛M470级-支援护卫舰',
  'reliat-stealth': '雷里亚特级-隐身护卫舰',
  'ruby-railgun': '红宝石级-重型轨道炮护卫舰',
  'ruby-ion': '红宝石级-实验型离子炮护卫舰',
  'ruby-defensive': '红宝石级-防护护卫舰',
  'eris-heavy-cannon': '阋神星I级-重炮驱逐舰',
  'tundra-support': '苔原级-战术驱逐舰',
  'tundra-aircraft': '苔原级-载机驱逐舰',
  'winged-hussar-aa': '枪骑兵级-区域防空驱逐舰',
  'ceres-support': '谷神星级-支援驱逐舰',
  'quaoar-railgun': '创神星级-轨道炮驱逐舰',
  'aldabra-heavy-cannon': '亚达伯拉级-重炮驱逐舰',
  'callisto-torpedo': '卡利斯托-重型鱼雷袭击舰',
  'callisto-antiship': '卡利斯托-集束鱼雷袭击舰',
  'chimera-heavy': '奇美拉级-重型巡洋舰',
  'chimera-defensive': '奇美拉级-防御巡洋舰',
  'io-ion': '艾奥级-突击离子炮巡洋舰',
  'io-siege': '艾奥级-攻城离子炮巡洋舰',
  'light-cone-aa': '光锥级-区域防空巡洋舰',
  'conamara-plasma': '康纳马拉混沌级-等离子体巡洋舰',
  'ranger-ion': '游骑兵级-重型离子炮巡洋舰',
  'jaeger-antiship': '猎兵级-重型载机巡洋舰',
  'predator-aa': '狩猎者级-防空载机巡洋舰',
  'xt20-support': 'XT-20级-TE-支援巡洋舰',
  'taurus-pulse': '斗牛级-脉冲炮驱逐舰',
  'taurus-assault': '斗牛级-突击攻击舰',
  'guardian-support': '卫士-支援驱逐舰',
  'guardian-dual': '卫士-两栖突击舰',
  'spear-of-uranus': '乌拉诺斯之矛级-重型战列巡洋舰',
  'constantine-the-great': '新君士坦丁大帝级-综合战列巡洋舰',
  'shield-of-plutus': '普鲁图斯之盾级-防护战列巡洋舰',
  'antontas-swordbearer': '安东塔斯执剑者级-指挥舰',
  'indefatigable': '不屈级-TE-导弹战列巡洋舰',
  'vitas-a021': '维塔斯A021-重型攻击机',
  'vitas-b010': '维塔斯-B010-轰炸机',
  'mistral': '米斯特拉-战斗攻击机',
  'spore-a404': '孢子A404-轻型战斗机',
  'sandrake': '砂龙-大气层拦截机',
  'strix-a100': '林鸮A100型-联合攻击机',
  'b192-newland': 'B192新大地-重型攻击机',
  'janbiya-aer410': '佩刀Aer410-强击攻击机',
  'bullfrog': '牛蛙型-两栖轰炸机',
  'stingray': '刺鳐-鱼雷轰炸机',
  'cellular-defender': '蜂巢守卫者-重型鱼雷艇',
  'cv-t800': 'CV-T800型-脉冲炮艇',
  'nebula-chaser-ballistic': '星云追逐者-重型护航艇',
  'nebula-chaser-pulse': '星云追逐者-脉冲炮艇',
  'void-elfin': '虚灵-隐身导弹艇',
  's-levy9': 'S-列维9号-重型鱼雷艇',
  'silent-assassin': '鳐-特种护航艇',
  'shadow-of-the-somme': '索姆河之影-装甲飞行坦克',
  'fsv830': 'FSV830-快速战术支援舰',
  'ediacaran': '埃迪卡拉级-重型火力支援舰',
  'warspite': '止战级-攻坚战列舰',
};

// Load raw snapshots
const bwikiRaw = readJson(path.join(RAW_DIR, 'bwiki_ships_full.json'));
const fandomRaw = readJson(path.join(RAW_DIR, 'fandom_ships_full.json'));
const fandomStubs = new Set(readJson(path.join(RAW_DIR, 'fandom_stubs.json')));
const fandomOutdated = new Set(readJson(path.join(RAW_DIR, 'fandom_outdated.json')));
const fandomTodo = new Set(readJson(path.join(RAW_DIR, 'fandom_todo.json')));
const moegirl = readJson(path.join(RAW_DIR, 'moegirl_manifest.json'));
const unreleasedRaw = readJson(path.join(RAW_DIR, 'bwiki_unreleased.json'));
const seed72 = readJson(SEED_PATH);

const anomalies = [];
const conflictsLog = [];

// Double-check seed titles exist in bwikiRaw; try loose fallback on exact English substring if any Chinese spelling differs
const bwikiTitles = Object.keys(bwikiRaw);
const resolveSeedBwikiTitle = (seed) => {
  const mapped = SEED_TO_BWIKI[seed.slug];
  if (mapped && bwikiRaw[mapped]) return mapped;
  // Deterministic fallback by English name exact/prefix match
  const want = `${seed.nameEn} ${seed.variantEn}`.toLowerCase();
  const base = seed.nameEn.split('—')[0].split('(')[0].trim().toLowerCase();
  let best = null;
  let bestScore = -1;
  for (const t of bwikiTitles) {
    const kv = extractInfobox(bwikiRaw[t].content);
    const en = (kv['英文名称'] || '').toLowerCase();
    if (!en) continue;
    const isTe = en.includes('(te)') || t.includes('-TE-');
    const wantTe = want.includes('(te)') || seed.slug.includes('indefatigable') || seed.slug.includes('xt20');
    if (isTe && !wantTe) continue;
    let sc = 0;
    if (en === base || want.includes(en)) sc += 50;
    if (base && en.includes(base.split(/\s+/)[0])) sc += 25;
    if (seed.cp != null && parseNum(kv['指挥值']) === seed.cp) sc += 15;
    if (seed.hp != null && parseNum(kv['结构']) === seed.hp) sc += 20;
    if (sc > bestScore) {
      bestScore = sc;
      best = t;
    }
  }
  return bestScore >= 40 ? best : null;
};

// Layer 2a: Normalize BWIKI
const bwikiNormalized = {};
const skippedPages = [];
for (const [title, rec] of Object.entries(bwikiRaw)) {
  const kv = extractInfobox(rec.content);
  const rawEn = kv['英文名称'] || '';
  const typeRaw = kv['类型'] || '';
  const rarity = stripComments(kv['稀有度'] || kv['颜色稀有度'] || '');
  const limited = stripComments(kv['限定'] || '');
  const hp = parseNum(kv['结构']);

  // Skip blank hull placeholder redirect pages
  if (!rawEn && !typeRaw && hp === null) {
    skippedPages.push({ title, reason: 'blank_hull_placeholder', len: rec.len });
    anomalies.push({ type: 'skipped_blank_page', source: 'bwiki', title, reason: 'Empty hull placeholder/redirect' });
    continue;
  }

  let nameEn = BWIKI_EN_FIXES[title] || MANUAL_EN_FOR_BLANK[title] || stripCjk(rawEn);
  if (BWIKI_EN_FIXES[title]) {
    anomalies.push({
      type: 'bwiki_copy_paste_typo_fixed',
      source: 'bwiki',
      page: title,
      url: `https://wiki.biligame.com/wjdlglr/${encodeWikiTitle(title)}`,
      detail: `BWIKI EN field erroneously read "${rawEn}", normalized to "${nameEn}".`,
    });
  }
  if (!nameEn) {
    nameEn = `Unknown Ship ${rec.pageid}`;
    anomalies.push({ type: 'missing_english_name', source: 'bwiki', page: title, pageid: rec.pageid });
  }
  // Classify pool & catalogStatus cleanly
  const isTe = title.includes('-TE-') || nameEn.includes('(TE)');
  const isNpcName = nameEn.includes('(NPC)') || (rarity === '5' && limited === '无' && !isTe) || typeRaw.includes('演习舰') || typeRaw.includes('要塞舰');
  const isCiv = rarity === '6' && limited === '民用';
  const isBeta = rarity === '6' && !isCiv;
  let pool = 'permanent';
  let catalogStatus = 'active';

  if (isNpcName) {
    pool = 'npc';
    catalogStatus = 'npc';
  } else if (isCiv) {
    pool = 'civilian';
    catalogStatus = 'beta_archived';
  } else if (isBeta) {
    pool = 'beta';
    catalogStatus = 'beta_archived';
  } else if (isTe) {
    pool = 'te';
    catalogStatus = 'temporary_te';
  } else if (rarity === '1') {
    pool = 'starter';
    catalogStatus = 'active';
  } else if (rarity === '2') {
    pool = 'permanent';
    catalogStatus = 'active';
  } else if (rarity === '3') {
    pool = 're';
    catalogStatus = 'active';
  } else if (rarity === '4') {
    pool = 're';
    catalogStatus = 'active';
  } else if (rarity === '5') {
    pool = 'sp';
    catalogStatus = 'active';
  }

  // Flag BWIKI stub/incomplete text markers (note: __NOTOC__ is ignored!)
  const hasIncompleteMarker = /待补充|数据缺失|待完善|待验证/.test(rec.content);
  const shipClass = mapBwikiClass(typeRaw);
  const hullPart = nameEn.split(/\s+-\s+|-\s+/)[0].replace(/\(.*?\)/g, '').trim();
  const hullKey = slugify(hullPart) || slugify(nameEn);
  const variantEn = nameEn.includes('-') ? nameEn.split(/\s*-\s*/).slice(1).join(' - ').trim() : 'Standard';

  bwikiNormalized[title] = {
    title,
    url: `https://wiki.biligame.com/wjdlglr/${encodeWikiTitle(title)}`,
    revisionDate: String(rec.ts || '').slice(0, 10) || VERIFIED_DATE,
    nameEn,
    baseNameEn: hullPart,
    variantEn: variantEn || 'Standard',
    hullKey,
    shipClass,
    factionId: mapBwikiFaction(kv['所属']),
    row: mapBwikiRow(kv['舰船站位'], shipClass),
    rarity: rarity || null,
    limited: limited || null,
    pool,
    catalogStatus,
    releaseDate: parseIsoDate(kv['实装日期']),
    cp: parseNum(kv['指挥值']),
    hp,
    armor: parseNum(kv['抵抗']),
    energyResistancePct: parseNum(kv['护盾']),
    storage: parseNum(kv['仓储']) ?? 0,
    cruise: parseNum(kv['巡航']),
    warp: parseNum(kv['曲率']),
    antiShip: parseNum(kv['对舰']),
    antiAir: parseNum(kv['对空']),
    siege: parseNum(kv['攻城']),
    hasIncompleteMarker,
    missingEnOnWiki: !rawEn,
  };
}
writeJson(path.join(STAGING_DIR, 'bwiki_normalized.json'), bwikiNormalized);

// Layer 2b: Normalize Fandom
const fandomNormalized = {};
for (const [title, rec] of Object.entries(fandomRaw)) {
  const kv = extractLowerInfobox(rec.content);
  fandomNormalized[title] = {
    title,
    url: `https://infinite-lagrange.fandom.com/wiki/${encodeWikiTitle(title)}`,
    revisionDate: String(rec.ts || '').slice(0, 10) || VERIFIED_DATE,
    cp: parseNum(kv['command_points'] || kv['cp']),
    hp: parseNum(kv['hp']),
    armor: parseNum(kv['armor_base'] || kv['armor']),
    energyResistancePct: parseNum(kv['energy_resistance']),
    cruise: parseNum(kv['cruise']),
    warp: parseNum(kv['warp']),
    storage: parseNum(kv['capacity']),
    isStub: fandomStubs.has(title) || rec.len < 500,
    isOutdated: fandomOutdated.has(title),
    isTodo: fandomTodo.has(title),
  };
}
writeJson(path.join(STAGING_DIR, 'fandom_normalized.json'), fandomNormalized);

const findFandomMatch = (nameEn, hullKey) => {
  const target = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const base = hullKey.replace(/-/g, ' ');
  let exact = null;
  let parent = null;
  for (const [t, f] of Object.entries(fandomNormalized)) {
    const fn = t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (fn === target) {
      exact = f;
      break;
    }
    if (!parent && (fn === base || fn.startsWith(base + ' '))) {
      parent = f;
    }
  }
  return exact || parent || null;
};

const POOL_LABELS_RU = {
  starter: 'Стартовый / гарантированный',
  permanent: 'Постоянный пул (2★)',
  re: 'Ограниченный пул систем (RE / 3★–4★)',
  te: 'Временный чертёж (TE)',
  sp: 'Специальный / Старая империя / каперский (SP / 5★)',
  beta: 'Бета / архив / Angulum (6★)',
  civilian: 'Гражданский корабль (6★)',
  npc: 'NPC / крепость / учебная цель',
};

const CLASS_LABEL_RU = {
  frigate: 'Фрегат',
  destroyer: 'Эсминец',
  cruiser: 'Крейсер',
  battlecruiser: 'Линейный крейсер',
  battleship: 'Линкор',
  carrier: 'Авианосец',
  corvette: 'Корвет',
  fighter: 'Истребитель',
  auxiliary: 'Вспомогательный корабль',
  utility: 'Служебный / инженерный корабль',
};

// Layer 3: Reconciliation — first process ALL 72 curated seeds preserving slugs/RU text/images/cross-refs
const finalShips = [];
const usedBwikiTitles = new Set();
const usedSlugs = new Set();
const usedIds = new Set();
const usedIdentities = new Set();

const seedBwikiOverridesNote = {
  'tundra-support': {
    resolved: true,
    field: 'variant_mapping',
    confidenceOverride: 'medium_prefer_newer',
    patch: {
      nameRu: '«Тундра» (Tundra) — Тактический эсминец поддержки',
      nameEn: 'Tundra — Tactical Destroyer',
      variantEn: 'Tactical Destroyer',
      role: 'Ремонтные БПЛА + ПВО (баз. 6 093 AA / 1 350 AS)',
    },
    summary: 'Разрешено: BWIKI «Tundra - Tactical Destroyer» (2 ПВО + 1 ремонтный БПЛА) совпадает с Fandom и официальным патчноутом NetEase 2023-04-06. Обновлено до актуальных BWIKI 41 190 HP / 2% eRes (устаревшие 36 640 HP на Fandom). Название варианта уточнено до Tactical Destroyer.',
  },
  'warspite': {
    resolved: true,
    field: 'hp',
    confidenceOverride: 'high',
    summary: 'Разрешено: на Fandom перепутаны HP модифицированной и базовой версий. По BWIKI базовая Warspite = 284 970 HP / 45 CP / 270 armor / 5% eRes / 220 cruise, а Warspite Modified Version = 277 200 HP / 50 CP / 200 armor / 10% eRes / 400 cruise (хранятся отдельными записями beta_archived).',
  },
  'indefatigable': {
    resolved: true,
    field: 'hp',
    confidenceOverride: 'high',
    summary: 'Разрешено: ошибка копипасты в инфобоксе Fandom (185 720 HP принадлежит Shield of Plutus). BWIKI (TE и NPC), NamuWiki (2026-07-06) и сводная таблица /wiki/Battlecruiser на самом Fandom единогласно подтверждают 136 510 HP / 30 CP / 90 armor (TE) / 15% eRes.',
  },
  'fg300-recon': {
    resolved: true,
    field: 'hp',
    confidenceOverride: 'medium_prefer_newer',
    summary: 'Разрешено: BWIKI, Moegirlpedia (2026-08-28) и NamuWiki (2026-03-13) единогласно подтверждают обновлённые базовые характеристики FG300 Recon: 12 540 HP, 1 040 cruise, 5 200 warp, 514 AS, 713 AA, 108 siege (патч ускорения круиза). Значения Fandom (9 650 / 11 150 HP) устарели; опечатка EN-имени на BWIKI исправлена.',
  },
  'jaeger-antiship': {
    resolved: true,
    field: 'cp',
    confidenceOverride: 'high',
    patch: {
      role: 'Носитель 4 корветов (Variant A); баз. огонь 3 000 AS / 1 500 AA',
    },
    summary: 'Разрешено: в исходном seed были смешаны имя/роль Variant A (Heavy Aircraft, 20 CP) со статами Variant B (Heavy Cannon, 18 CP / 11 700 AS / 535 AA / 1 803 siege). BWIKI и Fandom единогласно подтверждают Variant A = 20 CP / 76 190 HP / 50 arm / 10% eRes / 3 000 AS / 1 500 AA; Variant B выделен отдельной записью jaeger-heavy-cannon-cruiser.',
  },
  'xt20-support': {
    resolved: true,
    field: 'cp',
    confidenceOverride: 'medium_prefer_newer',
    summary: 'Разрешено: Fandom объединяет все 3 варианта XT-20 с устаревшими 51 120 HP. Отдельная страница BWIKI XT-20 Support (TE) подтверждает Variant C: 14 CP, 57 510 HP, 50 arm, 10% eRes, 4 608 AA (варианты Escort/Aircraft стоят 18 CP по патчу 2024-06-25).',
  },
  'silent-assassin': {
    resolved: true,
    field: 'hp',
    summary: 'Исправлено смешение вариантов: в БД название High-Speed имело старые статы Armored (4 900 HP / 6 armor). Обновлено до The Silent Assassin - High-Speed Corvette (7 700 HP / 8 armor, BWIKI 2025-05-22); вариант Armored добавлен отдельной записью.',
  },
  'taurus-assault': {
    resolved: true,
    field: 'hp',
    summary: 'Обнаружена аномалия x1.20: в БД было 48 036 HP (= 40 030 x 1.20, вероятно с усилением брони/корпуса). Исправлено на базовые 40 030 HP (BWIKI).',
  },
  's-levy9': {
    resolved: true,
    field: 'hp',
    summary: 'Ошибка БД (-32.5% HP): было 4 050 HP / 2 500 cruise. И BWIKI, и Fandom подтверждают 6 000 HP / 2 400 cruise.',
  },
  'callisto-antiship': {
    resolved: true,
    field: 'cp',
    summary: 'Исправлен CP: кластерный вариант (B) стоит 18 CP (BWIKI), тогда как 20 CP относится к Heavy Torpedo (A).',
  },
  'chimera-heavy': {
    resolved: true,
    field: 'cp',
    summary: 'Исправлен CP: базовый Heavy Cruiser стоит 18 CP (BWIKI и Fandom), а 20 CP относится к Cannon/Defensive.',
  },
  'thunderbolt-star': {
    resolved: true,
    field: 'cp',
    summary: 'Обновлён CP с 35 до 32 (актуальный BWIKI; инфобокс Fandom пуст).',
  },
};

// Record forensic source anomalies discovered during conflict resolution (2026-12-26)
anomalies.push(
  {
    type: 'fandom_copy_paste_hp',
    source: 'fandom',
    slug: 'indefatigable',
    detail: 'Fandom infobox lists 185,720 HP (actually Shield of Plutus HP); BWIKI, NamuWiki, and Fandom /wiki/Battlecruiser summary agree on 136,510 HP.',
  },
  {
    type: 'fandom_version_mixup_hp',
    source: 'fandom',
    slug: 'warspite',
    detail: 'Fandom infobox puts Modified Version HP (277,200) onto Base Warspite (270 armor, 45 CP, 5% eRes, 220 cruise). BWIKI confirms Base = 284,970 HP and Modified = 277,200 HP.',
  },
  {
    type: 'fandom_merged_infobox_outdated_hp',
    source: 'fandom',
    slug: 'xt20-support',
    detail: 'Fandom merges 3 XT-20 variants and lists outdated 51,120 HP; BWIKI confirms 57,510 HP and 14 CP for Support (Variant C).',
  },
  {
    type: 'seed_variant_cross_contamination',
    source: 'seed',
    slug: 'jaeger-antiship',
    detail: 'Original seed mixed Variant A (Heavy Aircraft, 20 CP) role/name with Variant B (Heavy Cannon, 18 CP, 11,700 AS, 535 AA, 1,803 siege) stats.',
  },
);

// Clean RU localization translator for new BWIKI ship entries (matches existing repo style: "<Hull> — <RU role>")
const VARIANT_PHRASE_RU = [
  ['Heavy Ion Cannon Destroyer', 'Тяжёлый ионный эсминец'],
  ['Heavy Logistics Destroyer', 'Тяжёлый транспортный эсминец'],
  ['Heavy Anti-Aircraft Destroyer', 'Тяжёлый эсминец ПВО'],
  ['Heavy Cannon Destroyer', 'Тяжелопушечный эсминец'],
  ['High-Speed Missile Destroyer', 'Скоростной ракетный эсминец'],
  ['Integrated Missile Destroyer', 'Универсальный ракетный эсминец'],
  ['Light Missile Destroyer', 'Лёгкий ракетный эсминец'],
  ['Maneuver Assault Destroyer', 'Манёвренный штурмовой эсминец'],
  ['Maneuver Destroyer', 'Манёвренный эсминец'],
  ['Assault Destroyer', 'Штурмовой эсминец'],
  ['Anti-Aircraft Destroyer', 'Эсминец ПВО'],
  ['Information Destroyer', 'Информационный эсминец'],
  ['Electronic Destroyer', 'Эсминец РЭБ'],
  ['Defensive Destroyer', 'Оборонительный эсминец'],
  ['Defense Destroyer', 'Оборонительный эсминец'],
  ['Tactical Destroyer', 'Тактический эсминец'],
  ['Aircraft Destroyer', 'Авианесущий эсминец'],
  ['Armored Destroyer', 'Бронированный эсминец'],
  ['Torpedo Destroyer', 'Торпедный эсминец'],
  ['Missile Destroyer', 'Ракетный эсминец'],
  ['Experimental Pulse Assault Ship', 'Эксп. импульсный штурмовик'],
  ['Heavy Cannon Assault Ship (5-Star)', 'Тяжёлый пушечный штурмовик (5★)'],
  ['Heavy Cannon Assault Ship', 'Тяжёлый пушечный штурмовик'],
  ['Heavy Torpedo Assault Ship', 'Тяжёлый торпедный штурмовик'],
  ['Dual-Purpose Assault Ship', 'Многоцелевой штурмовик'],
  ['Missile Assault Ship', 'Ракетный штурмовой корабль'],
  ['Artillery Assault Ship', 'Артиллерийский штурмовой корабль'],
  ['Tactical Assault Ship', 'Тактический штурмовой корабль'],
  ['Integrated Anti-Aircraft Cruiser', 'Универсальный крейсер ПВО'],
  ['High-Speed Ion Cannon Cruiser', 'Скоростной ионный крейсер'],
  ['Light Pulse Attack Cruiser', 'Лёгкий импульсный крейсер'],
  ['Multi-Role Missile Cruiser', 'Многоцелевой ракетный крейсер'],
  ['Offensive Missile Cruiser', 'Ударный ракетный крейсер'],
  ['Comprehensive Warfare Cruiser', 'Универсальный боевой крейсер'],
  ['Tactical Aircraft Cruiser', 'Тактический авианесущий крейсер'],
  ['Heavy Aircraft Cruiser', 'Тяжёлый авианесущий крейсер'],
  ['Light Aircraft Cruiser', 'Лёгкий авианесущий крейсер'],
  ['Heavy Cannon Cruiser', 'Тяжёлый пушечный крейсер'],
  ['Heavy UAV Cruiser', 'Тяжёлый крейсер БПЛА'],
  ['Tactical UAV Cruiser', 'Тактический крейсер БПЛА'],
  ['Ion Cannon Cruiser', 'Ионный крейсер'],
  ['Anti-Aircraft Cruiser', 'Крейсер ПВО'],
  ['Auxiliary Cruiser', 'Вспомогательный крейсер'],
  ['Artillery Cruiser', 'Артиллерийский крейсер'],
  ['Aircraft Cruiser', 'Авианесущий крейсер'],
  ['Railgun Cruiser', 'Рельсотронный крейсер'],
  ['Escort Cruiser', 'Крейсер сопровождения'],
  ['Support Cruiser', 'Крейсер поддержки'],
  ['Repair Cruiser', 'Ремонтный крейсер'],
  ['Defensive Cruiser', 'Оборонительный крейсер'],
  ['Multi-role Cruiser', 'Многоцелевой крейсер'],
  ['Cannon Cruiser', 'Пушечный крейсер'],
  ['Heavy Cruiser', 'Тяжёлый крейсер'],
  ['Heavy Defensive Battlecruiser', 'Тяжёлый оборонительный БК'],
  ['Missile Battlecruiser', 'Ракетный линейный крейсер'],
  ['Support Carrier', 'Авианосец поддержки'],
  ['UAV Carrier', 'Авианосец БПЛА'],
  ['Assault Battleship - Modified Version', 'Штурмовой линкор (модифицированный)'],
  ['Assault Battleship', 'Штурмовой линкор'],
  ['High Speed Aircraft Transport', 'Скоростной авиатранспорт'],
  ['Aircraft Transport', 'Авиатранспорт'],
  ['Armed Transport', 'Вооружённый транспорт'],
  ['Experimental Pulse Cannon Frigate', 'Эксп. импульсный фрегат'],
  ['High-Speed Armed Survey Ship', 'Скоростной вооруж. разведчик'],
  ['Light Armored Survey Ship', 'Лёгкий бронир. разведчик'],
  ['Armed Missile Survey Ship', 'Вооруж. ракетный разведчик'],
  ['Dual-Purpose Landing Ship', 'Универсальный десантный корабль'],
  ['Heavy Landing Ship', 'Тяжёлый десантный корабль'],
  ['Light Landing Ship', 'Лёгкий десантный корабль'],
  ['UAV Landing Ship', 'Десантный фрегат БПЛА'],
  ['Pulse Cannon Frigate', 'Импульсный фрегат'],
  ['Rapid Torpedo Frigate', 'Скоростной торпедный фрегат'],
  ['Tactical Torpedo Frigate', 'Тактический торпедный фрегат'],
  ['Anti-Aircraft Frigate', 'Фрегат ПВО'],
  ['Heavy Cannon Frigate', 'Тяжёлый пушечный фрегат'],
  ['Interceptor Frigate', 'Фрегат-перехватчик'],
  ['High-Speed Frigate', 'Скоростной фрегат'],
  ['Torpedo Frigate', 'Торпедный фрегат'],
  ['Assault Frigate', 'Штурмовой фрегат'],
  ['Onslaught Frigate', 'Ударный фрегат'],
  ['Defensive Frigate', 'Оборонительный фрегат'],
  ['Tactical Frigate', 'Тактический фрегат'],
  ['Special Frigate', 'Спецфрегат'],
  ['Generic Frigate', 'Универсальный фрегат'],
  ['Missile Frigate', 'Ракетный фрегат'],
  ['Heavy Frigate', 'Тяжёлый фрегат'],
  ['Heavy Siege Ship', 'Тяжёлый осадный фрегат'],
  ['Recon Frigate', 'Разведывательный фрегат'],
  ['Cannon Frigate', 'Пушечный фрегат'],
  ['UAV Frigate', 'Фрегат БПЛА'],
  ['High Speed Missile Corvette', 'Скоростной ракетный корвет'],
  ['Heavy Missile Corvette', 'Тяжёлый ракетный корвет'],
  ['Heavy Cannon Corvette', 'Тяжёлый пушечный корвет'],
  ['Heavy Torpedo Corvette', 'Тяжёлый торпедный корвет'],
  ['Tactical Torpedo Corvette', 'Тактический торпедный корвет'],
  ['Counter-Jamming Corvette (Provisional EN, 2026-12-23)', 'Корвет контр-РЭБ (условн. EN, 2026-12-23)'],
  ['Jamming Corvette (Provisional EN, 2026-12-23)', 'Корвет РЭБ (условн. EN, 2026-12-23)'],
  ['System Support Corvette', 'Корвет поддержки систем'],
  ['Repair Support Corvette', 'Ремонтный корвет'],
  ['Information Corvette', 'Информационный корвет'],
  ['Tactical Corvette', 'Тактический корвет'],
  ['Torpedo Corvette', 'Торпедный корвет'],
  ['Missile Corvette', 'Ракетный корвет'],
  ['Breacher Corvette', 'Штурмовой корвет прорыва'],
  ['Assault Corvette', 'Штурмовой корвет'],
  ['Armored Corvette', 'Бронированный корвет'],
  ['Alert Corvette', 'Корвет раннего оповещения'],
  ['Melee Corvette', 'Корвет ближнего боя'],
  ['Heavy Corvette', 'Тяжёлый корвет'],
  ['Light Corvette', 'Лёгкий корвет'],
  ['Dual-Purpose Fighter', 'Многоцелевой истребитель'],
  ['Multi-Role Bomber', 'Многоцелевой бомбардировщик'],
  ['Standard Bomber', 'Стандартный бомбардировщик'],
  ['Torpedo Bomber', 'Торпедоносец'],
  ['Combat Attacker', 'Боевой штурмовик'],
  ['Pulsar Fighter', 'Импульсный истребитель'],
  ['Special Fighter', 'Специстребитель'],
  ['Light Fighter', 'Лёгкий истребитель'],
  ['Quantum Scout', 'Квантовый разведчик'],
  ['Scout', 'Разведчик'],
  ['Data Utility Ship', 'Корабль сбора данных'],
  ['Pioneering Ship', 'Корабль первопроходец'],
  ['Ranger-class Civilian Sightseeing Ship', 'Гражданский прогулочный лайнер'],
  ['Angulum Nameless', 'Неопознанный (Ангулум)'],
  ['Special Wing "13th Imperial Banner" (NPC)', 'Спецкрыло «13-е Имперское знамя» (NPC)'],
  ['Unmanned Wing Fortress (NPC)', 'Крепость БПЛА (NPC)'],
  ['Defense Core "Purifier" (NPC)', 'Оборонительное ядро «Очиститель» (NPC)'],
  ['Defense Platform (NPC)', 'Оборонительная платформа (NPC)'],
  ['Armored Platform (NPC)', 'Бронированная платформа (NPC)'],
  ['Armed Fortress (NPC)', 'Вооружённая крепость (NPC)'],
  ['Combined Legion Fortress (NPC)', 'Крепость объединённого легиона (NPC)'],
  ['"Marshal Pallas" (NPC)', '«Маршал Паллас» (NPC)'],
];

function localizeShipRu(rawEn, rawVariant) {
  let en = stripCjk(rawEn).replace(/\s*\(TE\)\s*$/i, '').replace(/\(TE\)\s*$/i, '').trim();
  const isTe = /\(TE\)\s*$/i.test(rawEn);
  let variant = stripCjk(rawVariant || '').replace(/\s*\(TE\)\s*$/i, '').replace(/\(TE\)\s*$/i, '').trim();

  // Handle NPC standalone names without " - "
  const npcWhole = {
    '10th Armored Legion Defense Core "Purifier" (NPC)': ['10-й бронелегион — Оборонительное ядро «Очиститель» (NPC)', 'Оборонительное ядро (NPC)'],
    '10th Armored Legion Defense Platform (NPC)': ['10-й бронелегион — Оборонительная платформа (NPC)', 'Оборонительная платформа (NPC)'],
    'Exercise Defense Platform (NPC)': ['Учебная оборонительная платформа (NPC)', 'Учебная платформа (NPC)'],
    'Exercise Armored Platform (NPC)': ['Учебная бронированная платформа (NPC)', 'Учебная платформа (NPC)'],
    'NI Triumph Legion Unmanned Wing Fortress (NPC)': ['Легион Триумфа — Крепость БПЛА (NPC)', 'Крепость БПЛА (NPC)'],
    'NI Triumph Legion Special Wing "13th Imperial Banner" (NPC)': ['Легион Триумфа — «13-е Имперское знамя» (NPC)', 'Спецкрыло (NPC)'],
    'Privateer Armed Fortress (NPC)': ['Вооружённая крепость каперов (NPC)', 'Крепость каперов (NPC)'],
    'XXII Founding Legion "Marshal Pallas" (NPC)': ['XXII легион основания — «Маршал Паллас» (NPC)', 'Флагман NPC'],
    'XXII Combined Legion Fortress (NPC)': ['Крепость XXII объединённого легиона (NPC)', 'Крепость NPC'],
  };
  if (npcWhole[rawEn]) return { nameRu: npcWhole[rawEn][0], variantRu: npcWhole[rawEn][1] };

  const dashIdx = en.indexOf(' - ');
  if (dashIdx > 0) {
    const hull = en.slice(0, dashIdx).trim();
    const rolePart = en.slice(dashIdx + 3).trim();
    let roleRu = rolePart;
    for (const [pat, rep] of VARIANT_PHRASE_RU) {
      if (rolePart.toLowerCase() === pat.toLowerCase()) {
        roleRu = rep;
        break;
      }
      if (rolePart.includes(pat)) {
        roleRu = rolePart.replace(pat, rep);
        break;
      }
    }
    const teSuffix = isTe ? ' (TE)' : '';
    return { nameRu: `${hull} — ${roleRu}${teSuffix}`, variantRu: `${roleRu}${teSuffix}` };
  }

  let vRu = variant || en;
  for (const [pat, rep] of VARIANT_PHRASE_RU) {
    if (vRu.toLowerCase() === pat.toLowerCase()) {
      vRu = rep;
      break;
    }
  }
  const teSuffix = isTe ? ' (TE)' : '';
  return { nameRu: `${en}${teSuffix}`, variantRu: `${vRu}${teSuffix}` };
}

for (const seed of seed72) {
  const bTitle = resolveSeedBwikiTitle(seed);
  const bw = bTitle ? bwikiNormalized[bTitle] : null;
  if (bTitle) usedBwikiTitles.add(bTitle);
  const hullKey = seed.hullKey || (bw ? bw.hullKey : slugify(seed.nameEn.split('—')[0]));
  const fa = findFandomMatch(bw ? bw.nameEn : seed.nameEn, hullKey);
  const hasMoe = moegirl.shipMentions.some((m) => hullKey.includes(m) || m.includes(hullKey));

  const revisions = [...(seed.meta?.revisions ?? [])];
  const conflicts = [...(seed.meta?.conflicts ?? [])];
  const numericDiffs = [];

  const compareAndTake = (field, seedVal, bwVal, faVal, reasonPrefix) => {
    const chosen = bwVal !== null && bwVal !== undefined ? bwVal : (faVal !== null && faVal !== undefined ? faVal : seedVal ?? null);
    if (seedVal !== null && seedVal !== undefined && chosen !== null && Math.abs(Number(seedVal) - Number(chosen)) > 0.01) {
      // Buff multiplier anomaly check (1.10/1.15/1.20/1.25/1.30)
      if (field === 'hp' && Number(chosen) > 0) {
        const ratio = Number(seedVal) / Number(chosen);
        for (const mult of [1.1, 1.15, 1.2, 1.25, 1.3]) {
          if (Math.abs(ratio - mult) <= 0.005) {
            anomalies.push({
              type: 'buff_multiplier_signature',
              slug: seed.slug,
              field: 'hp',
              seedValue: seedVal,
              bwikiValue: chosen,
              ratio: Number(ratio.toFixed(4)),
              matchedMultiplier: mult,
            });
          }
        }
      }
      numericDiffs.push({ slug: seed.slug, field, old: seedVal, bwiki: bwVal, fandom: faVal });
      revisions.push({
        field,
        oldValue: seedVal,
        newValue: chosen,
        effectiveDate: VERIFIED_DATE,
        sourceId: bw ? 'bwiki-ships' : 'fandom-wiki',
        reason: `${reasonPrefix}: обновлено по актуальным данным BWIKI (сверка 2026-12-26).`,
      });
    }
    if (bwVal !== null && faVal !== null && Math.abs(Number(bwVal) - Number(faVal)) > 0.01) {
      conflictsLog.push({
        slug: seed.slug,
        field,
        seed: seedVal,
        bwiki: bwVal,
        bwikiUrl: bw?.url ?? null,
        fandom: faVal,
        fandomUrl: fa?.url ?? null,
        status: 'wiki_diff_prefer_bwiki',
      });
    }
    return chosen;
  };

  // Pick verified stats — never invent nulls!
  const cp = compareAndTake('cp', seed.cp, bw?.cp ?? null, fa?.cp ?? null, 'CP');
  const hp = compareAndTake('hp', seed.hp, bw?.hp ?? null, fa?.hp ?? null, 'HP');
  const armor = compareAndTake('armor', seed.armor, bw?.armor ?? null, fa?.armor ?? null, 'Armor');
  const energyResistancePct = compareAndTake(
    'energyResistancePct',
    seed.energyShield ?? null,
    bw?.energyResistancePct ?? null,
    fa?.energyResistancePct ?? null,
    'Сопротивление энергии (%)',
  );
  const cruise = compareAndTake('cruise', seed.cruise ?? null, bw?.cruise ?? null, fa?.cruise ?? null, 'Cruise');
  const warp = compareAndTake('warp', seed.warp ?? null, bw?.warp ?? null, fa?.warp ?? null, 'Warp');
  const antiShip = compareAndTake('antiShip', seed.antiShip ?? null, bw?.antiShip ?? null, null, 'Anti-Ship');
  const antiAir = compareAndTake('antiAir', seed.antiAir ?? null, bw?.antiAir ?? null, null, 'Anti-Air');
  const siege = compareAndTake('siege', seed.siege ?? null, bw?.siege ?? null, null, 'Siege');

  const note = seedBwikiOverridesNote[seed.slug];
  if (note) {
    // Mark matching legacy seed conflicts as resolved when overridden by a verified resolution
    if (note.resolved) {
      for (const c of conflicts) {
        if (c.field === note.field && !c.resolved) c.resolved = true;
      }
    }
    conflicts.push({
      field: note.field,
      summary: note.summary,
      sourceIds: bw ? ['bwiki-ships', 'fandom-wiki'] : ['fandom-wiki'],
      resolved: note.resolved,
    });
  }

  // Provenance confidence
  const hasOpenConflict = conflicts.some((c) => !c.resolved);
  let confidence = 'single_source';
  if (hasOpenConflict) confidence = 'conflict';
  else if (note?.confidenceOverride) confidence = note.confidenceOverride;
  else if (bw && fa && bw.hp !== null && fa.hp !== null && Math.abs(bw.hp - fa.hp) <= 0.01) confidence = 'high';
  else if (bw && fa) confidence = 'medium_prefer_newer';

  const provSources = [];
  if (bw) {
    provSources.push({
      wiki: 'bwiki',
      url: bw.url,
      revisionDate: bw.revisionDate,
      fields: ['cp', 'hp', 'armor', 'energyResistancePct', 'cruise', 'warp', 'antiShip', 'antiAir', 'siege'],
    });
  }
  if (fa) {
    provSources.push({
      wiki: 'fandom',
      url: fa.url,
      revisionDate: fa.revisionDate,
      fields: ['nameEn', 'cp', 'hp', 'armor'],
    });
  }
  if (hasMoe) {
    provSources.push({
      wiki: 'moegirlpedia',
      url: hullKey === 'fg300' ? 'https://zh.moegirl.org.cn/FG300%E5%9E%8B' : 'https://zh.moegirl.org.cn/%E6%98%9F%E9%99%85%E7%8C%8E%E4%BA%BA/%E8%88%B0%E8%88%B9%E6%8C%87%E5%8D%97',
      revisionDate: '2026-08-28',
      fields: ['role', 'hullKey'],
    });
  }

  const sourceIds = Array.from(new Set([...(seed.meta?.sourceIds ?? []), ...(bw ? ['bwiki-ships'] : []), ...(fa ? ['fandom-wiki'] : []), ...(hasMoe ? ['moegirl-ship-guide'] : [])]));

  // Preserve status cleanly
  const catalogStatus = bw ? bw.catalogStatus : 'active';
  const pool = bw ? bw.pool : (seed.starterGuaranteed ? 'starter' : 'permanent');
  let metaStatus = seed.meta?.status ?? 'community_tested';
  if (hasOpenConflict) metaStatus = 'needs_verification';
  else if (bw && (metaStatus === 'outdated' || metaStatus === 'needs_verification')) metaStatus = 'community_tested';

  // Build final record (energyShield replaced by energyResistancePct!)
  const { energyShield: _oldEs, ...seedRest } = seed;
  const record = {
    ...seedRest,
    ...(note?.patch ?? {}),
    hullKey,
    catalogStatus,
    pool,
    releaseDate: bw?.releaseDate ?? null,
    nameRuStatus: note && !note.resolved ? 'needs_verification' : 'verified',
    cp: cp ?? null,
    hp: hp ?? null,
    armor: armor ?? null,
    energyResistancePct: energyResistancePct ?? 0,
    storage: seed.storage || (bw?.storage ?? 0),
    cruise: cruise ?? null,
    warp: warp ?? null,
    antiShip: antiShip ?? null,
    antiAir: antiAir ?? null,
    siege: siege ?? null,
    provenance: {
      confidence,
      verifiedAt: VERIFIED_DATE,
      sources: provSources,
    },
    meta: {
      status: metaStatus,
      lastVerifiedAt: VERIFIED_DATE,
      sourceIds,
      ...(conflicts.length ? { conflicts } : {}),
      ...(revisions.length ? { revisions } : {}),
    },
  };
  finalShips.push(record);
  usedSlugs.add(record.slug);
  usedIds.add(record.id);
  usedIdentities.add(`${record.nameEn.toLowerCase()}::${record.variantEn.toLowerCase()}`);

  if (numericDiffs.length > 0) {
    for (const d of numericDiffs) {
      conflictsLog.push({ ...d, bwikiUrl: bw?.url ?? null, fandomUrl: fa?.url ?? null, status: 'repaired_in_db' });
    }
  }
}

// Layer 3b: Ingest ALL remaining normalized BWIKI ships (active, TE, beta/civilian, NPC) — zero duplicates, zero CJK!
const duplicateSkipped = [];
for (const [title, bw] of Object.entries(bwikiNormalized)) {
  if (usedBwikiTitles.has(title)) continue;
  // Skip duplicate page suffix (1) that matches an already ingested XT-20
  if (title.endsWith('（1）')) {
    duplicateSkipped.push({ title, reason: 'duplicate_variant_suffix_1' });
    anomalies.push({ type: 'skipped_duplicate_page', source: 'bwiki', title, nameEn: bw.nameEn });
    continue;
  }

  // Generate unique slug
  let baseSlug = slugify(bw.nameEn);
  if (!baseSlug) baseSlug = `ship-${slugify(bw.hullKey)}-${finalShips.length}`;
  let slug = baseSlug;
  let suffix = 2;
  while (usedSlugs.has(slug) || usedIds.has(slug)) {
    slug = `${baseSlug}-${suffix++}`;
  }

  // Deduplicate exact (nameEn, variantEn) identity required by validator
  let nameEn = bw.nameEn;
  let variantEn = bw.variantEn;
  let idKey = `${nameEn.toLowerCase()}::${variantEn.toLowerCase()}`;
  if (usedIdentities.has(idKey)) {
    const tag = bw.pool === 'npc' ? 'NPC' : bw.pool === 'te' ? 'TE' : bw.rarity ? `${bw.rarity}-Star` : `Alt`;
    variantEn = `${variantEn} (${tag})`;
    nameEn = `${nameEn} (${tag})`;
    idKey = `${nameEn.toLowerCase()}::${variantEn.toLowerCase()}`;
    if (usedIdentities.has(idKey)) {
      variantEn = `${variantEn} #${suffix}`;
      nameEn = `${nameEn} #${suffix}`;
      idKey = `${nameEn.toLowerCase()}::${variantEn.toLowerCase()}`;
    }
  }

  const fa = findFandomMatch(bw.nameEn, bw.hullKey);
  const hasMoe = moegirl.shipMentions.some((m) => bw.hullKey.includes(m) || m.includes(bw.hullKey));
  const provSources = [
    {
      wiki: 'bwiki',
      url: bw.url,
      revisionDate: bw.revisionDate,
      fields: ['nameEn', 'cp', 'hp', 'armor', 'energyResistancePct', 'cruise', 'warp', 'antiShip', 'antiAir', 'siege'],
    },
  ];
  if (fa) {
    provSources.push({
      wiki: 'fandom',
      url: fa.url,
      revisionDate: fa.revisionDate,
      fields: ['nameEn'],
    });
  }
  if (hasMoe) {
    provSources.push({
      wiki: 'moegirlpedia',
      url: 'https://zh.moegirl.org.cn/%E6%98%9F%E9%99%85%E7%8C%8E%E4%BA%BA/%E8%88%B0%E8%88%B9%E6%8C%87%E5%8D%97',
      revisionDate: '2026-08-28',
      fields: ['role'],
    });
  }

  const isNpc = bw.catalogStatus === 'npc';
  const confidence = bw.hasIncompleteMarker || bw.missingEnOnWiki ? 'single_source' : fa ? 'medium_prefer_newer' : 'single_source';
  const classRu = CLASS_LABEL_RU[bw.shipClass] ?? 'Корабль';
  const poolRu = POOL_LABELS_RU[bw.pool] ?? bw.pool;

  // F2P rating strictly honest: provisional 'B' for playable non-starter; 'C' for NPC/civilian/temp
  const f2pRating = bw.pool === 'starter' ? 'A' : isNpc || bw.pool === 'civilian' || bw.pool === 'te' ? 'C' : 'B';

  const { nameRu: localizedRu, variantRu: localizedVariantRu } = localizeShipRu(nameEn, variantEn);
  const record = {
    id: slug,
    slug,
    code: `${bw.shipClass.slice(0, 3).toUpperCase()}-${String(finalShips.length + 1).padStart(3, '0')}`,
    nameRu: stripCjk(localizedRu),
    nameEn: stripCjk(nameEn),
    variantRu: stripCjk(localizedVariantRu),
    variantEn: stripCjk(variantEn),
    aliases: Array.from(new Set([stripCjk(bw.baseNameEn), stripCjk(nameEn), stripCjk(localizedRu)].filter(Boolean))),
    shipClass: bw.shipClass,
    factionId: bw.factionId,
    blueprintPool: poolRu,
    row: bw.row,
    cp: bw.cp ?? null,
    hp: bw.hp ?? null,
    armor: bw.armor ?? null,
    energyResistancePct: bw.energyResistancePct ?? null,
    storage: bw.storage ?? 0,
    cruise: bw.cruise ?? null,
    warp: bw.warp ?? null,
    antiShip: bw.antiShip ?? null,
    antiAir: bw.antiAir ?? null,
    siege: bw.siege ?? null,
    f2pRating,
    starterGuaranteed: bw.pool === 'starter',
    role: `${classRu} · ${poolRu}`,
    verdict: isNpc
      ? 'Служебный / NPC-объект или учебная платформа. Добавлен из BWIKI для полноты справочника и отделён от активных чертежей игрока.'
      : bw.pool === 'te'
        ? 'Временный чертёж (TE) — доступен только внутри ограниченных соглашений/сезонов. Русская локализация требует подтверждения.'
        : bw.pool === 'beta' || bw.pool === 'civilian'
          ? 'Архивный / бета / гражданский корабль (6★ на BWIKI). Отделён от стандартного пула чертежей.'
          : 'Базовые характеристики импортированы из актуального каталога BWIKI (2026-12-26). Русское название предварительно локализовано и требует сверки в клиенте игры.',
    tpPriority: [],
    pros: [],
    cons: [],
    hullKey: bw.hullKey,
    catalogStatus: bw.catalogStatus,
    pool: bw.pool,
    releaseDate: bw.releaseDate,
    nameRuStatus: 'needs_verification',
    provenance: {
      confidence,
      verifiedAt: VERIFIED_DATE,
      sources: provSources,
    },
    meta: {
      status: bw.hasIncompleteMarker || bw.missingEnOnWiki ? 'needs_verification' : 'community_tested',
      lastVerifiedAt: VERIFIED_DATE,
      sourceIds: Array.from(new Set(['bwiki-ships', ...(fa ? ['fandom-wiki'] : []), ...(hasMoe ? ['moegirl-ship-guide'] : [])])),
    },
  };

  // Sanity guard: zero CJK anywhere
  const serialized = JSON.stringify(record);
  if (CJK_RE.test(serialized)) {
    anomalies.push({ type: 'cjk_leaked_guard', slug: record.slug, page: title });
    throw new Error(`CJK character leaked into output record "${record.slug}" from BWIKI "${title}"`);
  }

  finalShips.push(record);
  usedSlugs.add(record.slug);
  usedIds.add(record.id);
  usedIdentities.add(idKey);
}

// Copy-paste clone anomaly check inside normalized BWIKI hulls
const byHull = new Map();
for (const bw of Object.values(bwikiNormalized)) {
  if (!byHull.has(bw.hullKey)) byHull.set(bw.hullKey, []);
  byHull.get(bw.hullKey).push(bw);
}
for (const [hk, list] of byHull.entries()) {
  if (list.length < 2) continue;
  const seenEn = new Map();
  for (const item of list) {
    if (seenEn.has(item.nameEn) && seenEn.get(item.nameEn) !== item.title) {
      anomalies.push({
        type: 'duplicate_bwiki_en_name',
        hullKey: hk,
        nameEn: item.nameEn,
        pages: [seenEn.get(item.nameEn), item.title],
      });
    } else {
      seenEn.set(item.nameEn, item.title);
    }
  }
}

// Summary counts
const countBy = (arr, fn) => arr.reduce((acc, x) => { const k = fn(x) ?? 'null'; acc[k] = (acc[k] || 0) + 1; return acc; }, {});
const summary = {
  generatedAt: VERIFIED_DATE,
  totalPlayableAndCatalogRecords: finalShips.length,
  unreleasedCount: unreleasedRaw.items.length,
  skippedBlankPages: skippedPages.length,
  skippedDuplicatePages: duplicateSkipped.length,
  byCatalogStatus: countBy(finalShips, (s) => s.catalogStatus),
  byPool: countBy(finalShips, (s) => s.pool),
  byClass: countBy(finalShips, (s) => s.shipClass),
  byConfidence: countBy(finalShips, (s) => s.provenance.confidence),
  conflictsLogged: conflictsLog.length,
  anomaliesDetected: anomalies.length,
};

writeJson(path.join(RECON_DIR, 'conflicts.json'), conflictsLog);
writeJson(path.join(RECON_DIR, 'anomalies.json'), anomalies);
writeJson(path.join(RECON_DIR, 'summary.json'), summary);
writeJson(OUT_SHIPS, finalShips);
writeJson(OUT_UNRELEASED, unreleasedRaw);

console.log('Catalog build complete:', JSON.stringify(summary, null, 2));
