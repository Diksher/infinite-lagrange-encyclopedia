import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MECHANICS, getMechanicBySlug } from '@/data';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EntityMetaPanel, StatusBadge } from '@/components/StatusBadge';

export function generateStaticParams() {
  return MECHANICS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mech = getMechanicBySlug(slug);
  if (!mech) return {};
  return {
    title: `${mech.title} — механики Infinite Lagrange`,
    description: mech.summary,
    alternates: { canonical: `/mechanics/${mech.slug}/` },
  };
}

export default async function MechanicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mech = getMechanicBySlug(slug);
  if (!mech) notFound();

  return (
    <article className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Механики', href: '/mechanics/' },
          { label: mech.title },
        ]}
      />
      <div className="portal-card rounded-2xl p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] uppercase text-sky-300">
            {mech.group}
          </span>
          <StatusBadge status={mech.meta.status} />
        </div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{mech.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{mech.summary}</p>

        {mech.formulas && mech.formulas.length > 0 && (
          <div className="mt-5 space-y-2">
            {mech.formulas.map((f, i) => (
              <div
                key={i}
                className="rounded-lg border border-sky-400/35 bg-sky-500/10 p-4 text-xs text-sky-100"
              >
                <div className="font-semibold text-sky-300">{f.label}</div>
                <div className="mt-1 font-mono text-sm text-white">{f.expr}</div>
                <div className="mt-1 text-slate-300">{f.note}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-5">
          {mech.sections.map((sec, i) => (
            <section key={i} className="space-y-2">
              <h2 className="text-lg font-semibold text-white">{sec.heading}</h2>
              {sec.paragraphs.map((p, pi) => (
                <p key={pi} className="text-sm leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
                  {sec.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>

      <EntityMetaPanel meta={mech.meta} />
    </article>
  );
}
