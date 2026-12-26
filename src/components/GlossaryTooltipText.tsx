import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '../types';
import { GLOSSARY_TERMS } from '../data/glossary';
import { t } from '../data/i18n';

interface GlossaryTooltipTextProps {
  text: string;
  locale: Locale;
  onOpenGlossaryTerm?: (termId: string) => void;
}

const TERM_MAP = new Map(GLOSSARY_TERMS.map((item) => [item.id, item]));

export function GlossaryTooltipText({
  text,
  locale,
  onOpenGlossaryTerm,
}: GlossaryTooltipTextProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!activeId) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [activeId]);

  // Split around [[id]] or [[id|Custom label]]
  const parts = text.split(/(\[\[[a-z0-9-]+(?:\|[^\]]+)?\]\])/gi);

  return (
    <span ref={containerRef}>
      {parts.map((part, idx) => {
        const match = part.match(/^\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]$/i);
        if (!match) return <span key={idx}>{part}</span>;

        const termId = match[1].toLowerCase();
        const customLabel = match[2];
        const term = TERM_MAP.get(termId);
        if (!term) return <span key={idx}>{customLabel || termId}</span>;

        const isOpen = activeId === `${termId}-${idx}`;
        const label = customLabel || t(term.term, locale);

        return (
          <span key={idx} className="relative inline-block">
            <button
              type="button"
              onClick={() => setActiveId(isOpen ? null : `${termId}-${idx}`)}
              className="glossary-chip font-medium"
            >
              {label}
            </button>
            {isOpen && (
              <span className="animate-hud-in absolute bottom-full left-1/2 z-30 mb-2 block w-72 max-w-[82vw] -translate-x-1/2 rounded-md border border-sky-400/40 bg-[#0b1320] p-3 text-left shadow-xl shadow-black/80">
                <span className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300">
                    {term.code}
                  </span>
                  {onOpenGlossaryTerm && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(null);
                        onOpenGlossaryTerm(term.id);
                      }}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-sky-400 hover:text-sky-300"
                    >
                      {locale === 'ru' ? 'В словарь' : 'Glossary'}
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </span>
                <span className="block text-xs font-semibold text-slate-100">
                  {t(term.term, locale)}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-300">
                  {t(term.shortDef, locale)}
                </span>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
