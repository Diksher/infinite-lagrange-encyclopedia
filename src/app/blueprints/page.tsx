import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { SHIPS } from '@/data';
import { getFactionTheme } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { StatusBadge } from '@/components/StatusBadge';
import { ShipVisual } from '@/components/ShipVisual';

export const metadata: Metadata = {
  title: 'Чертежи, модификации и система Apex в Infinite Lagrange',
  description:
    'Как работают чертежи, варианты (A/B/C), техноочки (TP), перенос усилений и система уровней Apex (обновление 05.11.2024) в Infinite Lagrange.',
  alternates: { canonical: '/blueprints/' },
};

export default function BlueprintsPage() {
  const apexSpotlight = SHIPS.filter(
    (s) => ['battleship', 'battlecruiser', 'carrier', 'cruiser'].includes(s.shipClass) || s.f2pRating === 'S',
  ).slice(0, 12);

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Чертежи и модификации' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Чертежи, модификации и Apex</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Краткий гид по развитию чертежей, вариантам кораблей, порогам вложений техноочков (TP) и
          механике уровней Apex, добавленной в обновлении 05.11.2024.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: '1. Варианты чертежа (A / B / C)',
            body: 'Многие корабли имеют отдельные роли — например, базовый, штурмовой, ПВО или ремонтный. Каждый вариант использует общие постоянные TP корпуса.',
          },
          {
            title: '2. Техноочки (TP) и приоритеты',
            body: 'Не распыляйте TP на всё подряд. Для комфортного применения второго линейного крейсера сообщество рекомендует набрать 200+ TP на основном корпусе.',
          },
          {
            title: '3. Система уровней Apex',
            body: 'С 05.11.2024 введена прогрессия Path to Apex (конвертация лишних TP и дубликатов SP в Apex Proficiency). В марте 2025 обновлён интерфейс усилений.',
          },
        ].map((c) => (
          <div key={c.title} className="portal-card rounded-xl p-5">
            <h2 className="text-base font-bold text-white">{c.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{c.body}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/tools/tp-calc/"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          <Sparkles className="h-4 w-4" />
          Открыть калькулятор TP и брони
        </Link>
        <Link
          href="/mechanics/apex-levels/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
        >
          <Layers className="h-4 w-4 text-sky-400" />
          Подробно о механике Apex
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white">Приоритетные корпуса для развития чертежей</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {apexSpotlight.map((s) => {
            const theme = getFactionTheme(s.factionId);
            return (
              <Link
                key={s.slug}
                href={`/ships/${s.slug}/`}
                className="portal-card group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl p-4"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.bar} to-transparent`}
                />
                <div className="min-w-0">
                  <ShipVisual imageUrl={s.imageUrl} alt={s.nameRu} shipClass={s.shipClass} factionId={s.factionId} size="card" />
                  <div className="mt-2.5 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                        <span className="truncate text-sm font-semibold text-white group-hover:text-sky-300">{s.nameRu}</span>
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[11px] tabular-nums text-slate-400">
                        {s.nameEn} · ОК {s.cp ?? 'Н/Д'}
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                      {s.f2pRating}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-300">{s.role}</p>
                </div>
                <div className="mt-2.5 border-t border-slate-800/70 pt-2">
                  <StatusBadge status={s.meta.status} compact />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
