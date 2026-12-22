const KEY = 'goethe_b1_pro_device_v1';
let current = '';

/** Identifica este navegador para sumar el tiempo de varios dispositivos sin contarlo dos veces. */
export function deviceId(): string {
  if (current) return current;
  try {
    current = window.localStorage.getItem(KEY) || '';
  } catch {
    // Sin almacenamiento, vale para esta visita.
  }
  if (!current) {
    current = Math.random().toString(36).slice(2, 10);
    try {
      window.localStorage.setItem(KEY, current);
    } catch {
      // ignore
    }
  }
  return current;
}
