import type { Metadata } from 'next';
import { SHIPS } from '@/data';
import { SOURCES } from '@/data/sources';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Правовая информация и политика источников',
  description:
    'Независимый фанатский проект Infinite Lagrange: отказ от ответственности, авторские права и 3-уровневая система проверки источников.',
  alternates: { canonical: '/disclaimer/' },
};

export default function DisclaimerPage() {
  const sourceList = Object.values(SOURCES);
  const shipsWithImages = SHIPS.filter((s) => Boolean(s.imageUrl)).length;

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Правовая информация' }]} />
      <div className="portal-card space-y-5 rounded-2xl p-6 sm:p-8 text-sm leading-relaxed text-slate-300">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Правовая информация и источники</h1>
        <p>
          <strong>Lagrange Base</strong> — независимый некоммерческий фанатский проект. Сайт не
          аффилирован с NetEase Games / Exptional Global, не выдаёт себя за официальный ресурс и не
          копирует целиком статьи из сторонних источников.
        </p>
        <p>
          Изображения 3D-моделей кораблей ({shipsWithImages} из {SHIPS.length} записей) подгружаются напрямую с открытой{' '}
          <a
            href="https://infinite-lagrange.fandom.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 hover:underline"
          >
            Infinite Lagrange Wiki (Fandom)
          </a>{' '}
          с указанием ссылки на источник на каждой карточке корабля. Права на игровые модели и
          дизайн принадлежат NetEase Games / Exptional Global.
        </p>
        <p>
          Все числовые характеристики снабжаются ссылкой на источник, датой проверки и одним из 4
          статусов: <em>Подтверждено официально</em>, <em>Подтверждено тестами / Wiki</em>,{' '}
          <em>Требует проверки</em>, <em>Устаревшие данные</em>.
        </p>
        <h2 className="pt-2 text-lg font-bold text-white">Реестр источников ({sourceList.length})</h2>
        <ul className="space-y-1.5 text-xs">
          {sourceList.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                Ур.{s.tier}
              </span>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-sky-300 hover:underline">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
