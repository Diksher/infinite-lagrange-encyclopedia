import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckSquare,
  Crosshair,
  Database,
  GitCompare,
  Layers,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { FACTIONS, GUIDES, MECHANICS, PATCH_UPDATES, SHIPS, SOURCES, getPortalStats } from '@/data';
import { BASE_PATH, CLASS_META, pluralRu } from '@/lib/site';
import { StatusBadge } from '@/components/StatusBadge';
import { ShipSilhouette } from '@/components/ShipSilhouette';
import { ShipVisual } from '@/components/ShipVisual';

export default function HomePage() {
  const stats = getPortalStats();
  const communityCount = SHIPS.filter((s) => s.meta.status === 'community_tested').length;
  const recheckPatches = PATCH_UPDATES.slice(0, 4);
  const conflictShips = SHIPS.filter((s) => s.meta.conflicts && s.meta.conflicts.length > 0).slice(0, 4);
  const starterCount = SHIPS.filter((s) => s.starterGuaranteed).length;
  const featuredShips = ['fg300-armored', 'taurus-pulse', 'st59-defensive', 'warspite']
    .map((slug) => SHIPS.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const featuredGuides = GUIDES.slice(0, 5);
  const synergyGuide = GUIDES.find((g) => g.slug === 'fleet-synergy');

  return (
    <div className="space-y-12 sm:space-y-14">
      {/* Hero section — dramatic Lagrange Gate showcase + above-the-fold telemetry strip */}
      <section className="hud-frame relative overflow-hidden rounded-2xl border border-sky-400/25 bg-[#060d16] shadow-[0_24px_60px_-24px_rgba(14,165,233,0.3)]">
        <img
          src={`${BASE_PATH}/hero-lagrange.jpg`}
          alt="Врата Лагранжа — Infinite Lagrange"
          className="absolute inset-0 h-full w-full object-cover object-[72%_42%] opacity-60 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b12]/95 via-[#060b12]/72 to-[#060b12]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060b12]/92 via-transparent to-[#060b12]/30" />

        <div className="relative z-10 flex flex-col justify-between">
          <div className="max-w-3xl px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-14">
            <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-sky-400/35 bg-sky-950/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-sm sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>Русская база знаний · 2026</span>
            </div>
            <h1 className="max-w-2xl text-[28px] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Энциклопедия и конструктор флота{' '}
              <span className="whitespace-nowrap bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Infinite Lagrange
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Понятный старт для новичков и сверенные данные для командиров: характеристики и
              схемы кораблей, проверка источников, конструктор флота и актуальные гайды по патчам
              2025–2026 годов.
            </p>

            {/* Mobile-clean CTA grid / single-row on desktop */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-nowrap sm:items-center sm:gap-3">
              <Link
                href="/guides/first-2-hours/"
                className="col-span-2 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(56,189,248,0.8)] transition hover:bg-sky-300 sm:col-span-1"
              >
                <Rocket className="h-4 w-4 shrink-0" />
                Я новичок — с чего начать
              </Link>
              <Link
                href="/tools/builder/"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-sky-400/45 bg-slate-950/70 px-4 py-2.5 text-xs font-semibold text-sky-200 backdrop-blur-sm transition hover:border-sky-300 hover:bg-sky-500/15 sm:gap-2 sm:px-5 sm:text-sm"
              >
                <Wrench className="h-4 w-4 shrink-0" />
                Конструктор
              </Link>
              <Link
                href="/ships/"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-600/80 bg-slate-950/70 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-sky-400/60 sm:gap-2 sm:px-5 sm:text-sm"
              >
                <Database className="h-4 w-4 shrink-0 text-sky-400" />
                Корабли ({stats.ships})
              </Link>
            </div>
          </div>

          {/* Embedded tactical telemetry strip */}
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-800/80 border-t border-slate-800/80 bg-[#050911]/82 backdrop-blur-md sm:grid-cols-4 sm:divide-y-0">
            {[
              { value: stats.ships, label: 'Кораблей в базе', sub: `${starterCount} стартовых`, tone: 'text-sky-300' },
              { value: stats.officialCount + communityCount, label: 'Сверено по базам', sub: `${stats.officialCount} офиц. · ${stats.needsCheckCount} на проверке`, tone: 'text-emerald-300' },
              { value: stats.guides + stats.mechanics, label: 'Гайдов и механик', sub: `${GUIDES.length} гайдов · ${MECHANICS.length} мех.`, tone: 'text-amber-300' },
              { value: Object.keys(SOURCES).length, label: 'Источников в реестре', sub: `${stats.updates} патчей`, tone: 'text-cyan-300' },
            ].map((t) => (
              <div key={t.label} className="min-w-0 px-4 py-3 sm:px-6 sm:py-3.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                  <span className={`font-mono text-xl font-bold leading-tight tabular-nums sm:text-2xl ${t.tone}`}>
                    {t.value}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-slate-200 sm:mt-0 sm:text-xs">
                    {t.label}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-400">{t.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner 4-Step Path */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-sky-400">
              Маршрут старта
            </div>
            <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">
              Путь новичка: первые 4 шага
            </h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Пройдите разделы по порядку, чтобы не потратить стартовые ресурсы и техноочки впустую.
            </p>
          </div>
          <Link href="/glossary/" className="text-xs font-medium text-sky-400 hover:underline">
            Непонятные слова? Глоссарий →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              href: '/guides/first-2-hours/',
              title: 'Первые 2 часа в игре',
              desc: 'Что строить на базе сразу, как отправлять шахтёры и не потерять первые ресурсы.',
              icon: BookOpen,
              accent: 'from-sky-400/70',
              pill: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
            },
            {
              step: '02',
              href: '/checklist/',
              title: 'Чек-лист новичка',
              desc: 'Отмечайте выполненные задачи первых дней — прогресс сохраняется в браузере.',
              icon: CheckSquare,
              accent: 'from-emerald-400/70',
              pill: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
            },
            {
              step: '03',
              href: '/ships/?starter=1',
              title: `Стартовые корабли (${starterCount})`,
              desc: 'Только те модели, которые гарантированно получает каждый игрок (FG300, AC721, CAS066, ST59).',
              icon: Database,
              accent: 'from-cyan-400/70',
              pill: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
            },
            {
              step: '04',
              href: '/guides/combat-basics/',
              title: 'Как работает бой',
              desc: 'Ряды (передний/средний/задний), плоская броня, щиты и почему нельзя мешать всё подряд.',
              icon: ShieldCheck,
              accent: 'from-amber-400/70',
              pill: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="portal-card group relative flex flex-col justify-between overflow-hidden rounded-xl p-4"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.accent} to-transparent`}
                />
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${item.pill}`}>
                      ШАГ {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-slate-400 transition group-hover:text-sky-300" />
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-300">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                  Открыть <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Spotlight ships */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              Ключевые корпуса
            </div>
            <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">Популярные корабли</h2>
          </div>
          <Link href="/ships/" className="text-xs font-medium text-sky-400 hover:underline">
            Смотреть все {stats.ships} →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredShips.map((s) => (
            <Link key={s.slug} href={`/ships/${s.slug}/`} className="portal-card group min-w-0 rounded-xl p-3.5">
              <ShipVisual imageUrl={s.imageUrl} alt={s.nameRu} shipClass={s.shipClass} factionId={s.factionId} size="card" />
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white group-hover:text-sky-300">
                    {s.nameRu}
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-400">
                    {CLASS_META[s.shipClass]?.labelRu} · ОК: {s.cp ?? 'Н/Д'}
                  </div>
                </div>
                <span className="shrink-0 rounded border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                  {s.f2pRating}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Core Competitive Tools */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
              Тактический комплекс
            </div>
            <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">
              Интерактивные инструменты
            </h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Считают актуальный лимит очков командования (ОК) и подсказывают, чем усилить флот.
            </p>
          </div>
          {synergyGuide && (
            <Link
              href={`/guides/${synergyGuide.slug}/`}
              className="rounded-md border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20"
            >
              Новое: синергия флота 2025–2026 →
            </Link>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: '/tools/builder/',
              title: 'Конструктор флота',
              desc: 'Лимит 200–500 ОК, ряды, оценка ПВО/живучести, список слабых мест и копирование состава.',
              icon: Wrench,
              badge: 'Флагман',
              iconBox: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
            },
            {
              href: '/tools/compare/',
              title: 'Сравнение кораблей',
              desc: 'До 4 моделей рядом: ОК, HP, броня, скорость, HP/ОК и честная пометка Н/Д.',
              icon: GitCompare,
              badge: 'До 4 шт.',
              iconBox: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
            },
            {
              href: '/tools/tp-calc/',
              title: 'Калькулятор TP и брони',
              desc: 'Формула пробития брони и оценка готовности линейных крейсеров по техноочкам.',
              icon: Calculator,
              badge: 'Формулы',
              iconBox: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
            },
            {
              href: '/tools/counters/',
              title: 'Поиск контрмер',
              desc: 'Выберите угрозу (авиация, тяжёлые танки, осада) и получите рекомендованные корабли.',
              icon: Crosshair,
              badge: 'PvP / PvE',
              iconBox: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="portal-card group flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="mb-3.5 flex items-center justify-between">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${tool.iconBox}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-sky-300">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{tool.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                  Открыть <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Ship Classes */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Реестр классов
            </div>
            <h2 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">Классы кораблей</h2>
          </div>
          <Link href="/ships/" className="text-xs font-medium text-sky-400 hover:underline">
            Все {stats.ships} корабля →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(CLASS_META).map(([key, meta]) => {
            const count = SHIPS.filter((s) => s.shipClass === key).length;
            return (
              <Link
                key={key}
                href={`/ships/class/${meta.slug}/`}
                className="portal-card group flex flex-col justify-between rounded-xl p-4"
              >
                <div className="mb-2.5 flex items-center justify-center rounded-lg border border-slate-800/70 bg-slate-950/60 px-2 py-2.5">
                  <ShipSilhouette
                    shipClass={key as keyof typeof CLASS_META}
                    className="h-8 w-full opacity-80 transition group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-sky-300">
                    {meta.pluralRu}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                    {count} {pluralRu(count, 'запись', 'записи', 'записей')}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Guides + Mechanics + Factions quick strip */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="portal-card flex min-w-0 flex-col justify-between rounded-xl p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">База механик</h2>
              <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                {MECHANICS.length}
              </span>
            </div>
            <ul className="space-y-2 text-xs">
              {MECHANICS.slice(0, 5).map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/mechanics/${m.slug}/`}
                    className="flex items-start gap-2 rounded-md px-1.5 py-1 text-slate-300 transition hover:bg-slate-800/60 hover:text-sky-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/70" />
                    <span>{m.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/mechanics/" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:underline">
            Открыть все механики <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="portal-card flex min-w-0 flex-col justify-between rounded-xl p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Гайды и тактика</h2>
              <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                {GUIDES.length}
              </span>
            </div>
            <ul className="space-y-2 text-xs">
              {featuredGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}/`}
                    className="flex items-start gap-2 rounded-md px-1.5 py-1 text-slate-300 transition hover:bg-slate-800/60 hover:text-sky-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70" />
                    <span>{g.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/guides/" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:underline">
            Все гайды и стратегии <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="portal-card flex min-w-0 flex-col justify-between rounded-xl p-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Фракции и компании</h2>
              <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                {FACTIONS.length}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs">
              {FACTIONS.map((f) => (
                <li key={f.id} className="flex items-center justify-between gap-2 rounded-md px-1.5 py-1 text-slate-300">
                  <span className="truncate">{f.nameRu}</span>
                  <span className="shrink-0 font-mono text-[10px] text-slate-500">{f.nameEn}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/factions/" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:underline">
            Подробнее о компаниях <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Audit & Updates */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="portal-card min-w-0 space-y-4 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              Проверка расхождений
            </h2>
            <Link href="/updates/" className="text-xs text-sky-400 hover:underline">
              Все патчи →
            </Link>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Мы не копируем устаревшие таблицы Wiki вслепую. Ниже — корабли с зафиксированными
            исправлениями ребаланса или открытыми конфликтами источников:
          </p>
          <ul className="space-y-2.5">
            {conflictShips.map((ship) => (
              <li key={ship.slug}>
                <Link
                  href={`/ships/${ship.slug}/`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-950/65 px-3.5 py-2.5 transition hover:border-amber-400/45"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">{ship.nameRu}</div>
                    <div className="truncate font-mono text-[11px] text-slate-400">
                      {ship.nameEn} · ОК: {ship.cp ?? 'Н/Д'}
                    </div>
                  </div>
                  <StatusBadge status={ship.meta.status} compact />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="portal-card min-w-0 space-y-4 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Layers className="h-5 w-5 text-sky-400" />
              Свежие обновления
            </h2>
            <Link href="/updates/" className="text-xs text-sky-400 hover:underline">
              Хронология →
            </Link>
          </div>
          <ul className="space-y-2.5">
            {recheckPatches.map((p) => (
              <li
                key={p.id}
                className="rounded-lg border border-slate-800/90 bg-slate-950/65 px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-sky-400">{p.date}</span>
                  <span className="rounded border border-slate-700/70 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                    Источник ур.{p.tier}
                  </span>
                </div>
                <div className="mt-1 text-sm font-medium text-white">{p.title}</div>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{p.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Editorial honesty banner */}
      <section className="rounded-xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/8 via-emerald-500/4 to-transparent p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="text-xs leading-relaxed text-slate-300">
            <strong className="text-emerald-300">Политика достоверности портала:</strong> мы никогда
            не выдумываем недостающие характеристики. Если официального значения нет (например, для
            ряда показателей <span className="font-mono">Warspite</span>,{' '}
            <span className="font-mono">FSV830</span>, <span className="font-mono">Ediacaran</span>),
            в карточке честно указано <span className="font-mono">Н/Д</span> и статус «Требует
            проверки». Схемы и изображения моделей имеют ссылки на первоисточник.
          </div>
        </div>
      </section>
    </div>
  );
}
