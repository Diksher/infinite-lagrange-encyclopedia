'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/', label: 'Главная', short: 'Домой' },
  { href: '/ships/', label: 'Корабли', short: 'Корабли' },
  { href: '/guides/', label: 'Обучение', short: 'Гайды' },
  { href: '/tools/builder/', label: 'Собрать флот', short: 'Флот' },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Быстрая навигация" className="mobile-bottom-nav md:hidden">
      {ITEMS.map((item) => {
        const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}
            className={active ? 'mobile-bottom-nav__item is-active' : 'mobile-bottom-nav__item'}>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
