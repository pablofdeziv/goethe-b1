import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Dumbbell,
  Layers,
  Award,
  BookMarked,
  Cloud,
  CloudOff,
  Loader2,
  Settings
} from 'lucide-react';
import { AppProvider, useAppStore } from './store/useAppStore';
import { DashboardView } from './components/DashboardView';
import { CourseView } from './components/CourseView';
import { GymView } from './components/GymView';
import { VocabView } from './components/VocabView';
import { FlashcardsView } from './components/FlashcardsView';
import { SimulatorView } from './components/SimulatorView';
import { AccountModal } from './components/AccountModal';
import type { DrillMode, LevelFilter, TabId } from './types';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'course', label: 'Curso', icon: BookOpen },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'vocab', label: 'Vocab', icon: BookMarked },
  { id: 'flashcards', label: 'Cards', icon: Layers },
  { id: 'simulator', label: 'Examen', icon: Award }
];

function AppShell() {
  const { user, syncStatus, dueCards, toast } = useAppStore();
  const [tab, setTab] = useState<TabId>('home');
  const [courseSubTab, setCourseSubTab] = useState<'A1' | 'A2' | 'B1' | 'fundamentals' | undefined>(undefined);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'account' | 'settings' | 'bank'>('account');
  const [gymUnitFilter, setGymUnitFilter] = useState<string | null>(null);
  const [gymLevel, setGymLevel] = useState<LevelFilter>('mixed');
  const [gymMode, setGymMode] = useState<DrillMode | undefined>(undefined);

  const openModal = (initial: 'account' | 'settings' | 'bank') => {
    setModalTab(initial);
    setModalOpen(true);
  };

  const handleDrillUnit = (unitId: string, level: LevelFilter, mode?: DrillMode) => {
    setGymUnitFilter(unitId);
    setGymLevel(level);
    setGymMode(mode);
    setTab('gym');
  };

  const handleOpenFundamentals = () => {
    setCourseSubTab('fundamentals');
    setTab('course');
  };

  const syncLabel = !user
    ? 'Modo local'
    : syncStatus === 'synced'
      ? 'Sincronizado'
      : syncStatus === 'syncing'
        ? 'Sincronizando…'
        : syncStatus === 'offline'
          ? 'Offline'
          : 'Reintentar';

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-6 justify-between">
        <div className="space-y-8">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-700 to-slate-900 text-white font-extrabold flex items-center justify-center shadow-sm relative">
              B1
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-sm bg-swiss-500 border-2 border-white dark:border-slate-900" />
            </div>
            <div>
              <p className="font-extrabold tracking-tight leading-none">Goethe B1 Pro</p>
              <p className="text-[11px] text-slate-500 mt-0.5">ES · DE · Schweiz</p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-bold transition ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    {item.label === 'Cards' ? 'Flashcards' : item.label === 'Examen' ? 'Simulador' : item.label === 'Vocab' ? 'Vocabulario' : item.label === 'Gym' ? 'Gimnasio' : item.label}
                  </span>
                  {item.id === 'flashcards' && dueCards.length > 0 && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                        active ? 'bg-white/20 text-white' : 'bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300'
                      }`}
                    >
                      {dueCards.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => openModal('account')}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            {syncStatus === 'syncing' ? (
              <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
            ) : user && syncStatus === 'synced' ? (
              <Cloud className="w-4 h-4 text-emerald-600" />
            ) : (
              <CloudOff className="w-4 h-4 text-slate-500" />
            )}
            <span className="truncate">{syncLabel}</span>
          </button>
          <button
            onClick={() => openModal('settings')}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Settings className="w-4 h-4" />
            Ajustes & Gemini IA
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Header (compact, safe-area aware for iPhone notch) */}
        <header className="sticky top-0 z-30 safe-top bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80">
          <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-700 to-slate-900 text-white font-extrabold text-xs flex items-center justify-center relative">
                B1
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-[3px] bg-swiss-500 border border-white" />
              </div>
              <span className="font-extrabold text-sm tracking-tight">Goethe B1 Pro</span>
            </div>
            <div className="hidden lg:block text-xs font-semibold text-slate-500">
              Preparación intensiva · Goethe-Zertifikat B1
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => openModal('account')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                {syncStatus === 'syncing' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-600" />
                ) : user && syncStatus === 'synced' ? (
                  <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <CloudOff className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span>{user ? syncLabel : 'Iniciar sesión'}</span>
              </button>
              <button
                onClick={() => openModal('settings')}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                aria-label="Ajustes"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 pt-5 pb-nav-safe lg:pb-12">
          {tab === 'home' && <DashboardView onNavigate={setTab} onOpenFundamentals={handleOpenFundamentals} />}
          {tab === 'course' && (
            <CourseView
              onDrillUnit={handleDrillUnit}
              onOpenSettings={() => openModal('settings')}
              initialSubTab={courseSubTab}
            />
          )}
          {tab === 'gym' && (
            <GymView
              initialUnitFilter={gymUnitFilter}
              initialLevel={gymLevel}
              initialMode={gymMode}
              onClearUnitFilter={() => {
                setGymUnitFilter(null);
                setGymMode(undefined);
              }}
              onOpenSettings={() => openModal('settings')}
            />
          )}
          {tab === 'vocab' && <VocabView onOpenSettings={() => openModal('settings')} />}
          {tab === 'flashcards' && <FlashcardsView onOpenSettings={() => openModal('settings')} />}
          {tab === 'simulator' && <SimulatorView onOpenSettings={() => openModal('settings')} />}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (iPhone thumb-friendly + safe-area-inset-bottom) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 safe-bottom">
        <div className="grid grid-cols-6 h-16 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition ${
                  active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.id === 'flashcards' && dueCards.length > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-extrabold flex items-center justify-center">
                      {dueCards.length > 99 ? '99' : dueCards.length}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] ${active ? 'font-extrabold' : 'font-semibold'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <AccountModal open={modalOpen} onClose={() => setModalOpen(false)} initialTab={modalTab} />

      {/* Toast */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold shadow-lg animate-fade-up">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
