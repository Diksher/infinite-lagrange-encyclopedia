import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SearchPageClient } from '@/components/SearchPageClient';

export const metadata: Metadata = {
  title: 'Поиск по энциклопедии Infinite Lagrange',
  alternates: { canonical: '/search/' },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Поиск' }]} />
      <h1 className="text-2xl font-bold text-white sm:text-3xl">Поиск по базе знаний</h1>
      <SearchPageClient />
    </div>
  );
}
