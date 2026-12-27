import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES } from '@/data';
import { GUIDE_CATEGORY_LABELS, GUIDE_LEVEL_LABELS } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';

export const metadata: Metadata = {
  title: 'Гайды Infinite Lagrange — от новичка до PvP и осад',
  description:
    'Структурированные русскоязычные гайды по Infinite Lagrange: старт, экономика, F2P, дипломатия, Angulum, строительство флота и боевые механики.',
  alternates: { canonical: '/guides/' },
};

const LEVEL_ORDER: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };

export default function GuidesPage() {
  const sorted = [...GUIDES].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9),
  );

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Гайды' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Гайды и руководства</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {GUIDES.length} гайдов, отсортированных от базовых для новичков к продвинутым механикам.
          Внутри статей незнакомые термины можно нажать для мгновенной расшифровки.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sorted.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}/`}
            className="portal-card relative flex flex-col justify-between overflow-hidden rounded-xl p-5"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                g.level === 'beginner'
                  ? 'from-emerald-400/85 via-emerald-300/35'
                  : g.level === 'intermediate'
                    ? 'from-amber-400/85 via-amber-300/35'
                    : 'from-sky-400/85 via-cyan-300/35'
              } to-transparent`}
            />
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                    {GUIDE_CATEGORY_LABELS[g.category] ?? g.category}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                      g.level === 'beginner'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : g.level === 'intermediate'
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {GUIDE_LEVEL_LABELS[g.level] ?? g.level}
                  </span>
                </div>
                <StatusBadge status={g.meta.status} compact />
              </div>
              <h2 className="text-base font-bold text-white">{g.title}</h2>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">{g.summary}</p>
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[11px] tabular-nums text-slate-500">
              <span>~{g.readMinutes} мин</span>
              <span>{g.meta.lastVerifiedAt}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
