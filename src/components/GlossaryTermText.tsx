'use client';

import { useMemo, useState } from 'react';
import type { GlossaryTerm } from '@/lib/schema';

export function GlossaryTermText({
  text,
  terms,
}: {
  text: string;
  terms: GlossaryTerm[];
}) {
  const [openTerm, setOpenTerm] = useState<GlossaryTerm | null>(null);

  const { regex, lookup } = useMemo(() => {
    const pairs: Array<{ key: string; term: GlossaryTerm }> = [];
    for (const t of terms) {
      const candidates = [t.term, t.termEn, ...(t.aliases || [])]
        .filter((x) => x && x.length >= 2 && x.length <= 24 && !/^\d+$/.test(x));
      // Add common short acronyms carefully
      for (const c of candidates) {
        pairs.push({ key: c, term: t });
      }
    }
    pairs.sort((a, b) => b.key.length - a.key.length);
    const map = new Map<string, GlossaryTerm>();
    const escaped: string[] = [];
    for (const p of pairs) {
      const low = p.key.toLowerCase();
      if (!map.has(low)) {
        map.set(low, p.term);
        escaped.push(p.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      }
    }
    if (escaped.length === 0) return { regex: null, lookup: map };
    return {
      regex: new RegExp(`(?<![A-Za-zА-Яа-яЁё0-9])(${escaped.slice(0, 60).join('|')})(?![A-Za-zА-Яа-яЁё0-9])`, 'g'),
      lookup: map,
    };
  }, [terms]);

  if (!regex) return <>{text}</>;

  const parts: Array<string | { key: string; term: GlossaryTerm }> = [];
  let lastIndex = 0;
  const seenInParagraph = new Set<string>();

  for (const m of text.matchAll(regex)) {
    const idx = m.index ?? 0;
    const matchText = m[0];
    const term = lookup.get(matchText.toLowerCase());
    if (!term || seenInParagraph.has(term.id)) continue;
    seenInParagraph.add(term.id);
    if (idx > lastIndex) parts.push(text.slice(lastIndex, idx));
    parts.push({ key: matchText, term });
    lastIndex = idx + matchText.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === 'string') return <span key={i}>{part}</span>;
        return (
          <button
            key={i}
            type="button"
            onClick={() => setOpenTerm(openTerm?.id === part.term.id ? null : part.term)}
            className="inline border-b border-dashed border-sky-400/70 text-sky-200 transition hover:text-sky-100"
            title={part.term.shortDef}
          >
            {part.key}
          </button>
        );
      })}
      {openTerm && (
        <span className="mt-2 block rounded-lg border border-sky-400/35 bg-sky-950/70 p-2.5 text-xs text-sky-100">
          <span className="flex items-center justify-between gap-2">
            <strong>
              {openTerm.term} <span className="font-mono text-[10px] text-sky-300">({openTerm.termEn})</span>
            </strong>
            <button
              type="button"
              onClick={() => setOpenTerm(null)}
              className="text-[11px] text-slate-400 hover:text-white"
            >
              закрыть
            </button>
          </span>
          <span className="mt-1 block text-slate-200">{openTerm.shortDef}</span>
        </span>
      )}
    </>
  );
}
