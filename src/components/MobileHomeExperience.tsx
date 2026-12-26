import Link from 'next/link';

const CHOICES = [
  { href: '/guides/first-2-hours/', title: 'Я только начал играть', description: 'Первые действия и развитие базы' },
  { href: '/ships/', title: 'Хочу найти корабль', description: 'Каталог, назначение и характеристики' },
  { href: '/tools/builder/', title: 'Хочу собрать флот', description: 'Подобрать корабли под лимит' },
  { href: '/mechanics/', title: 'Хочу разобраться в игре', description: 'Бой, ресурсы и игровые правила' },
];

export function MobileHomeExperience() {
  return (
    <section className="mobile-home-experience md:hidden" aria-label="Выберите, что хотите сделать">
      <p className="mobile-home-experience__eyebrow">БАЗА ЗНАНИЙ НА РУССКОМ</p>
      <h2>Что вы хотите сделать?</h2>
      <p className="mobile-home-experience__intro">Выберите задачу — покажем нужный раздел без лишних терминов.</p>
      <div className="mobile-home-experience__choices">
        {CHOICES.map((choice, index) => (
          <Link href={choice.href} key={choice.href} className="mobile-home-experience__choice">
            <span className="mobile-home-experience__number">0{index + 1}</span>
            <span className="mobile-home-experience__copy">
              <strong>{choice.title}</strong>
              <small>{choice.description}</small>
            </span>
            <span className="mobile-home-experience__arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
