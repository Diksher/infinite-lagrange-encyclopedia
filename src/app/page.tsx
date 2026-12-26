import Link from 'next/link';
import { MobileHomeExperience } from '@/components/MobileHomeExperience';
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
import { FACTIONS, GUIDES, MECHANICS, PATCH_UPDATES, SHIPS, getPortalStats } from '@/data';
import { BASE_PATH, CLASS_META } from '@/lib/site';
import { StatusBadge } from '@/components/StatusBadge';
import { ShipSilhouette } from '@/components/ShipSilhouette';
import { ShipVisual } from '@/components/ShipVisual';

export default function HomePage() {
  const stats = getPortalStats();
  const recheckPatches = PATCH_UPDATES.filter((p) => p.requiresRecheck).slice(0, 4);
  const conflictShips = SHIPS.filter((s) => s.meta.conflicts && s.meta.conflicts.length > 0).slice(0, 4);
  const starterCount = SHIPS.filter((s) => s.starterGuaranteed).length;
  const featuredShips = ['fg300-armored', 'taurus-pulse', 'st59-defensive', 'warspite']
    .map((slug) => SHIPS.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const featuredGuides = GUIDES.slice(0, 4);

  return (
    <div className="space-y-12 home-page-content">
      <MobileHomeExperience />
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-2xl border border-sky-400/20 bg-[#080f18]">
        <img
          src={`${BASE_PATH}/hero-lagrange.jpg`}
          alt="Врата Лагранжа — Infinite Lagrange"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b11] via-[#070b11]/85 to-[#070b11]/35" />
        <div className="relative z-10 max-w-3xl px-6 py-12 sm:px-10 sm:py-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            Русскоязычная база знаний · Актуально на 2026 год
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Энциклопедия и конструктор флота <span className="text-sky-400">Infinite Lagrange</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Понятный старт для новичков и точные данные для командиров: реальные изображения кораблей,
            проверка достоверности цифр, конструктор флота и гайды на русском языке.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/guides/first-2-hours/"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Rocket className="h-4 w-4" />
              Я новичок — с чего начать
            </Link>
            <Link
              href="/tools/builder/"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-400/45 bg-sky-500/10 px-5 py-2.5 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/20"
            >
              <Wrench className="h-4 w-4" />
              Конструктор флота
            </Link>
            <Link
              href="/ships/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400/50"
            >
              <Database className="h-4 w-4 text-sky-400" />
              Корабли ({stats.ships})
            </Link>
          </div>
        </div>
      </section>

      {/* Beginner 4-Step Path */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Путь новичка: первые 4 шага</h2>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Если вы только запустили игру — пройдите эти разделы по порядку, чтобы не потратить ресурсы впустую.
            </p>
          </div>
          <Link href="/glossary/" className="text-xs font-medium text-sky-400 hover:underline">
            Непонятные слова? Глоссарий →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: 'Шаг 1',
              href: '/guides/first-2-hours/',
              title: 'Первые 2 часа в игре',
              desc: 'Что строить на базе сразу, как отправлять шахтёры и не потерять первые ресурсы.',
              icon: BookOpen,
            },
            {
              step: 'Шаг 2',
              href: '/checklist/',
              title: 'Чек-лист новичка',
              desc: 'Отмечайте выполненные задачи первых дней — прогресс сохраняется в браузере.',
              icon: CheckSquare,
            },
            {
              step: 'Шаг 3',
              href: '/ships/?starter=1',
              title: `Стартовые корабли (${starterCount})`,
              desc: 'Только те модели, которые гарантированно получает каждый игрок (FG300, AC721, CAS066, ST59).',
              icon: Database,
            },
            {
              step: 'Шаг 4',
              href: '/guides/combat-basics/',
              title: 'Как работает бой',
              desc: 'Простым языком: ряды (передний/средний/задний), броня, щиты и почему нельзя мешать всё подряд.',
              icon: ShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="portal-card group flex flex-col justify-between rounded-xl border-sky-400/20 p-4"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-300">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-sky-400" />
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-300">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                  Открыть <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Spotlight real ship models */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Популярные корабли</h2>
          <Link href="/ships/" className="text-xs font-medium text-sky-400 hover:underline">
            Смотреть все {stats.ships} →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredShips.map((s) => (
            <Link key={s.slug} href={`/ships/${s.slug}/`} className="portal-card group rounded-xl p-3.5">
              <ShipVisual imageUrl={s.imageUrl} alt={s.nameRu} shipClass={s.shipClass} size="card" />
              <div className="mt-2.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white group-hover:text-sky-300">
                    {s.nameRu}
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-400">
                    {CLASS_META[s.shipClass]?.labelRu} · CP: {s.cp ?? 'Н/Д'}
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
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">Интерактивные инструменты</h2>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Считают актуальный лимит очков командования (CP) и объясняют, чем усилить флот.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: '/tools/builder/',
              title: 'Конструктор флота',
              desc: 'Лимит 200–500 CP, ряды, оценка ПВО/живучести, список слабых мест и копирование состава.',
              icon: Wrench,
              badge: 'Флагман',
            },
            {
              href: '/tools/compare/',
              title: 'Сравнение кораблей',
              desc: 'До 4 моделей рядом: CP, HP, броня, скорость, HP/CP и честная пометка Н/Д.',
              icon: GitCompare,
              badge: 'До 4 шт.',
            },
            {
              href: '/tools/tp-calc/',
              title: 'Калькулятор TP и брони',
              desc: 'Формула пробития брони и оценка готовности линейных крейсеров по техноочкам.',
              icon: Calculator,
              badge: 'Формулы',
            },
            {
              href: '/tools/counters/',
              title: 'Поиск контрмер',
              desc: 'Выберите угрозу (авиация, тяжёлые танки, осада) и получите рекомендованные корабли.',
              icon: Crosshair,
              badge: 'PvP / PvE',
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
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-sky-300">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{tool.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                  Открыть <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Ship Classes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white sm:text-2xl">Классы кораблей</h2>
          <Link href="/ships/" className="text-xs font-medium text-sky-400 hover:underline">
            Все {stats.ships} кораблей →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(CLASS_META).map(([key, meta]) => {
            const count = SHIPS.filter((s) => s.shipClass === key).length;
            return (
              <Link
                key={key}
                href={`/ships/class/${meta.slug}/`}
                className="portal-card group rounded-xl p-4"
              >
                <ShipSilhouette shipClass={key as keyof typeof CLASS_META} className="mb-2 h-10 w-full opacity-85 transition group-hover:opacity-100" />
                <div className="text-sm font-semibold text-white group-hover:text-sky-300">
                  {meta.pluralRu}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {count} {count === 1 ? 'запись' : 'записей'}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Honest Data Metrics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Кораблей в базе', value: stats.ships, accent: 'text-sky-400' },
          { label: 'Стартовых (гарант.)', value: starterCount, accent: 'text-cyan-300' },
          { label: 'Проверено официально', value: stats.officialCount, accent: 'text-emerald-400' },
          { label: 'Требуют проверки', value: stats.needsCheckCount, accent: 'text-amber-400' },
          { label: 'Механик и гайдов', value: stats.mechanics + stats.guides, accent: 'text-indigo-300' },
          { label: 'Патчей 2023–2026', value: stats.updates, accent: 'text-rose-300' },
        ].map((m) => (
          <div key={m.label} className="portal-card rounded-xl p-4">
            <div className={`font-mono text-2xl font-bold tabular-nums ${m.accent}`}>{m.value}</div>
            <div className="mt-1 text-xs text-slate-400">{m.label}</div>
          </div>
        ))}
      </section>

      {/* Guides + Mechanics + Factions quick strip */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="portal-card rounded-xl p-5">
          <h2 className="mb-3 text-base font-bold text-white">База механик ({MECHANICS.length})</h2>
          <ul className="space-y-2 text-xs">
            {MECHANICS.slice(0, 5).map((m) => (
              <li key={m.slug}>
                <Link href={`/mechanics/${m.slug}/`} className="text-slate-300 hover:text-sky-300">
                  • {m.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/mechanics/" className="mt-4 inline-block text-xs text-sky-400 hover:underline">
            Открыть все механики →
          </Link>
        </div>

        <div className="portal-card rounded-xl p-5">
          <h2 className="mb-3 text-base font-bold text-white">Гайды ({GUIDES.length})</h2>
          <ul className="space-y-2 text-xs">
            {featuredGuides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}/`} className="text-slate-300 hover:text-sky-300">
                  • {g.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/guides/" className="mt-4 inline-block text-xs text-sky-400 hover:underline">
            Все гайды и стратегии →
          </Link>
        </div>

        <div className="portal-card rounded-xl p-5">
          <h2 className="mb-3 text-base font-bold text-white">Фракции ({FACTIONS.length})</h2>
          <ul className="space-y-2 text-xs">
            {FACTIONS.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-2 text-slate-300">
                <span>• {f.nameRu}</span>
                <span className="font-mono text-[10px] text-slate-500">{f.nameEn}</span>
              </li>
            ))}
          </ul>
          <Link href="/factions/" className="mt-4 inline-block text-xs text-sky-400 hover:underline">
            Подробнее о компаниях →
          </Link>
        </div>
      </section>

      {/* Audit & Conflicts Spotlight (placed politely below beginner onboarding) */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="portal-card space-y-4 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              Для опытных: проверка расхождений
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
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 hover:border-amber-400/40"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{ship.nameRu}</div>
                    <div className="font-mono text-[11px] text-slate-400">
                      {ship.nameEn} · CP: {ship.cp ?? 'Н/Д'}
                    </div>
                  </div>
                  <StatusBadge status={ship.meta.status} compact />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="portal-card space-y-4 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Layers className="h-5 w-5 text-sky-400" />
              Обновления, влияющие на базу
            </h2>
            <Link href="/updates/" className="text-xs text-sky-400 hover:underline">
              Хронология →
            </Link>
          </div>
          <ul className="space-y-2.5">
            {recheckPatches.map((p) => (
              <li
                key={p.id}
                className="rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-sky-400">{p.date}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-amber-300">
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
      <section className="rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="text-xs leading-relaxed text-slate-300">
            <strong className="text-emerald-300">Политика достоверности портала:</strong> мы никогда
            не выдумываем недостающие характеристики. Если официального значения нет (например, для
            суперкапиталов <span className="font-mono">Warspite</span>,{' '}
            <span className="font-mono">FSV830</span>, <span className="font-mono">Ediacaran</span>),
            в карточке честно указано <span className="font-mono">Н/Д</span> и статус «Требует
            проверки». Изображения моделей взяты из Infinite Lagrange Wiki со ссылкой на источник.
          </div>
        </div>
      </section>
    </div>
  );
}
