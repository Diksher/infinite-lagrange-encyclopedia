'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { GlobalSearchModal } from './GlobalSearchModal';

const NAV_LINKS = [
  { href: '/ships/', label: 'Корабли' },
  { href: '/checklist/', label: 'Чек-лист' },
  { href: '/guides/', label: 'Гайды' },
  { href: '/fleet/', label: 'Флот' },
  { href: '/tools/builder/', label: 'Конструктор', highlight: true },
  { href: '/tools/compare/', label: 'Сравнение' },
  { href: '/mechanics/', label: 'Механики' },
  { href: '/glossary/', label: 'Глоссарий' },
];

export function PortalHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070b11]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
              <polygon
                points="18,2 32,10 32,26 18,34 4,26 4,10"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.8"
              />
              <circle cx="18" cy="18" r="5" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="2" fill="#f59e0b" />
            </svg>
            <div className="leading-tight">
              <div className="font-mono text-sm font-bold tracking-wider text-white">
                LAGRANGE <span className="text-sky-400">BASE</span>
              </div>
              <div className="hidden text-[10px] text-slate-400 sm:block">
                Энциклопедия Infinite Lagrange
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основная навигация">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition xl:text-sm ${
                    active
                      ? 'bg-sky-500/20 text-sky-300'
                      : item.highlight
                        ? 'border border-sky-400/35 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 transition hover:border-sky-400/50 hover:text-white"
              aria-label="Открыть поиск по базе"
            >
              <Search className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden sm:inline">Поиск...</span>
              <kbd className="hidden rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 xl:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-200 lg:hidden"
              aria-label="Меню навигации"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {menuOpen && (
          <div className="border-t border-slate-800 bg-[#090f18] px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 hover:border-sky-400/40"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/modules/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Модули
              </Link>
              <Link
                href="/updates/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Обновления
              </Link>
              <Link
                href="/tools/counters/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Контрмеры
              </Link>
              <Link
                href="/tools/tp-calc/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Калькулятор TP
              </Link>
              <Link
                href="/factions/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Фракции
              </Link>
              <Link
                href="/blueprints/"
                onClick={() => setMenuOpen(false)}
                className="rounded-md border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
              >
                Чертежи и Apex
              </Link>
            </div>
          </div>
        )}
      </header>

      {searchOpen && <GlobalSearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
