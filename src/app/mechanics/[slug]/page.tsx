import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen } from 'lucide-react';
import { MECHANICS, getGuideBySlug, getMechanicBySlug, getShipBySlug } from '@/data';
import { SITE_URL } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EntityMetaPanel, StatusBadge } from '@/components/StatusBadge';
import { ShipVisual } from '@/components/ShipVisual';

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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: mech.title,
    description: mech.summary,
    dateModified: mech.meta.lastVerifiedAt,
    inLanguage: 'ru',
    url: `${SITE_URL}/mechanics/${mech.slug}/`,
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

      {(mech.relatedShips.length > 0 || mech.relatedGuides.length > 0) && (
        <section className="grid gap-6 lg:grid-cols-3">
          {mech.relatedShips.length > 0 && (
            <div className="portal-card min-w-0 rounded-xl p-5 lg:col-span-2">
              <h2 className="mb-3 text-base font-bold text-white">Связанные корабли</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {mech.relatedShips
                  .map((s) => getShipBySlug(s))
                  .filter((s): s is NonNullable<typeof s> => Boolean(s))
                  .map((ship) => (
                    <Link
                      key={ship.slug}
                      href={`/ships/${ship.slug}/`}
                      className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 hover:border-sky-400/40"
                    >
                      <div className="w-20 shrink-0">
                        <ShipVisual imageUrl={ship.imageUrl} alt={ship.nameRu} shipClass={ship.shipClass} size="card" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-white">{ship.nameRu}</div>
                        <div className="truncate font-mono text-[10px] text-slate-400">
                          {ship.cp !== null ? `${ship.cp} ОК` : 'ОК: Н/Д'} · {ship.role}
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          )}

          {mech.relatedGuides.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-white">
                <BookOpen className="h-4 w-4 text-sky-400" />
                Связанные гайды
              </h2>
              <ul className="space-y-2 text-xs">
                {mech.relatedGuides
                  .map((g) => getGuideBySlug(g))
                  .filter((g): g is NonNullable<typeof g> => Boolean(g))
                  .map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/guides/${guide.slug}/`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-slate-200 hover:border-sky-400/40 hover:text-sky-300"
                      >
                        <span>{guide.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <EntityMetaPanel meta={mech.meta} />
    </article>
  );
}
