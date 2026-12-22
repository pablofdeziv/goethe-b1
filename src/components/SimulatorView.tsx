import React, { useState } from 'react';
import { FileText, Headphones, PenTool, Mic, Sparkles, Loader2, CheckCircle2, Clock } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { DEFAULT_EXAM_MODEL } from '../data/examModels';
import { generateAIExamModel } from '../services/gemini';
import { hasExamDraft } from '../services/examDrafts';
import { LesenSim } from './simulator/LesenSim';
import { HoerenSim } from './simulator/HoerenSim';
import { SchreibenSim } from './simulator/SchreibenSim';
import { SprechenSim } from './simulator/SprechenSim';

interface Props {
  onOpenSettings: () => void;
}

type ActiveModule = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | null;

export function SimulatorView({ onOpenSettings }: Props) {
  const { state, allExams, addAIExam, showToast } = useAppStore();
  const [selectedExamId, setSelectedExamId] = useState(allExams[0]?.id || DEFAULT_EXAM_MODEL.id);
  const [activeMod, setActiveMod] = useState<ActiveModule>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const activeExam = allExams.find((e) => e.id === selectedExamId) || DEFAULT_EXAM_MODEL;

  if (activeMod === 'lesen') return <LesenSim exam={activeExam} onExit={() => setActiveMod(null)} />;
  if (activeMod === 'hoeren') return <HoerenSim exam={activeExam} onExit={() => setActiveMod(null)} />;
  if (activeMod === 'schreiben') return <SchreibenSim exam={activeExam} onExit={() => setActiveMod(null)} onOpenSettings={onOpenSettings} />;
  if (activeMod === 'sprechen') return <SprechenSim exam={activeExam} onExit={() => setActiveMod(null)} onOpenSettings={onOpenSettings} />;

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
    {
      id: 'lesen' as const,
      title: 'Lesen',
      meta: '65 min · 30 ítems · Teile 1–5',
      desc: 'Relato R/F, 2 artículos a/b/c, 7 situaciones + anuncios (0), 7 opiniones Ja/Nein y normas.',
      icon: FileText,
      color: 'from-sky-500 to-blue-600'
    },
    {
      id: 'hoeren' as const,
      title: 'Hören',
      meta: '40 min · 30 ítems · Multi-voz',
      desc: 'Escuchas oficiales (2/1/1/2), voces diferenciadas en T3/T4 y modo Entrenamiento vs Examen.',
      icon: Headphones,
      color: 'from-indigo-500 to-violet-600'
    },
    {
      id: 'schreiben' as const,
      title: 'Schreiben',
      meta: '60 min · 3 tareas (40/40/20 pts)',
      desc: 'Contador con alerta <50%, panel de Redemittel y corrección oficial Goethe con Gemini.',
      icon: PenTool,
      color: 'from-violet-500 to-purple-600'
    },
    {
      id: 'sprechen' as const,
      title: 'Sprechen',
      meta: '15 min · 3 partes · Micrófono iOS',
      desc: 'Diálogo IA (T1), 5 láminas + grabadora local (T2), preguntas y modo inverso (T3) + rescate.',
      icon: Mic,
      color: 'from-rose-500 to-red-600'
    }
  ];

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight">Simulador Goethe-Zertifikat B1</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Formato oficial · Umbral aprobado: <strong>60/100</strong> (18/30 en Lesen y Hören).
        </p>
      </div>

      {/* Exam selector */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {allExams.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setSelectedExamId(ex.id)}
            className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-bold border transition ${
              activeExam.id === ex.id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            {ex.isAI ? '✨ ' : ''}{ex.title}
          </button>
        ))}
      </div>

      {/* 4 Modules */}
      <div className="grid gap-3 sm:grid-cols-2">
        {modules.map((m) => {
          const Icon = m.icon;
          const attempts = state.examHistory.filter((a) => a.module === m.id);
          const best = attempts.length ? Math.max(...attempts.map((a) => a.percentage)) : null;
          return (
            <button
              key={m.id}
              onClick={() => setActiveMod(m.id)}
              className="text-left p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-400 transition shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${m.color} text-white flex items-center justify-center shadow-sm`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  {best !== null && (
                    <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${best >= 60 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'}`}>
                      Mejor: {best}%
                    </span>
                  )}
                  {hasExamDraft(activeExam.id, m.id) && (
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                      A medias · Continuar
                    </span>
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-extrabold">{m.title}</h2>
                <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" /> {m.meta}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{m.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Generate new AI Exam */}
      <button
        onClick={handleGenerateExam}
        disabled={aiBusy}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-sm disabled:opacity-60"
      >
        {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
        {aiBusy ? 'Generando nuevo Modelltest B1…' : 'Generar nuevo modelo B1 completo con IA'}
      </button>

      {/* Attempt History */}
      {state.examHistory.length > 0 && (
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold">Historial de simulacros</h3>
          <div className="space-y-2">
            {state.examHistory.slice(0, 6).map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold capitalize">{a.module} · <span className="font-normal text-slate-500">{a.modelTitle}</span></p>
                  <p className="text-[11px] text-slate-400">{new Date(a.completedAt).toLocaleDateString('es-ES')}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-extrabold">{a.percentage}%</span>
                  <CheckCircle2 className={`w-4 h-4 ${a.passed ? 'text-emerald-500' : 'text-rose-500'}`} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
