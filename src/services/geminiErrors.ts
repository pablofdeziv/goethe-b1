export type GeminiErrorKind = 'key' | 'quota' | 'other';

/** Error de Gemini con el motivo ya explicado en español. */
export class GeminiError extends Error {
  constructor(
    message: string,
    readonly kind: GeminiErrorKind = 'other'
  ) {
    super(message);
    this.name = 'GeminiError';
  }
}

interface ErrorBody {
  error?: {
    status?: string;
    message?: string;
    details?: { reason?: string; violations?: { quotaId?: string }[] }[];
  };
}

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
    return new GeminiError('Este modelo de Gemini no está disponible con tu clave.');
  }
  if (res.status === 429) {
    return new GeminiError(
      quotas.some((id) => /PerDay/i.test(id))
        ? 'Has agotado el límite gratuito de hoy para este modelo. Prueba mañana.'
        : 'Límite de Gemini alcanzado. Espera un minuto; si continúa, prueba mañana.',
      'quota'
    );
  }
  if (res.status >= 500) {
    return new GeminiError('Gemini está saturado ahora mismo. Inténtalo en unos minutos.');
  }
  return new GeminiError(`Error de Gemini (${res.status}): ${hideKeys(error.message || text).slice(0, 140)}`);
}
