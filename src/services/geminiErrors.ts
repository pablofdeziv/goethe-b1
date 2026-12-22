export type GeminiErrorKind = 'key' | 'quota' | 'other';

/** Error de Gemini con el motivo ya explicado en español. */
export class GeminiError extends Error {
  constructor(
    message: string,
    readonly kind: GeminiErrorKind = 'other',
    /** Tiempo durante el que no conviene insistir con este modelo. Sin valor, cambiar de modelo no ayudaría. */
    readonly pauseMs?: number
  ) {
    super(message);
    this.name = 'GeminiError';
  }
}

interface ErrorBody {
  error?: {
    status?: string;
    message?: string;
    details?: { reason?: string; retryDelay?: string; violations?: { quotaId?: string }[] }[];
  };
}

const MINUTE_MS = 60_000;
/** Los 503 suelen durar poco. */
const OVERLOAD_PAUSE_MS = 15_000;

/** Google incluye a veces la clave en el texto del error. */
function hideKeys(text: string): string {
  return text.replace(/AIza[\w-]+|AQ\.[\w.-]+|api_key:[^\s'"]+/g, '(clave oculta)');
}

export async function readGeminiError(res: Response): Promise<GeminiError> {
  const text = await res.text().catch(() => '');
  let error: NonNullable<ErrorBody['error']> = {};
  try {
    error = (JSON.parse(text) as ErrorBody).error || {};
  } catch {
    // La respuesta no es JSON: basta con el código.
  }
  const reasons = (error.details || []).map((d) => d.reason || '');
  const quotas = (error.details || []).flatMap((d) => d.violations || []).map((v) => v.quotaId || '');

  if (reasons.includes('API_KEY_INVALID') || res.status === 401) {
    return new GeminiError('Google no reconoce la clave. Cópiala de nuevo entera desde Google AI Studio.', 'key');
  }
  if (reasons.includes('API_KEY_HTTP_REFERRER_BLOCKED')) {
    return new GeminiError('La clave está limitada a otras páginas web. Añade esta dirección a sus restricciones en Google Cloud.', 'key');
  }
  if (reasons.includes('SERVICE_DISABLED') || reasons.includes('API_KEY_SERVICE_BLOCKED')) {
    return new GeminiError('La clave no tiene permiso para usar la API de Gemini. Crea una nueva en Google AI Studio.', 'key');
  }
  if (error.status === 'FAILED_PRECONDITION') {
    return new GeminiError('Google no ofrece el nivel gratuito para tu país o tu cuenta. Tendrías que activar la facturación.', 'key');
  }
  if (res.status === 402) {
    return new GeminiError('El saldo de tu cuenta de Gemini está agotado.', 'key');
  }
  if (res.status === 403) {
    return new GeminiError('Google ha rechazado la clave: puede estar bloqueada o sin permisos. Crea una nueva en Google AI Studio.', 'key');
  }
  if (res.status === 404) {
    return new GeminiError('Este modelo de Gemini no está disponible con tu clave.', 'other', Infinity);
  }
  if (res.status === 429) {
    if (quotas.some((id) => /PerDay/i.test(id))) {
      return new GeminiError('Has agotado el límite gratuito de Gemini de hoy. Prueba mañana.', 'quota', 60 * MINUTE_MS);
    }
    const retryDelay = (error.details || []).map((d) => parseFloat(d.retryDelay || '')).find((s) => s > 0);
    return new GeminiError(
      'Límite de Gemini alcanzado. Espera un minuto; si continúa, prueba mañana.',
      'quota',
      retryDelay ? retryDelay * 1000 : MINUTE_MS
    );
  }
  if (res.status >= 500) {
    return new GeminiError('Gemini está saturado ahora mismo. Inténtalo en unos minutos.', 'other', OVERLOAD_PAUSE_MS);
  }
  return new GeminiError(`Error de Gemini (${res.status}): ${hideKeys(error.message || text).slice(0, 140)}`);
}
