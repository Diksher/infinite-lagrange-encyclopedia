import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, GitCompare, Wrench, X } from 'lucide-react';
import { FLEET_BUILDS, MODULES, PATCH_UPDATES, SHIPS, getFactionById, getShipBySlug } from '@/data';
import { CLASS_META, FACTION_LABELS, SITE_URL } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EntityMetaPanel, StatusBadge } from '@/components/StatusBadge';
import { ShipVisual } from '@/components/ShipVisual';

const ROW_LABEL: Record<string, string> = {
  front: 'Передний ряд',
  mid: 'Средний ряд',
  back: 'Задний ряд',
  utility: 'Утилитарный / тыл',
};

export function generateStaticParams() {
  return SHIPS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ship = getShipBySlug(slug);
  if (!ship) return {};
  return {
    title: `${ship.nameRu} (${ship.nameEn}) — характеристики, роль, сборки`,
    description: `${ship.nameRu} (${ship.nameEn}) в Infinite Lagrange: класс ${CLASS_META[ship.shipClass]?.labelRu}, CP ${ship.cp ?? 'Н/Д'}, роль «${ship.role}», плюсы/минусы и статус достоверности.`,
    alternates: { canonical: `/ships/${ship.slug}/` },
    ...(ship.imageUrl ? { openGraph: { images: [{ url: ship.imageUrl, alt: ship.nameRu }] } } : {}),
  };
}

