'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { CounterShip } from '@/lib/ship-projections';
import { ShipVisual } from './ShipVisual';

const THREATS = [
  {
    id: 'air',
    label: 'Авиация и торпедные корветы',
    desc: 'Флоты на Solar Whale / Marshal Crux / CV3000 с Vitas-B010, Mistral, Cellular Defender.',
    filter: (s: CounterShip) =>
      (s.antiAir ?? 0) >= 2000 || /пво|anti-air|перехват|interceptor/i.test(`${s.role} ${s.nameRu} ${s.nameEn}`),
    advice: 'Ставьте минимум 4–6 специализированных кораблей ПВО и истребителей перехвата. После патча 25.06.2024 ПВО поддерживает союзников в одном ряду.',
  },
  {
    id: 'tank',
    label: 'Тяжёлые танки (БК / тяж. крейсеры)',
    desc: 'ST59, Spear of Uranus, Chimera Heavy с высокой физической бронёй.',
    filter: (s: CounterShip) =>
      /ион|плазм|импульс|ion|plasma|pulse|энерг/i.test(`${s.nameRu} ${s.nameEn} ${s.variantRu} ${s.role}`),
    advice: 'Используйте энергетический урон (ионный, плазменный, импульсный), который игнорирует физическую броню.',
  },
  {
    id: 'siege',
    label: 'Города, станции и аванпосты',
    desc: 'Высокий запас прочности оборонительных сооружений и гарнизонов.',
    filter: (s: CounterShip) => (s.siege ?? 0) >= 5000 || /осад|siege/i.test(`${s.role} ${s.verdict}`),
    advice: 'Для быстрого захвата выделяйте отдельный осадный эшелон, а основной боевой флот держите на перехвате вражеского подкрепления.',
  },
  {
    id: 'sustain',
    label: 'Затяжные PvP / фарм пиратов',
    desc: 'Длинные серии боёв без возврата на базу.',
    filter: (s: CounterShip) =>
      /ремонт|поддерж|support|repair|танк|tank/i.test(`${s.role} ${s.nameEn}`) || (s.armor ?? 0) >= 120,
    advice: 'Комбинация прочного переднего ряда (высокая броня/HP) и ремонтных кораблей резко снижает затраты ресурсов и время простоя.',
  },
];

export function CountersClient({ ships }: { ships: CounterShip[] }) {
  const [active, setActive] = useState(THREATS[0].id);
  const threat = THREATS.find((t) => t.id === active) ?? THREATS[0];
  const picks = ships.filter(threat.filter).slice(0, 12);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {THREATS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
              active === t.id
                ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-sky-400/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="portal-card space-y-3 rounded-xl p-5">
        <h2 className="text-lg font-bold text-white">{threat.label}</h2>
        <p className="text-xs text-slate-400">{threat.desc}</p>
        <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 p-3 text-xs text-sky-100">
          <strong>Тактический совет:</strong> {threat.advice}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((s) => (
          <Link key={s.slug} href={`/ships/${s.slug}/`} className="portal-card group min-w-0 rounded-xl p-4">
            <ShipVisual imageUrl={s.imageUrl} alt={s.nameRu} shipClass={s.shipClass} factionId={s.factionId} size="card" />
            <div className="mt-2.5 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white group-hover:text-sky-300">{s.nameRu}</div>
                <div className="truncate font-mono text-[11px] text-slate-400">{s.nameEn}</div>
              </div>
              <span className="shrink-0 rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                {s.cp ?? 'Н/Д'} ОК
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-300">{s.role}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
