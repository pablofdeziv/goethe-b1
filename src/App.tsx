import React, { useEffect, useState } from 'react';
import {
  Home,
  BookOpen,
  Dumbbell,
  Layers,
  Award,
  Cloud,
  CloudOff,
  Loader2,
  Settings
} from 'lucide-react';
import { AppProvider, useAppStore } from './store/useAppStore';
import { StudyTimerProvider } from './store/useStudyTimer';
import { StudyBar } from './components/StudyBar';
import { DashboardView } from './components/DashboardView';
import { CourseView } from './components/CourseView';
import { GymView, type ReviewRequest } from './components/GymView';
import { VocabView } from './components/VocabView';
import { FlashcardsView } from './components/FlashcardsView';
import { SimulatorView } from './components/SimulatorView';
import { ExamGuideView } from './components/ExamGuideView';
import { ProgressView } from './components/ProgressView';
import { AccountModal } from './components/AccountModal';
import { PlacementView } from './components/practice/PlacementView';
import { DictationView } from './components/practice/DictationView';
import { TalkView } from './components/practice/TalkView';
import { ComprehensionView } from './components/practice/ComprehensionView';
import { SpeakingMinuteView } from './components/practice/SpeakingMinuteView';
import { SwissView } from './components/practice/SwissView';
import { WritingView } from './components/practice/WritingView';
import { COURSE_UNITS } from './data/units';
import { isReviewPending } from './services/unitReview';
import type { ComprehensionExercise, DrillMode, ExamAttempt, LevelFilter, TabId } from './types';

type NavId = 'home' | 'course' | 'gym' | 'words' | 'simulator';

const NAV_ITEMS: { id: NavId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'course', label: 'Curso', icon: BookOpen },
  { id: 'gym', label: 'Practicar', icon: Dumbbell },
  { id: 'words', label: 'Palabras', icon: Layers },
  { id: 'simulator', label: 'Examen', icon: Award }
];

/** «Palabras» reúne las tarjetas y el vocabulario; «Practicar», también lecturas, dictado, hablar, escribir y Suiza. */
const navIdOf = (tab: TabId): NavId => {
  if (tab === 'vocab' || tab === 'flashcards') return 'words';
  if (tab === 'talk' || tab === 'comprehension' || tab === 'dictation' || tab === 'speaking' || tab === 'writing' || tab === 'swiss')
    return 'gym';
  if (tab === 'guide') return 'simulator';
  if (tab === 'progress' || tab === 'placement') return 'home';
  return tab;
};
const tabOf = (id: NavId): TabId => (id === 'words' ? 'flashcards' : id);

function Logo({ size }: { size: number }) {
  return (
    <span className="waymark font-bold" style={{ width: size, height: size, fontSize: size * 0.34 }} aria-hidden="true">
      B1
    </span>
  );
}

