import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, GitCompare, Wrench, X } from 'lucide-react';
import { FLEET_BUILDS, MECHANICS, MODULES, PATCH_UPDATES, SHIPS, getFactionById, getShipBySlug } from '@/data';
import {
  CATALOG_STATUS_LABELS,
  CLASS_META,
  CONFIDENCE_LABELS,
  FACTION_LABELS,
  POOL_LABELS,
  SITE_URL,
  VARIANT_BADGE_STYLES,
  getFactionTheme,
} from '@/lib/site';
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
    description: `${ship.nameRu} (${ship.nameEn}) в Infinite Lagrange: класс ${CLASS_META[ship.shipClass]?.labelRu}, ОК ${ship.cp ?? 'Н/Д'}, роль «${ship.role}», плюсы/минусы и статус достоверности.`,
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
  const theme = getFactionTheme(ship.factionId);
  const relatedBuilds = FLEET_BUILDS.filter((b) =>
    b.entries.some((e) => e.shipId === ship.id || e.shipId === ship.slug),
  );
  const relatedModules = MODULES.filter((m) => m.compatibleShips.includes(ship.slug));
  const relatedUpdates = PATCH_UPDATES.filter((u) => u.affectedShipSlugs.includes(ship.slug));
  const relatedMechanics = MECHANICS.filter((m) => m.relatedShips.includes(ship.slug));
  const relatedSectionCount = [relatedModules, relatedBuilds, relatedUpdates, relatedMechanics].filter(
    (arr) => arr.length > 0,
  ).length;
  const relatedGridCols =
    relatedSectionCount === 1
      ? 'grid-cols-1'
      : relatedSectionCount === 2
        ? 'md:grid-cols-2'
        : 'md:grid-cols-2 lg:grid-cols-3';
  const peerShips = SHIPS.filter((s) => s.shipClass === ship.shipClass && s.slug !== ship.slug && (!ship.hullKey || s.hullKey !== ship.hullKey)).slice(0, 4);
  const variantOrder: Record<string, number> = { A: 0, B: 1, C: 2 };
  const siblingVariants = ship.hullKey
    ? SHIPS.filter((s) => s.hullKey === ship.hullKey).sort(
        (a, b) => (variantOrder[a.variantCode ?? ''] ?? 9) - (variantOrder[b.variantCode ?? ''] ?? 9),
      )
    : [];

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
      <section
        className="portal-card relative overflow-hidden rounded-2xl p-5 sm:p-6"
        style={{
          backgroundImage: `radial-gradient(ellipse 55% 65% at 88% 35%, ${theme.glow}, transparent 70%)`,
        }}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.bar} to-transparent`}
        />
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="min-w-0 max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] uppercase text-sky-300">
                {classInfo.labelRu}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] text-slate-200">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                <span>{factionLabel}</span>
              </span>
              <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                F2P {ship.f2pRating}
              </span>
              {ship.variantCode && (
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${VARIANT_BADGE_STYLES[ship.variantCode] ?? 'border-slate-700 bg-slate-800 text-slate-300'}`}
                >
                  Тип {ship.variantCode}
                </span>
              )}
              {ship.starterGuaranteed && (
                <span className="rounded border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
                  Стартовый корабль
                </span>
              )}
              <StatusBadge status={ship.meta.status} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">{ship.nameRu}</h1>
            <div className="font-mono text-xs text-slate-400 sm:text-sm">
              EN: {ship.nameEn} · Вариант: {ship.variantRu} ({ship.variantEn})
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{ship.verdict}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/tools/builder/?add=${ship.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Wrench className="h-3.5 w-3.5" />
                Добавить во флот
              </Link>
              <Link
                href={`/tools/compare/?ships=${ship.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <GitCompare className="h-3.5 w-3.5 text-sky-400" />
                Сравнить
              </Link>
            </div>
          </div>

          <div className="w-full max-w-sm shrink-0 rounded-xl border border-slate-800/90 bg-slate-950/75 p-3">
            <ShipVisual
              imageUrl={ship.imageUrl}
              imageSourceUrl={ship.imageSourceUrl}
              alt={`${ship.nameRu} (${ship.nameEn})`}
              shipClass={ship.shipClass}
              factionId={ship.factionId}
              size="detail"
            />
          </div>
        </div>
      </section>

      {/* Variant Switcher & Side-by-Side Comparison (A / B / C) */}
      {siblingVariants.length >= 2 && (
        <section className="portal-card space-y-5 rounded-2xl border-sky-400/25 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white sm:text-xl">
                Типы и различия этого корпуса ({siblingVariants.length})
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Выберите вариант или сравните, чем один тип лучше другого. Лучший показатель в строке выделен зелёным.
              </p>
            </div>
            <Link
              href={`/tools/compare/?ships=${siblingVariants.map((v) => v.slug).join(',')}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500 hover:text-slate-950"
            >
              <GitCompare className="h-3.5 w-3.5" />
              Сравнить все типы
            </Link>
          </div>

          {/* Switcher Pills */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {siblingVariants.map((v) => {
              const isCurrent = v.slug === ship.slug;
              return (
                <Link
                  key={v.slug}
                  href={`/ships/${v.slug}/`}
                  className={`rounded-xl border p-3.5 transition ${
                    isCurrent
                      ? 'border-sky-400 bg-sky-500/15 ring-1 ring-sky-400/40'
                      : 'border-slate-800 bg-slate-950/60 hover:border-sky-400/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${
                        v.variantCode
                          ? (VARIANT_BADGE_STYLES[v.variantCode] ?? 'border-slate-700 bg-slate-800 text-slate-300')
                          : 'border-slate-700 bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      {v.variantCode
                        ? `Тип ${v.variantCode}`
                        : (CATALOG_STATUS_LABELS[v.catalogStatus] ?? 'Вариант')}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-amber-300">
                      {v.cp ?? 'Н/Д'} ОК
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {v.variantRu}
                    {isCurrent && <span className="ml-1.5 text-[11px] font-normal text-sky-300">(открыт)</span>}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400">{v.role}</div>
                  {v.variantAdvice && (
                    <p className="mt-2 border-t border-slate-800/80 pt-2 text-[11px] leading-relaxed text-slate-300">
                      <strong className="text-emerald-300">Чем лучше:</strong> {v.variantAdvice}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Side-by-Side Stats Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800/90">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/90">
                  <th className="sticky left-0 z-10 bg-slate-950/95 p-3 font-mono text-[11px] uppercase text-slate-400">
                    Параметр
                  </th>
                  {siblingVariants.map((v) => (
                    <th key={v.slug} className={`p-3 ${v.slug === ship.slug ? 'text-sky-300' : 'text-white'}`}>
                      {v.variantCode ? `Тип ${v.variantCode} · ` : ''}{v.variantRu}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Очки командования (ОК)', fn: (v: typeof ship) => v.cp, higherBetter: false },
                  { label: 'Прочность (HP)', fn: (v: typeof ship) => v.hp, higherBetter: true },
                  { label: 'Физическая броня', fn: (v: typeof ship) => v.armor, higherBetter: true },
                  { label: 'HP на 1 ОК', fn: (v: typeof ship) => (v.hp && v.cp ? Math.round(v.hp / v.cp) : null), higherBetter: true },
                  { label: 'Скорость круиза', fn: (v: typeof ship) => v.cruise ?? null, higherBetter: true },
                  { label: 'Скорость варпа', fn: (v: typeof ship) => v.warp ?? null, higherBetter: true },
                  { label: 'Анти-корабль (огн. мощь)', fn: (v: typeof ship) => v.antiShip ?? null, higherBetter: true },
                  { label: 'ПВО (Anti-Air)', fn: (v: typeof ship) => v.antiAir ?? null, higherBetter: true },
                  { label: 'Осада (Siege)', fn: (v: typeof ship) => v.siege ?? null, higherBetter: true },
                  { label: 'Ряд построения', fn: (v: typeof ship) => ROW_LABEL[v.row] ?? v.row },
                ].map((row) => {
                  const nums = siblingVariants
                    .map((v) => row.fn(v))
                    .filter((x): x is number => typeof x === 'number');
                  const allSame = nums.length >= 2 && nums.every((x) => x === nums[0]);
                  const best =
                    nums.length >= 2 && !allSame && row.higherBetter !== undefined
                      ? row.higherBetter
                        ? Math.max(...nums)
                        : Math.min(...nums)
                      : null;
                  return (
                    <tr key={row.label} className="border-b border-slate-800/60 hover:bg-slate-900/40">
                      <td className="sticky left-0 z-10 bg-[#070d17]/95 p-3 font-medium text-slate-300">
                        {row.label}
                      </td>
                      {siblingVariants.map((v) => {
                        const val = row.fn(v);
                        const isBest = best !== null && typeof val === 'number' && val === best;
                        return (
                          <td
                            key={v.slug}
                            className={`p-3 font-mono tabular-nums ${
                              isBest ? 'font-bold text-emerald-300' : 'text-slate-200'
                            }`}
                          >
                            {val === null ? (
                              <span className="text-slate-500">Н/Д</span>
                            ) : typeof val === 'number' ? (
                              val.toLocaleString('ru-RU')
                            ) : (
                              val
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Core Stats Table */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="portal-card rounded-xl p-5 lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-white">Базовые характеристики</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: 'Очки командования (ОК)', value: ship.cp !== null ? ship.cp.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-amber-300' },
              { label: 'Прочность корпуса (HP)', value: ship.hp !== null ? ship.hp.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-white' },
              { label: 'Физическая броня', value: ship.armor !== null ? ship.armor.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-slate-100' },
              { label: 'Сопрот. энергии (%)', value: ship.energyResistancePct !== null ? `${ship.energyResistancePct}%` : 'Н/Д', tone: 'text-cyan-300' },
              { label: 'Скорость круиза', value: ship.cruise != null ? ship.cruise.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-slate-100' },
              { label: 'Скорость варпа', value: ship.warp != null ? ship.warp.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-slate-100' },
              { label: 'Ряд построения', value: ROW_LABEL[ship.row] ?? ship.row, tone: 'text-sky-300' },
              { label: 'Хранилище / трюм', value: ship.storage ? ship.storage.toLocaleString('ru-RU') : '—', tone: 'text-slate-200' },
              { label: 'Пул чертежей', value: POOL_LABELS[ship.pool] ?? ship.blueprintPool, tone: 'text-slate-200' },
              { label: 'Анти-корабль (огн. мощь)', value: ship.antiShip != null ? ship.antiShip.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-emerald-300' },
              { label: 'ПВО (Anti-Air)', value: ship.antiAir != null ? ship.antiAir.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-sky-300' },
              { label: 'Осада (Siege)', value: ship.siege != null ? ship.siege.toLocaleString('ru-RU') : 'Н/Д', tone: 'text-amber-200' },
            ].map((st) => (
              <div
                key={st.label}
                className="rounded-lg border border-slate-800/80 bg-slate-950/65 p-3"
              >
                <div className="text-[11px] text-slate-400">{st.label}</div>
                <div className={`mt-1 font-mono text-sm font-semibold tabular-nums ${st.value === 'Н/Д' || st.value === '—' ? 'text-slate-500' : st.tone}`}>
                  {st.value}
                </div>
              </div>
            ))}
          </div>

          {ship.hangarNote && (
            <div className="mt-4 rounded-lg border border-sky-400/25 bg-sky-500/10 p-3 text-xs text-sky-100">
              <strong>Ангар:</strong> {ship.hangarNote}
            </div>
          )}

          {ship.antiShip == null && ship.antiAir == null && ship.siege == null && (
            <div className="mt-4 rounded-lg border border-slate-700/80 bg-slate-950/60 p-3 text-[11px] text-slate-400">
              <strong className="text-slate-200">Огневая мощь (Анти-корабль / ПВО / Осада):</strong>{' '}
              значения пока помечены как <span className="font-mono text-slate-200">Н/Д</span> — они не
              подтверждены сверенным источником и не подменяются догадками.
            </div>
          )}

          {ship.pros.length > 0 || ship.cons.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-4">
                <h3 className="mb-2 text-sm font-semibold text-emerald-300">Сильные стороны</h3>
                {ship.pros.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {ship.pros.map((st, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400">Пока не заполнено — ожидает проверки в клиенте.</p>
                )}
              </div>
              <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-4">
                <h3 className="mb-2 text-sm font-semibold text-rose-300">Ограничения и слабости</h3>
                {ship.cons.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {ship.cons.map((w, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400">Пока не заполнено — ожидает проверки в клиенте.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-lg border border-slate-700/80 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-300">
              <div className="font-semibold text-white">Карточка импортирована из сверенных источников</div>
              <p className="mt-1 text-slate-400">
                Редакционные плюсы, минусы и советы по прокачке TP пока не добавлены — мы не выдумываем рекомендации без проверки в клиенте игры.
                Все базовые характеристики выше сверены с источниками в блоке «Происхождение данных».
              </p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="portal-card rounded-xl p-5">
            {ship.tpPriority.length > 0 ? (
              <>
                <h2 className="mb-3 text-base font-bold text-white">Приоритет прокачки TP</h2>
                <ol className="space-y-2 text-xs text-slate-300">
                  {ship.tpPriority.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-sky-400/30 bg-sky-500/10 font-mono text-[10px] font-bold tabular-nums text-sky-300">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{step.replace(/^\d+\.\s*/, '')}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h2 className="mb-3 text-base font-bold text-white">Происхождение данных</h2>
                <dl className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Статус в каталоге</dt>
                    <dd className="font-mono text-sky-300">{CATALOG_STATUS_LABELS[ship.catalogStatus] ?? ship.catalogStatus}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Пул чертежей</dt>
                    <dd className="font-mono text-slate-200">{POOL_LABELS[ship.pool] ?? ship.pool}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Уверенность</dt>
                    <dd className="font-mono text-emerald-300">
                      {CONFIDENCE_LABELS[ship.provenance.confidence] ?? ship.provenance.confidence}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">RU-локализация</dt>
                    <dd className="font-mono text-amber-300">
                      {ship.nameRuStatus === 'verified' ? 'Подтверждена' : 'Предварительная'}
                    </dd>
                  </div>
                </dl>
                {ship.provenance.sources.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-slate-800/80 pt-3 text-[11px]">
                    {ship.provenance.sources.map((src, i) => (
                      <li key={i} className="flex items-center justify-between gap-2">
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate text-sky-400 hover:underline"
                        >
                          {src.wiki.toUpperCase()} →
                        </a>
                        <span className="shrink-0 font-mono text-slate-500">{src.revisionDate}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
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

      {/* Linked Modules / Builds / Updates / Mechanics */}
      {relatedSectionCount > 0 && (
        <section className={`grid gap-6 ${relatedGridCols}`}>
          {relatedModules.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-white">Связанные модули</h2>
                <Link href="/modules/" className="text-[11px] text-sky-400 hover:underline">
                  Все модули →
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {relatedModules.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={`/modules/#${m.slug}`}
                      className="block rounded border border-slate-800 bg-slate-950/60 p-2.5 hover:border-sky-400/40"
                    >
                      <div className="font-semibold text-white">{m.nameRu}</div>
                      <div className="text-slate-400">{m.effectSummary}</div>
                    </Link>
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
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-white">Упоминается в патчах</h2>
                <Link href="/updates/" className="text-[11px] text-sky-400 hover:underline">
                  Все патчи →
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {relatedUpdates.map((u) => (
                  <li key={u.id}>
                    <Link
                      href={`/updates/#${u.slug}`}
                      className="block rounded border border-slate-800 bg-slate-950/60 p-2.5 hover:border-sky-400/40"
                    >
                      <div className="font-mono text-sky-400">{u.date}</div>
                      <div className="font-medium text-white">{u.title}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedMechanics.length > 0 && (
            <div className="portal-card rounded-xl p-5">
              <h2 className="mb-3 text-base font-bold text-white">Связанные механики</h2>
              <ul className="space-y-2 text-xs">
                {relatedMechanics.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={`/mechanics/${m.slug}/`}
                      className="flex items-center justify-between gap-2 rounded border border-slate-800 bg-slate-950/60 p-2.5 text-slate-200 hover:border-sky-400/40"
                    >
                      <span>{m.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                    </Link>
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
            {peerShips.map((p) => {
              const pTheme = getFactionTheme(p.factionId);
              return (
                <Link
                  key={p.slug}
                  href={`/ships/${p.slug}/`}
                  className="portal-card group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl p-3"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${pTheme.bar} to-transparent`}
                  />
                  <div>
                    <ShipVisual
                      imageUrl={p.imageUrl}
                      alt={p.nameRu}
                      shipClass={p.shipClass}
                      factionId={p.factionId}
                      size="card"
                    />
                    <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${pTheme.dot}`} />
                      <span className="truncate">{FACTION_LABELS[p.factionId] ?? p.factionId}</span>
                    </div>
                    <div className="mt-1 line-clamp-2 min-h-[2.4rem] text-sm font-semibold leading-snug text-white group-hover:text-sky-300">
                      {p.nameRu}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[11px] tabular-nums text-slate-400">
                    <span>ОК: <strong className="text-amber-300">{p.cp ?? 'Н/Д'}</strong></span>
                    <span className="text-slate-300">F2P {p.f2pRating}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
