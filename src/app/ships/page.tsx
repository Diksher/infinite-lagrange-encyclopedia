import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SHIPS, UNRELEASED_META, UNRELEASED_SHIPS } from '@/data';
import { CLASS_META, FACTION_LABELS } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShipCatalogClient } from '@/components/ShipCatalogClient';

const activeCount = SHIPS.filter((s) => s.catalogStatus === 'active').length;
const teCount = SHIPS.filter((s) => s.catalogStatus === 'temporary_te').length;
const betaCount = SHIPS.filter((s) => s.catalogStatus === 'beta_archived').length;
const npcCount = SHIPS.filter((s) => s.catalogStatus === 'npc').length;

export const metadata: Metadata = {
  title: `Каталог кораблей Infinite Lagrange (${SHIPS.length} записей + ${UNRELEASED_SHIPS.length} нереализованных)`,
  description:
    'Полный русскоязычный каталог кораблей Infinite Lagrange (Star Hunter), собранный по BWIKI, Fandom, Moegirlpedia и патчноутам NetEase: активные чертежи, временные (TE), бета/архив, NPC-крепости и отдельный список нереализованных кораблей.',
  alternates: { canonical: '/ships/' },
};

export default function ShipsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Корабли' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Каталог кораблей</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          В базе <strong className="text-white">{SHIPS.length}</strong> записей:{' '}
          <strong className="text-sky-300">{activeCount}</strong> активных чертежей,{' '}
          <strong className="text-slate-200">{teCount}</strong> временных (TE),{' '}
          <strong className="text-slate-200">{betaCount}</strong> бета/архивных/гражданских и{' '}
          <strong className="text-slate-200">{npcCount}</strong> NPC-объектов. По умолчанию показаны
          только активные корабли. Все характеристики сверены по BWIKI / Fandom / Moegirlpedia на
          26.12.2026; сопротивление энергии мигрировано в явный процент.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(CLASS_META).map(([key, meta]) => (
            <Link
              key={key}
              href={`/ships/class/${meta.slug}/`}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
            >
              {meta.pluralRu}
            </Link>
          ))}
        </div>
      </div>

      <Suspense fallback={<div className="portal-card rounded-xl p-8 text-sm text-slate-400">Загрузка каталога...</div>}>
        <ShipCatalogClient ships={SHIPS} />
      </Suspense>

      <details className="portal-card rounded-xl p-5">
        <summary className="cursor-pointer list-none font-semibold text-white">
          Нереализованные и лорные корабли ({UNRELEASED_SHIPS.length}) — отдельно от игрового каталога
          <span className="ml-2 text-xs font-normal text-slate-400">
            (нажмите, чтобы развернуть; источник BWIKI от {UNRELEASED_META.sourceUpdatedAt})
          </span>
        </summary>
        <p className="mt-2 text-xs text-slate-400">{UNRELEASED_META.note}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-2 pr-3">Название (RU предварительно / EN)</th>
                <th className="py-2 pr-3">Класс</th>
                <th className="py-2 pr-3">Фракция</th>
                <th className="py-2">Источник / примечание</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {UNRELEASED_SHIPS.map((u) => (
                <tr key={u.slug}>
                  <td className="py-2 pr-3">
                    <div className="font-medium text-slate-200">{u.nameRu ?? u.nameEn}</div>
                    {u.nameRu && <div className="font-mono text-[10px] text-slate-500">{u.nameEn}</div>}
                  </td>
                  <td className="py-2 pr-3 text-slate-400">{CLASS_META[u.shipClass]?.labelRu ?? u.shipClass}</td>
                  <td className="py-2 pr-3 text-slate-400">{FACTION_LABELS[u.factionId] ?? u.factionId}</td>
                  <td className="py-2 text-slate-400">{u.sourceNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 text-[11px] text-slate-500">
          Источник:{' '}
          <a href={UNRELEASED_META.sourceUrl} target="_blank" rel="noreferrer" className="text-sky-400 underline">
            BWIKI — Unreleased Ships List
          </a>
        </div>
      </details>
    </div>
  );
}