function AppShell() {
  const { state, user, syncStatus, dueCards, toast } = useAppStore();
  const [tab, setTab] = useState<TabId>('home');
  const [courseSubTab, setCourseSubTab] = useState<'A1' | 'A2' | 'B1' | 'fundamentals' | undefined>(undefined);
  const [courseUnitId, setCourseUnitId] = useState<string | undefined>(undefined);
  // Dictado, hablar, escribir y Suiza vuelven a donde se abrieron: Inicio o Practicar.
  const [cameFromHome, setCameFromHome] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'account' | 'settings' | 'bank'>('account');
  const [gymUnitFilter, setGymUnitFilter] = useState<string | null>(null);
  const [gymLevel, setGymLevel] = useState<LevelFilter>('mixed');
  const [gymMode, setGymMode] = useState<DrillMode | undefined>(undefined);
  const [review, setReview] = useState<ReviewRequest | null>(null);
  /** Lectura o audio abierto desde su unidad; al salir se vuelve a ella. */
  const [unitExercise, setUnitExercise] = useState<ComprehensionExercise | null>(null);

  const [guideModule, setGuideModule] = useState<ExamAttempt['module']>('schreiben');
  /** Simulacro que se abre al terminar su guía. */
  const [examModule, setExamModule] = useState<ExamAttempt['module'] | undefined>(undefined);

  // Cada pantalla se abre desde arriba, no a la altura de la anterior.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab]);

  const openModal = (initial: 'account' | 'settings' | 'bank') => {
    setModalTab(initial);
    setModalOpen(true);
  };

  const handleReview = (unitId?: string) => {
    setReview({ unitId });
    setTab('gym');
  };

  const handleDrillUnit = (unitId: string, level: LevelFilter, mode?: DrillMode) => {
    if (isReviewPending(state, unitId)) {
      handleReview(unitId);
      return;
    }
    setReview(null);
    setGymUnitFilter(unitId);
    setGymLevel(level);
    setGymMode(mode);
    setTab('gym');
  };

  // El menú abre siempre el curso completo; solo el plan entra directo en una unidad.
  const openTab = (next: TabId) => {
    setCourseUnitId(undefined);
    setReview(null);
    setUnitExercise(null);
    setExamModule(undefined);
    setCameFromHome(tab === 'home');
    setTab(next);
  };

  const leavePractice = () => openTab(cameFromHome ? 'home' : 'gym');

  const handleOpenGuide = (module: ExamAttempt['module']) => {
    openTab('guide');
    setGuideModule(module);
  };

  const handleStartExam = (module: ExamAttempt['module']) => {
    openTab('simulator');
    setExamModule(module);
  };

  const handleOpenUnit = (unitId: string) => {
    setCourseSubTab(COURSE_UNITS.find((u) => u.id === unitId)?.cefrLevel || 'B1');
    setCourseUnitId(unitId);
    setTab('course');
  };

  const handleOpenExercise = (exercise: ComprehensionExercise) => {
    setUnitExercise(exercise);
    setTab('comprehension');
  };

  const handleOpenFundamentals = () => {
    setCourseUnitId(undefined);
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

  const navId = navIdOf(tab);
  const syncIcon =
    syncStatus === 'syncing' ? (
      <Loader2 className="w-5 h-5 animate-spin" />
    ) : user && syncStatus === 'synced' ? (
      <Cloud className="w-5 h-5 text-emerald-600" />
    ) : (
      <CloudOff className="w-5 h-5 text-slate-500" />
    );

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Menú lateral (ordenador) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-56 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 px-4 py-7 justify-between">
        <div className="space-y-7">
          <div className="flex items-center gap-2.5 font-bold whitespace-nowrap">
            <Logo size={40} />
            Goethe B1 Pro
          </div>

          <nav aria-label="Principal" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = navId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => openTab(tabOf(item.id))}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full min-h-[48px] flex items-center gap-3 px-3 rounded-xl ${
                    active
                      ? 'bg-white dark:bg-slate-900 font-bold'
                      : 'font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {active ? <span className="waymark w-3.5 h-3.5 mx-[3px]" /> : <Icon className="w-5 h-5" />}
                  {item.label}
                  {item.id === 'words' && dueCards.length > 0 && (
                    <span className="ml-auto text-xs font-semibold" title="Tarjetas pendientes">
                      {dueCards.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-1 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => openModal('account')}
            className="w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {syncIcon}
            <span className="truncate">{user ? syncLabel : 'Iniciar sesión'}</span>
          </button>
          <button
            onClick={() => openModal('settings')}
            className="w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Settings className="w-5 h-5 text-slate-500" />
            Ajustes
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:pl-56 flex flex-col min-w-0">
        {/* Cabecera (móvil) */}
        <header className="lg:hidden sticky top-0 z-30 safe-top bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="px-4 h-14 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-bold">
              <Logo size={34} />
              Goethe B1 Pro
            </span>
            <div className="flex items-center">
              <button
                onClick={() => openModal('account')}
                className="w-11 h-11 flex items-center justify-center rounded-xl"
                aria-label={user ? `Cuenta: ${syncLabel}` : 'Iniciar sesión'}
              >
                {syncIcon}
              </button>
              <button
                onClick={() => openModal('settings')}
                className="w-11 h-11 flex items-center justify-center rounded-xl"
                aria-label="Ajustes"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full px-5 lg:px-12 pt-7 lg:pt-10 pb-nav-safe lg:pb-14">
          <StudyBar />
          {navId === 'words' && (
            <div className="flex gap-6 mb-7 border-b border-slate-200 dark:border-slate-800">
              {(
                [
                  ['flashcards', 'Tarjetas'],
                  ['vocab', 'Vocabulario por temas']
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => openTab(id)}
                  aria-current={tab === id ? 'page' : undefined}
                  className={`min-h-[48px] border-b-4 ${
                    tab === id ? 'border-sign font-bold' : 'border-transparent font-medium text-slate-500'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {tab === 'home' && (
            <DashboardView onNavigate={openTab} onOpenFundamentals={handleOpenFundamentals} onOpenUnit={handleOpenUnit} onReview={handleReview} onOpenGuide={handleOpenGuide} />
          )}
          {tab === 'progress' && <ProgressView onBack={() => openTab('home')} />}
          {tab === 'placement' && <PlacementView onBack={() => openTab('home')} />}
          {tab === 'course' && (
            <CourseView
              onDrillUnit={handleDrillUnit}
              onOpenPlacement={() => openTab('placement')}
              onOpenExercise={handleOpenExercise}
              onOpenSettings={() => openModal('settings')}
              initialSubTab={courseSubTab}
              initialUnitId={courseUnitId}
            />
          )}
          {tab === 'gym' && (
            <GymView
              key={review ? 'review' : 'practice'}
              review={review}
              onOpenUnit={handleOpenUnit}
              onNavigate={openTab}
              initialUnitFilter={review ? null : gymUnitFilter}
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
          {tab === 'dictation' && <DictationView onBack={leavePractice} />}
          {tab === 'talk' && <TalkView onBack={leavePractice} onOpenSettings={() => openModal('settings')} />}
          {tab === 'comprehension' && (
            <ComprehensionView
              initialId={unitExercise?.id}
              onBack={unitExercise ? () => handleOpenUnit(unitExercise.unitId) : leavePractice}
            />
          )}
          {tab === 'speaking' && (
            <SpeakingMinuteView onBack={leavePractice} onOpenSettings={() => openModal('settings')} />
          )}
          {tab === 'writing' && <WritingView onBack={leavePractice} onOpenSettings={() => openModal('settings')} />}
          {tab === 'swiss' && <SwissView onBack={leavePractice} />}
          {tab === 'simulator' && (
            <SimulatorView
              onOpenSettings={() => openModal('settings')}
              onOpenGuide={handleOpenGuide}
              initialModule={examModule}
            />
          )}
          {tab === 'guide' && (
            <ExamGuideView
              key={guideModule}
              module={guideModule}
              onBack={() => openTab(cameFromHome ? 'home' : 'simulator')}
              onStartExam={handleStartExam}
            />
          )}
        </main>
      </div>

      {/* Menú inferior (móvil) */}
      <nav
        aria-label="Principal"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 safe-bottom"
      >
        <div className="grid grid-cols-5 h-[70px] max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = navId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => openTab(tabOf(item.id))}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 text-[14px] leading-none ${
                  active ? 'font-bold' : 'font-medium text-slate-500'
                }`}
              >
                <span className="relative">
                  {active ? <span className="waymark w-[22px] h-[22px]" /> : <Icon className="w-[22px] h-[22px]" />}
                  {item.id === 'words' && dueCards.length > 0 && !active && (
                    <span className="absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-sign" aria-hidden="true" />
                  )}
                </span>
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <AccountModal open={modalOpen} onClose={() => setModalOpen(false)} initialTab={modalTab} />

      {/* Toast */}
      {toast && (
        <div className="fixed top-20 inset-x-4 mx-auto w-fit z-50 px-4 py-2.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold shadow-lg animate-fade-up">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <StudyTimerProvider>
        <AppShell />
      </StudyTimerProvider>
    </AppProvider>
  );
}
