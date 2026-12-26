import Link from 'next/link';
import { SHIPS } from '@/data';

export function PortalFooter() {
  return (
    <footer className="mt-14 border-t border-slate-800/80 bg-[#05080d] py-10 text-xs text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-mono text-sm font-bold tracking-wider text-white">
              LAGRANGE <span className="text-sky-400">BASE</span>
            </div>
            <p className="mt-2 leading-relaxed">
              Независимая русскоязычная энциклопедия, справочник и конструктор флота по Infinite Lagrange (Star Hunter).
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">База данных</div>
            <ul className="space-y-1.5">
              <li><Link href="/ships/" className="hover:text-sky-300">Каталог кораблей ({SHIPS.length})</Link></li>
              <li><Link href="/blueprints/" className="hover:text-sky-300">Чертежи и прокачка</Link></li>
              <li><Link href="/modules/" className="hover:text-sky-300">Каталог модулей</Link></li>
              <li><Link href="/factions/" className="hover:text-sky-300">Фракции и компании</Link></li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">Инструменты</div>
            <ul className="space-y-1.5">
              <li><Link href="/tools/builder/" className="hover:text-sky-300">Конструктор флота</Link></li>
              <li><Link href="/tools/compare/" className="hover:text-sky-300">Сравнение кораблей</Link></li>
              <li><Link href="/tools/tp-calc/" className="hover:text-sky-300">Калькулятор TP и брони</Link></li>
              <li><Link href="/tools/counters/" className="hover:text-sky-300">Поиск контрмер</Link></li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">Портал и аудит</div>
            <ul className="space-y-1.5">
              <li><Link href="/updates/" className="hover:text-sky-300">Обновления 2023–2026</Link></li>
              <li><Link href="/checklist/" className="hover:text-sky-300">Чек-лист новичка</Link></li>
              <li><Link href="/admin/" className="hover:text-sky-300">Панель аудита / CSV</Link></li>
              <li><Link href="/disclaimer/" className="hover:text-sky-300">Правовая информация</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800/70 pt-5 flex flex-col justify-between gap-2 sm:flex-row">
          <p>Неофициальный фанатский проект. Не аффилировано с NetEase Games.</p>
          <p className="font-mono text-[11px] text-slate-500">Аудит данных: 2026-12-26</p>
        </div>
      </div>
    </footer>
  );
}
