'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Filter, GitCompare, Search, Sparkles } from 'lucide-react';
import type { ShipClass, ShipRecord, VerificationStatus } from '@/lib/schema';
import { CLASS_META, FACTION_LABELS, VARIANT_BADGE_STYLES } from '@/lib/site';
import { StatusBadge } from './StatusBadge';
import { ShipVisual } from './ShipVisual';

const ROW_LABELS: Record<string, string> = {
  front: 'Передний',
  mid: 'Средний',
  back: 'Задний',
  utility: 'Тыл / добыча',
};

const TIER_STYLES: Record<string, string> = {
  S: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
  A: 'border-sky-400/45 bg-sky-500/15 text-sky-300',
  B: 'border-slate-500/40 bg-slate-700/40 text-slate-200',
  C: 'border-slate-700 bg-slate-900 text-slate-400',
};

export function ShipCatalogClient({
  ships,
  initialClass,
}: {
  ships: ShipRecord[];
  initialClass?: ShipClass;
}) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>(initialClass ?? 'all');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [variantFilter, setVariantFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<VerificationStatus | 'all'>('all');
  const [starterOnly, setStarterOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'tier' | 'cp' | 'hp' | 'name'>('tier');

  useEffect(() => {
    if (searchParams.get('starter') === '1') setStarterOnly(true);
  }, [searchParams]);

  const starterCount = useMemo(() => ships.filter((s) => s.starterGuaranteed).length, [ships]);
  const hullCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of ships) {
      if (s.hullKey) map.set(s.hullKey, (map.get(s.hullKey) ?? 0) + 1);
    }
    return map;
  }, [ships]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ships.filter((s) => {
      if (starterOnly && !s.starterGuaranteed) return false;
      if (classFilter !== 'all' && s.shipClass !== classFilter) return false;
      if (tierFilter !== 'all' && s.f2pRating !== tierFilter) return false;
      if (variantFilter !== 'all' && s.variantCode !== variantFilter) return false;
      if (statusFilter !== 'all' && s.meta.status !== statusFilter) return false;
      if (q) {
        const factionRu = FACTION_LABELS[s.factionId] ?? s.factionId;
        const hay = `${s.nameRu} ${s.nameEn} ${s.variantRu} ${s.role} ${s.factionId} ${factionRu} ${s.aliases.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tierRank: Record<string, number> = { S: 0, A: 1, B: 2, C: 3 };
    return [...list].sort((a, b) => {
      if (sortBy === 'tier') return (tierRank[a.f2pRating] ?? 9) - (tierRank[b.f2pRating] ?? 9) || a.nameRu.localeCompare(b.nameRu, 'ru');
      if (sortBy === 'cp') return (b.cp ?? -1) - (a.cp ?? -1);
      if (sortBy === 'hp') return (b.hp ?? -1) - (a.hp ?? -1);
      return a.nameRu.localeCompare(b.nameRu, 'ru');
    });
  }, [ships, query, classFilter, tierFilter, variantFilter, statusFilter, starterOnly, sortBy]);

  return (
    <div className="space-y-5">
      {/* Filter Toolbar */}
      <div className="portal-card space-y-3 rounded-xl p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти корабль по названию или назначению..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400"
            />
          </div>
          <details className="ship-filter-details">
            <summary className="md:hidden mb-2 cursor-pointer list-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm font-semibold text-sky-300">
              Фильтры и сортировка
            </summary>
            <div className="flex flex-wrap items-center gap-2">
            {starterCount > 0 && (
              <button
                type="button"
                onClick={() => setStarterOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  starterOnly
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Только стартовые ({starterCount})
              </button>
            )}
            {!initialClass && (
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-sky-400"
              >
                <option value="all">Все классы ({ships.length})</option>
                {Object.entries(CLASS_META).map(([k, m]) => (
                  <option key={k} value={k}>
                    {m.pluralRu}
                  </option>
                ))}
              </select>
            )}
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-sky-400"
            >
              <option value="all">Любая оценка для игры без доната</option>
              <option value="S">S — лучшие</option>
              <option value="A">A — очень хорошие</option>
              <option value="B">B — ситуативные</option>
              <option value="C">C — слабые</option>
            </select>
            <select
              value={variantFilter}
              onChange={(e) => setVariantFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-sky-400"
            >
              <option value="all">Все типы (A/B/C)</option>
              <option value="A">Только тип A</option>
              <option value="B">Только тип B</option>
              <option value="C">Только тип C</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as VerificationStatus | 'all')}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-sky-400"
            >
              <option value="all">Любой статус</option>
              <option value="official">Официально</option>
              <option value="community_tested">Игровые тесты</option>
              <option value="needs_verification">Требует проверки</option>
              <option value="outdated">Устаревшие</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'tier' | 'cp' | 'hp' | 'name')}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-sky-400"
            >
              <option value="tier">Сортировка: Тир</option>
              <option value="cp">Сортировка: очки командования</option>
              <option value="hp">Сортировка: прочность</option>
              <option value="name">Сортировка: А–Я</option>
            </select>
            </div>
          </details>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-sky-400" />
            Показано: <strong className="text-white">{filtered.length}</strong> из {ships.length}
            {starterOnly && <span className="text-cyan-300"> · фильтр: гарантированные стартовые</span>}
          </span>
          <Link href="/tools/compare/" className="inline-flex items-center gap-1 text-sky-400 hover:underline">
            <GitCompare className="h-3.5 w-3.5" />
            Сравнить выбранные
          </Link>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="portal-card rounded-xl p-10 text-center text-sm text-slate-400">
          По выбранным фильтрам корабли не найдены.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Link
              key={s.slug}
              href={`/ships/${s.slug}/`}
              className="portal-card group flex flex-col justify-between rounded-xl p-4"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {CLASS_META[s.shipClass]?.labelRu ?? s.shipClass} · {FACTION_LABELS[s.factionId] ?? s.factionId}
                    </div>
                    <h3 className="truncate text-base font-semibold text-white group-hover:text-sky-300">
                      {s.nameRu}
                    </h3>
                    <div className="hidden truncate font-mono text-[11px] text-slate-400 sm:block">{s.nameEn}</div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <div className="flex items-center gap-1">
                      {s.variantCode && (
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${VARIANT_BADGE_STYLES[s.variantCode] ?? 'border-slate-700 bg-slate-800 text-slate-300'}`}
                        >
                          Тип {s.variantCode}
                        </span>
                      )}
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-xs font-bold ${TIER_STYLES[s.f2pRating] ?? TIER_STYLES.B}`}
                      >
                        {s.f2pRating}
                      </span>
                    </div>
                    {s.starterGuaranteed && (
                      <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-cyan-300">
                        Старт
                      </span>
                    )}
                  </div>
                </div>

                <div className="my-2.5">
                  <ShipVisual imageUrl={s.imageUrl} alt={`${s.nameRu} (${s.nameEn})`} shipClass={s.shipClass} size="card" />
                </div>

                <p className="text-xs text-slate-300">{s.role}</p>
                {s.hullKey && (hullCounts.get(s.hullKey) ?? 0) >= 2 && (
                  <div className="mt-1 font-mono text-[10px] text-sky-400">
                    Можно сравнить {hullCounts.get(s.hullKey)} модификации →
                  </div>
                )}

                <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border border-slate-800/80 bg-slate-950/60 p-2 text-center font-mono text-[11px]">
                  <div>
                    <div className="text-[10px] text-slate-500">Очки командования</div>
                    <div className="font-bold text-amber-300">{s.cp ?? 'Н/Д'}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Прочность</div>
                    <div className="font-semibold text-slate-200">{s.hp ? s.hp.toLocaleString('ru-RU') : 'Н/Д'}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Ряд</div>
                    <div className="text-sky-300">{ROW_LABELS[s.row] ?? s.row}</div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5">
                <StatusBadge status={s.meta.status} compact />
                {s.meta.conflicts && s.meta.conflicts.length > 0 && (
                  <span className="font-mono text-[10px] text-amber-300">
                    {s.meta.conflicts.some((c) => !c.resolved) ? '⚠ конфликт' : '✓ исправлено'}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
