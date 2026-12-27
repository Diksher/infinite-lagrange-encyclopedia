import type { Metadata } from 'next';
import { SHIPS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CountersClient } from '@/components/CountersClient';
import { toCounterShip } from '@/lib/ship-projections';

const counterShips = SHIPS.map(toCounterShip);

export const metadata: Metadata = {
  title: 'Поиск контрмер Infinite Lagrange — чем контрить авиацию и BC',
  description:
    'Подберите контрмеры против ударной авиации, тяжёлых танков (ST59 / Spear of Uranus), осадных флотов и затяжного PvP.',
  alternates: { canonical: '/tools/counters/' },
};

export default function CountersPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Поиск контрмер' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Поиск контрмер</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Выберите угрозу противника — портал отберёт подходящие корабли из верифицированной базы.
        </p>
      </div>
      <CountersClient ships={counterShips} />
    </div>
  );
}
