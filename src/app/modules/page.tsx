import type { Metadata } from 'next';
import Link from 'next/link';
import { MODULES, getShipBySlug } from '@/data';
import { MODULE_CATEGORY_LABELS } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';

export const metadata: Metadata = {
  title: 'Каталог модулей и ядерных частей (Core Parts) Infinite Lagrange',
  description:
    'Верифицированные модули суперкапиталов (ST59, Spear of Uranus, Solar Whale, Eternal Storm) и Core Parts (обновление 02.01.2025) с источниками и статусами проверки.',
  alternates: { canonical: '/modules/' },
};

export default function ModulesPage() {
  const categories = Object.keys(MODULE_CATEGORY_LABELS) as Array<keyof typeof MODULE_CATEGORY_LABELS>;

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Модули' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Каталог модулей и Core Parts</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {MODULES.length} проверенных модулей суперкапиталов и ядерных частей экипировки с разбивкой по категориям и указанием совместимых кораблей.
        </p>
      </div>

      <div className="space-y-8">
        {categories.map((cat) => {
          const items = MODULES.filter((m) => m.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat} className="space-y-3">
              <h2 className="border-b border-slate-800 pb-2 text-lg font-bold text-sky-300">
                {MODULE_CATEGORY_LABELS[cat]} <span className="font-mono text-sm font-normal tabular-nums text-slate-500">({items.length})</span>
              </h2>
              <div className={`grid gap-4 ${items.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
                {items.map((m) => (
                  <article key={m.slug} id={m.slug} className="portal-card relative flex flex-col justify-between overflow-hidden rounded-xl p-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400/70 via-cyan-300/35 to-transparent"
                    />
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-slate-400">{m.roleHint}</span>
                        <StatusBadge status={m.meta.status} compact />
                      </div>
                      <h3 className="text-base font-bold text-white">{m.nameRu}</h3>
                      <div className="font-mono text-xs text-slate-400">{m.nameEn}</div>
                      <p className="text-xs font-medium text-sky-200">{m.effectSummary}</p>
                      <p className="text-xs leading-relaxed text-slate-400">{m.details}</p>
                    </div>
                    {m.compatibleShips.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/70 pt-3">
                        {m.compatibleShips.map((slug) => {
                          const ship = getShipBySlug(slug);
                          return ship ? (
                            <Link
                              key={slug}
                              href={`/ships/${slug}/`}
                              className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] text-sky-300 hover:border-sky-400/50"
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
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
