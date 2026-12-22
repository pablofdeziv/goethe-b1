import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Cloud,
  CloudOff,
  LogOut,
  KeyRound,
  Download,
  Upload,
  Volume2,
  Moon,
  Sun,
  Trash2,
  Database,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { GeminiCheck } from './GeminiCheck';
import { registerEmail, signInEmail, signInWithGoogle } from '../services/firebase';
import { exportStateAsJSON, parseImportedJSON } from '../services/sync';
import { GEMINI_MODELS, resolveGeminiModel } from '../services/geminiModels';
import { getGermanVoices, type VoiceOption } from '../services/audio';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: 'account' | 'settings' | 'bank';
}

export function AccountModal({ open, onClose, initialTab = 'account' }: AccountModalProps) {
  const {
    state,
    user,
    syncStatus,
    firebaseReady,
    updateSettings,
    replaceState,
    resetAllProgress,
    signOut,
    speak,
    showToast,
    deleteAIDrill,
    deleteCustomCard,
    deleteAIExam,
    deleteAIVocabEntry
  } = useAppStore();

  const [tab, setTab] = useState<'account' | 'settings' | 'bank'>(initialTab);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authErr, setAuthErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    const loadVoices = () => setVoices(getGermanVoices());
    loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [open]);

  if (!open) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErr('');
    setBusy(true);
    try {
      if (authMode === 'login') {
        await signInEmail(email.trim(), password);
      } else {
        await registerEmail(email.trim(), password);
      }
      setPassword('');
      onClose();
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : 'No se pudo iniciar sesión.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setAuthErr('');
    setBusy(true);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setAuthErr(err instanceof Error ? err.message : 'Error con Google Sign-In.');
    } finally {
      setBusy(false);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseImportedJSON(file);
      replaceState(parsed);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al importar JSON');
    } finally {
      e.target.value = '';
    }
  };

  const aiCards = state.customCards.filter((c) => c.isAI || c.isCustom);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full sm:max-w-lg max-h-[90dvh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold">Cuenta y ajustes</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-2 mx-4 mt-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
          {(
            [
              ['account', 'Cuenta'],
              ['settings', 'Ajustes'],
              ['bank', `Banco (${state.aiDrills.length + aiCards.length + state.aiExams.length + (state.aiVocabEntries?.length || 0)})`]
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition ${
                tab === id
                  ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 safe-bottom">
          {tab === 'account' && (
            <>
              {!firebaseReady && (
                <div className="rounded-2xl p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-900 dark:text-amber-200 space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold">
                    <CloudOff className="w-4 h-4 shrink-0" />
                    Modo Invitado Local activo
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    La app guarda todo automáticamente en este dispositivo (<code className="font-mono">localStorage</code>). Para activar login y sincronización entre iPhone y PC, añade tus variables <code className="font-mono">VITE_FIREBASE_*</code> en Vercel o <code className="font-mono">.env</code> (ver README).
                  </p>
                </div>
              )}

              {user ? (
                <div className="rounded-2xl p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-3">
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-11 h-11 rounded-full" />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold">
                        {(user.displayName || user.email || 'U')[0].toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{user.displayName || 'Estudiante B1'}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 truncate">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    Estado: {syncStatus === 'synced' ? 'Sincronizado en la nube' : syncStatus === 'syncing' ? 'Sincronizando…' : syncStatus === 'offline' ? 'Caché offline activa' : 'Reintentando sincronización'}
                  </div>
                  <button
                    onClick={signOut}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                  >
                    <LogOut className="w-4 h-4" />
                    Cerrar sesión
                  </button>
                </div>
              ) : (
                firebaseReady && (
                  <div className="space-y-4">
                    <button
                      onClick={handleGoogle}
                      disabled={busy}
                      className="w-full flex items-center justify-center gap-2.5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:opacity-90 transition disabled:opacity-50"
                    >
                      <Cloud className="w-4 h-4" />
                      Continuar con Google
                    </button>

                    <div className="relative flex items-center">
                      <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
                      <span className="px-3 text-xs text-slate-400">o con email</span>
                      <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
                    </div>

                    <form onSubmit={handleEmailAuth} className="space-y-3">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Contraseña (mín. 6 caracteres)"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                      />
                      {authErr && <p className="text-xs text-rose-600 dark:text-rose-400">{authErr}</p>}
                      <button
                        type="submit"
                        disabled={busy}
                        className="w-full py-3 rounded-2xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition disabled:opacity-50"
                      >
                        {authMode === 'login' ? 'Iniciar sesión y sincronizar' : 'Crear cuenta gratis'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                        className="w-full text-xs text-brand-600 dark:text-brand-400 font-medium py-1"
                      >
                        {authMode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
                      </button>
                    </form>
                    <p className="text-xs text-slate-500 text-center">
                      Al iniciar sesión, tu progreso local se fusiona automáticamente sin perder nada.
                    </p>
                  </div>
                )
              )}

              {/* Backup JSON */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-600" />
                  Copia de seguridad JSON
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => exportStateAsJSON(state)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                  >
                    <Download className="w-4 h-4" />
                    Exportar
                  </button>
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                  >
                    <Upload className="w-4 h-4" />
                    Importar
                  </button>
                  <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
                </div>
              </div>
            </>
          )}

          {tab === 'settings' && (
            <div className="space-y-5">
              {/* Gemini BYOK */}
              <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-brand-600" />
                    Clave de Google Gemini
                  </label>
                  <span className="text-xs px-2 py-0.5 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 font-semibold">
                    Gratis
                  </span>
                </div>
                <input
                  type="password"
                  value={state.settings.geminiApiKey}
                  onChange={(e) => updateSettings({ geminiApiKey: e.target.value.trim() })}
                  placeholder="AIza..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
                />
                <div className="flex items-center justify-between gap-3">
                  <label className="text-xs text-slate-600 dark:text-slate-400">Modelo Gemini:</label>
                  <select
                    value={resolveGeminiModel(state.settings.geminiModel)}
                    onChange={(e) => updateSettings({ geminiModel: e.target.value })}
                    className="min-w-0 flex-1 min-h-[44px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium"
                  >
                    {GEMINI_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.syncApiKeyToCloud}
                    onChange={(e) => updateSettings({ syncApiKeyToCloud: e.target.checked })}
                    className="rounded border-slate-300"
                  />
                  Sincronizar API Key en mi perfil privado de Firestore
                </label>
                <p className="text-xs text-slate-500">
                  Desbloquea lotes de 15 ejercicios IA, 20 flashcards IA, simulacros nuevos, evaluación oficial de Schreiben y tutor oral en Sprechen. Si el modelo elegido está saturado o sin cuota, la web usa otro.
                </p>
                <GeminiCheck />
              </div>

              {/* Audio iOS */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-brand-600" />
                  Audio alemán (Safari iOS / Web Speech)
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: '0.85x (Nítido)', value: 0.85 },
                    { label: '1.0x (Examen)', value: 1.0 }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateSettings({ audioRate: opt.value })}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition ${
                        Math.abs(state.settings.audioRate - opt.value) < 0.06
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.settings.naturalVoices !== false}
                    onChange={(e) => updateSettings({ naturalVoices: e.target.checked })}
                    className="mt-0.5 rounded border-slate-300"
                  />
                  <span>
                    Voces naturales de Gemini en Hören, dictados y diálogos. Necesitan tu API Key y gastan parte de tu
                    cuota la primera vez; después el audio queda guardado en este dispositivo.
                  </span>
                </label>
                <div>
                  <label className="text-xs text-slate-600 dark:text-slate-400 block mb-1">
                    Voz preferida (de-DE / de-CH):
                  </label>
                  <select
                    value={state.settings.preferredVoiceURI}
                    onChange={(e) => updateSettings({ preferredVoiceURI: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  >
                    <option value="">Automática (mejor voz alemana)</option>
                    {voices.map((v) => (
                      <option key={v.uri} value={v.uri}>
                        {v.name} ({v.lang})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => speak('Guten Tag! Heute trainieren wir für das Goethe-Zertifikat B1.')}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  Probar audio alemán
                </button>
              </div>

              {/* Appearance & Preferences */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold flex items-center gap-2">
                    {state.settings.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    Modo oscuro
                  </span>
                  <button
                    onClick={() => updateSettings({ darkMode: !state.settings.darkMode })}
                    className={`w-12 h-7 rounded-full p-1 transition ${
                      state.settings.darkMode ? 'bg-brand-600' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        state.settings.darkMode ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Mostrar notas de Suiza</span>
                  <button
                    onClick={() => updateSettings({ swissNotesVisible: !state.settings.swissNotesVisible })}
                    className={`w-12 h-7 rounded-full p-1 transition ${
                      state.settings.swissNotesVisible ? 'bg-swiss-500' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        state.settings.swissNotesVisible ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  if (window.confirm('¿Seguro que quieres borrar todo tu progreso local?')) {
                    resetAllProgress();
                  }
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/30 transition"
              >
                <Trash2 className="w-4 h-4" />
                Reiniciar progreso
              </button>
            </div>
          )}

          {tab === 'bank' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Database className="w-4 h-4 text-brand-600" />
                Todo el contenido generado por IA o creado por ti queda guardado offline.
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Simulacros IA ({state.aiExams.length})
                </h4>
                {state.aiExams.length === 0 ? (
                  <p className="text-xs text-slate-400">Aún no has generado simulacros adicionales.</p>
                ) : (
                  <div className="space-y-2">
                    {state.aiExams.map((ex) => (
                      <div key={ex.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{ex.title}</p>
                          <p className="text-xs text-slate-500 truncate">{ex.description}</p>
                        </div>
                        <button onClick={() => deleteAIExam(ex.id)} className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Flashcards propias / IA ({aiCards.length})
                </h4>
                {aiCards.length === 0 ? (
                  <p className="text-xs text-slate-400">Añade o genera flashcards desde la pestaña Flashcards.</p>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {aiCards.map((c) => (
                      <div key={c.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                        <span className="truncate font-medium">{c.front}</span>
                        <button onClick={() => deleteCustomCard(c.id)} className="p-1 text-rose-500 shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Vocabulario por Tópicos IA ({state.aiVocabEntries?.length || 0})
                </h4>
                {!state.aiVocabEntries?.length ? (
                  <p className="text-xs text-slate-400">Usa "+15 IA" dentro de Vocabulario por Tópicos.</p>
                ) : (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {state.aiVocabEntries.map((v) => (
                      <div key={v.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                        <span className="truncate font-medium">{v.word} — {v.meaning}</span>
                        <button onClick={() => deleteAIVocabEntry(v.id)} className="p-1 text-rose-500 shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Ejercicios Gimnasio IA ({state.aiDrills.length})
                </h4>
                {state.aiDrills.length === 0 ? (
                  <p className="text-xs text-slate-400">Usa "Generar 15 más con IA" dentro del Gimnasio.</p>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {state.aiDrills.map((d) => (
                      <div key={d.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                        <span className="truncate">
                          <span className="font-bold uppercase text-brand-600 mr-1.5">{d.mode}</span>
                          {d.prompt}
                        </span>
                        <button onClick={() => deleteAIDrill(d.id)} className="p-1 text-rose-500 shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
