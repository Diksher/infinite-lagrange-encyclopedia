import type { Metadata } from 'next';
import Link from 'next/link';
import { FACTIONS, getShipBySlug } from '@/data';
import { getFactionTheme } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';

export const metadata: Metadata = {
  title: 'Фракции и корпорации Infinite Lagrange',
  description:
    'Обзор 6 ключевых корпораций и фракций Infinite Lagrange: Dawn Accord, Jupiter Industries, NOMA Shipping, Antonios Consortium, Hayreddin Clan и Sacrum Chu.',
  alternates: { canonical: '/factions/' },
};

export default function FactionsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Фракции' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Фракции и компании</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Специализация, сильные стороны и знаковые корабли основных корпораций Лагранжа.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {FACTIONS.map((f) => {
          const theme = getFactionTheme(f.id);
          return (
            <article
              key={f.id}
              id={f.slug}
              className="portal-card relative flex flex-col justify-between overflow-hidden rounded-xl p-6"
              style={{
                backgroundImage: `radial-gradient(ellipse 60% 55% at 92% 10%, ${theme.glow}, transparent 70%)`,
              }}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.bar} to-transparent`}
              />
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${theme.dot}`} />
                    <span>{f.nameEn}</span>
                  </span>
                  <StatusBadge status={f.meta.status} compact />
                </div>
                <h2 className="text-xl font-bold text-white">{f.nameRu}</h2>
                <p className="text-xs leading-relaxed text-slate-300">{f.description}</p>
                <div className="rounded-lg border border-slate-800 bg-slate-950/65 p-3 text-xs text-slate-300">
                  <strong className="text-sky-300">Специализация:</strong> {f.focus}
                </div>
              </div>
              {f.notableShips.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/70 pt-3">
                  {f.notableShips.map((slug) => {
                    const ship = getShipBySlug(slug);
                    return ship ? (
                      <Link
                        key={slug}
                        href={`/ships/${slug}/`}
                        className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] text-sky-300 transition hover:border-sky-400/50 hover:text-sky-200"
                      >
                        {ship.nameRu}
                      </Link>
                    ) : (
                      <span
                        key={slug}
                        className="rounded border border-slate-800 bg-slate-950/50 px-2 py-0.5 text-[11px] text-slate-500"
                      >
                        {slug}
                      </span>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
