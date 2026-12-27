'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { X } from 'lucide-react';
import type { CompareShip } from '@/lib/ship-projections';
import { CLASS_META, FACTION_LABELS, VARIANT_BADGE_STYLES } from '@/lib/site';
import { StatusBadge } from './StatusBadge';
import { ShipVisual } from './ShipVisual';

const ROW_LABELS: Record<string, string> = {
  front: 'Передний ряд',
  mid: 'Средний ряд',
  back: 'Задний ряд',
  utility: 'Тыл / добыча',
};

const QUICK_PRESETS: Array<{ label: string; slugs: string[] }> = [
  { label: 'Taurus A / B', slugs: ['taurus-pulse', 'taurus-assault'] },
  { label: 'Ruby A / B / C', slugs: ['ruby-railgun', 'ruby-ion', 'ruby-defensive'] },
  { label: 'FG300 A / B / C', slugs: ['fg300-multirole', 'fg300-armored', 'fg300-recon'] },
];

export function ShipCompareClient({ ships }: { ships: CompareShip[] }) {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string[]>(['taurus-pulse', 'ruby-ion', 'fg300-armored']);

  const map = useMemo(() => new Map(ships.map((s) => [s.slug, s])), [ships]);

  useEffect(() => {
    const param = searchParams.get('ships');
    if (param) {
      const ids = param
        .split(',')
        .map((x) => x.trim())
        .filter((x) => map.has(x))
        .slice(0, 4);
      if (ids.length > 0) setSelected(ids);
    }
  }, [searchParams, map]);

  const items = selected.map((s) => map.get(s)).filter(Boolean) as CompareShip[];

  const missingSiblings = useMemo(() => {
    const keys = new Set(items.map((s) => s.hullKey).filter((k): k is string => Boolean(k)));
    if (keys.size === 0) return [];
    return ships.filter((s) => s.hullKey && keys.has(s.hullKey) && !selected.includes(s.slug));
  }, [items, ships, selected]);

  const addSlot = (slug: string) => {
    if (!slug || selected.includes(slug) || selected.length >= 4) return;
    setSelected([...selected, slug]);
  };

  const rows: Array<{
    label: string;
    getVal: (s: CompareShip) => string | number | null;
    higherBetter?: boolean;
  }> = [
    { label: 'Класс', getVal: (s) => CLASS_META[s.shipClass]?.labelRu ?? s.shipClass },
    { label: 'Тип модификации', getVal: (s) => (s.variantCode ? `Тип ${s.variantCode} (${s.variantRu})` : s.variantRu) },
    { label: 'Роль', getVal: (s) => s.role },
    { label: 'Ряд построения', getVal: (s) => ROW_LABELS[s.row] ?? s.row },
    { label: 'Компания / фракция', getVal: (s) => FACTION_LABELS[s.factionId] ?? s.factionId },
    { label: 'F2P рейтинг', getVal: (s) => s.f2pRating },
    { label: 'Стартовый корабль', getVal: (s) => (s.starterGuaranteed ? 'Да' : 'Нет') },
    { label: 'ОК (актуальный)', getVal: (s) => s.cp, higherBetter: false },
    { label: 'Прочность (HP)', getVal: (s) => s.hp, higherBetter: true },
    { label: 'Броня (физ.)', getVal: (s) => s.armor, higherBetter: true },
    { label: 'Сопрот. энергии (%)', getVal: (s) => s.energyResistancePct, higherBetter: true },
    { label: 'HP на 1 ОК', getVal: (s) => (s.hp && s.cp ? Math.round(s.hp / s.cp) : null), higherBetter: true },
    { label: 'Скорость круиза', getVal: (s) => s.cruise ?? null, higherBetter: true },
    { label: 'Скорость варпа', getVal: (s) => s.warp ?? null, higherBetter: true },
    { label: 'Анти-корабль (огн. мощь)', getVal: (s) => s.antiShip ?? null, higherBetter: true },
    { label: 'ПВО (Anti-Air)', getVal: (s) => s.antiAir ?? null, higherBetter: true },
    { label: 'Осада (Siege)', getVal: (s) => s.siege ?? null, higherBetter: true },
    { label: 'Чем отличается тип', getVal: (s) => s.variantAdvice ?? null },
  ];

  return (
    <div className="space-y-5">
      <div className="portal-card space-y-3 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-300">Добавить корабль (до 4):</span>
          <select
            disabled={selected.length >= 4}
            defaultValue=""
            onChange={(e) => {
              addSlot(e.target.value);
              e.target.value = '';
            }}
            className="w-full max-w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 disabled:opacity-50 sm:w-auto sm:max-w-sm"
          >
            <option value="" disabled>
              Выберите корабль...
            </option>
            {ships
              .filter((s) => !selected.includes(s.slug))
              .map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.nameRu}
                  {s.variantCode ? ` [Тип ${s.variantCode}]` : ''} ({s.cp ?? 'Н/Д'} ОК)
                </option>
              ))}
          </select>
          <div className="flex flex-wrap gap-2">
            {items.map((s) => (
              <span
                key={s.slug}
                className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 text-xs text-sky-200"
              >
                {s.variantCode && (
                  <span className={`rounded border px-1 font-mono text-[10px] font-bold ${VARIANT_BADGE_STYLES[s.variantCode] ?? ''}`}>
                    {s.variantCode}
                  </span>
                )}
                {s.nameRu}
                <button
                  onClick={() => setSelected(selected.filter((id) => id !== s.slug))}
                  className="text-slate-400 hover:text-white"
                  aria-label={`Убрать ${s.nameRu}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/70 pt-3 text-[11px]">
          <span className="text-slate-400">Быстрое сравнение:</span>
          {QUICK_PRESETS.filter((p) => p.slugs.every((slug) => map.has(slug))).map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setSelected(p.slugs)}
              className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-sky-300 hover:border-sky-400/50"
            >
              {p.label}
            </button>
          ))}
          {selected.length < 4 &&
            missingSiblings.slice(0, 3).map((sib) => (
              <button
                key={sib.slug}
                type="button"
                onClick={() => addSlot(sib.slug)}
                className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-emerald-300 hover:bg-emerald-500/20"
              >
                + {sib.variantCode ? `Тип ${sib.variantCode}` : sib.variantRu} ({sib.nameRu})
              </button>
            ))}
        </div>
      </div>

      <div className="portal-card overflow-x-auto rounded-xl">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/70">
              <th className="w-48 p-3.5 font-mono text-[11px] uppercase text-slate-400">Параметр</th>
              {items.map((s) => (
                <th key={s.slug} className="w-56 p-3.5 align-top">
                  <ShipVisual imageUrl={s.imageUrl} alt={s.nameRu} shipClass={s.shipClass} size="card" />
                  <Link href={`/ships/${s.slug}/`} className="mt-2 block text-sm font-bold text-white hover:text-sky-300">
                    {s.nameRu}
                  </Link>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-normal text-slate-400">
                    {s.variantCode && (
                      <span className={`rounded border px-1.5 py-0.5 font-bold ${VARIANT_BADGE_STYLES[s.variantCode] ?? ''}`}>
                        Тип {s.variantCode}
                      </span>
                    )}
                    <span>{s.nameEn}</span>
                  </div>
                  <div className="mt-1.5">
                    <StatusBadge status={s.meta.status} compact />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const numericVals = items
                .map((s) => r.getVal(s))
                .filter((v): v is number => typeof v === 'number');
              const best =
                numericVals.length >= 2 && r.higherBetter !== undefined
                  ? r.higherBetter
                    ? Math.max(...numericVals)
                    : Math.min(...numericVals)
                  : null;
              return (
                <tr key={r.label} className="border-b border-slate-800/60 hover:bg-slate-900/50">
                  <td className="p-3.5 font-medium text-slate-300">{r.label}</td>
                  {items.map((s) => {
                    const v = r.getVal(s);
                    const isBest = best !== null && typeof v === 'number' && v === best;
                    return (
                      <td
                        key={s.slug}
                        className={`p-3.5 font-mono tabular-nums ${
                          isBest ? 'font-bold text-emerald-300' : 'text-slate-200'
                        }`}
                      >
                        {v === null ? <span className="text-slate-500">Н/Д</span> : typeof v === 'number' ? v.toLocaleString('ru-RU') : v}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
