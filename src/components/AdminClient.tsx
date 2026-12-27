'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Download, FileJson } from 'lucide-react';
import type { PatchUpdate, ShipRecord } from '@/lib/schema';
import { StatusBadge } from './StatusBadge';

export function AdminClient({
  ships,
  updates,
}: {
  ships: ShipRecord[];
  updates: PatchUpdate[];
}) {
  const [draftJson, setDraftJson] = useState('');
  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  const conflictShips = ships.filter((s) => s.meta.conflicts && s.meta.conflicts.length > 0);
  const unverifiedShips = ships.filter((s) => s.meta.status === 'needs_verification');
  const recheckPatches = updates.filter((u) => u.requiresRecheck);

  const exportCsv = () => {
    const csvCell = (val: string | number | null | undefined) => {
      const str = String(val ?? '');
      const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const header = 'slug,nameRu,nameEn,shipClass,factionId,cp,hp,armor,f2pRating,status,lastVerifiedAt';
    const rows = ships.map((s) =>
      [
        csvCell(s.slug),
        csvCell(s.nameRu),
        csvCell(s.nameEn),
        csvCell(s.shipClass),
        csvCell(s.factionId),
        s.cp ?? '',
        s.hp ?? '',
        s.armor ?? '',
        csvCell(s.f2pRating),
        csvCell(s.meta.status),
        csvCell(s.meta.lastVerifiedAt),
      ].join(','),
    );
    const blob = new Blob([header + '\n' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lagrange-ships-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(ships, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lagrange-ships-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const validateDraft = () => {
    try {
      const parsed = JSON.parse(draftJson);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      const errors: string[] = [];
      for (const item of arr) {
        if (!item.slug || !item.nameRu || !item.meta?.status) {
          errors.push(`Запись без обязательных полей slug/nameRu/meta.status: ${JSON.stringify(item).slice(0, 80)}`);
        }
      }
      if (errors.length === 0) {
        setValidationMsg(`OK: проверено ${arr.length} записей — формат валиден для черновика (автопубликация отключена).`);
      } else {
        setValidationMsg(`Ошибки: ${errors.join('; ')}`);
      }
    } catch (e) {
      setValidationMsg(`Ошибка JSON: ${(e as Error).message}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
        >
          <Download className="h-4 w-4" />
          Экспорт кораблей CSV ({ships.length})
        </button>
        <button
          onClick={exportJson}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
        >
          <FileJson className="h-4 w-4 text-sky-400" />
          Экспорт JSON
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="portal-card rounded-xl p-4">
          <div className="font-mono text-2xl font-bold text-amber-400">{conflictShips.length}</div>
          <div className="text-xs text-slate-400">Кораблей с логом конфликтов</div>
        </div>
        <div className="portal-card rounded-xl p-4">
          <div className="font-mono text-2xl font-bold text-rose-400">{unverifiedShips.length}</div>
          <div className="text-xs text-slate-400">Со статусом «Требует проверки»</div>
        </div>
        <div className="portal-card rounded-xl p-4">
          <div className="font-mono text-2xl font-bold text-sky-400">{recheckPatches.length}</div>
          <div className="text-xs text-slate-400">Патчей в очереди перепроверки</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="portal-card space-y-3 rounded-xl p-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            Открытые проверки и конфликты
          </h2>
          <ul className="space-y-2 text-xs">
            {unverifiedShips.map((s) => (
              <li key={s.slug} className="flex items-center justify-between gap-2 rounded border border-slate-800 bg-slate-950/60 px-3 py-2">
                <Link href={`/ships/${s.slug}/`} className="font-medium text-white hover:text-sky-300">
                  {s.nameRu} ({s.nameEn})
                </Link>
                <StatusBadge status={s.meta.status} compact />
              </li>
            ))}
          </ul>
        </div>

        <div className="portal-card space-y-3 rounded-xl p-5">
          <h2 className="text-base font-bold text-white">Импорт / проверка черновика JSON</h2>
          <p className="text-xs text-slate-400">
            Локальная валидация перед коммитом в репозиторий. Критические характеристики не публикуются автоматически без ручной проверки источника.
          </p>
          <textarea
            value={draftJson}
            onChange={(e) => setDraftJson(e.target.value)}
            rows={5}
            placeholder='{"slug":"test-ship","nameRu":"Тест","meta":{"status":"needs_verification"}}'
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-slate-200 outline-none focus:border-sky-400"
          />
          <button
            onClick={validateDraft}
            className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
          >
            Проверить черновик
          </button>
          {validationMsg && (
            <div className="rounded border border-slate-700 bg-slate-950/80 p-2.5 font-mono text-[11px] text-slate-200">
              {validationMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
