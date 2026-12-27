import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Wrench } from 'lucide-react';
import { FLEET_BUILDS, SHIPS } from '@/data';
import { FLEET_CATEGORY_LABELS } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';

export const metadata: Metadata = {
  title: 'Готовые сборки флота и тактика Infinite Lagrange',
  description:
    'Актуальные составы флотов под PvP, PvE, осаду и ПВО в Infinite Lagrange с переходом в интерактивный конструктор флота в 1 клик.',
  alternates: { canonical: '/fleet/' },
};

export default function FleetPage() {
  const shipById = new Map(SHIPS.map((s) => [s.id, s]));
  const shipBySlug = new Map(SHIPS.map((s) => [s.slug, s]));

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Флот и тактика' }]} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Готовые сборки флота</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            Проверенные шаблоны флотов с объяснением роли каждого корабля и актуальными лимитами ОК. Любую сборку можно сразу открыть в конструкторе и адаптировать под свой ангар.
          </p>
        </div>
        <Link
          href="/tools/builder/"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          <Wrench className="h-4 w-4" />
          Создать свой флот
        </Link>
      </div>

      <div className="space-y-6">
        {FLEET_BUILDS.map((b) => {
          const totalCp = b.entries.reduce((acc, sl) => {
            const ship = shipById.get(sl.shipId) ?? shipBySlug.get(sl.shipId);
            return acc + (ship?.cp ?? 0) * sl.qty;
          }, 0);
          const hasUnknownCp =
            Boolean(b.pendingShips?.length) ||
            b.entries.some((sl) => {
              const ship = shipById.get(sl.shipId) ?? shipBySlug.get(sl.shipId);
              return !ship || ship.cp === null;
            });

          return (
            <article key={b.id} id={b.id} className="portal-card relative overflow-hidden rounded-2xl p-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/80 via-cyan-300/40 to-transparent"
              />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] uppercase text-sky-300">
                      {FLEET_CATEGORY_LABELS[b.category] ?? b.category}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                      {totalCp}
                      {hasUnknownCp ? '+' : ''} / {b.cpCap} ОК
                    </span>
                    <StatusBadge status={b.meta.status} compact />
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-white">{b.title}</h2>
                  <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300">{b.summary}</p>
                </div>
                <Link
                  href={`/tools/builder/?preset=${b.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500 hover:text-slate-950"
                >
                  Открыть в конструкторе <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <p className="mt-3 text-xs text-slate-400">
                <strong className="text-slate-200">Тактика:</strong> {b.tactic}
              </p>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {b.entries.map((sl) => {
                  const ship = shipById.get(sl.shipId) ?? shipBySlug.get(sl.shipId);
                  if (!ship) {
                    return (
                      <div
                        key={sl.shipId}
                        className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-2.5 text-xs text-amber-200"
                      >
                        {sl.qty}× {sl.shipId} (нет в каталоге)
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={sl.shipId}
                      href={`/ships/${ship.slug}/`}
                      className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 hover:border-sky-400/40"
                    >
                      {ship.imageUrl && (
                        <img
                          src={ship.imageUrl}
                          alt=""
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-10 w-16 shrink-0 rounded border border-slate-800 bg-[#060a10] object-contain"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-semibold text-white">
                            {sl.qty}× {ship.nameRu}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-amber-300">
                            {ship.cp !== null ? `${ship.cp * sl.qty} ОК` : 'Н/Д'}
                          </span>
                        </div>
                        {sl.roleNote && <div className="mt-0.5 truncate text-[11px] text-slate-400">{sl.roleNote}</div>}
                      </div>
                    </Link>
                  );
                })}
                {b.pendingShips?.map((ps) => (
                  <div
                    key={ps.label}
                    className="rounded-lg border border-dashed border-amber-400/35 bg-amber-500/5 p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-amber-200">
                        {ps.qty}× {ps.label}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] tabular-nums text-amber-300">Н/Д</span>
                    </div>
                    {ps.roleNote && <div className="mt-0.5 text-[11px] text-slate-400">{ps.roleNote}</div>}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
