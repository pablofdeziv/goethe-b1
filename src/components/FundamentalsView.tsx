import React, { useMemo, useState } from 'react';
import { Volume2, Sparkles, Loader2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import {
  ARTICLE_CONTEXT_DRILLS,
  ARTICLE_FLASH_POOL,
  CASE_COLORS,
  CHAMELEON_EXAMPLES,
  DECLINATION_TABLES,
  GENDER_RULES,
  PREPOSITION_MAP,
  SATZBAU_PATTERNS,
  WORTARTEN_CARDS,
  type DeclTableId
} from '../data/fundamentals';
import { useAppStore } from '../store/useAppStore';
import { generateAIArticleContextDrills } from '../services/gemini';

interface Props {
  onOpenSettings: () => void;
}

type SectionTab = 'map' | 'gender' | 'tables' | 'preps' | 'satzbau' | 'trainer';

export function FundamentalsView({ onOpenSettings }: Props) {
  const { state, speak, recordArticleAttempt, addAIArticleDrills, showToast } = useAppStore();
  const [subTab, setSubTab] = useState<SectionTab>('map');
  const [tableId, setTableId] = useState<DeclTableId>('def');
  const [chameleonIdx, setChameleonIdx] = useState(0);
  const [satzbauId, setSatzbauId] = useState(SATZBAU_PATTERNS[0].id);

  // Trainer state
  const [trainerPhase, setTrainerPhase] = useState<1 | 2>(1);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashPicked, setFlashPicked] = useState<'der' | 'die' | 'das' | null>(null);
  const [ctxIdx, setCtxIdx] = useState(0);
  const [ctxPicked, setCtxPicked] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const allCtxDrills = useMemo(
    () => [...(state.aiArticleDrills || []), ...ARTICLE_CONTEXT_DRILLS],
    [state.aiArticleDrills]
  );

  const currentNoun = ARTICLE_FLASH_POOL[flashIdx % ARTICLE_FLASH_POOL.length];
  const currentCtx = allCtxDrills[ctxIdx % allCtxDrills.length];
  const activeTable = DECLINATION_TABLES.find((t) => t.id === tableId) || DECLINATION_TABLES[0];
  const activeChameleon = CHAMELEON_EXAMPLES[chameleonIdx];
  const activeSatzbau = SATZBAU_PATTERNS.find((s) => s.id === satzbauId) || SATZBAU_PATTERNS[0];

  const masteredArticles = useMemo(() => {
    const map = state.articleMastery || {};
    return ARTICLE_FLASH_POOL.filter((n) => (map[n.id]?.correct || 0) >= 1 && (map[n.id]?.correct || 0) >= (map[n.id]?.wrong || 0)).length;
  }, [state.articleMastery]);

  const handleFlashPick = (art: 'der' | 'die' | 'das') => {
    if (flashPicked) return;
    setFlashPicked(art);
    const ok = art === currentNoun.article;
    recordArticleAttempt(currentNoun.id, ok);
  };

  const handleCtxPick = (opt: string) => {
    if (ctxPicked) return;
    setCtxPicked(opt);
    const ok = opt === currentCtx.answer;
    recordArticleAttempt(currentCtx.id, ok);
  };

  const handleGenMoreCases = async () => {
    if (!state.settings.geminiApiKey) {
      showToast('Configura tu API Key gratuita de Gemini en Ajustes');
      onOpenSettings();
      return;
    }
    setAiBusy(true);
    try {
      const drills = await generateAIArticleContextDrills({
        apiKey: state.settings.geminiApiKey,
        model: state.settings.geminiModel
      });
      addAIArticleDrills(drills);
      setCtxIdx(0);
      setCtxPicked(null);
      showToast(`${drills.length} casos contextuales IA guardados`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error generando casos IA');
    } finally {
      setAiBusy(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Sub-navigation pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {(
          [
            ['map', 'Wortarten'],
            ['gender', 'der/die/das'],
            ['tables', 'Declinación'],
            ['preps', 'Preposiciones'],
            ['satzbau', 'Satzbau'],
            ['trainer', `Entrenador (${masteredArticles}/${ARTICLE_FLASH_POOL.length})`]
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSubTab(id)}
            className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold border transition ${
              subTab === id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Color Legend */}
      {subTab !== 'gender' && (
        <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
          {(['nom', 'akk', 'dat', 'gen', 'verb'] as const).map((k) => (
            <span key={k} className={`px-2 py-0.5 rounded-md ${CASE_COLORS[k].badge}`}>
              {CASE_COLORS[k].label.split(' ')[0]}
            </span>
          ))}
        </div>
      )}

      {/* 1. Wortarten */}
      {subTab === 'map' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {WORTARTEN_CARDS.map((card) => (
            <div key={card.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-sm">{card.name}</h3>
                  <p className="text-[11px] font-semibold text-slate-500">{card.deName}</p>
                </div>
                <button
                  onClick={() => speak(card.exampleTokens.map((t) => t.text).join(' '))}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-brand-600"
                  aria-label="Escuchar"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{card.rule}</p>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-1">
                <div className="flex flex-wrap gap-1 text-xs font-bold">
                  {card.exampleTokens.map((tok, i) => (
                    <span
                      key={i}
                      className={
                        tok.role === 'plain'
                          ? 'text-slate-800 dark:text-slate-200'
                          : `px-1.5 py-0.5 rounded-md ${CASE_COLORS[tok.role].badge}`
                      }
                    >
                      {tok.text}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">{card.es}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Gender & Plural Tricks */}
      {subTab === 'gender' && (
        <div className="space-y-3">
          {GENDER_RULES.map((g) => (
            <div key={g.article} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-3 py-1 rounded-xl text-sm font-extrabold text-white ${
                    g.article === 'der' ? 'bg-sky-600' : g.article === 'die' ? 'bg-rose-600' : 'bg-emerald-600'
                  }`}
                >
                  {g.article}
                </span>
                <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">{g.endings}</span>
              </div>
              {g.semantic && <p className="text-xs text-slate-600 dark:text-slate-400">{g.semantic}</p>}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold">{g.examples}</p>
                <button onClick={() => speak(g.examples)} className="p-1.5 text-brand-600 shrink-0">
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">Plural: {g.pluralTip}</p>
            </div>
          ))}
        </div>
      )}

      {/* 3. Master Interactive Declination Table + Chameleon Example */}
      {subTab === 'tables' && (
        <div className="space-y-4">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {DECLINATION_TABLES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTableId(t.id)}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  tableId === t.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-sm">{activeTable.label}</h3>
              <p className="text-[11px] text-slate-500">{activeTable.subtitle}</p>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                <tr>
                  {activeTable.headers.map((h) => (
                    <th key={h} className="px-3 py-2.5 font-bold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeTable.rows.map((row) => (
                  <tr key={row.caseName}>
                    <td className="px-3 py-2.5">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${CASE_COLORS[row.caseKey].badge}`}>
                        {row.caseName}
                      </span>
                    </td>
                    {row.cells.map((c, idx) => (
                      <td key={idx} className="px-3 py-2.5 font-bold whitespace-nowrap">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Ejemplo camaleón */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-extrabold text-sm">Ejemplo camaleón (misma palabra en 4 casos)</h3>
                <p className="text-xs text-slate-500">{activeChameleon.meaning}</p>
              </div>
              <div className="flex gap-1">
                {CHAMELEON_EXAMPLES.map((ch, i) => (
                  <button
                    key={ch.id}
                    onClick={() => setChameleonIdx(i)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      chameleonIdx === i ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {ch.noun}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {activeChameleon.sentences.map((s) => (
                <div key={s.label} className={`p-3 rounded-2xl border flex items-start justify-between gap-2 ${CASE_COLORS[s.caseKey].bg}`}>
                  <div className="space-y-0.5">
                    <span className={`inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded ${CASE_COLORS[s.caseKey].badge}`}>
                      {s.label}
                    </span>
                    <p className="text-sm font-semibold">
                      {s.before}
                      <span className={`underline font-extrabold ${CASE_COLORS[s.caseKey].text}`}>{s.target}</span>
                      {s.after}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{s.es} — <em>{s.why}</em></p>
                  </div>
                  <button
                    onClick={() => speak(`${s.before}${s.target}${s.after}`)}
                    className="p-2 rounded-xl bg-white/80 dark:bg-slate-900/70 text-brand-600 shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Preposition Map */}
      {subTab === 'preps' && (
        <div className="space-y-3">
          {PREPOSITION_MAP.map((group) => (
            <div key={group.title} className={`p-4 rounded-3xl border space-y-2.5 ${CASE_COLORS[group.caseKey].bg}`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-sm">{group.title}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${CASE_COLORS[group.caseKey].badge}`}>
                  {group.title.includes('Doble') ? 'Wo=Dat / Wohin=Akk' : CASE_COLORS[group.caseKey].label.split(' ')[0]}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.preps.map((p) => (
                  <span key={p} className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-xs font-extrabold">
                    {p}
                  </span>
                ))}
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{group.rule}</p>
              <div className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/60">
                <div className="text-xs">
                  <p className="font-bold">{group.example}</p>
                  <p className="text-slate-500">{group.es}</p>
                </div>
                <button onClick={() => speak(group.example)} className="p-1.5 text-brand-600 shrink-0">
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. Visual Satzbau */}
      {subTab === 'satzbau' && (
        <div className="space-y-4">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {SATZBAU_PATTERNS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSatzbauId(p.id)}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition ${
                  satzbauId === p.id
                    ? 'bg-rose-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold">{activeSatzbau.label}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{activeSatzbau.rule}</p>
              </div>
              <button
                onClick={() => speak(activeSatzbau.blocks.map((b) => b.text).join(' '))}
                className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {activeSatzbau.blocks.map((b, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl border text-center space-y-1 ${
                    b.role === 'plain'
                      ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      : CASE_COLORS[b.role].bg
                  }`}
                >
                  <p className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">{b.slot}</p>
                  <p className="text-sm font-extrabold">{b.text}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 italic">{activeSatzbau.es}</p>
          </div>
        </div>
      )}

      {/* 6. Two-Phase Trainer */}
      {subTab === 'trainer' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
            <button
              onClick={() => setTrainerPhase(1)}
              className={`py-2 rounded-xl text-xs font-bold transition ${trainerPhase === 1 ? 'bg-white dark:bg-slate-900 text-brand-600 shadow-sm' : 'text-slate-500'}`}
            >
              Fase 1 · Artículo Relámpago
            </button>
            <button
              onClick={() => setTrainerPhase(2)}
              className={`py-2 rounded-xl text-xs font-bold transition ${trainerPhase === 2 ? 'bg-white dark:bg-slate-900 text-brand-600 shadow-sm' : 'text-slate-500'}`}
            >
              Fase 2 · En Contexto
            </button>
          </div>

          {trainerPhase === 1 ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 text-center">
              <p className="text-xs font-bold text-slate-500">
                Sustantivo {flashIdx + 1} / {ARTICLE_FLASH_POOL.length} · Dominados: {masteredArticles}
              </p>
              <div className="space-y-1">
                <p className="text-3xl font-extrabold tracking-tight">
                  {flashPicked ? `${currentNoun.article} ` : '___ '}
                  {currentNoun.noun}
                </p>
                <p className="text-sm text-slate-500">{currentNoun.es}</p>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['der', 'die', 'das'] as const).map((art) => {
                  const isRight = flashPicked && art === currentNoun.article;
                  const isWrong = flashPicked === art && art !== currentNoun.article;
                  const base =
                    art === 'der' ? 'hover:border-sky-500 text-sky-700 dark:text-sky-300'
                    : art === 'die' ? 'hover:border-rose-500 text-rose-700 dark:text-rose-300'
                    : 'hover:border-emerald-500 text-emerald-700 dark:text-emerald-300';
                  return (
                    <button
                      key={art}
                      onClick={() => handleFlashPick(art)}
                      className={`py-4 rounded-2xl text-lg font-extrabold border-2 transition ${
                        isRight ? 'bg-emerald-600 text-white border-emerald-600' :
                        isWrong ? 'bg-rose-600 text-white border-rose-600' :
                        `bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 ${base}`
                      }`}
                    >
                      {art}
                    </button>
                  );
                })}
              </div>

              {flashPicked && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 text-left space-y-2 animate-fade-up">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold flex items-center gap-1.5">
                      {flashPicked === currentNoun.article
                        ? <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ¡Correcto!</>
                        : <><XCircle className="w-4 h-4 text-rose-600" /> Es: {currentNoun.article} {currentNoun.noun}</>}
                    </span>
                    <button
                      onClick={() => speak(`${currentNoun.article} ${currentNoun.noun}, ${currentNoun.plural}`)}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-900 text-brand-600"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs font-semibold">Plural: {currentNoun.plural}</p>
                  <p className="text-xs text-slate-500">{currentNoun.hint}</p>
                  <button
                    onClick={() => {
                      setFlashIdx((i) => (i + 1) % ARTICLE_FLASH_POOL.length);
                      setFlashPicked(null);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs"
                  >
                    Siguiente <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold">Caso {ctxIdx + 1} / {allCtxDrills.length}</span>
                  {currentCtx.isAI && <span className="px-2 py-0.5 rounded-md bg-violet-100 text-violet-700 font-bold">IA</span>}
                </div>
                <p className="text-lg font-extrabold leading-relaxed">
                  {currentCtx.before}
                  <span className="inline-block px-2.5 py-0.5 mx-1 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                    {ctxPicked ? currentCtx.answer : '___'}
                  </span>
                  {currentCtx.after}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {currentCtx.options.map((opt) => {
                    const isRight = ctxPicked && opt === currentCtx.answer;
                    const isWrong = ctxPicked === opt && opt !== currentCtx.answer;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleCtxPick(opt)}
                        className={`py-3 rounded-2xl text-sm font-extrabold border transition ${
                          isRight ? 'bg-emerald-600 text-white border-emerald-600' :
                          isWrong ? 'bg-rose-600 text-white border-rose-600' :
                          'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {ctxPicked && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 space-y-2 animate-fade-up">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">{currentCtx.caseLabel}: {currentCtx.answer}</span>
                      <button onClick={() => speak(currentCtx.audioText)} className="p-1.5 rounded-lg bg-white dark:bg-slate-900 text-brand-600">
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{currentCtx.reason}</p>
                    <button
                      onClick={() => {
                        setCtxIdx((i) => (i + 1) % allCtxDrills.length);
                        setCtxPicked(null);
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs"
                    >
                      Siguiente caso <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={handleGenMoreCases}
                disabled={aiBusy}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs disabled:opacity-60"
              >
                {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {aiBusy ? 'Generando 10 casos con Gemini…' : 'Generar 10 casos más con IA'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
