import Link from 'next/link';
import { Compass, Home, Search, Ship } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="portal-card mx-auto my-12 max-w-2xl rounded-2xl p-8 text-center sm:p-10">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
        <Compass className="h-6 w-6" />
      </div>
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">Ошибка 404</div>
      <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Страница не найдена</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
        Похоже, эта координата отсутствует в секторе Лагранжа или ссылка устарела. Воспользуйтесь
        поиском или вернитесь в основные разделы энциклопедии.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          <Home className="h-3.5 w-3.5" />
          На главную
        </Link>
        <Link
          href="/ships/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
        >
          <Ship className="h-3.5 w-3.5 text-sky-400" />
          Каталог кораблей
        </Link>
        <Link
          href="/search/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
        >
          <Search className="h-3.5 w-3.5 text-sky-400" />
          Поиск по базе
        </Link>
      </div>
    </section>
  );
}
