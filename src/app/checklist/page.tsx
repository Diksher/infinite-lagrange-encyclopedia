import type { Metadata } from 'next';
import { CHECKLIST_PHASES } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ChecklistClient } from '@/components/ChecklistClient';

export const metadata: Metadata = {
  title: 'Чек-лист новичка Infinite Lagrange — первые этапы сезона',
  description:
    'Интерактивный чек-лист старта в Infinite Lagrange: развитие базы, шахтёры, первые боевые флоты и выход в середину сезона.',
  alternates: { canonical: '/checklist/' },
};

export default function ChecklistPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Чек-лист новичка' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Чек-лист новичка</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Отметки сохраняются локально в вашем браузере.
        </p>
      </div>
      <ChecklistClient phases={CHECKLIST_PHASES} />
    </div>
  );
}
