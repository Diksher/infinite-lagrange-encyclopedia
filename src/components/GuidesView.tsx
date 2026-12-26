import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  ExternalLink,
  Info,
  Lightbulb,
  Tag,
} from 'lucide-react';
import type { GuideArticle, GuideBlock, GuideCategory, Locale } from '../types';
import { GUIDES } from '../data/guides';
import { UI_TEXT, t } from '../data/i18n';
import { GlossaryTooltipText } from './GlossaryTooltipText';

interface GuidesViewProps {
  locale: Locale;
  initialGuideId?: string | null;
  onOpenGlossaryTerm: (termId: string) => void;
}

const CATEGORY_ORDER: ('all' | GuideCategory)[] = [
  'all',
  'start',
  'economy',
  'combat',
  'systems',
  'equipment',
  'template',
];

function renderBlock(
  block: GuideBlock,
  locale: Locale,
  idx: number,
  onOpenGlossaryTerm: (id: string) => void
) {
  if (block.type === 'paragraph') {
    return (
      <p key={idx} className="text-[15px] leading-relaxed text-slate-300">
        <GlossaryTooltipText
          text={t(block.text, locale)}
          locale={locale}
          onOpenGlossaryTerm={onOpenGlossaryTerm}
        />
      </p>
    );
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        key={idx}
        className={`space-y-2 pl-5 text-[15px] leading-relaxed text-slate-300 ${
          block.ordered ? 'list-decimal marker:font-mono marker:text-sky-400' : 'list-disc marker:text-sky-400'
        }`}
      >
        {block.items.map((item, i) => (
          <li key={i}>
            <GlossaryTooltipText
              text={t(item, locale)}
              locale={locale}
              onOpenGlossaryTerm={onOpenGlossaryTerm}
            />
          </li>
        ))}
      </ListTag>
    );
  }

  if (block.type === 'callout') {
    const styles = {
      tip: {
        wrap: 'border-emerald-400/30 bg-emerald-500/8',
        icon: Lightbulb,
        iconColor: 'text-emerald-400',
        title: 'text-emerald-300',
      },
      warning: {
        wrap: 'border-amber-400/35 bg-amber-500/8',
        icon: AlertTriangle,
        iconColor: 'text-amber-400',
        title: 'text-amber-300',
      },
      info: {
        wrap: 'border-sky-400/30 bg-sky-500/8',
        icon: Info,
        iconColor: 'text-sky-400',
        title: 'text-sky-300',
      },
    }[block.variant];

    const Icon = styles.icon;
    return (
      <div key={idx} className={`rounded-lg border p-4 ${styles.wrap}`}>
        <div className={`mb-1.5 flex items-center gap-2 text-sm font-semibold ${styles.title}`}>
          <Icon className={`h-4 w-4 shrink-0 ${styles.iconColor}`} />
          <span>{t(block.title, locale)}</span>
        </div>
        <div className="text-sm leading-relaxed text-slate-300">
          <GlossaryTooltipText
            text={t(block.text, locale)}
            locale={locale}
            onOpenGlossaryTerm={onOpenGlossaryTerm}
          />
        </div>
      </div>
    );
  }

  return (
    <div key={idx} className="overflow-x-auto rounded-lg border border-sky-200/15">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-900/90 font-mono text-xs uppercase tracking-wider text-slate-400">
          <tr>
            {block.headers.map((h, i) => (
              <th key={i} className="border-b border-sky-200/10 px-4 py-2.5">
                {t(h, locale)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-sky-200/10 bg-[#0b111a]/70 text-slate-300">
          {block.rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-sky-500/5">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-2.5">
                  <GlossaryTooltipText
                    text={t(cell, locale)}
                    locale={locale}
                    onOpenGlossaryTerm={onOpenGlossaryTerm}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GuidesView({
  locale,
  initialGuideId,
  onOpenGlossaryTerm,
}: GuidesViewProps) {
  const [category, setCategory] = useState<'all' | GuideCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(initialGuideId ?? null);

  useEffect(() => {
    if (initialGuideId) setSelectedId(initialGuideId);
  }, [initialGuideId]);

  const filtered = GUIDES.filter((g) => category === 'all' || g.category === category);
  const selectedGuide: GuideArticle | undefined = GUIDES.find((g) => g.id === selectedId);

  if (selectedGuide) {
    return (
      <div className="animate-hud-in pb-14">
        <button
          onClick={() => setSelectedId(null)}
          className="mb-5 inline-flex items-center gap-1.5 rounded-md border border-sky-200/15 bg-slate-900/70 px-3 py-1.5 text-sm text-slate-300 transition hover:border-sky-400/40 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {t(UI_TEXT.guides.backToList, locale)}
        </button>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
          <article className="hud-card rounded-xl p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-sky-400/35 bg-sky-500/10 px-2 py-0.5 font-semibold text-sky-300">
                {selectedGuide.code}
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-slate-300">
                {t(UI_TEXT.guides.categories[selectedGuide.category], locale)}
              </span>
              <span className="rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                {t(UI_TEXT.guides.levels[selectedGuide.level], locale)}
              </span>
              <span
                className={`rounded border px-2 py-0.5 ${
                  selectedGuide.status === 'verified'
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                    : 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                }`}
              >
                {t(UI_TEXT.guides.statuses[selectedGuide.status], locale)}
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {selectedGuide.readMinutes} {t(UI_TEXT.guides.minRead, locale)}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              {t(selectedGuide.title, locale)}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {t(UI_TEXT.guides.updated, locale)}: <span className="font-mono">{selectedGuide.updated}</span> ·{' '}
              <span className="text-amber-300/90">{t(UI_TEXT.guides.placeholderTag, locale)}</span>
            </p>

            <div className="mt-7 space-y-8 border-t border-sky-200/10 pt-6">
              {selectedGuide.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="text-xl font-semibold text-slate-100">
                    {t(section.heading, locale)}
                  </h2>
                  {section.blocks.map((b, i) =>
                    renderBlock(b, locale, i, onOpenGlossaryTerm)
                  )}
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-sky-200/10 pt-5">
              <Tag className="h-3.5 w-3.5 text-slate-500" />
              {selectedGuide.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-slate-800/80 px-2 py-0.5 font-mono text-xs text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {selectedGuide.sources && selectedGuide.sources.length > 0 && (
              <div className="mt-5 rounded-lg border border-sky-200/10 bg-slate-950/60 p-4">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  {t(UI_TEXT.guides.sourcesTitle, locale)}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {selectedGuide.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 transition hover:text-sky-300 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {src.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </article>

          <aside className="hidden lg:block">
            <div className="hud-card sticky top-24 rounded-lg p-4">
              <div className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-slate-400">
                {t(UI_TEXT.guides.toc, locale)}
              </div>
              <nav className="space-y-2">
                {selectedGuide.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block border-l-2 border-sky-200/10 pl-3 text-xs leading-snug text-slate-400 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    {t(sec.heading, locale)}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-hud-in space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          {t(UI_TEXT.guides.title, locale)}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">{t(UI_TEXT.guides.subtitle, locale)}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORY_ORDER.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                  : 'border-sky-200/10 bg-slate-900/70 text-slate-400 hover:border-sky-200/25 hover:text-slate-200'
              }`}
            >
              {cat === 'all'
                ? t(UI_TEXT.guides.allCategories, locale)
                : t(UI_TEXT.guides.categories[cat], locale)}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((guide) => (
          <button
            key={guide.id}
            onClick={() => setSelectedId(guide.id)}
            className="hud-card group flex flex-col justify-between rounded-xl p-5 text-left"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="font-semibold text-sky-400">{guide.code}</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400">
                  {t(UI_TEXT.guides.categories[guide.category], locale)}
                </span>
                <span
                  className={`ml-auto rounded border px-2 py-0.5 ${
                    guide.status === 'template'
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-300'
                      : guide.status === 'verified'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                      : 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                  }`}
                >
                  {t(UI_TEXT.guides.statuses[guide.status], locale)}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-semibold text-slate-100 transition group-hover:text-sky-300">
                {t(guide.title, locale)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t(guide.summary, locale)}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-sky-200/10 pt-3 font-mono text-xs text-slate-400">
              <span>
                {guide.readMinutes} {t(UI_TEXT.guides.minRead, locale)}
              </span>
              <span className="text-sky-400">
                {locale === 'ru' ? 'Читать →' : 'Read →'}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
