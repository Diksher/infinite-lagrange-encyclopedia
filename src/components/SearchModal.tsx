import { useEffect, useMemo, useRef, useState } from 'react';
import { BookA, BookOpen, CheckSquare, Rocket, Search, X } from 'lucide-react';
import type { Locale, NavTab } from '../types';
import { GUIDES } from '../data/guides';
import { SHIPS } from '../data/ships';
import { GLOSSARY_TERMS } from '../data/glossary';
import { CHECKLIST_PHASES } from '../data/checklist';
import { UI_TEXT, t } from '../data/i18n';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  onNavigate: (tab: NavTab, targetId?: string) => void;
}

export function SearchModal({ open, onClose, locale, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    const guides = GUIDES.filter((g) => {
      if (!q) return true;
      return (
        g.title.ru.toLowerCase().includes(q) ||
        g.title.en.toLowerCase().includes(q) ||
        g.summary.ru.toLowerCase().includes(q) ||
        g.summary.en.toLowerCase().includes(q) ||
        g.code.toLowerCase().includes(q) ||
        g.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }).slice(0, q ? 6 : 3);

    const ships = SHIPS.filter((s) => {
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.name.ru.toLowerCase().includes(q) ||
        s.name.en.toLowerCase().includes(q) ||
        s.role.ru.toLowerCase().includes(q) ||
        s.role.en.toLowerCase().includes(q)
      );
    }).slice(0, q ? 6 : 3);

    const terms = GLOSSARY_TERMS.filter((item) => {
      if (!q) return false;
      return (
        item.term.ru.toLowerCase().includes(q) ||
        item.term.en.toLowerCase().includes(q) ||
        item.shortDef.ru.toLowerCase().includes(q) ||
        item.shortDef.en.toLowerCase().includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
      );
    }).slice(0, 6);

    const tasks = CHECKLIST_PHASES.flatMap((phase) => phase.tasks)
      .filter((task) => {
        if (!q) return false;
        return (
          task.title.ru.toLowerCase().includes(q) ||
          task.title.en.toLowerCase().includes(q) ||
          task.detail.ru.toLowerCase().includes(q) ||
          task.detail.en.toLowerCase().includes(q)
        );
      })
      .slice(0, 5);

    return { guides, ships, terms, tasks };
  }, [q]);

  if (!open) return null;

  const hasAny =
    results.guides.length > 0 ||
    results.ships.length > 0 ||
    results.terms.length > 0 ||
    results.tasks.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="hud-corners w-full max-w-2xl overflow-hidden rounded-lg border border-sky-400/30 bg-[#0d141e] shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-sky-200/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-sky-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_TEXT.searchModalPlaceholder, locale)}
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-3">
          {!hasAny && (
            <div className="py-10 text-center text-sm text-slate-400">
              {t(UI_TEXT.searchEmpty, locale)}
            </div>
          )}

          {results.guides.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[11px] uppercase tracking-widest text-slate-500">
                {t(UI_TEXT.searchGroups.guides, locale)}
              </div>
              {results.guides.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    onNavigate('guides', g.id);
                    onClose();
                  }}
                  className="flex w-full items-start gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-sky-500/10"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-100">
                      <span className="font-mono text-xs text-sky-400">{g.code}</span>
                      <span className="truncate">{t(g.title, locale)}</span>
                    </div>
                    <div className="truncate text-xs text-slate-400">{t(g.summary, locale)}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.ships.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[11px] uppercase tracking-widest text-slate-500">
                {t(UI_TEXT.searchGroups.ships, locale)}
              </div>
              {results.ships.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    onNavigate('ships', s.id);
                    onClose();
                  }}
                  className="flex w-full items-start justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-sky-500/10"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <Rocket className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-slate-100">
                        {t(s.name, locale)}
                      </div>
                      <div className="truncate text-xs text-slate-400">{t(s.role, locale)}</div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-amber-300">
                    {s.cp} CP
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.terms.length > 0 && (
            <div className="mb-4">
              <div className="mb-1.5 px-2 font-mono text-[11px] uppercase tracking-widest text-slate-500">
                {t(UI_TEXT.searchGroups.glossary, locale)}
              </div>
              {results.terms.map((term) => (
                <button
                  key={term.id}
                  onClick={() => {
                    onNavigate('glossary', term.id);
                    onClose();
                  }}
                  className="flex w-full items-start gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-sky-500/10"
                >
                  <BookA className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-100">{t(term.term, locale)}</div>
                    <div className="truncate text-xs text-slate-400">{t(term.shortDef, locale)}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.tasks.length > 0 && (
            <div>
              <div className="mb-1.5 px-2 font-mono text-[11px] uppercase tracking-widest text-slate-500">
                {t(UI_TEXT.searchGroups.checklist, locale)}
              </div>
              {results.tasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => {
                    onNavigate('checklist', task.id);
                    onClose();
                  }}
                  className="flex w-full items-start gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-sky-500/10"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-slate-100">
                      {t(task.title, locale)}
                    </div>
                    <div className="truncate text-xs text-slate-400">{t(task.detail, locale)}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
