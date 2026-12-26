import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SHIPS } from '@/data';
import { CLASS_META } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCatalogClient } from '@/components/ShipCatalogClient';

export const metadata: Metadata = {
  title: 'Каталог кораблей Infinite Lagrange (74 записи)',
  description:
    'Полный русскоязычный каталог кораблей Infinite Lagrange с реальными изображениями моделей: истребители, корветы, фрегаты, эсминцы, крейсеры, линейные крейсеры, линкор Warspite, авианосцы и вспомогательные суда.',
  alternates: { canonical: '/ships/' },
};

export default function ShipsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Корабли' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Каталог кораблей</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {SHIPS.length} уникальных кораблей и модификаций с актуальными изображениями моделей из
          Infinite Lagrange Wiki, статусами достоверности и CP после ребаланса 25.06.2024. Новичку
          удобнее всего нажать фильтр «Только стартовые».
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(CLASS_META).map(([key, meta]) => (
            <Link
              key={key}
              href={`/ships/class/${meta.slug}/`}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
            >
              {meta.pluralRu}
            </Link>
          ))}
        </div>
      </div>

      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка каталога...</div>}>
        <ShipCatalogClient ships={SHIPS} />
      </Suspense>
    </div>
  );
}
