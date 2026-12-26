'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { filterSearchDocs, loadSearchDocs, type SearchDoc } from '@/lib/search-query';

const TYPE_FILTERS: Array<{ id: SearchDoc['type'] | 'all'; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'ship', label: 'Корабли' },
  { id: 'mechanic', label: 'Механики' },
  { id: 'module', label: 'Модули' },
  { id: 'guide', label: 'Гайды' },
  { id: 'build', label: 'Сборки' },
  { id: 'faction', label: 'Фракции' },
  { id: 'update', label: 'Патчи' },
  { id: 'glossary', label: 'Термины' },
];

export function SearchPageClient() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<SearchDoc['type'] | 'all'>('all');
  const [docs, setDocs] = useState<SearchDoc[]>([]);

  useEffect(() => {
    void loadSearchDocs().then(setDocs);
  }, []);

  const allResults = useMemo(() => filterSearchDocs(docs, query, 80), [docs, query]);
  const counts = useMemo(() => {
    const map: Partial<Record<SearchDoc['type'], number>> = {};
    for (const r of allResults) map[r.type] = (map[r.type] ?? 0) + 1;
    return map;
  }, [allResults]);
  const results = useMemo(
    () => (typeFilter === 'all' ? allResults : allResults.filter((r) => r.type === typeFilter)).slice(0, 40),
    [allResults, typeFilter],
  );

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Введите название корабля, модуля, механики, патча или аббревиатуру..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400"
        />
      </div>

      {query.trim() && allResults.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {TYPE_FILTERS.map((f) => {
            const count = f.id === 'all' ? allResults.length : counts[f.id] ?? 0;
            if (f.id !== 'all' && count === 0) return null;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setTypeFilter(f.id)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition ${
                  typeFilter === f.id
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-400/40'
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
      )}

      {!query.trim() ? (
        <p className="text-xs text-slate-400">
          Поддерживается поиск на русском и английском, синонимы (например,{' '}
          <span className="text-sky-300">БК, ПВО, варп, таурус, apex, флагман, суббаза</span>) и терпимость к опечаткам.
        </p>
      ) : results.length === 0 ? (
        <div className="portal-card rounded-xl p-8 text-center text-sm text-slate-400">
          По запросу «{query}» ничего не найдено.
        </div>
      ) : (
        <ul className="space-y-2">
          {results.map((doc) => (
            <li key={doc.id}>
              <Link
                href={doc.href}
                className="portal-card flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                      {doc.typeLabel}
                    </span>
                    <span className="text-sm font-semibold text-white">{doc.title}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{doc.subtitle}</p>
                </div>
                {doc.badge && (
                  <span className="rounded border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                    {doc.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
