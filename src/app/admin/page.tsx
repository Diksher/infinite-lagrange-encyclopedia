import type { Metadata } from 'next';
import { PATCH_UPDATES, SHIPS } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AdminClient } from '@/components/AdminClient';

export const metadata: Metadata = {
  title: 'Панель аудита данных и CSV/JSON экспорт',
  alternates: { canonical: '/admin/' },
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Панель аудита' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Панель аудита данных (CMS / Draft)</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Служебный раздел (закрыт от индексации <span className="font-mono">noindex, nofollow</span>).
          Позволяет выгружать CSV/JSON, видеть очередь проверок после патчей и валидировать черновики перед коммитом.
        </p>
      </div>
      <AdminClient ships={SHIPS} updates={PATCH_UPDATES} />
    </div>
  );
}
