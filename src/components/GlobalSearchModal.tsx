'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { filterSearchDocs, loadSearchDocs, type SearchDoc } from '@/lib/search-query';

const QUICK_CHIPS = ['Taurus', 'ST59', 'Callisto', 'Варп', 'ПВО', 'Angulum', 'Warspite', 'Конструктор'];

export function GlobalSearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    void loadSearchDocs().then(setDocs);
  }, []);

  const results = useMemo(() => filterSearchDocs(docs, query, 24), [docs, query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-sky-400/30 bg-[#0b121c] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-sky-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск корабля, модуля, механики, патча (RU / EN / опечатки)..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Закрыть поиск"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="space-y-3 p-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Популярные запросы
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setQuery(chip === 'Конструктор' ? 'ST59' : chip)}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              Ничего не найдено по «{query}». Попробуйте: <span className="text-sky-300">Taurus, БК, ПВО, броня, варп</span>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((doc) => (
                <li key={doc.id}>
                  <Link
                    href={doc.href}
                    onClick={onClose}
                    className="flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 transition hover:bg-slate-800/80"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                          {doc.typeLabel}
                        </span>
                        <span className="truncate text-sm font-medium text-white">{doc.title}</span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{doc.subtitle}</p>
                    </div>
                    {doc.badge && (
                      <span className="shrink-0 rounded border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                        {doc.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
