import type { ShipRecord } from './schema';

export type CatalogShip = Pick<
  ShipRecord,
  | 'slug'
  | 'nameRu'
  | 'nameEn'
  | 'variantRu'
  | 'variantCode'
  | 'hullKey'
  | 'shipClass'
  | 'factionId'
  | 'pool'
  | 'catalogStatus'
  | 'f2pRating'
  | 'starterGuaranteed'
  | 'cp'
  | 'hp'
  | 'armor'
  | 'warp'
  | 'row'
  | 'antiShip'
  | 'antiAir'
  | 'siege'
  | 'role'
  | 'imageUrl'
  | 'aliases'
> & {
  meta: {
    status: ShipRecord['meta']['status'];
    conflicts?: Array<{ resolved: boolean }>;
  };
};

export type BuilderShip = Pick<
  ShipRecord,
  | 'id'
  | 'slug'
  | 'nameRu'
  | 'nameEn'
  | 'variantCode'
  | 'shipClass'
  | 'factionId'
  | 'f2pRating'
  | 'starterGuaranteed'
  | 'cp'
  | 'hp'
  | 'cruise'
  | 'warp'
  | 'row'
  | 'antiShip'
  | 'antiAir'
  | 'siege'
  | 'role'
  | 'imageUrl'
  | 'aliases'
> & {
  meta: {
    status: ShipRecord['meta']['status'];
    conflicts?: Array<{ resolved: boolean }>;
  };
};

export type CompareShip = Pick<
  ShipRecord,
  | 'slug'
  | 'nameRu'
  | 'nameEn'
  | 'variantRu'
  | 'variantCode'
  | 'hullKey'
  | 'shipClass'
  | 'factionId'
  | 'f2pRating'
  | 'starterGuaranteed'
  | 'cp'
  | 'hp'
  | 'armor'
  | 'energyResistancePct'
  | 'cruise'
  | 'warp'
  | 'row'
  | 'antiShip'
  | 'antiAir'
  | 'siege'
  | 'role'
  | 'variantAdvice'
  | 'imageUrl'
> & {
  meta: {
    status: ShipRecord['meta']['status'];
  };
};

export type CounterShip = Pick<
  ShipRecord,
  | 'slug'
  | 'nameRu'
  | 'nameEn'
  | 'variantRu'
  | 'shipClass'
  | 'factionId'
  | 'cp'
  | 'armor'
  | 'antiAir'
  | 'siege'
  | 'role'
  | 'verdict'
  | 'imageUrl'
>;

export function toCatalogShip(s: ShipRecord): CatalogShip {
  return {
    slug: s.slug,
    nameRu: s.nameRu,
    nameEn: s.nameEn,
    variantRu: s.variantRu,
    variantCode: s.variantCode,
    hullKey: s.hullKey,
    shipClass: s.shipClass,
    factionId: s.factionId,
    pool: s.pool,
    catalogStatus: s.catalogStatus,
    f2pRating: s.f2pRating,
    starterGuaranteed: s.starterGuaranteed,
    cp: s.cp,
    hp: s.hp,
    armor: s.armor,
    warp: s.warp,
    row: s.row,
    antiShip: s.antiShip,
    antiAir: s.antiAir,
    siege: s.siege,
    role: s.role,
    imageUrl: s.imageUrl,
    aliases: s.aliases,
    meta: {
      status: s.meta.status,
      ...(s.meta.conflicts && s.meta.conflicts.length > 0
        ? { conflicts: s.meta.conflicts.map((c) => ({ resolved: c.resolved })) }
        : {}),
    },
  };
}

export function toBuilderShip(s: ShipRecord): BuilderShip {
  return {
    id: s.id,
    slug: s.slug,
    nameRu: s.nameRu,
    nameEn: s.nameEn,
    variantCode: s.variantCode,
    shipClass: s.shipClass,
    factionId: s.factionId,
    f2pRating: s.f2pRating,
    starterGuaranteed: s.starterGuaranteed,
    cp: s.cp,
    hp: s.hp,
    cruise: s.cruise,
    warp: s.warp,
    row: s.row,
    antiShip: s.antiShip,
    antiAir: s.antiAir,
    siege: s.siege,
    role: s.role,
    imageUrl: s.imageUrl,
    aliases: s.aliases,
    meta: {
      status: s.meta.status,
      ...(s.meta.conflicts && s.meta.conflicts.length > 0
        ? { conflicts: s.meta.conflicts.map((c) => ({ resolved: c.resolved })) }
        : {}),
    },
  };
}

export function toCompareShip(s: ShipRecord): CompareShip {
  return {
    slug: s.slug,
    nameRu: s.nameRu,
    nameEn: s.nameEn,
    variantRu: s.variantRu,
    variantCode: s.variantCode,
    hullKey: s.hullKey,
    shipClass: s.shipClass,
    factionId: s.factionId,
    f2pRating: s.f2pRating,
    starterGuaranteed: s.starterGuaranteed,
    cp: s.cp,
    hp: s.hp,
    armor: s.armor,
    energyResistancePct: s.energyResistancePct,
    cruise: s.cruise,
    warp: s.warp,
    row: s.row,
    antiShip: s.antiShip,
    antiAir: s.antiAir,
    siege: s.siege,
    role: s.role,
    variantAdvice: s.variantAdvice,
    imageUrl: s.imageUrl,
    meta: {
      status: s.meta.status,
    },
  };
}

export function toCounterShip(s: ShipRecord): CounterShip {
  return {
    slug: s.slug,
    nameRu: s.nameRu,
    nameEn: s.nameEn,
    variantRu: s.variantRu,
    shipClass: s.shipClass,
    factionId: s.factionId,
    cp: s.cp,
    armor: s.armor,
    antiAir: s.antiAir,
    siege: s.siege,
    role: s.role,
    verdict: s.verdict,
    imageUrl: s.imageUrl,
  };
}
