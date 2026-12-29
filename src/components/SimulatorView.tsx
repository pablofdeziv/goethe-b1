import React, { useState } from 'react';
import { BookOpen, Sparkles, Loader2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import type { ExamAttempt } from '../types';
import { StudyBar } from './StudyBar';
import { DEFAULT_EXAM_MODEL } from '../data/examModels';
import { generateAIExamModel } from '../services/gemini';
import { hasExamDraft, isExamDraftFinished } from '../services/examDrafts';
import { LesenSim } from './simulator/LesenSim';
import { HoerenSim } from './simulator/HoerenSim';
import { SchreibenSim } from './simulator/SchreibenSim';
import { SprechenSim } from './simulator/SprechenSim';

interface Props {
  onOpenSettings: () => void;
  onOpenGuide: (module: ExamAttempt['module']) => void;
  /** Módulo que se abre directamente al llegar desde su guía. */
  initialModule?: ExamAttempt['module'];
}

type ActiveModule = ExamAttempt['module'] | null;

export function SimulatorView({ onOpenSettings, onOpenGuide, initialModule }: Props) {
  const { state, allExams, addAIExam, showToast } = useAppStore();
  const [selectedExamId, setSelectedExamId] = useState(() => {
    // Desde la guía se entra directo: el examen que esté a medias o, si no, uno en el que ese módulo no se haya hecho.
    const pending =
      initialModule &&
      (allExams.find((e) => hasExamDraft(e.id, initialModule) && !isExamDraftFinished(e.id, initialModule)) ||
        allExams.find((e) => !state.examHistory.some((a) => a.modelId === e.id && a.module === initialModule)));
    return (pending || allExams[0])?.id || DEFAULT_EXAM_MODEL.id;
  });
  const [activeMod, setActiveMod] = useState<ActiveModule>(initialModule || null);
  const [aiBusy, setAiBusy] = useState(false);

  const activeExam = allExams.find((e) => e.id === selectedExamId) || DEFAULT_EXAM_MODEL;

  if (activeMod) {
    const exit = () => setActiveMod(null);
    return (
      // El examen ocupa toda la pantalla: sin menús, como el día de la prueba.
      <div className="fixed inset-0 z-40 overflow-y-auto overflow-x-hidden overscroll-contain bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-3 pb-16">
          <StudyBar onlyReminder />
          {activeMod === 'lesen' && <LesenSim exam={activeExam} onExit={exit} />}
          {activeMod === 'hoeren' && <HoerenSim exam={activeExam} onExit={exit} />}
          {activeMod === 'schreiben' && <SchreibenSim exam={activeExam} onExit={exit} onOpenSettings={onOpenSettings} />}
          {activeMod === 'sprechen' && <SprechenSim exam={activeExam} onExit={exit} onOpenSettings={onOpenSettings} />}
        </div>
      </div>
    );
  }

  const handleGenerateExam = async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Pega tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    setAiBusy(true);
    try {
      const model = await generateAIExamModel({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel,
        baseTemplate: DEFAULT_EXAM_MODEL
      });
      addAIExam(model);
      setSelectedExamId(model.id);
      showToast('Nuevo Modelltest IA guardado en tu Banco Propio');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando modelo B1');
    } finally {
      setAiBusy(false);
    }
  };

  const modules = [
    { id: 'lesen' as const, title: 'Lesen', meta: '65 min, 30 preguntas', desc: 'Un relato, dos artículos, anuncios, opiniones y normas.' },
    { id: 'hoeren' as const, title: 'Hören', meta: '40 min, 30 preguntas', desc: 'Avisos, una visita guiada, una charla y un debate.' },
    { id: 'schreiben' as const, title: 'Schreiben', meta: '60 min, 3 textos', desc: 'Un correo a un amigo, tu opinión en un foro y un correo formal.' },
    { id: 'sprechen' as const, title: 'Sprechen', meta: '15 min, 3 partes', desc: 'Planear algo en pareja, presentar un tema y responder preguntas.' }
  ];

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Examen</h1>
        <p className="text-slate-500">
          Goethe-Zertifikat B1. Cada parte se aprueba por separado con 60 de 100. Antes de tu primer simulacro, lee cómo se hace.
        </p>
      </div>

      <div role="group" aria-label="Modelo de examen" className="flex gap-2 overflow-x-auto no-scrollbar">
        {allExams.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setSelectedExamId(ex.id)}
            aria-pressed={activeExam.id === ex.id}
            className={`shrink-0 min-h-[44px] px-4 rounded-xl border-2 font-semibold ${
              activeExam.id === ex.id ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            {ex.title}
            {ex.isAI ? ' (IA)' : ''}
          </button>
        ))}
      </div>

      <div className="border-b border-slate-200 dark:border-slate-800">
        {modules.map((m) => {
          const attempts = state.examHistory.filter((a) => a.module === m.id);
          const best = attempts.length ? Math.max(...attempts.map((a) => a.percentage)) : null;
          const inProgress = hasExamDraft(activeExam.id, m.id);
          return (
            <div key={m.id} className="border-t border-slate-200 dark:border-slate-800 pb-3">
              <button
                onClick={() => setActiveMod(m.id)}
                className="group w-full text-left pt-6 pb-2 grid gap-x-10 gap-y-4 md:grid-cols-[1fr_300px] md:items-center"
              >
                <span className="space-y-1">
                  <span className="flex flex-wrap items-center gap-3">
                    <strong lang="de" className="text-xl group-hover:underline underline-offset-4">
                      {m.title}
                    </strong>
                    {inProgress && <span className="px-2 bg-sign text-ink font-semibold">{isExamDraftFinished(activeExam.id, m.id) ? 'Finalizado' : 'Continuar'}</span>}
                  </span>
                  <span className="block">{m.desc}</span>
                  <span className="block text-sm text-slate-500">{m.meta}</span>
                </span>
                <span className="space-y-1.5">
                  <span className="block text-sm">
                    {best === null ? (
                      'Sin hacer todavía'
                    ) : (
                      <>
                        Mejor nota: <strong>{best} de 100</strong>
                      </>
                    )}
                  </span>
                  {/* La línea roja marca el 60 que hace falta para aprobar */}
                  <span className="relative block h-3 bg-slate-200 dark:bg-slate-800">
                    <span
                      className={`block h-full ${(best ?? 0) >= 60 ? 'bg-emerald-600' : 'bg-sign'}`}
                      style={{ width: `${best ?? 0}%` }}
                    />
                    <span className="absolute -inset-y-1 left-[60%] w-[3px] bg-rose-600" />
                  </span>
                </span>
              </button>
              <button
                onClick={() => onOpenGuide(m.id)}
                className="min-h-[44px] inline-flex items-center gap-2 font-semibold underline underline-offset-4"
              >
                <BookOpen className="w-4 h-4" /> Cómo se hace {m.title}
              </button>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleGenerateExam}
        disabled={aiBusy}
        className="min-h-[52px] inline-flex items-center gap-2.5 px-5 rounded-xl border-2 border-slate-900 dark:border-slate-300 font-semibold disabled:opacity-60"
      >
        {aiBusy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
        {aiBusy ? 'Creando un examen nuevo…' : 'Crear otro examen con IA'}
      </button>

      {state.examHistory.length > 0 && (
        <section className="max-w-3xl space-y-3">
          <h2 className="text-xl font-bold">Últimos simulacros</h2>
          <ul className="border-b border-slate-200 dark:border-slate-800">
            {state.examHistory.slice(0, 6).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-3.5 border-t border-slate-200 dark:border-slate-800">
                <span className="min-w-0">
                  <strong className="capitalize">{a.module === 'hoeren' ? 'Hören' : a.module}</strong>
                  <span className="block text-sm text-slate-500">
                    {a.modelTitle}, {new Date(a.completedAt).toLocaleDateString('es-ES')}
                  </span>
                </span>
                <span className={`shrink-0 font-bold ${a.passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}`}>
                  {a.percentage}, {a.passed ? 'aprobado' : 'suspenso'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
