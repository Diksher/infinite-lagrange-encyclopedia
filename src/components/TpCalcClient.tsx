'use client';

import { useState } from 'react';

export function TpCalcClient() {
  const [alpha, setAlpha] = useState(120);
  const [armor, setArmor] = useState(65);
  const [energyResist, setEnergyResist] = useState(10);
  const [isEnergy, setIsEnergy] = useState(false);
  const [bcTp, setBcTp] = useState(120);

  const effectivePhys = Math.max(alpha - armor, alpha * 0.1);
  const effectiveEnergy = alpha * (1 - energyResist / 100);
  const effective = isEnergy ? effectiveEnergy : effectivePhys;
  const mitigationPct = isEnergy
    ? energyResist
    : Math.round((1 - effective / Math.max(alpha, 1)) * 100);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Armor Mitigation Calculator */}
      <div className="portal-card space-y-5 rounded-xl p-6">
        <div>
          <h2 className="text-lg font-bold text-white">Калькулятор пробития брони</h2>
          <p className="mt-1 text-xs text-slate-400">
            Базовая модель: физический урон снижается на значение брони (но не ниже 10% альфа-урона); энергетический урон игнорирует физическую броню.
          </p>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <div className="mb-1 flex justify-between text-slate-300">
              <span>Урон за выстрел (Alpha)</span>
              <span className="font-mono font-bold text-sky-300">{alpha}</span>
            </div>
            <input
              type="range"
              min={10}
              max={600}
              step={5}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-slate-300">
              <span>Броня цели</span>
              <span className="font-mono font-bold text-amber-300">{armor}</span>
            </div>
            <input
              type="range"
              min={0}
              max={220}
              step={5}
              value={armor}
              onChange={(e) => setArmor(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2">
            <input
              type="checkbox"
              checked={isEnergy}
              onChange={(e) => setIsEnergy(e.target.checked)}
              className="accent-sky-400"
            />
            <span className="text-slate-200">Энергетическое оружие (ионное / плазменное / импульсное)</span>
          </label>

          {isEnergy && (
            <div>
              <div className="mb-1 flex justify-between text-slate-300">
                <span>Сопротивление энергии цели (%)</span>
                <span className="font-mono font-bold tabular-nums text-cyan-300">{energyResist}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={85}
                step={5}
                value={energyResist}
                onChange={(e) => setEnergyResist(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-center">
          <div>
            <div className="text-[11px] text-slate-400">Итоговый урон</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-400">
              {effective.toFixed(1)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">
              {isEnergy ? 'Срезано EM-защитой' : 'Срезано бронёй'}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-400">
              {mitigationPct}%
            </div>
          </div>
        </div>
      </div>

      {/* TP & Apex Readiness */}
      <div className="portal-card space-y-5 rounded-xl p-6">
        <div>
          <h2 className="text-lg font-bold text-white">Планировщик TP для линейных крейсеров</h2>
          <p className="mt-1 text-xs text-slate-400">
            Ориентир сообщества: для комфортного ввода 2-го линейного крейсера (BC) рекомендуется иметь от 200+ постоянных TP на основном корпусе (плюс учёт системы Apex с 05.11.2024).
          </p>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs text-slate-300">
            <span>Текущие постоянные TP на BC</span>
            <span className="font-mono font-bold text-sky-300">{bcTp} TP</span>
          </div>
          <input
            type="range"
            min={0}
            max={400}
            step={5}
            value={bcTp}
            onChange={(e) => setBcTp(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div
          className={`rounded-xl border p-4 text-xs leading-relaxed ${
            bcTp >= 200
              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
              : bcTp >= 100
                ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                : 'border-rose-400/35 bg-rose-500/10 text-rose-100'
          }`}
        >
          {bcTp >= 200 && (
            <>
              <strong>Готовность высокая ({bcTp} TP):</strong> основной линейный крейсер полностью раскрыт — можно вводить второй BC или начинать накопление Apex Proficiency.
            </>
          )}
          {bcTp >= 100 && bcTp < 200 && (
            <>
              <strong>Средняя прокачка ({bcTp} TP):</strong> лучше концентрировать все техноочки в один флагманский корпус (например, ST59, Spear of Uranus или Eternal Storm) и не распылять TP.
            </>
          )}
          {bcTp < 100 && (
            <>
              <strong>Ранняя стадия ({bcTp} TP):</strong> базовые крейсеры и эсминцы (Taurus, Callisto, Io, Ruby) обычно эффективнее по соотношению цена/результат, чем «голый» линейный крейсер.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
