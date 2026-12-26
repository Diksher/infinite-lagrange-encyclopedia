import { useEffect, useState } from 'react';
import type { Locale, NavTab } from './types';
import { CHECKLIST_PHASES } from './data/checklist';
import { UI_TEXT, t } from './data/i18n';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { OverviewView } from './components/OverviewView';
import { GuidesView } from './components/GuidesView';
import { ShipsView } from './components/ShipsView';
import { FleetBuilderView } from './components/FleetBuilderView';
import { ChecklistView } from './components/ChecklistView';
import { GlossaryView } from './components/GlossaryView';

const STORAGE_KEYS = {
  locale: 'ilkb_locale_v1',
  checklist: 'ilkb_checklist_v1',
  fleet: 'ilkb_fleet_v1',
  cpCap: 'ilkb_cp_cap_v1',
};

const STARTER_FLEET: Record<string, number> = {
  'fg300-armored': 6,
  'fg300-recon': 2,
  'ac721-aircraft': 2,
  'cas066-generic': 3,
  'kccpv2-integrated': 2,
  'st59-defensive': 1,
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.locale);
    return saved === 'en' ? 'en' : 'ru';
  });
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [searchOpen, setSearchOpen] = useState(false);

  const [targetGuideId, setTargetGuideId] = useState<string | null>(null);
  const [targetShipId, setTargetShipId] = useState<string | null>(null);
  const [targetTermId, setTargetTermId] = useState<string | null>(null);

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(STORAGE_KEYS.checklist, {})
  );
  const [fleet, setFleet] = useState<Record<string, number>>(() =>
    loadJson<Record<string, number>>(STORAGE_KEYS.fleet, STARTER_FLEET)
  );
  const [cpCap, setCpCap] = useState<number>(() =>
    loadJson<number>(STORAGE_KEYS.cpCap, 180)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.locale, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkedIds));
  }, [checkedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.fleet, JSON.stringify(fleet));
  }, [fleet]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cpCap, JSON.stringify(cpCap));
  }, [cpCap]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allChecklistTasks = CHECKLIST_PHASES.flatMap((p) => p.tasks);
  const checklistDone = allChecklistTasks.filter((task) => checkedIds[task.id]).length;
  const checklistTotal = allChecklistTasks.length;
  const checklistPct =
    checklistTotal > 0 ? Math.round((checklistDone / checklistTotal) * 100) : 0;

  const fleetCount = Object.values(fleet).reduce((sum, q) => sum + (q > 0 ? q : 0), 0);

  const handleNavigate = (tab: NavTab, targetId?: string) => {
    setActiveTab(tab);
    if (tab === 'guides') setTargetGuideId(targetId ?? null);
    if (tab === 'ships') setTargetShipId(targetId ?? null);
    if (tab === 'glossary') setTargetTermId(targetId ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTask = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUpdateFleetQty = (shipId: string, delta: number) => {
    setFleet((prev) => {
      const nextQty = Math.max(0, (prev[shipId] ?? 0) + delta);
      const next = { ...prev };
      if (nextQty === 0) {
        delete next[shipId];
      } else {
        next[shipId] = nextQty;
      }
      return next;
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        locale={locale}
        onToggleLocale={setLocale}
        onOpenSearch={() => setSearchOpen(true)}
        fleetCount={fleetCount}
        checklistPct={checklistPct}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 sm:pt-8">
        {activeTab === 'overview' && (
          <OverviewView
            locale={locale}
            onNavigate={handleNavigate}
            checklistDone={checklistDone}
            checklistTotal={checklistTotal}
          />
        )}

        {activeTab === 'guides' && (
          <GuidesView
            locale={locale}
            initialGuideId={targetGuideId}
            onOpenGlossaryTerm={(termId) => handleNavigate('glossary', termId)}
          />
        )}

        {activeTab === 'ships' && (
          <ShipsView
            locale={locale}
            initialShipId={targetShipId}
            onAddToFleet={(shipId) => handleUpdateFleetQty(shipId, 1)}
          />
        )}

        {activeTab === 'fleet' && (
          <FleetBuilderView
            locale={locale}
            fleet={fleet}
            cpCap={cpCap}
            onChangeCap={setCpCap}
            onUpdateQty={handleUpdateFleetQty}
            onClear={() => setFleet({})}
            onLoadStarter={() => setFleet(STARTER_FLEET)}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            locale={locale}
            checkedIds={checkedIds}
            onToggleTask={handleToggleTask}
            onReset={() => setCheckedIds({})}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'glossary' && (
          <GlossaryView locale={locale} highlightTermId={targetTermId} />
        )}
      </main>

      <footer className="border-t border-sky-200/10 bg-[#080c12]/90 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>{t(UI_TEXT.footer.note, locale)}</div>
          <div className="font-mono text-[11px] text-slate-500">
            {t(UI_TEXT.footer.savedNotice, locale)}
          </div>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        locale={locale}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
