import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SHIPS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCompareClient } from '@/components/ShipCompareClient';
import { toCompareShip } from '@/lib/ship-projections';

const compareShips = SHIPS.map(toCompareShip);

export const metadata: Metadata = {
  title: 'Сравнение кораблей Infinite Lagrange (до 4 моделей рядом)',
  description:
    'Сравните до 4 кораблей Infinite Lagrange по ОК, HP, броне, скорости, HP/ОК и игровым ролям. Честные значения Н/Д и статусы достоверности.',
  alternates: { canonical: '/tools/compare/' },
};

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Сравнение кораблей' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Сравнение кораблей</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Сравнивайте до 4 моделей рядом — включая расчёт HP/ОК и подсветку лучшего показателя в строке.
        </p>
      </div>
      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка...</div>}>
        <ShipCompareClient ships={compareShips} />
      </Suspense>
    </div>
  );
}
