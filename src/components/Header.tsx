import { useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  Compass,
  Menu,
  Rocket,
  Search,
  Shield,
  BookA,
  X,
} from 'lucide-react';
import type { Locale, NavTab } from '../types';
import { UI_TEXT, t } from '../data/i18n';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  onOpenSearch: () => void;
  fleetCount: number;
  checklistPct: number;
}

const NAV_ITEMS: { id: NavTab; icon: typeof Compass }[] = [
  { id: 'overview', icon: Compass },
  { id: 'guides', icon: BookOpen },
  { id: 'ships', icon: Rocket },
  { id: 'fleet', icon: Shield },
  { id: 'checklist', icon: CheckSquare },
  { id: 'glossary', icon: BookA },
];

export function Header({
  activeTab,
  onSelectTab,
  locale,
  onToggleLocale,
  onOpenSearch,
  fleetCount,
  checklistPct,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/10 bg-[#080c12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          onClick={() => handleNav('overview')}
          className="flex shrink-0 items-center gap-2.5 text-left transition-opacity hover:opacity-90"
        >
          <Logo className="h-8 w-8" />
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-mono text-sm font-bold tracking-wider text-slate-100">
              <span>LAGRANGE</span>
              <span className="text-sky-400">BASE</span>
            </div>
            <div className="hidden text-[10px] uppercase tracking-[0.14em] text-slate-400 sm:block">
              {t(UI_TEXT.brandSub, locale)}
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`relative flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 opacity-80" />
                <span>{t(UI_TEXT.nav[id], locale)}</span>
                {id === 'fleet' && fleetCount > 0 && (
                  <span className="ml-0.5 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                    {fleetCount}
                  </span>
                )}
                {id === 'checklist' && checklistPct > 0 && (
                  <span className="ml-0.5 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    {checklistPct}%
                  </span>
                )}
                {active && (
                  <span className="absolute inset-x-2 -bottom-[17px] h-[2px] bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-md border border-sky-200/15 bg-slate-900/80 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white sm:px-3"
            aria-label="Search"
          >
            <Search className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden md:inline">{t(UI_TEXT.searchPlaceholder, locale)}</span>
            <kbd className="hidden rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
              Ctrl K
            </kbd>
          </button>

          <div
            className="flex items-center rounded-md border border-sky-200/15 bg-slate-900/80 p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            {(['ru', 'en'] as const).map((code) => (
              <button
                key={code}
                onClick={() => onToggleLocale(code)}
                className={`rounded px-2 py-1 font-semibold uppercase transition-colors ${
                  locale === code
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md border border-sky-200/15 bg-slate-900/80 p-2 text-slate-300 hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-sky-200/10 bg-[#0b111a]/98 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => handleNav(id)}
                  className={`flex items-center justify-between rounded-md border px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
                      : 'border-sky-200/10 bg-slate-900/60 text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {t(UI_TEXT.nav[id], locale)}
                  </span>
                  {id === 'fleet' && fleetCount > 0 && (
                    <span className="font-mono text-xs text-amber-300">{fleetCount}</span>
                  )}
                  {id === 'checklist' && checklistPct > 0 && (
                    <span className="font-mono text-xs text-emerald-300">{checklistPct}%</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
