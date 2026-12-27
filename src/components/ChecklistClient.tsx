'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckSquare, RotateCcw, Square } from 'lucide-react';
import type { ChecklistPhase } from '@/lib/schema';

const STORAGE_KEY = 'lagrange_portal_checklist_v1';

export function ChecklistClient({ phases }: { phases: ChecklistPhase[] }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggle = (id: string) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const total = phases.reduce((acc, p) => acc + p.tasks.length, 0);
  const completed = phases.reduce(
    (acc, p) => acc + p.tasks.filter((i) => done[i.id]).length,
    0,
  );

  return (
    <div className="space-y-6">
      <div className="portal-card flex flex-wrap items-center justify-between gap-4 rounded-xl p-5">
        <div className="flex-1">
          <div className="mb-1 flex justify-between font-mono text-xs">
            <span className="text-slate-300">
              Прогресс: <strong className="text-emerald-400">{completed}</strong> / {total}
            </span>
            <span className="text-slate-400">
              {total > 0 ? Math.round((completed / total) * 100) : 0}%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all"
              style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
            />
          </div>
        </div>
        <button
          onClick={() => {
            setDone({});
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {
              // ignore
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:text-rose-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Сбросить
        </button>
      </div>

      <div className="space-y-5">
        {phases.map((phase) => (
          <section key={phase.id} className="portal-card rounded-xl p-5">
            <div className="font-mono text-[11px] uppercase text-sky-400">{phase.code}</div>
            <h2 className="mt-1 text-lg font-bold text-white">{phase.title}</h2>
            <p className="mt-1 text-xs text-slate-400">{phase.subtitle}</p>
            <ul className="mt-4 space-y-2">
              {phase.tasks.map((task) => {
                const checked = Boolean(done[task.id]);
                return (
                  <li
                    key={task.id}
                    className={`rounded-lg border transition ${
                      checked
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
                        : 'border-slate-800 bg-slate-950/60 text-slate-200 hover:border-sky-400/40'
                    }`}
                  >
                    <button
                      onClick={() => toggle(task.id)}
                      className="flex w-full items-start gap-3 px-3.5 py-2.5 text-left text-xs"
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className={`font-semibold ${checked ? 'line-through opacity-80' : ''}`}>
                          {task.title}
                        </div>
                        <div className="mt-0.5 text-slate-400">{task.detail}</div>
                      </div>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          task.priority === 'critical'
                            ? 'bg-rose-500/20 text-rose-300'
                            : task.priority === 'recommended'
                              ? 'bg-sky-500/20 text-sky-300'
                              : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {task.priority === 'critical' ? 'Важно' : task.priority === 'recommended' ? 'Совет' : 'Опц.'}
                      </span>
                    </button>
                    {task.linkGuideSlug && (
                      <div className="border-t border-slate-800/60 px-3.5 py-1.5 pl-10">
                        <Link
                          href={`/guides/${task.linkGuideSlug}/`}
                          className="text-[11px] text-sky-400 hover:underline"
                        >
                          Открыть связанный гайд →
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
