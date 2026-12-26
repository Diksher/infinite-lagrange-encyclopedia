import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GUIDES, getGuideBySlug } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EntityMetaPanel, StatusBadge } from '@/components/StatusBadge';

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

  return (
    <article className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Гайды', href: '/guides/' },
          { label: guide.title },
        ]}
      />
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] uppercase text-sky-300">
            {guide.category}
          </span>
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
            {guide.level}
          </span>
          <span className="font-mono text-xs text-slate-400">~{guide.readMinutes} мин чтения</span>
          <StatusBadge status={guide.meta.status} />
        </div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{guide.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{guide.summary}</p>

        <div className="mt-6 space-y-6">
          {guide.sections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h2 className="text-lg font-semibold text-white">{sec.heading}</h2>
              {sec.blocks.map((block, bi) => {
                if (block.type === 'paragraph' && block.text) {
                  return (
                    <p key={bi} className="text-sm leading-relaxed text-slate-300">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === 'list' && block.items) {
                  return block.ordered ? (
                    <ol key={bi} className="list-decimal space-y-1 pl-5 text-sm text-slate-300">
                      {block.items.map((it, ii) => (
                        <li key={ii}>{it}</li>
                      ))}
                    </ol>
                  ) : (
                    <ul key={bi} className="list-disc space-y-1 pl-5 text-sm text-slate-300">
                      {block.items.map((it, ii) => (
                        <li key={ii}>{it}</li>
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
                      {block.text}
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

      <EntityMetaPanel meta={guide.meta} />
    </article>
  );
}
