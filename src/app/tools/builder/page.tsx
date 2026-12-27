import { Suspense } from 'react';
import type { Metadata } from 'next';
import { FLEET_BUILDS, SHIPS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FleetBuilderClient } from '@/components/FleetBuilderClient';
import { toBuilderShip } from '@/lib/ship-projections';

const builderShips = SHIPS.map(toBuilderShip);

export const metadata: Metadata = {
  title: 'Конструктор флота Infinite Lagrange (ОК, ряды, анализ эффективности)',
  description:
    'Русскоязычный онлайн-конструктор флота Infinite Lagrange: расчёт ОК с учётом ребаланса 25.06.2024, оценка ПВО/урона/живучести, готовые шаблоны и объяснение сильных и слабых сторон.',
  alternates: { canonical: '/tools/builder/' },
};

export default function FleetBuilderPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Конструктор флота' },
        ]}
      />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Конструктор флота</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Соберите состав под лимит 300/400 ОК, проверьте распределение по рядам, ПВО и выживаемость.
          Калькулятор честно предупреждает о кораблях без официальных ОК и с открытыми расхождениями источников.
        </p>
      </div>
      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка конструктора...</div>}>
        <FleetBuilderClient ships={builderShips} presets={FLEET_BUILDS} />
      </Suspense>
    </div>
  );
}
