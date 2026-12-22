import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User
} from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore
} from 'firebase/firestore';

function isValidEnvValue(val: string | undefined): boolean {
  if (!val) return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  if (trimmed === '...' || /^your[-_]/i.test(trimmed) || /^tu[-_]/i.test(trimmed)) return false;
  return true;
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || ''
};

export const isFirebaseConfigured = Boolean(
  isValidEnvValue(firebaseConfig.apiKey) &&
    isValidEnvValue(firebaseConfig.authDomain) &&
    isValidEnvValue(firebaseConfig.projectId) &&
    isValidEnvValue(firebaseConfig.appId)
);

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    appInstance = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
    authInstance = getAuth(appInstance);
    try {
      dbInstance = initializeFirestore(appInstance, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager()
        })
      });
    } catch {
      // Fallback if already initialized (e.g., HMR) or IndexedDB restricted
      dbInstance = getFirestore(appInstance);
    }
  } catch (err) {
    console.warn('Firebase no se pudo inicializar, usando Modo Invitado local:', err);
    appInstance = null;
    authInstance = null;
    dbInstance = null;
  }
}

export function getFirebaseAuth(): Auth | null {
  return authInstance;
}

export function getFirebaseDb(): Firestore | null {
  return dbInstance;
}

const AUTH_ERRORS_ES: Record<string, string> = {
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'Email o contraseña incorrectos.',
  'auth/invalid-email': 'El email no es válido.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email. Inicia sesión.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos y vuelve a probar.',
  'auth/network-request-failed': 'No hay conexión con el servidor. Revisa tu conexión a internet.',
  'auth/popup-blocked': 'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes o usa email y contraseña.',
  'auth/popup-closed-by-user': 'Se cerró la ventana de Google antes de terminar.',
  'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase (Authentication → Settings → Authorized domains).',
  'auth/operation-not-allowed': 'Este método de acceso no está activado en Firebase (Authentication → Sign-in method).'
};

function toSpanishAuthError(err: unknown): Error {
  const code = (err as { code?: string } | null)?.code || '';
  return new Error(AUTH_ERRORS_ES[code] || `No se pudo iniciar sesión${code ? ` (${code})` : ''}.`);
}

export async function signInWithGoogle(): Promise<User> {
  if (!authInstance) throw new Error('Firebase no está configurado en este despliegue (Modo Invitado activo).');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    const result = await signInWithPopup(authInstance, provider);
    return result.user;
  } catch (err) {
    throw toSpanishAuthError(err);
  }
}

export async function signInEmail(email: string, password: string): Promise<User> {
  if (!authInstance) throw new Error('Firebase no está configurado en este despliegue.');
  try {
    const result = await signInWithEmailAndPassword(authInstance, email, password);
    return result.user;
  } catch (err) {
    throw toSpanishAuthError(err);
  }
}

export async function registerEmail(email: string, password: string): Promise<User> {
  if (!authInstance) throw new Error('Firebase no está configurado en este despliegue.');
  try {
    const result = await createUserWithEmailAndPassword(authInstance, email, password);
    return result.user;
  } catch (err) {
    throw toSpanishAuthError(err);
  }
}

export async function signOutFirebase(): Promise<void> {
  if (!authInstance) return;
  await signOut(authInstance);
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  if (!authInstance) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(authInstance, cb);
}
