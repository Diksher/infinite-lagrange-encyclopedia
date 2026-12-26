import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { GlossaryCategory, Locale } from '../types';
import { GLOSSARY_TERMS } from '../data/glossary';
import { UI_TEXT, t } from '../data/i18n';

interface GlossaryViewProps {
  locale: Locale;
  highlightTermId?: string | null;
}

const CATEGORIES: ('all' | GlossaryCategory)[] = [
  'all',
  'mechanics',
  'combat',
  'economy',
  'ships',
  'seasons',
];

export function GlossaryView({ locale, highlightTermId }: GlossaryViewProps) {
  const [category, setCategory] = useState<'all' | GlossaryCategory>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!highlightTermId) return;
    setCategory('all');
    setSearch('');
    setTimeout(() => {
      const el = document.getElementById(`term-${highlightTermId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }, [highlightTermId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.ru.toLowerCase().includes(q) ||
        item.term.en.toLowerCase().includes(q) ||
        item.shortDef.ru.toLowerCase().includes(q) ||
        item.shortDef.en.toLowerCase().includes(q) ||
        item.fullDef.ru.toLowerCase().includes(q) ||
        item.fullDef.en.toLowerCase().includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [category, search]);

  return (
    <div className="animate-hud-in space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          {t(UI_TEXT.glossary.title, locale)}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">{t(UI_TEXT.glossary.subtitle, locale)}</p>
      </div>

      <div className="hud-card space-y-3 rounded-lg p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t(UI_TEXT.glossary.searchPlaceholder, locale)}
            className="w-full rounded-md border border-sky-200/15 bg-slate-950/70 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400/50"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded border px-2.5 py-1 text-xs font-medium transition ${
                category === cat
                  ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                  : 'border-sky-200/10 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'all'
                ? t(UI_TEXT.glossary.allCategories, locale)
                : t(UI_TEXT.glossary.categories[cat], locale)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="hud-card rounded-lg py-12 text-center text-sm text-slate-400">
          {t(UI_TEXT.glossary.empty, locale)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const highlighted = highlightTermId === item.id;
            return (
              <div
                key={item.id}
                id={`term-${item.id}`}
                className={`hud-card rounded-xl p-5 transition ${
                  highlighted ? 'border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.2)]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                    {item.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {t(UI_TEXT.glossary.categories[item.category], locale)}
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-semibold text-white">
                  {t(item.term, locale)}
                </h2>
                <p className="mt-1 text-xs font-medium text-sky-300/90">
                  {t(item.shortDef, locale)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {t(item.fullDef, locale)}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
