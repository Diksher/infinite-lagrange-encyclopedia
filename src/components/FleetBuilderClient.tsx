'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Wrench,
} from 'lucide-react';
import type { FleetBuild } from '@/lib/schema';
import type { BuilderShip } from '@/lib/ship-projections';
import { CLASS_META, VARIANT_BADGE_STYLES } from '@/lib/site';
import { StatusBadge } from './StatusBadge';
import { ShipThumb } from './ShipThumb';

interface Entry {
  slug: string;
  count: number;
}

export function FleetBuilderClient({
  ships,
  presets,
}: {
  ships: BuilderShip[];
  presets: FleetBuild[];
}) {
  const searchParams = useSearchParams();
  const [cpLimit, setCpLimit] = useState(300);
  const [entries, setEntries] = useState<Entry[]>([
    { slug: 'st59-defensive', count: 3 },
    { slug: 'taurus-pulse', count: 6 },
    { slug: 'ruby-ion', count: 6 },
    { slug: 'ceres-support', count: 4 },
  ]);
  const [search, setSearch] = useState('');
  const [starterOnly, setStarterOnly] = useState(false);
  const [copied, setCopied] = useState(false);

  const shipMap = useMemo(() => new Map(ships.map((s) => [s.slug, s])), [ships]);
  const idToSlug = useMemo(() => new Map(ships.map((s) => [s.id, s.slug])), [ships]);
  const starterCount = useMemo(() => ships.filter((s) => s.starterGuaranteed).length, [ships]);

  useEffect(() => {
    const addSlug = searchParams.get('add');
    const presetId = searchParams.get('preset');
    if (presetId) {
      const p = presets.find((x) => x.id === presetId || x.slug === presetId);
      if (p) {
        setCpLimit(p.cpCap);
        setEntries(
          p.entries
            .map((sl) => ({ slug: idToSlug.get(sl.shipId) ?? sl.shipId, count: sl.qty }))
            .filter((e) => shipMap.has(e.slug)),
        );
        return;
      }
    }
    if (addSlug && shipMap.has(addSlug)) {
      setEntries((prev) => {
        if (prev.some((e) => e.slug === addSlug)) return prev;
        return [...prev, { slug: addSlug, count: 1 }];
      });
    }
  }, [searchParams, presets, shipMap, idToSlug]);

  const addShip = (slug: string) => {
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.slug === slug);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], count: Math.min(20, next[idx].count + 1) };
        return next;
      }
      return [...prev, { slug, count: 1 }];
    });
  };

  const updateCount = (slug: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((e) => (e.slug === slug ? { ...e, count: Math.max(0, Math.min(20, e.count + delta)) } : e))
        .filter((e) => e.count > 0),
    );
  };

  const analysis = useMemo(() => {
    let totalCp = 0;
    let totalHp = 0;
    let totalAntiShip = 0;
    let totalAntiAir = 0;
    let totalSiege = 0;
    let totalShips = 0;
    let minCruise = Infinity;
    let warpSum = 0;
    let warpShipCount = 0;
    let frontHp = 0;
    let repairCount = 0;
    const unknownCpShips: string[] = [];
    const unknownDpmShips: string[] = [];
    const unknownWarpShips: string[] = [];
    const conflictShips: string[] = [];

    const rowCounts: Record<string, number> = { front: 0, mid: 0, back: 0, utility: 0 };

    for (const e of entries) {
      const s = shipMap.get(e.slug);
      if (!s) continue;
      totalShips += e.count;
      rowCounts[s.row] = (rowCounts[s.row] ?? 0) + e.count;

      if (s.cp !== null) totalCp += s.cp * e.count;
      else unknownCpShips.push(s.nameRu);

      if (s.meta.conflicts?.some((c) => !c.resolved)) conflictShips.push(s.nameRu);
      if (s.hp !== null) {
        totalHp += s.hp * e.count;
        if (s.row === 'front') frontHp += s.hp * e.count;
      }
      if (s.antiShip != null) totalAntiShip += s.antiShip * e.count;
      else unknownDpmShips.push(s.nameRu);

      if (s.antiAir != null) totalAntiAir += s.antiAir * e.count;
      if (s.siege != null) totalSiege += s.siege * e.count;
      if (s.cruise != null) minCruise = Math.min(minCruise, s.cruise);
      if (s.warp != null) {
        warpSum += s.warp * e.count;
        warpShipCount += e.count;
      } else {
        unknownWarpShips.push(s.nameRu);
      }

      if (/поддерж|ремонт|support|repair|aux/i.test(`${s.role} ${s.nameRu} ${s.nameEn}`)) {
        repairCount += e.count;
      }
    }

    const aaShare = totalAntiShip + totalAntiAir > 0 ? Math.round((totalAntiAir / (totalAntiShip + totalAntiAir)) * 100) : 0;

    const insights: Array<{ level: 'ok' | 'warn' | 'bad'; text: string }> = [];
    if (totalShips === 0) {
      insights.push({ level: 'warn', text: 'Флот пуст — выберите корабли слева или загрузите готовую сборку.' });
    } else {
      if (totalCp > cpLimit) {
        insights.push({
          level: 'bad',
          text: `Превышен лимит командования: ${totalCp} / ${cpLimit} ОК (+${totalCp - cpLimit}). Лишние корабли придётся отправлять в подкрепление.`,
        });
      } else {
        insights.push({
          level: 'ok',
          text: `Лимит ОК соблюдён: ${totalCp} / ${cpLimit} ОК (свободно ${cpLimit - totalCp} ОК).`,
        });
      }

      if (unknownCpShips.length > 0) {
        insights.push({
          level: 'warn',
          text: `Не учтён ОК (нет официального значения): ${unknownCpShips.join(', ')}. Проверьте в клиенте игры.`,
        });
      }
      if (unknownDpmShips.length > 0) {
        insights.push({
          level: 'warn',
          text: `В сумме огневой мощи (АШ/ПВО/осада) не учтены ${unknownDpmShips.length} мод. без точных цифр урона в базе: ${unknownDpmShips.join(', ')}. Реальный урон флота выше показанного.`,
        });
      }
      if (unknownWarpShips.length > 0) {
        insights.push({
          level: 'warn',
          text: `У ${unknownWarpShips.length} мод. не указана скорость варпа — проверьте в игре перед дальним перелётом.`,
        });
      }
      if (conflictShips.length > 0) {
        insights.push({
          level: 'warn',
          text: `В составе корабли с открытым конфликтом ОК между источниками: ${conflictShips.join(', ')}.`,
        });
      }

      if (rowCounts.front === 0) {
        insights.push({
          level: 'bad',
          text: 'Нет кораблей переднего ряда — весь фокус урона противника сразу пойдёт в средний и задний ряды.',
        });
      } else {
        const share = totalHp > 0 ? Math.round((frontHp / totalHp) * 100) : 0;
        insights.push({
          level: share >= 25 ? 'ok' : 'warn',
          text: `Передний ряд: ${rowCounts.front} ед. (~${share}% известного HP флота). ${
            share >= 25 ? 'Хорошо держит урон.' : 'Слабый щит — рассмотрите ST59, Spear of Uranus или Chimera.'
          }`,
        });
      }

      if (unknownDpmShips.length === 0 && (totalAntiAir === 0 || aaShare < 10)) {
        insights.push({
          level: 'warn',
          text: `Слабая ПВО (${totalAntiAir.toLocaleString('ru-RU')} ед., ~${aaShare}% огневой мощи) — флот уязвим для ударной авиации и корветов. Добавьте Light Cone AA, Tundra AA или истребители перехвата.`,
        });
      } else if (totalAntiAir > 0) {
        insights.push({
          level: 'ok',
          text: `Присутствует зонт ПВО: ${totalAntiAir.toLocaleString('ru-RU')} ед. (~${aaShare}% баланса АШ/ПВО).`,
        });
      }

      if (repairCount === 0) {
        insights.push({
          level: 'warn',
          text: 'Нет кораблей ремонтной поддержки — в затяжных боях вырастут потери и время починки. Подойдут Ceres Support или Tundra Support.',
        });
      } else {
        insights.push({
          level: 'ok',
          text: `В составе ${repairCount} ед. поддержки/ремонта для удержания строя.`,
        });
      }

      if (Number.isFinite(minCruise) && minCruise <= 420) {
        insights.push({
          level: 'warn',
          text: `Узкое место по скорости: крейсерская скорость флота снижена до ${minCruise}. Используйте разведчик-варп.`,
        });
      }
    }

    return {
      totalCp,
      totalHp,
      totalAntiShip,
      totalAntiAir,
      totalSiege,
      totalShips,
      unknownDpmCount: unknownDpmShips.length,
      minCruise: Number.isFinite(minCruise) ? minCruise : null,
      avgWarp: warpShipCount > 0 ? Math.round(warpSum / warpShipCount) : null,
      rowCounts,
      insights,
    };
  }, [entries, cpLimit, shipMap]);

  const catalogFiltered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ships.filter((s) => {
      if (starterOnly && !s.starterGuaranteed) return false;
      if (!q) return true;
      return `${s.nameRu} ${s.nameEn} ${s.role} ${s.aliases.join(' ')}`.toLowerCase().includes(q);
    });
  }, [ships, search, starterOnly]);

  const exportText = () => {
    const lines = [
      `Флот Infinite Lagrange (${analysis.totalCp}/${cpLimit} ОК · ${analysis.totalShips} ед.)`,
      ...entries.map((e) => {
        const s = shipMap.get(e.slug);
        return s ? `- ${e.count}× ${s.nameRu} (${s.nameEn}) [${s.cp !== null ? s.cp * e.count : 'Н/Д'} ОК]` : '';
      }),
      `HP: ${analysis.totalHp.toLocaleString('ru-RU')} · АШ: ${analysis.totalAntiShip.toLocaleString('ru-RU')} · ПВО: ${analysis.totalAntiAir.toLocaleString('ru-RU')} · Осада: ${analysis.totalSiege.toLocaleString('ru-RU')}${analysis.unknownDpmCount > 0 ? ' (неполные данные)' : ''}`,
    ].filter(Boolean);
    navigator.clipboard?.writeText(lines.join('\n')).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
      () => {
        // ignore clipboard permission errors (e.g. non-HTTPS / sandboxed iframe)
      },
    );
  };

  return (
    <div className="space-y-6">
      {/* Presets strip */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-slate-400">Готовые шаблоны:</span>
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setCpLimit(p.cpCap);
              setEntries(
                p.entries
                  .map((sl) => ({ slug: idToSlug.get(sl.shipId) ?? sl.shipId, count: sl.qty }))
                  .filter((e) => shipMap.has(e.slug)),
              );
            }}
            className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400/50 hover:text-sky-300"
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Ship Picker */}
        <div className="portal-card flex min-w-0 flex-col rounded-xl p-4 lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white">Добавить корабли</h2>
            <button
              type="button"
              onClick={() => setStarterOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition ${
                starterOnly
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                  : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Стартовые ({starterCount})
            </button>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск корабля (ST59, Taurus, ПВО...)"
            className="mb-3 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400"
          />
          <div className="max-h-[540px] space-y-1.5 overflow-y-auto pr-1">
            {catalogFiltered.map((s) => (
              <div
                key={s.slug}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-950/60 px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ShipThumb
                    imageUrl={s.imageUrl}
                    shipClass={s.shipClass}
                    factionId={s.factionId}
                    className="h-9 w-14"
                  />
                  <div className="min-w-0">
                    <Link href={`/ships/${s.slug}/`} className="block truncate text-xs font-semibold text-white hover:text-sky-300">
                      {s.nameRu}
                    </Link>
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-400">
                      {s.variantCode && (
                        <span className={`rounded border px-1 py-0.2 font-bold ${VARIANT_BADGE_STYLES[s.variantCode] ?? ''}`}>
                          {s.variantCode}
                        </span>
                      )}
                      <span>{CLASS_META[s.shipClass]?.labelRu}</span>
                      <span>·</span>
                      <span className="text-amber-300">{s.cp ?? 'Н/Д'} ОК</span>
                      <span>·</span>
                      <span>F2P {s.f2pRating}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => addShip(s.slug)}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-sky-400/35 bg-sky-500/15 text-sky-300 hover:bg-sky-500 hover:text-slate-950"
                  aria-label={`Добавить ${s.nameRu}`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Active Fleet & Efficiency Explanation */}
        <div className="space-y-4 lg:col-span-7">
          <div className="portal-card rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-sky-400" />
                <h2 className="text-base font-bold text-white">Состав флота</h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={cpLimit}
                  onChange={(e) => setCpLimit(Number(e.target.value))}
                  className="rounded border border-slate-700 bg-slate-950 px-2 py-1 font-mono text-xs text-slate-200"
                >
                  <option value={200}>Лимит 200 ОК</option>
                  <option value={300}>Лимит 300 ОК</option>
                  <option value={400}>Лимит 400 ОК</option>
                  <option value={500}>Лимит 500 ОК</option>
                </select>
                <button
                  onClick={exportText}
                  className="inline-flex items-center gap-1 rounded border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 text-xs text-sky-300 hover:bg-sky-500/25"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? 'Скопировано!' : 'Копировать'}
                </button>
                <button
                  onClick={() => setEntries([])}
                  className="inline-flex items-center gap-1 rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-400 hover:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Сброс
                </button>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1 flex justify-between font-mono text-xs">
                <span className="text-slate-300">
                  Использовано: <strong className={analysis.totalCp > cpLimit ? 'text-rose-400' : 'text-amber-300'}>{analysis.totalCp}</strong> / {cpLimit} ОК
                </span>
                <span className="text-slate-400">Кораблей: {analysis.totalShips}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all ${
                    analysis.totalCp > cpLimit ? 'bg-rose-500' : 'bg-gradient-to-r from-sky-500 to-emerald-400'
                  }`}
                  style={{ width: `${Math.min(100, (analysis.totalCp / Math.max(cpLimit, 1)) * 100)}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-center">
                <div className="text-[10px] text-slate-400">Сумм. HP (известных)</div>
                <div className="font-mono text-sm font-bold text-white">{analysis.totalHp.toLocaleString('ru-RU')}</div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-center">
                <div className="text-[10px] text-slate-400">Мин. скорость круиза</div>
                <div className="font-mono text-sm font-bold tabular-nums text-sky-300">
                  {analysis.minCruise != null ? analysis.minCruise.toLocaleString('ru-RU') : 'Н/Д'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-center">
                <div className="text-[10px] text-slate-400">Средний варп</div>
                <div className="font-mono text-sm font-bold tabular-nums text-emerald-300">
                  {analysis.avgWarp != null ? analysis.avgWarp.toLocaleString('ru-RU') : 'Н/Д'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-center">
                <div className="text-[10px] text-slate-400">Ряды (П / С / З / Т)</div>
                <div className="font-mono text-sm font-bold tabular-nums text-slate-200">
                  {analysis.rowCounts.front}/{analysis.rowCounts.mid}/{analysis.rowCounts.back}/{analysis.rowCounts.utility}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {entries.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-700 py-8 text-center text-xs text-slate-400">
                  Нажмите «+» слева, чтобы добавить корабли в состав.
                </div>
              ) : (
                entries.map((e) => {
                  const s = shipMap.get(e.slug);
                  if (!s) return null;
                  return (
                    <div
                      key={e.slug}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link href={`/ships/${s.slug}/`} className="text-sm font-medium text-white hover:text-sky-300">
                            {s.nameRu}
                          </Link>
                          <StatusBadge status={s.meta.status} compact />
                        </div>
                        <div className="font-mono text-[11px] text-slate-400">
                          {s.role} · {s.cp !== null ? `${s.cp * e.count} ОК (${s.cp}/шт.)` : 'ОК: Н/Д'}
                          {s.antiShip == null ? ' · урон: Н/Д' : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateCount(e.slug, -1)}
                          className="h-7 w-7 rounded border border-slate-700 bg-slate-900 font-mono text-sm text-white hover:border-sky-400"
                        >
                          −
                        </button>
                        <span className="w-7 text-center font-mono text-sm font-bold text-white">{e.count}</span>
                        <button
                          onClick={() => updateCount(e.slug, 1)}
                          className="h-7 w-7 rounded border border-slate-700 bg-slate-900 font-mono text-sm text-white hover:border-sky-400"
                        >
                          +
                        </button>
                        <button
                          onClick={() => updateCount(e.slug, -e.count)}
                          className="ml-1 rounded p-1.5 text-slate-500 hover:bg-slate-800 hover:text-rose-400"
                          aria-label="Удалить"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="portal-card space-y-4 rounded-xl p-5">
            <h2 className="text-base font-bold text-white">Анализ эффективности состава</h2>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center">
                <div className="text-[11px] text-slate-400">Сумм. анти-корабль</div>
                <div className="mt-1 font-mono text-lg font-bold text-sky-300 tabular-nums">
                  {analysis.totalAntiShip.toLocaleString('ru-RU')}
                  {analysis.unknownDpmCount > 0 ? '+' : ''}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center">
                <div className="text-[11px] text-slate-400">Сумм. ПВО</div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-300 tabular-nums">
                  {analysis.totalAntiAir.toLocaleString('ru-RU')}
                  {analysis.unknownDpmCount > 0 ? '+' : ''}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center">
                <div className="text-[11px] text-slate-400">Сумм. осада</div>
                <div className="mt-1 font-mono text-lg font-bold text-amber-300 tabular-nums">
                  {analysis.totalSiege.toLocaleString('ru-RU')}
                  {analysis.unknownDpmCount > 0 ? '+' : ''}
                </div>
              </div>
            </div>

            <ul className="space-y-2">
              {analysis.insights.map((ins, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                    ins.level === 'bad'
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-100'
                      : ins.level === 'warn'
                        ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                        : 'border-emerald-500/25 bg-emerald-500/5 text-emerald-100'
                  }`}
                >
                  {ins.level === 'ok' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertTriangle
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        ins.level === 'bad' ? 'text-rose-400' : 'text-amber-400'
                      }`}
                    />
                  )}
                  <span>{ins.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
