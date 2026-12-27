import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckSquare, Database, Wrench } from 'lucide-react';
import { GLOSSARY, GUIDES, MECHANICS, getGuideBySlug } from '@/data';
import { GUIDE_CATEGORY_LABELS, GUIDE_LEVEL_LABELS, SITE_URL } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EntityMetaPanel, StatusBadge } from '@/components/StatusBadge';
import { GlossaryTermText } from '@/components/GlossaryTermText';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} — гайд Infinite Lagrange`,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}/` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const currentIdx = GUIDES.findIndex((g) => g.slug === guide.slug);
  const nextGuide = GUIDES[(currentIdx + 1) % GUIDES.length];
  const relatedMechanics = MECHANICS.filter((m) => m.relatedGuides.includes(guide.slug));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.summary,
    dateModified: guide.meta.lastVerifiedAt,
    inLanguage: 'ru',
    url: `${SITE_URL}/guides/${guide.slug}/`,
  };

  return (
    <article className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Гайды', href: '/guides/' },
          { label: guide.title },
        ]}
      />
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
            {GUIDE_CATEGORY_LABELS[guide.category] ?? guide.category}
          </span>
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-200">
            {GUIDE_LEVEL_LABELS[guide.level] ?? guide.level}
          </span>
          <span className="font-mono text-xs text-slate-400">~{guide.readMinutes} мин чтения</span>
          <StatusBadge status={guide.meta.status} />
        </div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{guide.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{guide.summary}</p>
        <p className="mt-2 text-[11px] text-slate-500">
          Подсказка: подчёркнутые термины (например, ОК, TP, F2P, БК) кликабельны — нажмите, чтобы увидеть короткое пояснение.
        </p>

        <div className="mt-6 space-y-6">
          {guide.sections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h2 className="text-lg font-semibold text-white">{sec.heading}</h2>
              {sec.blocks.map((block, bi) => {
                if (block.type === 'paragraph' && block.text) {
                  return (
                    <p key={bi} className="text-sm leading-relaxed text-slate-300">
                      <GlossaryTermText text={block.text} terms={GLOSSARY} />
                    </p>
                  );
                }
                if (block.type === 'list' && block.items) {
                  return block.ordered ? (
                    <ol key={bi} className="list-decimal space-y-1.5 pl-5 text-sm text-slate-300">
                      {block.items.map((it, ii) => (
                        <li key={ii}>
                          <GlossaryTermText text={it} terms={GLOSSARY} />
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul key={bi} className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
                      {block.items.map((it, ii) => (
                        <li key={ii}>
                          <GlossaryTermText text={it} terms={GLOSSARY} />
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'callout' && block.text) {
                  return (
                    <div
                      key={bi}
                      className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
                        block.variant === 'warning'
                          ? 'border-amber-400/40 bg-amber-500/10 text-amber-100'
                          : 'border-sky-400/35 bg-sky-500/10 text-sky-100'
                      }`}
                    >
                      {block.title && <div className="mb-1 font-semibold">{block.title}</div>}
                      <GlossaryTermText text={block.text} terms={GLOSSARY} />
                    </div>
                  );
                }
                if (block.type === 'table' && block.headers && block.rows) {
                  return (
                    <div key={bi} className="overflow-x-auto rounded-lg border border-slate-800">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-950/80 text-slate-300">
                          <tr>
                            {block.headers.map((h, hi) => (
                              <th key={hi} className="px-3 py-2 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {block.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-3 py-2 text-slate-300">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                return null;
              })}
            </section>
          ))}
        </div>
      </div>

      {relatedMechanics.length > 0 && (
        <section className="portal-card space-y-3 rounded-xl p-5">
          <h2 className="text-base font-bold text-white">Связанные игровые механики</h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedMechanics.map((m) => (
              <Link
                key={m.slug}
                href={`/mechanics/${m.slug}/`}
                className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
              >
                <span className="truncate font-medium">{m.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Next Actions for Beginners */}
      <section className="portal-card space-y-4 rounded-xl border-sky-400/20 p-5">
        <h2 className="text-base font-bold text-white">Что делать дальше</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/checklist/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs font-medium text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
          >
            <CheckSquare className="h-4 w-4 shrink-0 text-emerald-400" />
            Открыть чек-лист новичка
          </Link>
          <Link
            href="/ships/?starter=1"
            className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs font-medium text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
          >
            <Database className="h-4 w-4 shrink-0 text-cyan-400" />
            Стартовые корабли
          </Link>
          <Link
            href="/tools/builder/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs font-medium text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
          >
            <Wrench className="h-4 w-4 shrink-0 text-sky-400" />
            Собрать флот
          </Link>
          {nextGuide && nextGuide.slug !== guide.slug && (
            <Link
              href={`/guides/${nextGuide.slug}/`}
              className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 p-3 text-xs font-semibold text-sky-200 hover:bg-sky-500/20"
            >
              <span className="truncate">Дальше: {nextGuide.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          )}
        </div>
      </section>

      <EntityMetaPanel meta={guide.meta} />
    </article>
  );
}
