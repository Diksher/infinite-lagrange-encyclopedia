import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TpCalcClient } from '@/components/TpCalcClient';

export const metadata: Metadata = {
  title: 'Калькулятор брони и TP (техноочков) Infinite Lagrange',
  description:
    'Расчёт снижения физического урона по броне и оценка порога вложений техноочков (TP) для линейных крейсеров и прокачки Apex.',
  alternates: { canonical: '/tools/tp-calc/' },
};

export default function TpCalcPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Калькулятор TP и брони' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Калькулятор брони и TP</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Проверьте реальный урон оружия по разной броне и оцените готовность ваших линейных крейсеров по техноочкам.
        </p>
      </div>
      <TpCalcClient />
    </div>
  );
}
