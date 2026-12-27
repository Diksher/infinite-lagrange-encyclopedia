import { AlertTriangle, CheckCircle2, ExternalLink, Info, ShieldAlert } from 'lucide-react';
import type { EntityMeta, VerificationStatus } from '@/lib/schema';
import { VERIFICATION_META } from '@/lib/site';
import { getSources } from '@/data/sources';

export function StatusBadge({ status, compact = false }: { status: VerificationStatus; compact?: boolean }) {
  const m = VERIFICATION_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${m.className}`}
      title={m.desc}
    >
      {status === 'official' && <CheckCircle2 className="h-3 w-3" />}
      {status === 'community_tested' && <Info className="h-3 w-3" />}
      {status === 'needs_verification' && <AlertTriangle className="h-3 w-3" />}
      {status === 'outdated' && <ShieldAlert className="h-3 w-3" />}
      {compact ? m.short : m.label}
    </span>
  );
}

const FIELD_LABELS: Record<string, string> = {
  cp: 'ОК',
  hp: 'HP',
  armor: 'Броня',
  warp: 'Варп',
  cruise: 'Круиз',
  antiShip: 'П/кор.',
  antiAir: 'ПВО',
  siege: 'Осада',
  energyResistancePct: 'Сопрот. энергии',
};

const formatField = (field: string) => FIELD_LABELS[field] ?? field.toUpperCase();

export function EntityMetaPanel({ meta }: { meta: EntityMeta }) {
  const sources = getSources(meta.sourceIds);
  return (
    <div className="portal-card space-y-4 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StatusBadge status={meta.status} />
          <span className="font-mono text-xs text-slate-400">
            Проверено: <span className="text-slate-200">{meta.lastVerifiedAt}</span>
          </span>
        </div>
      </div>

      {meta.conflicts && meta.conflicts.length > 0 && (
        <div className="space-y-2">
          {meta.conflicts.map((c, i) => (
            <div
              key={i}
              className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
                c.resolved
                  ? 'border-sky-400/35 bg-sky-500/10 text-sky-100'
                  : 'border-amber-400/45 bg-amber-500/10 text-amber-100'
              }`}
            >
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider">
                <AlertTriangle className="h-3.5 w-3.5" />
                {c.resolved ? `Расхождение источников (исправлено · поле: ${formatField(c.field)})` : `Требует проверки (конфликт · поле: ${formatField(c.field)})`}
              </div>
              <p>{c.summary}</p>
            </div>
          ))}
        </div>
      )}

      {meta.revisions && meta.revisions.length > 0 && (
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            История изменений характеристик
          </div>
          <div className="space-y-1.5">
            {meta.revisions.map((r, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded border border-slate-700/60 bg-slate-950/60 px-3 py-2 text-xs"
              >
                <span className="font-mono text-slate-400">{r.effectiveDate}</span>
                <span className="font-mono font-semibold text-amber-300">
                  {formatField(r.field)}: {String(r.oldValue ?? '—')} → {String(r.newValue ?? '—')}
                </span>
                <span className="text-slate-300">{r.reason}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {sources.length > 0 && (
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Источники ({sources.length})
          </div>
          <ul className="space-y-1.5 text-xs">
            {sources.map((src) => (
              <li key={src.id} className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    src.tier === 1
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : src.tier === 2
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  Ур.{src.tier}
                </span>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 hover:underline"
                >
                  {src.title}
                  <ExternalLink className="h-3 w-3" />
                </a>
                {src.note && <span className="text-slate-500">— {src.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
