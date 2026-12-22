# Goethe B1 Pro · PWA de Preparación Intensiva

Aplicación web progresiva (**PWA**) ultrarrápida, *mobile-first* y optimizada para **Safari en iPhone**, diseñada para preparar los 4 módulos del **Goethe-Zertifikat B1** para hispanohablantes (con notas prácticas de uso en Suiza).

## Características incluidas
- **Coste $0 y modo offline real:** Funciona desde el primer segundo en `localStorage` (Modo Invitado) y con caché de Service Worker + Firestore `persistentLocalCache`.
- **Sincronización multi-dispositivo (Firebase Free Tier):** Login con Email/Contraseña y Google Sign-In. Al iniciar sesión, fusiona automáticamente tu progreso local con la nube en tiempo real.
- **Motor híbrido infinito:** Generador procedural local instantáneo + botón para generar lotes de 15 ejercicios, 20 flashcards o simulacros completos con **Google Gemini (BYOK)**. Todo el contenido IA queda guardado en tu **Banco Propio**.
- **7 mazos SRS precargados (210 flashcards reales):** Conectores, Redemittel Schreiben, Redemittel Sprechen, Palabras Trampa, Verbos + Preposición, Vocabulario B1 y **60 Verbos Irregulares**.
- **Plan de estudio diario:** eliges la fecha del examen (se puede cambiar), los días que estudias (a diario, un día sí y otro no, días fijos o varios por semana), los minutos por sesión y tu nivel, y la app ordena las tareas de cada sesión.
- **Repaso de errores:** los fallos vuelven a los 0, 1 y 4 días, con su ejercicio original, hasta acertarlos tres veces.
- **Vocabulario por temas:** 546 palabras y expresiones con ejemplo en 17 bloques.
- **Dictados, un minuto de habla y Vida en Suiza:** frases para escribir de oído, grabación diaria corregida con Gemini, y 8 situaciones reales más suizo alemán básico.
- **Voces naturales (opcional):** con tu clave de Gemini, Hören y los diálogos suenan con voces de Gemini y quedan guardados en el dispositivo; sin clave se usa la voz del navegador.
- **Curso A1–B1 con audio y notas de Suiza:** 24 unidades (8 de A1, 8 de A2 y 8 de B1) con ejercicios propios en el Gimnasio.
- **Simulador en formato Goethe B1 con 5 exámenes incluidos:** guarda en el dispositivo los simulacros a medias y corrige Lesen y Hören al acabarse el tiempo. Lesen (65 min, 30 ítems), Hören (40 min, 30 ítems con TTS multi-voz), Schreiben (60 min, 3 tareas + rúbrica IA) y Sprechen (15 min, 3 partes, 5 láminas, grabadora `MediaRecorder` iOS y diálogo IA).

---

## 1. Variables de entorno (`.env`)

Copia `.env.example` como `.env` y rellena los datos de tu proyecto de [Firebase Console](https://console.firebase.google.com/):

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

> Si dejas estas variables vacías, la app funciona al 100% en **Modo Invitado** con almacenamiento local y copia de seguridad JSON.

En Firebase Console activa:
1. **Authentication → Sign-in method:** Correo electrónico/contraseña y Google.
2. **Firestore Database:** Crear en modo producción (región recomendada en Europa, ej. `eur3` o `europe-west6` Zürich).

---

## 2. Reglas de seguridad exactas de Firestore

Pega estas reglas en **Firestore Database → Reglas** para garantizar que cada usuario solo pueda leer y escribir sus propios datos:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 3. Despliegue en Vercel (1 clic)

1. Sube este proyecto a un repositorio en GitHub.
2. Entra en [vercel.com](https://vercel.com) → **Add New Project** → importa el repositorio.
3. Vercel detectará automáticamente **Vite** (`npm run build` → `dist`).
4. Añade las 6 variables `VITE_FIREBASE_*` en **Settings → Environment Variables**.
5. Pulsa **Deploy**.
6. En Firebase Console → **Authentication → Settings → Authorized domains**, añade tu dominio de Vercel (`tu-app.vercel.app`).

---

## 4. Instalación en iPhone (Safari)

1. Abre tu URL desplegada en **Safari** en iPhone.
2. Pulsa el botón **Compartir** (cuadrado con flecha hacia arriba).
3. Selecciona **Añadir a pantalla de inicio**.
4. Ábrela desde el icono: se ejecutará a pantalla completa con soporte de `safe-area-inset` y audio optimizado para iOS.
