import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import { PATCH_UPDATES, getMechanicBySlug, getShipBySlug } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Обновления и патчи Infinite Lagrange (2023–2026)',
  description:
    'Хронология ключевых обновлений Infinite Lagrange (Star Hunter) с 2023 по 2026 год и автоматический список страниц, требующих повторной проверки.',
  alternates: { canonical: '/updates/' },
};

export default function UpdatesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Обновления' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Обновления и патчи (2023–2026)</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Поскольку официальный англоязычный сайт новостей остановил ленту на 02.01.2025, обновления
          2025–2026 годов дополнительно сверяются с журналами версий App Store / APK / Wiki.
        </p>
      </div>

      <div className="space-y-4">
        {PATCH_UPDATES.map((u) => (
          <article key={u.id} id={u.slug} className="portal-card relative overflow-hidden rounded-xl p-6">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] ${
                u.tier === 1
                  ? 'bg-emerald-400/75'
                  : u.tier === 2
                    ? 'bg-sky-400/70'
                    : 'bg-slate-600/70'
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
                  {u.date}
                </span>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    u.tier === 1
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : u.tier === 2
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  Источник Ур.{u.tier}
                </span>
                {u.requiresRecheck && (
                  <span className="inline-flex items-center gap-1 rounded border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                    <AlertTriangle className="h-3 w-3" />
                    Требует сверки базы
                  </span>
                )}
              </div>
              {u.officialUrl && (
                <a
                  href={u.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-sky-400 hover:underline"
                >
                  Источник <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <h2 className="mt-3 text-lg font-bold text-white">{u.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{u.summary}</p>
            {u.balanceChanges && u.balanceChanges.length > 0 && (
              <div className="mt-3 rounded-lg border border-amber-400/30 bg-amber-500/10 p-3">
                <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Изменения баланса
                </div>
                <ul className="list-disc space-y-1 pl-5 text-xs text-amber-100">
                  {u.balanceChanges.map((bc, i) => (
                    <li key={i}>{bc}</li>
                  ))}
                </ul>
              </div>
            )}
            {u.changes.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-400">
                {u.changes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            )}

            {(u.affectedShipSlugs.length > 0 || u.affectedMechanicSlugs.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/70 pt-3 text-[11px]">
                <span className="mr-1 font-mono text-slate-500">Связанные страницы:</span>
                {u.affectedShipSlugs.map((slug) => {
                  const ship = getShipBySlug(slug);
                  return ship ? (
                    <Link
                      key={slug}
                      href={`/ships/${slug}/`}
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-sky-300 hover:border-sky-400/50"
                    >
                      {ship.nameRu}
                    </Link>
                  ) : (
                    <span
                      key={slug}
                      className="rounded border border-slate-800 bg-slate-950/50 px-2 py-0.5 text-slate-500"
                    >
                      {slug}
                    </span>
                  );
                })}
                {u.affectedMechanicSlugs.map((slug) => {
                  const mech = getMechanicBySlug(slug);
                  return mech ? (
                    <Link
                      key={slug}
                      href={`/mechanics/${slug}/`}
                      className="rounded border border-indigo-500/35 bg-indigo-500/10 px-2 py-0.5 text-indigo-200 hover:border-indigo-400/60"
                    >
                      {mech.title}
                    </Link>
                  ) : (
                    <span
                      key={slug}
                      className="rounded border border-slate-800 bg-slate-950/50 px-2 py-0.5 text-slate-500"
                    >
                      {slug}
                    </span>
                  );
                })}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
