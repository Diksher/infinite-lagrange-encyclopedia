import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { SHIPS, UNRELEASED_META, UNRELEASED_SHIPS } from '@/data';
import { CLASS_META, FACTION_LABELS, getFactionTheme, pluralRu } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCatalogClient } from '@/components/ShipCatalogClient';
import { toCatalogShip } from '@/lib/ship-projections';

const catalogShips = SHIPS.map(toCatalogShip);

const activeCount = SHIPS.filter((s) => s.catalogStatus === 'active').length;
const teCount = SHIPS.filter((s) => s.catalogStatus === 'temporary_te').length;
const betaCount = SHIPS.filter((s) => s.catalogStatus === 'beta_archived').length;
const npcCount = SHIPS.filter((s) => s.catalogStatus === 'npc').length;
const classCounts = SHIPS.reduce<Record<string, number>>((acc, s) => {
  acc[s.shipClass] = (acc[s.shipClass] ?? 0) + 1;
  return acc;
}, {});

export const metadata: Metadata = {
  title: `Каталог кораблей Infinite Lagrange (${SHIPS.length} ${pluralRu(SHIPS.length, 'запись', 'записи', 'записей')} + ${UNRELEASED_SHIPS.length} ${pluralRu(UNRELEASED_SHIPS.length, 'нереализованный', 'нереализованных', 'нереализованных')})`,
  description:
    'Полный русскоязычный каталог кораблей Infinite Lagrange (Star Hunter), собранный по BWIKI, Fandom, Moegirlpedia и патчноутам NetEase: активные чертежи, временные (TE), бета/архив, NPC-крепости и отдельный список нереализованных кораблей.',
  alternates: { canonical: '/ships/' },
};

export default function ShipsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Корабли' }]} />
      <section className="portal-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-300/70 to-transparent"
        />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400/90">
              Реестр чертежей · Сверка 26.12.2026
            </div>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Каталог кораблей
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Полная база по BWIKI / Fandom / Moegirlpedia: по умолчанию показаны только активные
              чертежи. Сопротивление энергии мигрировано в явный процент.
            </p>
          </div>
          <div className="grid shrink-0 grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
            {[
              { label: 'Всего', value: SHIPS.length, tone: 'text-white' },
              { label: 'Активных', value: activeCount, tone: 'text-sky-300' },
              { label: 'Врем. (TE)', value: teCount, tone: 'text-amber-300' },
              { label: 'Бета/арх.', value: betaCount, tone: 'text-slate-300' },
              { label: 'NPC', value: npcCount, tone: 'text-slate-300' },
              { label: 'Вне игры', value: UNRELEASED_SHIPS.length, tone: 'text-slate-400' },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-lg border border-slate-800/85 bg-slate-950/70 px-3 py-2 text-center"
              >
                <div className={`font-mono text-base font-bold leading-none tabular-nums ${item.tone}`}>
                  {item.value}
                </div>
                <div className="mt-1 truncate font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/70 pt-4">
          {Object.entries(CLASS_META).map(([key, meta]) => (
            <Link
              key={key}
              href={`/ships/class/${meta.slug}/`}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/90 bg-slate-950/70 px-3 py-1 text-xs text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-200"
            >
              <span>{meta.pluralRu}</span>
              <span className="font-mono text-[10px] tabular-nums text-slate-500">
                {classCounts[key] ?? 0}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка каталога...</div>}>
        <ShipCatalogClient ships={catalogShips} />
      </Suspense>

      <details className="portal-card group overflow-hidden rounded-xl">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition hover:bg-slate-900/50">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-white">
                Нереализованные и лорные корабли
              </span>
              <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[11px] tabular-nums text-slate-300">
                {UNRELEASED_SHIPS.length}
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Отдельно от игрового каталога · источник BWIKI от {UNRELEASED_META.sourceUpdatedAt}
            </div>
          </div>
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition duration-200 group-open:rotate-180 group-open:text-sky-300" />
        </summary>
        <div className="border-t border-slate-800/80 px-5 pb-5 pt-4">
          <p className="text-xs leading-relaxed text-slate-400">{UNRELEASED_META.note}</p>
          <div className="mt-4 overflow-x-auto rounded-lg border border-slate-800/80">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-3 py-2.5">Название (RU предвар. / EN)</th>
                  <th className="px-3 py-2.5">Класс</th>
                  <th className="px-3 py-2.5">Фракция</th>
                  <th className="px-3 py-2.5">Источник / примечание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {UNRELEASED_SHIPS.map((u) => {
                  const theme = getFactionTheme(u.factionId);
                  return (
                    <tr key={u.slug} className="hover:bg-slate-900/40">
                      <td className="px-3 py-2.5">
                        <div className="font-medium text-slate-200">{u.nameRu ?? u.nameEn}</div>
                        {u.nameRu && <div className="font-mono text-[10px] text-slate-500">{u.nameEn}</div>}
                      </td>
                      <td className="px-3 py-2.5 text-slate-400">{CLASS_META[u.shipClass]?.labelRu ?? u.shipClass}</td>
                      <td className="px-3 py-2.5 text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                          <span>{FACTION_LABELS[u.factionId] ?? u.factionId}</span>
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-slate-400">{u.sourceNote}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-3 text-[11px] text-slate-500">
            Источник:{' '}
            <a href={UNRELEASED_META.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">
              BWIKI — Unreleased Ships List
            </a>
          </div>
        </div>
      </details>
    </div>
  );
}
