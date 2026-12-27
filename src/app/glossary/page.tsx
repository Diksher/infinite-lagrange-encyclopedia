import type { Metadata } from 'next';
import { GLOSSARY } from '@/data';
import { GLOSSARY_CATEGORY_LABELS } from '@/lib/site';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Глоссарий терминов Infinite Lagrange (RU / EN)',
  description:
    'Словарь основных терминов, сокращений и механик Infinite Lagrange: ОК (CP), TP, AP, DPM, Apex, UAV, суб-базы и другие.',
  alternates: { canonical: '/glossary/' },
};

export default function GlossaryPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Глоссарий' }]} />
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Глоссарий ({GLOSSARY.length})</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          Краткий словарь сокращений и игровых терминов на русском и английском языках.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {GLOSSARY.map((t) => (
          <div key={t.id} id={t.id} className="portal-card rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-mono text-sm font-bold text-sky-300">{t.term}</h2>
                <div className="font-mono text-[11px] text-slate-500">{t.termEn}</div>
              </div>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                {GLOSSARY_CATEGORY_LABELS[t.category] ?? t.category}
              </span>
            </div>
            <p className="mt-2 text-xs font-medium text-slate-200">{t.shortDef}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.fullDef}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
