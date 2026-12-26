'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { searchPortal } from '@/lib/search';

export function SearchPageClient() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchPortal(query, 40), [query]);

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

      {!query.trim() ? (
        <p className="text-xs text-slate-400">
          Поддерживается поиск на русском и английском, синонимы (например, <span className="text-sky-300">БК, ПВО, варп, таурус, apex</span>) и терпимость к опечаткам.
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
