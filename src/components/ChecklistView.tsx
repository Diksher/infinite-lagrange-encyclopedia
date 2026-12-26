import { ArrowUpRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import type { Locale, NavTab } from '../types';
import { CHECKLIST_PHASES } from '../data/checklist';
import { UI_TEXT, t } from '../data/i18n';

interface ChecklistViewProps {
  locale: Locale;
  checkedIds: Record<string, boolean>;
  onToggleTask: (id: string) => void;
  onReset: () => void;
  onNavigate: (tab: NavTab, targetId?: string) => void;
}

const PRIORITY_STYLE = {
  critical: 'border-amber-400/35 bg-amber-500/10 text-amber-300',
  recommended: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  optional: 'border-slate-600 bg-slate-800 text-slate-400',
};

export function ChecklistView({
  locale,
  checkedIds,
  onToggleTask,
  onReset,
  onNavigate,
}: ChecklistViewProps) {
  const allTasks = CHECKLIST_PHASES.flatMap((p) => p.tasks);
  const doneCount = allTasks.filter((task) => checkedIds[task.id]).length;
  const pct = allTasks.length > 0 ? Math.round((doneCount / allTasks.length) * 100) : 0;

  return (
    <div className="animate-hud-in space-y-6 pb-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {t(UI_TEXT.checklist.title, locale)}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">{t(UI_TEXT.checklist.subtitle, locale)}</p>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 self-start rounded-md border border-sky-200/15 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200 sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t(UI_TEXT.checklist.reset, locale)}
        </button>
      </div>

      {/* Overall Progress */}
      <div className="hud-card hud-corners rounded-xl p-5">
        <div className="flex items-center justify-between font-mono text-sm">
          <span className="text-slate-300">
            {t(UI_TEXT.checklist.completed, locale)}:{' '}
            <strong className="text-white">
              {doneCount} / {allTasks.length}
            </strong>
          </span>
          <span className="font-bold text-emerald-400">{pct}%</span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Phases */}
      <div className="space-y-5">
        {CHECKLIST_PHASES.map((phase) => {
          const pDone = phase.tasks.filter((task) => checkedIds[task.id]).length;
          const pPct = Math.round((pDone / phase.tasks.length) * 100);
          return (
            <section key={phase.id} className="hud-card rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex flex-col justify-between gap-2 border-b border-sky-200/10 pb-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-sky-400/35 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                      {phase.code}
                    </span>
                    <h2 className="text-lg font-semibold text-white">
                      {t(phase.title, locale)}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{t(phase.subtitle, locale)}</p>
                </div>
                <div className="font-mono text-xs text-emerald-300">
                  {pDone}/{phase.tasks.length} ({pPct}%)
                </div>
              </div>

              <div className="space-y-2.5">
                {phase.tasks.map((task) => {
                  const checked = !!checkedIds[task.id];
                  return (
                    <div
                      key={task.id}
                      className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 transition ${
                        checked
                          ? 'border-emerald-400/25 bg-emerald-500/5'
                          : 'border-sky-200/10 bg-slate-950/50 hover:border-sky-400/30'
                      }`}
                    >
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className="flex flex-1 items-start gap-3 text-left"
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                        )}
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-medium ${
                              checked ? 'text-slate-400 line-through' : 'text-slate-100'
                            }`}
                          >
                            {t(task.title, locale)}
                          </div>
                          <div className="mt-0.5 text-xs leading-relaxed text-slate-400">
                            {t(task.detail, locale)}
                          </div>
                        </div>
                      </button>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${PRIORITY_STYLE[task.priority]}`}
                        >
                          {t(UI_TEXT.checklist.priorities[task.priority], locale)}
                        </span>
                        {task.linkGuideId && (
                          <button
                            onClick={() => onNavigate('guides', task.linkGuideId)}
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-sky-400 hover:text-sky-300"
                          >
                            {t(UI_TEXT.checklist.openGuide, locale)}
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
