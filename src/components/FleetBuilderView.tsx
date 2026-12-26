import { AlertTriangle, Minus, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import type { Locale, ShipRow } from '../types';
import { SHIPS } from '../data/ships';
import { UI_TEXT, t } from '../data/i18n';

interface FleetBuilderViewProps {
  locale: Locale;
  fleet: Record<string, number>;
  cpCap: number;
  onChangeCap: (cap: number) => void;
  onUpdateQty: (shipId: string, delta: number) => void;
  onClear: () => void;
  onLoadStarter: () => void;
}

const CAP_PRESETS = [120, 180, 240, 300, 360, 400];

const ROW_META: { id: ShipRow; barColor: string; textColor: string }[] = [
  { id: 'front', barColor: 'bg-rose-400', textColor: 'text-rose-300' },
  { id: 'mid', barColor: 'bg-sky-400', textColor: 'text-sky-300' },
  { id: 'back', barColor: 'bg-amber-400', textColor: 'text-amber-300' },
  { id: 'utility', barColor: 'bg-emerald-400', textColor: 'text-emerald-300' },
];

export function FleetBuilderView({
  locale,
  fleet,
  cpCap,
  onChangeCap,
  onUpdateQty,
  onClear,
  onLoadStarter,
}: FleetBuilderViewProps) {
  const entries = Object.entries(fleet)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const ship = SHIPS.find((s) => s.id === id);
      return ship ? { ship, qty } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const capitalEntries = entries.filter(
    (e) => e.ship.shipClass !== 'fighter' && e.ship.shipClass !== 'corvette'
  );
  const aircraftEntries = entries.filter(
    (e) => e.ship.shipClass === 'fighter' || e.ship.shipClass === 'corvette'
  );
  const usedCp = capitalEntries.reduce((sum, e) => sum + e.ship.cp * e.qty, 0);
  const totalAircraft = aircraftEntries.reduce((sum, e) => sum + e.qty, 0);
  const totalShips = entries.reduce((sum, e) => sum + e.qty, 0);
  const totalHp = entries.reduce((sum, e) => sum + (e.ship.hp ?? 0) * e.qty, 0);
  const totalStorage = entries.reduce((sum, e) => sum + e.ship.storage * e.qty, 0);
  const remaining = cpCap - usedCp;
  const overCap = usedCp > cpCap;
  const fillPct = Math.min(100, Math.round((usedCp / cpCap) * 100));

  const rowCp: Record<ShipRow, number> = { front: 0, mid: 0, back: 0, utility: 0 };
  for (const e of capitalEntries) {
    rowCp[e.ship.row] += e.ship.cp * e.qty;
  }

  return (
    <div className="animate-hud-in space-y-6 pb-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {t(UI_TEXT.fleet.title, locale)}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">{t(UI_TEXT.fleet.subtitle, locale)}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onLoadStarter}
            className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-sky-500/10 px-3 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t(UI_TEXT.fleet.loadStarter, locale)}
          </button>
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-md border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-200 transition hover:bg-rose-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t(UI_TEXT.fleet.clearFleet, locale)}
          </button>
        </div>
      </div>

      {/* Telemetry cap panel */}
      <section className="hud-card hud-corners rounded-xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
              {t(UI_TEXT.fleet.capLabel, locale)}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CAP_PRESETS.map((cap) => (
                <button
                  key={cap}
                  onClick={() => onChangeCap(cap)}
                  className={`rounded border px-2.5 py-1 font-mono text-xs font-semibold transition ${
                    cpCap === cap
                      ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
                      : 'border-sky-200/10 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cap}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 font-mono sm:gap-6">
            <div>
              <div className="text-[11px] text-slate-400">{t(UI_TEXT.fleet.usedLabel, locale)}</div>
              <div
                className={`text-2xl font-bold ${overCap ? 'text-rose-400' : 'text-sky-300'}`}
              >
                {usedCp}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">
                {t(UI_TEXT.fleet.remainingLabel, locale)}
              </div>
              <div
                className={`text-2xl font-bold ${overCap ? 'text-rose-400' : 'text-emerald-300'}`}
              >
                {remaining}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">{t(UI_TEXT.fleet.totalShips, locale)}</div>
              <div className="text-2xl font-bold text-slate-100">
                {totalShips}
                {totalAircraft > 0 && (
                  <span className="ml-1.5 text-xs font-medium text-sky-300">
                    ({totalAircraft} {locale === 'ru' ? 'авиа' : 'air'})
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CP Progress bar */}
        <div className="mt-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
            <div
              className={`h-full transition-all duration-300 ${
                overCap ? 'bg-rose-500' : 'bg-gradient-to-r from-sky-500 to-amber-400'
              }`}
              style={{ width: `${fillPct}%` }}
            />
          </div>
          {overCap && (
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-rose-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t(UI_TEXT.fleet.overCapWarning, locale)} ({usedCp}/{cpCap})
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Available hulls list */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
            {t(UI_TEXT.fleet.availableShips, locale)}
          </h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SHIPS.map((ship) => {
              const qty = fleet[ship.id] ?? 0;
              return (
                <div
                  key={ship.id}
                  className="hud-card flex items-center justify-between gap-3 rounded-lg px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="font-bold text-sky-400">{ship.code}</span>
                      <span className="text-amber-300">
                        {ship.shipClass === 'fighter' || ship.shipClass === 'corvette'
                          ? locale === 'ru'
                            ? 'Ангар'
                            : 'Hangar'
                          : `${ship.cp} CP`}
                      </span>
                      <span className="text-slate-500">· {t(UI_TEXT.ships.rows[ship.row], locale)}</span>
                    </div>
                    <div className="truncate text-sm font-medium text-slate-100">
                      {t(ship.variant, locale)}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      onClick={() => onUpdateQty(ship.id, -1)}
                      disabled={qty === 0}
                      className="flex h-7 w-7 items-center justify-center rounded border border-sky-200/15 bg-slate-900 text-slate-300 transition hover:border-sky-400/40 hover:text-white disabled:opacity-30"
                      aria-label="Remove one"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono text-sm font-bold text-white">
                      {qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(ship.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded border border-sky-400/40 bg-sky-500/15 text-sky-200 transition hover:bg-sky-500/25"
                      aria-label="Add one"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active roster + telemetry breakdown */}
        <aside className="space-y-4">
          <div className="hud-card rounded-xl p-5">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              {t(UI_TEXT.fleet.rowDistribution, locale)}
            </h2>
            <div className="space-y-2.5">
              {ROW_META.map((row) => {
                const cp = rowCp[row.id];
                const pct = usedCp > 0 ? Math.round((cp / usedCp) * 100) : 0;
                return (
                  <div key={row.id}>
                    <div className="mb-1 flex justify-between font-mono text-xs">
                      <span className={row.textColor}>
                        {t(UI_TEXT.ships.rows[row.id], locale)}
                      </span>
                      <span className="text-slate-300">
                        {cp} CP ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                      <div
                        className={`h-full transition-all duration-300 ${row.barColor}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-sky-200/10 pt-4 font-mono">
              <div>
                <div className="text-[10px] uppercase text-slate-500">
                  {t(UI_TEXT.fleet.totalHp, locale)}
                </div>
                <div className="text-sm font-bold text-slate-100">
                  {totalHp > 0 ? totalHp.toLocaleString() : '—'}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase text-slate-500">
                  {t(UI_TEXT.fleet.totalStorage, locale)}
                </div>
                <div className="text-sm font-bold text-sky-300">
                  {totalStorage > 0 ? totalStorage.toLocaleString() : '—'}
                </div>
              </div>
            </div>
          </div>

          <div className="hud-card rounded-xl p-5">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              {t(UI_TEXT.fleet.activeRoster, locale)}
            </h2>
            {entries.length === 0 ? (
              <p className="py-4 text-xs leading-relaxed text-slate-400">
                {t(UI_TEXT.fleet.emptyFleet, locale)}
              </p>
            ) : (
              <ul className="space-y-2">
                {entries.map(({ ship, qty }) => (
                  <li
                    key={ship.id}
                    className="flex items-center justify-between gap-2 rounded border border-sky-200/10 bg-slate-950/60 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-sky-400">{qty}× </span>
                      <span className="font-medium text-slate-100">{ship.code}</span>{' '}
                      <span className="text-slate-400">{t(ship.variant, locale)}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-amber-300">
                        {ship.shipClass === 'fighter' || ship.shipClass === 'corvette'
                          ? locale === 'ru'
                            ? `${qty} ангар.`
                            : `${qty} air`
                          : `${ship.cp * qty} CP`}
                      </span>
                      <button
                        onClick={() => onUpdateQty(ship.id, -qty)}
                        className="text-slate-500 hover:text-rose-400"
                        aria-label="Remove stack"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
