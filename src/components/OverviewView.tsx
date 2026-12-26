import {
  ArrowRight,
  BookA,
  BookOpen,
  CheckSquare,
  Layers,
  Rocket,
  Shield,
  Sparkles,
} from 'lucide-react';
import type { Locale, NavTab } from '../types';
import { GUIDES } from '../data/guides';
import { SHIPS } from '../data/ships';
import { GLOSSARY_TERMS } from '../data/glossary';
import { UI_TEXT, t } from '../data/i18n';

interface OverviewViewProps {
  locale: Locale;
  onNavigate: (tab: NavTab, targetId?: string) => void;
  checklistDone: number;
  checklistTotal: number;
}

export function OverviewView({
  locale,
  onNavigate,
  checklistDone,
  checklistTotal,
}: OverviewViewProps) {
  const pct = checklistTotal > 0 ? Math.round((checklistDone / checklistTotal) * 100) : 0;

  const roadmapSteps = [
    {
      code: '01',
      title: { ru: 'Первые 2 часа', en: 'First 2 Hours' },
      desc: {
        ru: 'Порядок апгрейдов базы, добыча и безопасный фарм каперов.',
        en: 'Base upgrade rush, mining deployment, and early privateer farming.',
      },
      tab: 'guides' as NavTab,
      targetId: 'first-2-hours',
      accent: 'text-sky-400 border-sky-400/30',
    },
    {
      code: '02',
      title: { ru: 'F2P-экономика', en: 'F2P Economy' },
      desc: {
        ru: 'Куда тратить Проксима, техфайлы и сброс тех-очков.',
        en: 'Proxima spending, tech files, and seasonal TP restoration.',
      },
      tab: 'guides' as NavTab,
      targetId: 'f2p-economy',
      accent: 'text-amber-400 border-amber-400/30',
    },
    {
      code: '03',
      title: { ru: 'Боёвка и ряды', en: 'Combat & Rows' },
      desc: {
        ru: 'Почему плоская броня режет пулемёты и как работает построение.',
        en: 'How flat armor affects DPH and why frontline tanks matter.',
      },
      tab: 'guides' as NavTab,
      targetId: 'combat-basics',
      accent: 'text-emerald-400 border-emerald-400/30',
    },
    {
      code: '04',
      title: { ru: 'Твой первый флот', en: 'First Fleet' },
      desc: {
        ru: 'Подберите FG300, AC721, CAS066 и ST59 под свой лимит ОК.',
        en: 'Assemble FG300, AC721, CAS066, and ST59 within your CP cap.',
      },
      tab: 'fleet' as NavTab,
      targetId: undefined,
      accent: 'text-sky-300 border-sky-300/30',
    },
  ];

  const modules = [
    {
      tab: 'guides' as NavTab,
      icon: BookOpen,
      color: 'text-sky-400',
      badge: `${GUIDES.length}`,
      title: { ru: 'Библиотека гайдов', en: 'Guide Library' },
      desc: {
        ru: 'Статьи с оглавлением, таблицами и интерактивными подсказками терминов прямо в тексте.',
        en: 'Structured articles with tables, callouts, and clickable inline glossary tooltips.',
      },
    },
    {
      tab: 'ships' as NavTab,
      icon: Rocket,
      color: 'text-amber-400',
      badge: `${SHIPS.length}`,
      title: { ru: 'Каталог кораблей', en: 'Ship Catalog' },
      desc: {
        ru: 'Фильтры по классу, ряду и стартовой доступности + приоритеты прокачки тех-очков.',
        en: 'Filter starter hulls by class, row, and availability with TP upgrade notes.',
      },
    },
    {
      tab: 'fleet' as NavTab,
      icon: Shield,
      color: 'text-sky-300',
      badge: 'CP',
      title: { ru: 'Сборщик флота', en: 'Fleet Builder' },
      desc: {
        ru: 'Живой подсчёт очков командования, распределения по рядам, HP и суммарного трюма.',
        en: 'Live Command Point cap tracking, row breakdown, total HP, and cargo stats.',
      },
    },
    {
      tab: 'checklist' as NavTab,
      icon: CheckSquare,
      color: 'text-emerald-400',
      badge: `${pct}%`,
      title: { ru: 'Чек-лист новичка', en: 'Starter Checklist' },
      desc: {
        ru: 'Пошаговый список задач по фазам с автоматическим сохранением в браузере.',
        en: 'Phase-by-phase beginner tasks saved automatically in localStorage.',
      },
    },
    {
      tab: 'glossary' as NavTab,
      icon: BookA,
      color: 'text-emerald-300',
      badge: `${GLOSSARY_TERMS.length}`,
      title: { ru: 'Глоссарий терминов', en: 'Glossary' },
      desc: {
        ru: 'Быстрая расшифровка сленга: ОК, TP, эвазия, альфа-урон, варп, хаб и соглашения.',
        en: 'Fast lookup for game slang: CP, TP, evasion, alpha DPH, warp, hub, and agreements.',
      },
    },
    {
      tab: 'guides' as NavTab,
      targetId: 'author-template',
      icon: Layers,
      color: 'text-amber-300',
      badge: 'TPL',
      title: { ru: 'Шаблон статьи', en: 'Article Template' },
      desc: {
        ru: 'Посмотрите готовые блоки оформления — сюда удобно добавлять ваши новые тексты.',
        en: 'Preview ready-made blocks designed for plugging in your own future guides.',
      },
    },
  ];

  return (
    <div className="animate-hud-in space-y-10 pb-12">
      {/* Hero section with custom Lagrange Gate art */}
      <section className="hud-corners relative overflow-hidden rounded-xl border border-sky-300/20 bg-[#080c12]">
        <img
          src="./hero-lagrange.jpg"
          alt="Lagrange Star Gate"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c12] via-[#080c12]/88 to-[#080c12]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c12]/90 via-transparent to-transparent" />

        <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-10 sm:py-16 lg:py-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-sky-300">
            <Sparkles className="h-3 w-3 text-amber-400" />
            {t(UI_TEXT.hero.badge, locale)}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
            {t(UI_TEXT.hero.title, locale)}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {t(UI_TEXT.hero.subtitle, locale)}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('checklist')}
              className="inline-flex items-center gap-2 rounded-md bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.28)] transition hover:bg-sky-400"
            >
              <CheckSquare className="h-4 w-4" />
              {t(UI_TEXT.hero.ctaStart, locale)}
            </button>
            <button
              onClick={() => onNavigate('guides')}
              className="inline-flex items-center gap-2 rounded-md border border-sky-200/20 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur transition hover:border-sky-400/50 hover:text-white"
            >
              <BookOpen className="h-4 w-4 text-sky-400" />
              {t(UI_TEXT.hero.ctaGuides, locale)}
            </button>
            <button
              onClick={() => onNavigate('fleet')}
              className="inline-flex items-center gap-2 rounded-md border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 transition hover:bg-amber-500/20"
            >
              <Shield className="h-4 w-4" />
              {t(UI_TEXT.hero.ctaFleet, locale)}
            </button>
          </div>
        </div>
      </section>

      {/* Telemetry metrics strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {[
          { label: t(UI_TEXT.overview.metrics.guides, locale), value: GUIDES.length, color: 'text-sky-400' },
          { label: t(UI_TEXT.overview.metrics.ships, locale), value: SHIPS.length, color: 'text-amber-400' },
          { label: t(UI_TEXT.overview.metrics.terms, locale), value: GLOSSARY_TERMS.length, color: 'text-emerald-400' },
          {
            label: t(UI_TEXT.overview.metrics.checklist, locale),
            value: `${checklistDone}/${checklistTotal}`,
            color: 'text-sky-300',
          },
        ].map((metric) => (
          <div key={metric.label} className="hud-card rounded-lg px-4 py-3.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {metric.label}
            </div>
            <div className={`mt-1 font-mono text-2xl font-bold ${metric.color}`}>
              {metric.value}
            </div>
          </div>
        ))}
      </section>

      {/* Beginner roadmap */}
      <section>
        <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {t(UI_TEXT.overview.roadmapTitle, locale)}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {t(UI_TEXT.overview.roadmapSub, locale)}
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {roadmapSteps.map((step) => (
            <button
              key={step.code}
              onClick={() => onNavigate(step.tab, step.targetId)}
              className="hud-card group flex flex-col justify-between rounded-lg p-5 text-left"
            >
              <div>
                <span
                  className={`inline-block rounded border px-2 py-0.5 font-mono text-xs font-semibold ${step.accent}`}
                >
                  STEP {step.code}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-100 group-hover:text-sky-300">
                  {t(step.title, locale)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {t(step.desc, locale)}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-sky-400 opacity-80 transition group-hover:translate-x-1 group-hover:opacity-100">
                <span>{locale === 'ru' ? 'Перейти' : 'Open'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Modules */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">
          {t(UI_TEXT.overview.modulesTitle, locale)}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.title.en}
                onClick={() => onNavigate(mod.tab, mod.targetId)}
                className="hud-card group flex flex-col rounded-lg p-5 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-sky-200/15 bg-slate-900/90">
                    <Icon className={`h-4 w-4 ${mod.color}`} />
                  </div>
                  <span className="rounded border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-300">
                    {mod.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-sky-300">
                  {t(mod.title, locale)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {t(mod.desc, locale)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Author workflow note */}
      <section className="hud-card hud-corners rounded-lg border-amber-400/25 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
              {locale === 'ru' ? 'АКТУАЛЬНОСТЬ · ВОЛНА 2 (2025–2026)' : 'UPDATED · WAVE 2 (2025–2026)'}
            </div>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {t(UI_TEXT.overview.skeletonNoteTitle, locale)}
            </h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-300">
              {t(UI_TEXT.overview.skeletonNoteText, locale)}
            </p>
          </div>
          <button
            onClick={() => onNavigate('guides', 'author-template')}
            className="shrink-0 rounded-md border border-amber-400/35 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-500/20"
          >
            {locale === 'ru' ? 'Открыть шаблон статьи' : 'View Article Template'}
          </button>
        </div>
      </section>
    </div>
  );
}
