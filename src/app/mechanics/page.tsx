import type { Metadata } from 'next';
import Link from 'next/link';
import { MECHANICS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';

export const metadata: Metadata = {
  title: 'Игровые механики Infinite Lagrange — броня, варп, 3D-пространство, Apex',
  description:
    'Актуальный справочник механик Infinite Lagrange: формула брони, средний варп (05.12.2023), 3D-высоты (05.11.2024), ангары, добывающие платформы и сезонные соглашения.',
  alternates: { canonical: '/mechanics/' },
};

export default function MechanicsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Игровые механики' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Игровые механики</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {MECHANICS.length} разборов базовых и новых систем игры с учётом обновлений 2023–2026 годов и ссылками на источники.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {MECHANICS.map((m) => (
          <Link
            key={m.slug}
            href={`/mechanics/${m.slug}/`}
            className="portal-card relative flex flex-col justify-between overflow-hidden rounded-xl p-5"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                m.meta.status === 'official'
                  ? 'from-emerald-400/80 via-emerald-300/35'
                  : 'from-sky-400/75 via-cyan-300/30'
              } to-transparent`}
            />
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase text-sky-300">
                  {m.group}
                </span>
                <StatusBadge status={m.meta.status} compact />
              </div>
              <h2 className="text-base font-bold text-white">{m.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{m.summary}</p>
            </div>
            <div className="mt-4 font-mono text-[11px] text-slate-500">
              Обновлено: {m.meta.lastVerifiedAt}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