export default async function ShipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ship = getShipBySlug(slug);
  if (!ship) notFound();

  const classInfo = CLASS_META[ship.shipClass];
  const faction = getFactionById(ship.factionId);
  const factionLabel = faction?.nameRu ?? FACTION_LABELS[ship.factionId] ?? ship.factionId;
  const relatedBuilds = FLEET_BUILDS.filter((b) =>
    b.entries.some((e) => e.shipId === ship.id || e.shipId === ship.slug),
  );
  const relatedModules = MODULES.filter((m) => m.compatibleShips.includes(ship.slug));
  const relatedUpdates = PATCH_UPDATES.filter((u) => u.affectedShipSlugs.includes(ship.slug));
  const peerShips = SHIPS.filter((s) => s.shipClass === ship.shipClass && s.slug !== ship.slug).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${ship.nameRu} (${ship.nameEn}) — характеристики Infinite Lagrange`,
    description: ship.verdict,
    dateModified: ship.meta.lastVerifiedAt,
    inLanguage: 'ru',
    url: `${SITE_URL}/ships/${ship.slug}/`,
    ...(ship.imageUrl ? { image: ship.imageUrl } : {}),
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: 'Главная', href: '/' },
          { label: 'Корабли', href: '/ships/' },
          { label: classInfo.pluralRu, href: `/ships/class/${classInfo.slug}/` },
          { label: ship.nameRu },
        ]}
      />

      {/* Header Card */}
      <section className="portal-card rounded-2xl p-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] uppercase text-sky-300">
                {classInfo.labelRu}
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                {factionLabel}
              </span>
              <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                F2P {ship.f2pRating}
              </span>
              {ship.starterGuaranteed && (
                <span className="rounded border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
                  Стартовый корабль
                </span>
              )}
              <StatusBadge status={ship.meta.status} />
            </div>
            <h1 className="text-2xl font-bold text-white sm:text-4xl">{ship.nameRu}</h1>
            <div className="font-mono text-sm text-slate-400">
              EN: {ship.nameEn} · Вариант: {ship.variantRu} ({ship.variantEn})
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{ship.verdict}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/tools/builder/?add=${ship.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                <Wrench className="h-3.5 w-3.5" />
                Добавить во флот
              </Link>
              <Link
                href={`/tools/compare/?ships=${ship.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
              >
                <GitCompare className="h-3.5 w-3.5 text-sky-400" />
                Сравнить
              </Link>
            </div>
          </div>

          <div className="w-full max-w-sm shrink-0 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
            <ShipVisual
              imageUrl={ship.imageUrl}
              imageSourceUrl={ship.imageSourceUrl}
              alt={`${ship.nameRu} (${ship.nameEn})`}
              shipClass={ship.shipClass}
              size="detail"
            />
          </div>
        </div>
      </section>

      {/* Core Stats Table */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="portal-card rounded-xl p-5 lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-white">Базовые характеристики</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: 'Очки командования (CP)', value: ship.cp !== null ? String(ship.cp) : 'Н/Д' },
              { label: 'Прочность корпуса (HP)', value: ship.hp !== null ? ship.hp.toLocaleString('ru-RU') : 'Н/Д' },
              { label: 'Физическая броня', value: ship.armor !== null ? String(ship.armor) : 'Н/Д' },
              { label: 'Энергощит', value: ship.energyShield !== null ? `${ship.energyShield}%` : 'Н/Д' },
              { label: 'Скорость круиза', value: ship.cruise != null ? String(ship.cruise) : 'Н/Д' },
              { label: 'Скорость варпа', value: ship.warp != null ? String(ship.warp) : 'Н/Д' },
              { label: 'Ряд построения', value: ROW_LABEL[ship.row] ?? ship.row },
              { label: 'Хранилище / трюм', value: ship.storage ? ship.storage.toLocaleString('ru-RU') : '—' },
              { label: 'Пул чертежей', value: ship.blueprintPool },
              { label: 'Анти-корабль (огневая мощь)', value: ship.antiShip != null ? ship.antiShip.toLocaleString('ru-RU') : 'Н/Д' },
              { label: 'ПВО (Anti-Air)', value: ship.antiAir != null ? ship.antiAir.toLocaleString('ru-RU') : 'Н/Д' },
              { label: 'Осада (Siege)', value: ship.siege != null ? ship.siege.toLocaleString('ru-RU') : 'Н/Д' },
            ].map((st) => (
              <div
                key={st.label}
                className="rounded-lg border border-slate-800/80 bg-slate-950/60 p-3"
              >
                <div className="text-[11px] text-slate-400">{st.label}</div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">{st.value}</div>
              </div>
            ))}
          </div>

          {ship.hangarNote && (
            <div className="mt-4 rounded-lg border border-sky-400/25 bg-sky-500/10 p-3 text-xs text-sky-100">
              <strong>Ангар:</strong> {ship.hangarNote}
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-4">
              <h3 className="mb-2 text-sm font-semibold text-emerald-300">Сильные стороны</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {ship.pros.map((st, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-4">
              <h3 className="mb-2 text-sm font-semibold text-rose-300">Ограничения и слабости</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {ship.cons.map((w, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="portal-card rounded-xl p-5">
            <h2 className="mb-3 text-base font-bold text-white">Приоритет прокачки TP</h2>
            <ol className="list-decimal space-y-1.5 pl-4 text-xs text-slate-300">
              {ship.tpPriority.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 text-[11px] text-slate-400">
              Роль: <span className="text-slate-200">{ship.role}</span>
            </div>
          </div>

          {ship.aliases.length > 0 && (
            <div className="portal-card rounded-xl p-4">
              <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Альтернативные названия / теги
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ship.aliases.map((a) => (
                  <span
                    key={a}
                    className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sources, Conflicts & Revision History */}
      <EntityMetaPanel meta={ship.meta} />

      {/* Linked Modules / Builds / Updates */}
      {(relatedModules.length > 0 || relatedBuilds.length > 0 || relatedUpdates.length > 0) && (
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedModules.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <h2 className="mb-3 text-base font-bold text-white">Связанные модули</h2>
              <ul className="space-y-2 text-xs">
                {relatedModules.map((m) => (
                  <li key={m.slug} className="rounded border border-slate-800 bg-slate-950/60 p-2.5">
                    <div className="font-semibold text-white">{m.nameRu}</div>
                    <div className="text-slate-400">{m.effectSummary}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedBuilds.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <h2 className="mb-3 text-base font-bold text-white">Входит в готовые сборки</h2>
              <ul className="space-y-2 text-xs">
                {relatedBuilds.map((b) => (
                  <li key={b.id}>
                    <Link
                      href={`/fleet/#${b.id}`}
                      className="flex items-center justify-between rounded border border-slate-800 bg-slate-950/60 p-2.5 text-slate-200 hover:border-sky-400/40"
                    >
                      <span>{b.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedUpdates.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <h2 className="mb-3 text-base font-bold text-white">Упоминается в патчах</h2>
              <ul className="space-y-2 text-xs">
                {relatedUpdates.map((u) => (
                  <li key={u.id} className="rounded border border-slate-800 bg-slate-950/60 p-2.5">
                    <div className="font-mono text-sky-400">{u.date}</div>
                    <div className="font-medium text-white">{u.title}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Peer ships */}
      {peerShips.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">Другие {classInfo.pluralRu.toLowerCase()}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {peerShips.map((p) => (
              <Link key={p.slug} href={`/ships/${p.slug}/`} className="portal-card group rounded-xl p-3">
                <ShipVisual imageUrl={p.imageUrl} alt={p.nameRu} shipClass={p.shipClass} size="card" />
                <div className="mt-2 text-sm font-semibold text-white group-hover:text-sky-300">{p.nameRu}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                  CP: {p.cp ?? 'Н/Д'} · F2P {p.f2pRating}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
