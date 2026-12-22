export interface GeminiModelOption {
  id: string;
  label: string;
}

export const GEMINI_MODELS: GeminiModelOption[] = [
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (recomendado)' },
  { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (más rápido)' },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite' }
];

/** Modelo ligero: su límite gratuito es bastante más alto que el de los Flash. */
export const LIGHT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const DEFAULT_GEMINI_MODEL = GEMINI_MODELS[0].id;

/** Sustituye los modelos guardados que Google ha retirado o limitado por el recomendado. */
export function resolveGeminiModel(model: string | undefined): string {
  return GEMINI_MODELS.some((m) => m.id === model) ? (model as string) : DEFAULT_GEMINI_MODEL;
}
