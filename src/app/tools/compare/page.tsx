import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SHIPS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCompareClient } from '@/components/ShipCompareClient';

export const metadata: Metadata = {
  title: 'Сравнение кораблей Infinite Lagrange (до 4 моделей рядом)',
  description:
    'Сравните до 4 кораблей Infinite Lagrange по CP, HP, броне, скорости, HP/CP и игровым ролям. Честные значения Н/Д и статусы достоверности.',
  alternates: { canonical: '/tools/compare/' },
};

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Сравнение кораблей' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Сравнение кораблей</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Сравнивайте до 4 моделей рядом — включая расчёт HP/CP и подсветку лучшего показателя в строке.
        </p>
      </div>
      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка...</div>}>
        <ShipCompareClient ships={SHIPS} />
      </Suspense>
    </div>
  );
}
