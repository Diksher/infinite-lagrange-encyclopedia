import type { GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'cp',
    code: 'CP',
    category: 'ships',
    term: { ru: 'Очки командования (ОК / CP)', en: 'Command Points (CP)' },
    shortDef: {
      ru: 'Лимит размера флота. Делится на 3 отдельных пула: служебные, боевые корабли и авиация.',
      en: 'Fleet size capacity limit split into 3 pools: utility, capital ships, and aircraft.',
    },
    fullDef: {
      ru: 'Каждый корабль занимает фиксированное число ОК (FG300 — 3 ОК, CAS066 — 18 ОК, ST59 — 28 ОК, авианосец CV3000 — 40 ОК). Общий лимит расширяется через улучшения портов и центрального района базы.',
      en: 'Every hull consumes fixed CP (FG300: 3, CAS066: 18, ST59: 28, CV3000 carrier: 40). Max capacity expands as you upgrade your Port and Central District.',
    },
    aliases: ['ok', 'ок', 'cp', 'command points', 'очки командования'],
  },
  {
    id: 'tp',
    code: 'TP',
    category: 'ships',
    term: { ru: 'Тех-очки (TP)', en: 'Tech Points (TP)' },
    shortDef: {
      ru: 'Очки для улучшения модулей конкретного чертежа корабля.',
      en: 'Points spent to upgrade weapons, armor, engines, or utility systems on a blueprint.',
    },
    fullDef: {
      ru: 'Бывают двух типов: временные (получаются за опыт в бою и добыче, сбрасываются при переходе в хаб) и постоянные (из дубликатов чертежей и техфайлов, сохраняются навсегда и общие для вариантов модели). С патча 25.03.2025 некоторые улучшения требуют предварительной прокачки связанных узлов.',
      en: 'Two types: temporary TP (from combat/mining XP, reset when entering the Hub) and permanent TP (from duplicate blueprints/tech files, kept forever and shared across model variants). Since the 2025-03-25 patch, some upgrades have prerequisites.',
    },
    aliases: ['tp', 'тех очки', 'тех-очки', 'tech points', 'очки технологий'],
  },
  {
    id: 'adjustment',
    code: 'ADJ',
    category: 'combat',
    term: { ru: 'Корректировка (Adjustment)', en: 'Weapon Adjustment' },
    shortDef: {
      ru: 'Увеличение разового урона конкретного оружия (перемножается с тех-очками!).',
      en: 'Upgrades Damage Per Hit (DPH) of an individual weapon, multiplying with TP enhancements.',
    },
    fullDef: {
      ru: 'Не путайте с улучшением (Enhancement). Корректировка тратит оружейные технологии и повышает именно разовый урон (DPH) поверх тех-очков: +20% от TP и +30% от корректировки дают итоговые +56%.',
      en: 'Separate from TP Enhancement: Adjustment consumes weapon tech to boost individual weapon DPH on top of enhancements. E.g. +20% enhancement multiplied by +30% adjustment yields +56% total damage.',
    },
    aliases: ['adjustment', 'корректировка', 'настройка оружия', 'оружейные технологии'],
  },
  {
    id: 'tp-reset',
    code: 'RST',
    category: 'economy',
    term: { ru: 'Сброс тех-очков', en: 'Tech Point Restoration' },
    shortDef: {
      ru: 'Предмет в магазине Dawn Point (500 Проксима), доступный 1 раз за сезон.',
      en: 'Dawn Point Store item (500 Proxima) available once per star system season.',
    },
    fullDef: {
      ru: 'Позволяет снять все постоянные тех-очки с одной модели корабля и перераспределить их на другие корабли того же класса (например, с эсминца на другой эсминец). В магазине есть лимит — 1 шт. за сезон (плюс паки Standard TP Restoration при рейтинге с ограниченным сроком действия 2 недели).',
      en: 'Resets all permanent Tech Points invested in one ship model so you can reallocate them within the same ship class. Note that seasonal Hub packs expire after two weeks, so buy them only when ready to use.',
    },
    aliases: ['reset', 'ресет', 'сброс', 'restoration'],
  },
  {
    id: 'armor',
    code: 'ARM',
    category: 'combat',
    term: { ru: 'Броня (физическая защита)', en: 'Armor (Physical Defense)' },
    shortDef: {
      ru: 'Вычитает фиксированное число урона из каждого физического попадания (минимум 10% проходит).',
      en: 'Subtracts a flat value from each incoming physical hit (minimum 10% damage floor).',
    },
    fullDef: {
      ru: 'Физическая броня снижает урон каждого отдельного снаряда/ракеты/торпеды на своё значение. База по классам: фрегаты ~5 (FG300 Armored — 15), эсминцы ~20, крейсеры ~50 (Callisto — 40), авианосцы ~90–120, лин. крейсеры 90–240.',
      en: 'Reduces physical damage per hit down to a 10% floor. Typical base armor: Frigates 5 (FG300 Armored: 15), Destroyers 20, Cruisers 50 (Callisto: 40), Carriers 90–120, Battlecruisers 90–240.',
    },
    aliases: ['armor', 'броня', 'физ броня'],
  },
  {
    id: 'energy-shield',
    code: 'EM%',
    category: 'combat',
    term: { ru: 'Энергощит / сопротивление энергии', en: 'Energy Shield / Resistance' },
    shortDef: {
      ru: 'Процентное снижение урона от ионных, плазменных и лучевых орудий.',
      en: 'Percentage damage reduction against energy weapons (ion, plasma, beam).',
    },
    fullDef: {
      ru: 'В отличие от физической брони, сопротивление энергии работает в процентах от входящего урона. Некоторые тяжёлые корабли (например, ST59 с модулем C2 EM Armor) разгоняют энергощит до 85%.',
      en: 'Unlike flat physical armor, energy resistance reduces energy damage by a percentage. Heavy hulls like ST59 with its C2 EM Armor module can push this up to 85%.',
    },
    aliases: ['shield', 'щит', 'энергощит', 'energy resist'],
  },
  {
    id: 'alpha',
    code: 'DPH',
    category: 'combat',
    term: { ru: 'Альфа-урон (DPH)', en: 'Alpha Damage (DPH)' },
    shortDef: {
      ru: 'Урон за один выстрел/торпеду. Ключевой параметр для пробития брони.',
      en: 'Damage per single hit/shell/torpedo. Crucial for overcoming armor.',
    },
    fullDef: {
      ru: 'Высокий DPH позволяет оружию терять меньше процентов урона на броне цели. Поэтому при оценке флота смотрят одновременно на общий ДПМ и разовый урон каждого попадания.',
      en: 'High DPH loses a smaller fraction of damage to flat armor reduction. Always evaluate both raw DPM and Damage Per Hit together.',
    },
    aliases: ['alpha', 'dph', 'альфа', 'разовый урон'],
  },
  {
    id: 'row',
    code: 'ROW',
    category: 'combat',
    term: { ru: 'Ряды построения (Перед / Сред / Зад)', en: 'Combat Rows (Front / Mid / Back)' },
    shortDef: {
      ru: 'Позиция корабля в бою. Прямое оружие сначала бьёт по ближнему ряду.',
      en: 'Default battle formation slot. Direct weapons generally engage the nearest row first.',
    },
    fullDef: {
      ru: 'Корабли автоматически встают в передний, средний или задний ряд согласно чертежу (исключение — редкие стратегии вроде переноса ST59 в передний ряд). При падении здоровья корабли переднего ряда отступают в средний.',
      en: 'Blueprints have fixed combat rows (with rare strategy exceptions like ST59 swapping to front row). Damaged front-row ships drop back to mid row when critically low.',
    },
    aliases: ['row', 'ряды', 'ряд', 'передний ряд', 'задний ряд', 'front row'],
  },
  {
    id: 'evasion',
    code: 'EVA',
    category: 'combat',
    term: { ru: 'Аварийное уклонение (Эвазия)', en: 'Emergency Evasion' },
    shortDef: {
      ru: 'Шанс корабля сбежать из боя при падении прочности до критической отметки.',
      en: 'Chance for a heavily damaged player ship to retreat instead of being destroyed.',
    },
    fullDef: {
      ru: 'Шанс срабатывания зависит от класса (например, у крейсеров около 30%). Выживший корабль возвращается на базу и чинится за ресурсы вместо полной перестройки.',
      en: 'Triggered near zero HP to save the ship for repair instead of full destruction. Base chance depends on ship class (e.g., ~30% for cruisers).',
    },
    aliases: ['evasion', 'эвазия', 'уклонение', 'аварийное уклонение'],
  },
  {
    id: 'warp',
    code: 'WRP',
    category: 'mechanics',
    term: { ru: 'Варп (гиперпрыжок)', en: 'Warp Drive' },
    shortDef: {
      ru: 'Быстрое перемещение флота к операциям, аванпостам или платформам.',
      en: 'High-speed travel mode toward operations, outposts, or mining platforms.',
    },
    fullDef: {
      ru: 'С обновления 05.12.2023 скорость **варпа** флота считается как **среднее значение** варп-скорости всех кораблей в составе (а при обычном круизе корабли постепенно разгоняются до максимума 1 200). Быстрый разведчик всё равно полезен, чтобы первым поставить операцию и открыть точку варпа для тяжёлых флотов.',
      en: 'Since the 2023-12-05 speed update, a fleet’s **warp speed** is calculated as the **average warp speed** across all ships in the formation (and cruising ships accelerate up to a 1,200 cap). Fast recon hulls remain vital to arrive first and open a warp anchor.',
    },
    aliases: ['warp', 'варп', 'прыжок'],
  },
  {
    id: 'utility',
    code: 'UTL',
    category: 'economy',
    term: { ru: 'Служебные корабли (X8 / X10 / X20)', en: 'Utility Ships (X8 / X10 / X20)' },
    shortDef: {
      ru: 'Шахтёры, которые добывают ресурсы, строят аванпосты и платформы.',
      en: 'Mining ships that harvest resources, construct outposts/platforms, and prospect.',
    },
    fullDef: {
      ru: 'Основа экономики. С патча 18.12.2024 шахтёры автоматически возобновляют добычу после ремонта! При строительстве максимальная скорость достигается при сумме 3100 очков инженерии (1× X20 = 3500).',
      en: 'Backbone of your economy. Since the 2024-12-18 patch, utility ships automatically resume mining after repair. Construction reaches minimum build time at 3,100 engineering points (1× X20 = 3,500).',
    },
    aliases: ['utility', 'шахтеры', 'шахтёры', 'майнеры', 'x8', 'x10', 'x20', 'd20'],
  },
  {
    id: 'mining-platform',
    code: 'AMP',
    category: 'economy',
    term: { ru: 'Платформы добычи (BMP / IMP / AMP)', en: 'Mining Platforms (BMP / IMP / AMP)' },
    shortDef: {
      ru: 'Сооружения 20×20 Gm с бонусом добычи +4% / +10% / +30% и точкой варпа.',
      en: '20×20 Gm structures granting +4% / +10% / +30% mining speed and squad warp anchor.',
    },
    fullDef: {
      ru: 'Basic (+4%, зона 6), Intermediate (+10%, 2 флота на руду, -1 ур. руды, зона 7), Advanced (+30%, 2 флота, -2 ур. руды, локальная сдача ресурсов и применение тех-улучшений прямо на платформе, зона 8).',
      en: 'BMP (+4%, Zone 6), IMP (+10%, 2 fleets/node, -1 node lvl, Zone 7), AMP (+30%, 2 fleets/node, -2 node lvl, local resource dropoff & blueprint upgrade sync, Zone 8).',
    },
    aliases: ['bmp', 'imp', 'amp', 'платформа', 'платформы', 'mining platform'],
  },
  {
    id: 'outpost',
    code: 'OUT',
    category: 'mechanics',
    term: { ru: 'Аванпост (Outpost)', en: 'Outpost' },
    shortDef: {
      ru: 'Структура 10×10 Gm для переноса базы, стыковки к точкам и варпа союза.',
      en: '10×10 Gm structure used to relocate your base, dock to nodes, and anchor warps.',
    },
    fullDef: {
      ru: 'Обычный аванпост открывается в зоне 4 (50k металла / 1.5k кристалла). При наличии стратегического оборудования доступны Large, Armed и Quick Outpost с первого дня сезона.',
      en: 'Regular outposts unlock in Zone 4 (50k metal / 1.5k crystal). Strategic equipment can unlock Large, Armed, and Quick Outposts right from day one.',
    },
    aliases: ['outpost', 'аванпост', 'перенос базы'],
  },
  {
    id: 'privateer',
    code: 'PVE',
    category: 'combat',
    term: { ru: 'Каперы (пираты / Privateers)', en: 'Privateers (NPC Pirates)' },
    shortDef: {
      ru: 'Нейтральные флоты ИИ для фарма опыта, тех-очков и квестов.',
      en: 'AI enemy fleets farmed for combat XP, tech points, and early missions.',
    },
    fullDef: {
      ru: 'Основной источник временных тех-очков для боевых кораблей на старте. При фарме рядом с базой отключайте автовозврат, чтобы не тратить время на перелёты.',
      en: 'Main early source of temporary Tech Points. Turn off Auto-Return when farming clusters near your base to cut downtime.',
    },
    aliases: ['privateer', 'каперы', 'пираты', 'npc'],
  },
  {
    id: 'peace-shield',
    code: 'SHD',
    category: 'mechanics',
    term: { ru: 'Мирный щит (Peace Shield)', en: 'Peace Shield' },
    shortDef: {
      ru: 'Временная защита базы от атак игроков (ручной — 3 часа / откат 5 ч).',
      en: 'Temporary base protection against player attacks (manual: 3h active / 5h cooldown).',
    },
    fullDef: {
      ru: 'Пока активен ручной мирный щит, нельзя запускать атаки даже против ИИ-каперов. В отличие от стартового щита, включайте его только когда уходите оффлайн.',
      en: 'Unlike the starter shield, activating the manual Peace Shield prevents you from launching any attacks — even against NPC privateers.',
    },
    aliases: ['shield', 'мирный щит', 'щит базы', 'peace shield'],
  },
  {
    id: 'proxima',
    code: 'PRX',
    category: 'economy',
    term: { ru: 'Проксима-монеты (Proxima Coin)', en: 'Proxima Coin' },
    shortDef: {
      ru: 'Главная премиум-валюта игры. Для F2P основной расход — ящики по 150.',
      en: 'Primary premium currency. For F2P, saved mostly for daily 150-coin tech files.',
    },
    fullDef: {
      ru: 'Добывается из Dawn Financial Plan, Partnership Agreement и рейтингов. Лучшая регулярная покупка без доната — скидочные Black Market Tech Files за 150 Проксима.',
      en: 'Earned from the Dawn Financial Plan, Partnership Agreements, and seasonal rewards. Best recurring F2P value is the discounted 150 Proxima Black Market Tech File.',
    },
    aliases: ['proxima', 'проксима', 'кристаллы донат', 'монеты'],
  },
  {
    id: 'tech-file',
    code: 'BP',
    category: 'economy',
    term: { ru: 'Техфайлы / Чертежи (Blueprints)', en: 'Tech Files / Blueprints' },
    shortDef: {
      ru: 'Контейнеры со случайным шансом выбить новый корабль или тех-очки.',
      en: 'Loot boxes granting random ship blueprints, variants, or Tech Points.',
    },
    fullDef: {
      ru: 'Внимание: старое Research Agreement (RA) было окончательно удалено из игры патчем 11.06.2025. Чертежи добываются из техфайлов (Black Market, Ship & Aircraft BP Files, Dawn Standard и др.).',
      en: 'Note: the old Research Agreement (RA) was retired on 2025-06-11. Blueprints come from randomized Tech Files (Black Market, Ship & Aircraft BP Files, Dawn Standard, etc.).',
    },
    aliases: ['tech file', 'техфайл', 'техфайлы', 'чертеж', 'чертёж', 'blueprint'],
  },
  {
    id: 'strategic-eq',
    code: 'SE',
    category: 'economy',
    term: { ru: 'Стратегическое оборудование (SE)', en: 'Strategic Equipment (SE)' },
    shortDef: {
      ru: 'Модули базы на сезон: 3 слота, грейды LGLR / A / B / C, лимит склада 50 шт.',
      en: 'Seasonal base modules: 3 equip slots, grades LGLR / A / B / C, 50-item storage cap.',
    },
    fullDef: {
      ru: 'Устанавливается в хабе Pioneers перед вылетом в новую систему (до 3 предметов на базу, 30 ед. транспортировки). Грейд LGLR добывается в кластере Angulum. Идентичность даёт своё эксклюзивное оборудование (с 02.01.2025).',
      en: 'Loaded in the Pioneers Hub before deployment (3 slots, 30 transport storage). Highest grade LGLR mainly comes from the Angulum Cluster. Identity agreements grant exclusive Core Parts equipment (since 2025-01-02).',
    },
    aliases: ['se', 'оборудование', 'strategic equipment', 'lglr', 'активы'],
  },
  {
    id: 'flagship',
    code: 'FLG',
    category: 'combat',
    term: { ru: 'Флагман и стратегический удар', en: 'Flagship & Strategic Strike' },
    shortDef: {
      ru: 'Авианосец в основном составе флота открывает дальнобойный удар авиацией.',
      en: 'Assigning a carrier in your main fleet roster unlocks remote Strategic Strikes.',
    },
    fullDef: {
      ru: 'Корабль из подкрепления не может быть флагманом! Чтобы активировать Strategic Strike, хотя бы один авианосец (CV3000, Marshal Crux или Solar Whale) должен входить в основной состав флота и быть назначен флагманом.',
      en: 'A reinforced ship cannot serve as Flagship. To enable Strategic Strikes, put a carrier inside the main fleet body and appoint it Flagship.',
    },
    aliases: ['flagship', 'флагман', 'strategic strike', 'стратегический удар'],
  },
  {
    id: 'dawn',
    code: 'PH1',
    category: 'seasons',
    term: { ru: 'Стартовая система (Dawn / Phase I)', en: 'Beginner System (Dawn / Phase I)' },
    shortDef: {
      ru: 'Первый сезон каждого игрока по соглашению Dawn Exploration (48+ дней).',
      en: 'Every player’s first server under the Dawn Exploration Agreement (48+ days).',
    },
    fullDef: {
      ru: 'Только здесь на 50-м уровне Partnership Agreement выдаётся гарантированный чертёж ST59. После рейтинга все игроки летят в хаб Pioneers.',
      en: 'Only here can you claim the guaranteed ST59 blueprint at Partnership Lv.50. After server rating closes, factions migrate to the Pioneers Hub.',
    },
    aliases: ['dawn', 'phase 1', 'фаза 1', 'стартовая система'],
  },
  {
    id: 'hub',
    code: 'HUB',
    category: 'seasons',
    term: { ru: 'Хаб (Pioneers System)', en: 'Hub (Pioneers System)' },
    shortDef: {
      ru: 'Межсезонная система для выбора следующего сервера и идентификации активов.',
      en: 'Inter-season hub to sign your next server agreement and identify tech assets.',
    },
    fullDef: {
      ru: 'Переход занимает около 2 часов. Здесь открывается Points Store, можно идентифицировать неопознанные стратегические активы (в течение первых 2 недель!) и экипировать до 3 единиц SE перед следующим сезоном.',
      en: 'Transition takes ~2 hours. Unlocks the Points Store, asset identification (within the first 2 weeks of entering!), and Hub equipment preparation for your next system.',
    },
    aliases: ['hub', 'хаб', 'pioneers', 'пионеры'],
  },
  {
    id: 'agreement',
    code: 'AGR',
    category: 'seasons',
    term: { ru: 'Соглашения идентичности (2025)', en: 'Identity Agreements (2025)' },
    shortDef: {
      ru: 'Explorer, Interlocutor и Prospector — личные цели и эксклюзивные модули.',
      en: 'Explorer, Interlocutor, and Prospector — personal tasks & exclusive core parts.',
    },
    fullDef: {
      ru: 'Патч 02.01.2025 переименовал старые соглашения: Individual Rating → Explorer, Neutrals → Interlocutor, Prospector остался без изменений. Выбор делается в первые 48 часов сезона и даёт эксклюзивное оборудование.',
      en: 'The 2025-01-02 update renamed Individual Rating → Explorer and Neutrals → Interlocutor (Prospector kept its name). Signed within the first 48 hours of a standard server.',
    },
    aliases: ['agreement', 'соглашение', 'explorer', 'interlocutor', 'prospector'],
  },
  {
    id: 'org',
    code: 'ORG',
    category: 'seasons',
    term: { ru: 'Организации и сообщества', en: 'Orgs & Communities' },
    shortDef: {
      ru: 'Юнион (до 100), Гильдия (50), Клан (30), объединённые в Сообщества.',
      en: 'Unions (100), Guilds (50), and Clans (30) united into Star System Communities.',
    },
    fullDef: {
      ru: 'Максимальный уровень организации — 50. На сервере организации объединяются в Community для общего рейтинга, чата и совместных осад (при этом варп по чужим стройкам внутри Community не работает).',
      en: 'Max org level is 50. Multiple orgs can form a Community for shared development ratings and diplomacy (though cross-org construction warp is disabled).',
    },
    aliases: ['union', 'org', 'союз', 'клан', 'гильдия', 'сообщество', 'community'],
  },
  {
    id: 'aux-ship',
    code: 'AUX',
    category: 'ships',
    term: { ru: 'Вспомогательные корабли (FSV830 / Ediacaran)', en: 'Auxiliary Ships (FSV830 / Ediacaran)' },
    shortDef: {
      ru: 'Мобильные базы ремонта и производства прямо в космосе (только Phase II+).',
      en: 'Mobile repair and ship-production hubs in space (Phase II+ limited blueprints).',
    },
    fullDef: {
      ru: 'Строятся в доке вспомогательных кораблей и Super Capital Shipyard (максимум 1 на флот). При стыковке на ресурсной точке или постройке подфлота способны чинить союзников за uEcoins (до 90% скорости базы у FSV830 и 110% у Ediacaran) и строить корабли в поле.',
      en: 'Built in the Auxiliary Ship Dockyard + Super Capital Shipyard (max 1 per fleet). They repair fleets for uEcoins (up to 90% base speed on FSV830, 110% on Ediacaran) and manufacture ships remotely.',
    },
    aliases: ['aux', 'fsv830', 'ediacaran', 'эдиакар', 'вспомогательные'],
  },
  {
    id: 'aircraft',
    code: 'AIR',
    category: 'ships',
    term: { ru: 'Авиация (истребители и корветы)', en: 'Aircraft (Fighters & Corvettes)' },
    shortDef: {
      ru: 'Корабли без самостоятельного перелёта — базируются в ангарах авианосцев, крейсеров и БК.',
      en: 'Carrier-borne craft using hangar slots instead of regular fleet CP.',
    },
    fullDef: {
      ru: 'Открываются в зоне 5 базы (Aircraft Assembly Line). Истребители делятся на размеры Small / Medium / Large, не имеют аварийного уклонения (0%). Корветы требуют специальные доки (Corvette Dock) и имеют 10% шанс спастись, если носитель выжил в бою. Могут выполнять дальние Strategic Strikes.',
      en: 'Unlocked in Base Zone 5 (Aircraft Assembly Line). Fighters come in Small / Medium / Large hangar sizes with 0% emergency evasion. Corvettes require Corvette Docks and have a 10% evasion chance if their carrier survives. Both can run Strategic Strikes.',
    },
    aliases: ['aircraft', 'авиация', 'истребитель', 'истребители', 'корвет', 'корветы', 'fighter', 'corvette'],
  },
  {
    id: 'angulum',
    code: 'ANG',
    category: 'seasons',
    term: { ru: 'Кластер Ангулум (Angulum Cluster)', en: 'Angulum Cluster' },
    shortDef: {
      ru: 'Режим экспедиции в треугольнике из трёх звёзд для добычи LGLR-активов и реликвий.',
      en: 'Tri-star expedition cluster for LGLR strategic assets, ruins, and camp trading.',
    },
    fullDef: {
      ru: 'Нет служебных кораблей — ресурсы собираются из обломков (Floating Wreckage) и руин. Варп не работает вне зелёных зон стабильности (Warping Stability Zones). Каждому флоту обязателен вспомогательный корабль (выдают FSV830 на старте).',
      en: 'No utility ships — resources come from Floating Wreckages and ruins. Warp Drive fails outside green Warping Stability Zones. Every fleet requires an auxiliary ship (starting FSV830 provided by NOMA).',
    },
    aliases: ['angulum', 'ангулум', 'кластер ангулум', 'lglr'],
  },
  {
    id: 'space-station',
    code: 'CTY',
    category: 'seasons',
    term: { ru: 'Космические станции (города)', en: 'Space Stations (Cities)' },
    shortDef: {
      ru: 'Захватываемые базы от 2 до 10 уровня: одиночные (Stand-Alone) и составные (Composite).',
      en: 'Capturable stations (Lv.2–10): Stand-Alone and Composite main+sub-station complexes.',
    },
    fullDef: {
      ru: 'У составных станций (Lv.6–10) нельзя напрямую атаковать главный узел — организация должна одновременно захватить **все подстанции**. Только составные станции засчитываются в рейтинг оккупации. Уровень 10 существует в единственном экземпляре на систему.',
      en: 'Composite stations (Lv.6–10) cannot be attacked directly — your union must simultaneously capture **all sub-stations**. Only composite stations count toward occupancy rating. Only one Lv.10 station exists per star system.',
    },
    aliases: ['city', 'город', 'города', 'осада', 'space station', 'станция'],
  },
  {
    id: 'bc',
    code: 'BC',
    category: 'ships',
    term: { ru: 'Лин. крейсер / БК (Battlecruiser)', en: 'Battlecruiser (BC)' },
    shortDef: {
      ru: 'Сверхтяжёлые модульные корабли (ST59, Spear of Uranus, Constantine и др.).',
      en: 'Super capital modular warships (ST59, Spear of Uranus, Constantine, etc.).',
    },
    fullDef: {
      ru: 'Строятся в Super Capital Shipyard (зона 7 базы). Вместо вариантов используют сменные модули — разблокировка небазового слота стоит 10 тех-очков.',
      en: 'Constructed in Super Capital Shipyard (Zone 7). Instead of variants, they swap modular systems — unlocking each non-default slot costs 10 TP.',
    },
    aliases: ['bc', 'бк', 'линкор', 'battlecruiser', 'линейный крейсер'],
  },
];
