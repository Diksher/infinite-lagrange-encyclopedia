import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Plus,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import type { Locale, ShipCardData, ShipClass, ShipRow } from '../types';
import { SHIPS } from '../data/ships';
import { UI_TEXT, t } from '../data/i18n';

interface ShipsViewProps {
  locale: Locale;
  initialShipId?: string | null;
  onAddToFleet: (shipId: string) => void;
}

const RATING_STYLE = {
  S: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
  A: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
  B: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
  C: 'border-slate-600 bg-slate-800 text-slate-300',
};

const ROW_BADGE = {
  front: 'text-rose-300 border-rose-400/30 bg-rose-500/10',
  mid: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
  back: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
  utility: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
};

export function ShipsView({ locale, initialShipId, onAddToFleet }: ShipsViewProps) {
  const [classFilter, setClassFilter] = useState<'all' | ShipClass>('all');
  const [rowFilter, setRowFilter] = useState<'all' | ShipRow>('all');
  const [starterOnly, setStarterOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedShip, setSelectedShip] = useState<ShipCardData | null>(null);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  useEffect(() => {
    if (initialShipId) {
      const found = SHIPS.find((s) => s.id === initialShipId);
      if (found) setSelectedShip(found);
    }
  }, [initialShipId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHIPS.filter((ship) => {
      if (classFilter !== 'all' && ship.shipClass !== classFilter) return false;
      if (rowFilter !== 'all' && ship.row !== rowFilter) return false;
      if (starterOnly && !ship.starterGuaranteed) return false;
      if (q) {
        return (
          ship.code.toLowerCase().includes(q) ||
          ship.name.ru.toLowerCase().includes(q) ||
          ship.name.en.toLowerCase().includes(q) ||
          ship.role.ru.toLowerCase().includes(q) ||
          ship.role.en.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [classFilter, rowFilter, starterOnly, search]);

  const handleAdd = (shipId: string) => {
    onAddToFleet(shipId);
    setJustAdded(shipId);
    setTimeout(() => setJustAdded((curr) => (curr === shipId ? null : curr)), 1200);
  };

  return (
    <div className="animate-hud-in space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          {t(UI_TEXT.ships.title, locale)}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">{t(UI_TEXT.ships.subtitle, locale)}</p>
      </div>

      {/* Filters bar */}
      <div className="hud-card space-y-3 rounded-lg p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t(UI_TEXT.ships.searchShip, locale)}
              className="w-full rounded-md border border-sky-200/15 bg-slate-950/70 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400/50"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={starterOnly}
              onChange={(e) => setStarterOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-sky-400"
            />
            {t(UI_TEXT.ships.filterF2P, locale)}
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            {t(UI_TEXT.ships.filterClass, locale)}:
          </span>
          {(['all', 'utility', 'frigate', 'destroyer', 'cruiser', 'battlecruiser', 'carrier'] as const).map(
            (cls) => (
              <button
                key={cls}
                onClick={() => setClassFilter(cls)}
                className={`rounded border px-2.5 py-1 text-xs transition ${
                  classFilter === cls
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                    : 'border-sky-200/10 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cls === 'all' ? t(UI_TEXT.ships.all, locale) : t(UI_TEXT.ships.classes[cls], locale)}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            {t(UI_TEXT.ships.filterRow, locale)}:
          </span>
          {(['all', 'front', 'mid', 'back', 'utility'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRowFilter(r)}
              className={`rounded border px-2.5 py-1 text-xs transition ${
                rowFilter === r
                  ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                  : 'border-sky-200/10 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {r === 'all' ? t(UI_TEXT.ships.all, locale) : t(UI_TEXT.ships.rows[r], locale)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="hud-card rounded-lg py-12 text-center text-sm text-slate-400">
          {t(UI_TEXT.ships.emptyShips, locale)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ship) => {
            const added = justAdded === ship.id;
            return (
              <div
                key={ship.id}
                className="hud-card flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-sky-400">
                          {ship.code}
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${ROW_BADGE[ship.row]}`}
                        >
                          {t(UI_TEXT.ships.rows[ship.row], locale)}
                        </span>
                      </div>
                      <h2 className="mt-1 text-base font-semibold text-white">
                        {t(ship.variant, locale)}
                      </h2>
                    </div>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-xs font-bold ${RATING_STYLE[ship.f2pRating]}`}
                      title="Starter / F2P Rating"
                    >
                      {ship.f2pRating}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-slate-300">
                    {t(ship.role, locale)}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {t(ship.verdict, locale)}
                  </p>

                  {/* Stats grid */}
                  <div className="mt-4 grid grid-cols-3 gap-2 rounded-md border border-sky-200/10 bg-slate-950/60 p-2.5 text-center font-mono">
                    <div>
                      <div className="text-[10px] text-slate-500">CP</div>
                      <div className="text-sm font-semibold text-amber-300">{ship.cp}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">
                        {locale === 'ru' ? 'БРН' : 'ARM'}
                      </div>
                      <div className="text-sm font-semibold text-slate-200">
                        {ship.armor !== null ? ship.armor : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500">
                        {locale === 'ru' ? 'ТРЮМ' : 'CARGO'}
                      </div>
                      <div className="text-sm font-semibold text-sky-300">
                        {ship.storage > 0 ? `${Math.round(ship.storage / 100) / 10}k` : '—'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-sky-200/10 pt-3">
                  <button
                    onClick={() => setSelectedShip(ship)}
                    className="flex-1 rounded-md border border-sky-200/15 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:text-white"
                  >
                    {t(UI_TEXT.ships.details, locale)}
                  </button>
                  <button
                    onClick={() => handleAdd(ship.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition ${
                      added
                        ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                        : 'border-sky-400/40 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25'
                    }`}
                  >
                    {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    {t(UI_TEXT.ships.addToFleet, locale)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detailed Ship Modal */}
      {selectedShip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedShip(null)}
        >
          <div
            className="hud-corners animate-hud-in max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-sky-400/35 bg-[#0d141e] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-bold text-sky-400">{selectedShip.code}</span>
                  <span className="rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-slate-300">
                    {t(UI_TEXT.ships.classes[selectedShip.shipClass], locale)}
                  </span>
                  <span
                    className={`rounded border px-2 py-0.5 ${ROW_BADGE[selectedShip.row]}`}
                  >
                    {t(UI_TEXT.ships.rows[selectedShip.row], locale)}
                  </span>
                  {selectedShip.starterGuaranteed && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      <Sparkles className="h-3 w-3" />
                      {t(UI_TEXT.ships.guaranteedBadge, locale)}
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  {t(selectedShip.name, locale)}
                </h2>
                <p className="mt-1 text-xs text-slate-400">{t(selectedShip.source, locale)}</p>
              </div>
              <button
                onClick={() => setSelectedShip(null)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {t(selectedShip.verdict, locale)}
            </p>

            {/* Full stats */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: t(UI_TEXT.ships.stats.cp, locale), value: `${selectedShip.cp}` },
                {
                  label: t(UI_TEXT.ships.stats.hp, locale),
                  value: selectedShip.hp ? selectedShip.hp.toLocaleString() : '—',
                },
                {
                  label: t(UI_TEXT.ships.stats.armor, locale),
                  value: selectedShip.armor !== null ? `${selectedShip.armor}` : '—',
                },
                {
                  label: t(UI_TEXT.ships.stats.shield, locale),
                  value: `${selectedShip.energyShield}%`,
                },
                {
                  label: t(UI_TEXT.ships.stats.storage, locale),
                  value: selectedShip.storage ? selectedShip.storage.toLocaleString() : '—',
                },
                {
                  label: t(UI_TEXT.ships.stats.speed, locale),
                  value:
                    selectedShip.cruise && selectedShip.warp
                      ? `${selectedShip.cruise} / ${selectedShip.warp}`
                      : '—',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-md border border-sky-200/10 bg-slate-950/70 p-2.5 text-center"
                >
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-slate-100">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-sky-400/20 bg-sky-500/5 p-4">
              <div className="mb-2 font-mono text-xs uppercase tracking-wider text-sky-300">
                {t(UI_TEXT.ships.tpTitle, locale)}
              </div>
              <ul className="space-y-1 text-sm text-slate-300">
                {selectedShip.tpPriority.map((item, idx) => (
                  <li key={idx}>{t(item, locale)}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/5 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  {t(UI_TEXT.ships.pros, locale)}
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-300">
                  {selectedShip.pros.map((item, idx) => (
                    <li key={idx}>{t(item, locale)}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-rose-400/20 bg-rose-500/5 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-rose-300">
                  {t(UI_TEXT.ships.cons, locale)}
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-300">
                  {selectedShip.cons.map((item, idx) => (
                    <li key={idx}>{t(item, locale)}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => handleAdd(selectedShip.id)}
                className="inline-flex items-center gap-2 rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Shield className="h-4 w-4" />
                {t(UI_TEXT.ships.addToFleet, locale)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
