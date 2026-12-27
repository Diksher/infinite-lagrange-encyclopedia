import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SHIPS } from '@/data';
import { CLASS_BY_SLUG, CLASS_META } from '@/lib/site';
import type { ShipClass } from '@/lib/schema';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCatalogClient } from '@/components/ShipCatalogClient';
import { toCatalogShip } from '@/lib/ship-projections';

export function generateStaticParams() {
  return Object.values(CLASS_META).map((c) => ({ classSlug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}): Promise<Metadata> {
  const { classSlug } = await params;
  const shipClass = CLASS_BY_SLUG[classSlug];
  if (!shipClass) return {};
  const meta = CLASS_META[shipClass];
  return {
    title: `${meta.pluralRu} Infinite Lagrange — характеристики и сравнение`,
    description: `${meta.pluralRu} (${meta.labelEn}) в Infinite Lagrange: базовое уклонение ${meta.evasionDefault}, ОК, HP, роли и статусы проверки.`,
    alternates: { canonical: `/ships/class/${meta.slug}/` },
  };
}

export default async function ShipClassPage({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}) {
  const { classSlug } = await params;
  const shipClass = CLASS_BY_SLUG[classSlug] as ShipClass | undefined;
  if (!shipClass) notFound();
  const meta = CLASS_META[shipClass];
  const classShips = SHIPS.filter((s) => s.shipClass === shipClass).map(toCatalogShip);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Корабли', href: '/ships/' },
          { label: meta.pluralRu },
        ]}
      />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{meta.pluralRu}</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            Класс: {meta.labelEn}. Типовое уклонение класса: <span className="font-mono text-sky-300">{meta.evasionDefault}</span>.
          </p>
        </div>
        <Link
          href="/ships/"
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:border-sky-400/50"
        >
          ← Все классы
        </Link>
      </div>
      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка...</div>}>
        <ShipCatalogClient ships={classShips} initialClass={shipClass} />
      </Suspense>
    </div>
  );
}
