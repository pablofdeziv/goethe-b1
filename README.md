# Goethe B1 Pro · PWA de Preparación Intensiva

Aplicación web progresiva (**PWA**) ultrarrápida, *mobile-first* y optimizada para **Safari en iPhone**, diseñada para preparar los 4 módulos del **Goethe-Zertifikat B1** para hispanohablantes (con notas prácticas de uso en Suiza).

## Características incluidas
- **Coste $0 y modo offline real:** Funciona desde el primer segundo en `localStorage` (Modo Invitado) y con caché de Service Worker + Firestore `persistentLocalCache`.
- **Sincronización multi-dispositivo (Firebase Free Tier):** Login con Email/Contraseña y Google Sign-In. Al iniciar sesión, fusiona automáticamente tu progreso local con la nube en tiempo real.
- **Motor híbrido infinito:** Generador procedural local instantáneo + botón para generar lotes de 15 ejercicios, 20 flashcards o simulacros completos con **Google Gemini (BYOK)**. Todo el contenido IA queda guardado en tu **Banco Propio**.
- **7 mazos SRS precargados (210 flashcards reales):** Conectores, Redemittel Schreiben, Redemittel Sprechen, Palabras Trampa, Verbos + Preposición, Vocabulario B1 y **60 Verbos Irregulares**.
- **Repaso de tarjetas:** primero los repasos, del más atrasado al más reciente, y después las nuevas. Cuántas salen al día se calcula con la fecha del examen, los días y minutos de estudio y las que faltan, o se elige a mano en Tarjetas; en las tres últimas semanas solo hay repasos. Las palabras de Vocabulario entran solas desde el nivel de partida, por frecuencia de uso ([FrequencyWords](https://github.com/hermitdave/FrequencyWords), CC BY-SA 4.0), y «Ya la sabía» las descarta sin gastar el tope. Si no da tiempo a verlas todas, avisa. Repasar antes de tiempo no alarga los plazos. Si una traducción vale para varias palabras, la tarjeta da una frase de contexto y dice cuáles no son.
- **Plan de estudio diario:** eliges la fecha del examen (se puede cambiar), los días que estudias (a diario, un día sí y otro no, días fijos o varios por semana), los minutos por sesión y tu nivel, y la app ordena las tareas de cada sesión. Incluye un texto corto por semana, simulacros de los cuatro módulos por turno y los repasos de unidades.
- **Repasos de unidades:** cada unidad vuelve a los 7, 21 y 60 días con cinco frases, primero las que aún no han salido y casi todas de escribir. Con menos de 4 aciertos vuelve a los 3 días y el resultado enlaza la teoría. Una vez por semana (cada 4 días en las tres últimas semanas) hay un repaso mezclado de diez frases de cinco unidades, en sesiones sin unidad nueva.
- **Prueba de nivel (A1 y A2):** de 32 a 48 preguntas, menos si hay varias unidades seguidas sin conocer. Dice qué unidades saltar, repasar o estudiar, y el plan usa el resultado. Se puede cambiar cada unidad desde el curso o elegir el nivel a mano.
- **Calendario de progreso:** días estudiados, racha de semanas cumplidas y horas de estudio. Solo cuenta lo hecho entre «Empezar a estudiar» y «Terminar sesión», así que enseñar la app no suma. El tiempo se para sin actividad y se suma entre dispositivos. El estudio activo fuera de la app (clases, conversación…) se añade a mano desde el día. Los días previstos que no se estudiaron quedan con un rombo hueco; si esa misma semana se estudia otro día que no tocaba, antes o después, ese día los compensa y los dos quedan enlazados. Lo demás sale como día extra. Con «un día sí y otro no», estudiar un día de descanso o pasar una sesión a mañana no mueve los demás días. Si cambias los días de estudio, se compara desde el cambio.
- **Pronóstico del examen:** se basa en el ritmo de unidades y en las notas recientes de los cuatro módulos, con 60 como mínimo. Las horas de clase del Goethe-Institut quedan como referencia.
- **Repaso de errores:** los fallos vuelven a los 0, 1 y 4 días, con su ejercicio original, hasta acertarlos tres veces.
- **Vocabulario por temas:** 2.448 palabras y expresiones con ejemplo en 28 bloques, ampliado hacia la lista oficial del Goethe B1. Desde cada tema se añaden de 10 en 10 a las tarjetas.
- **Textos cortos:** 16 tareas de escritura (6 de A2 y 10 de B1) con frases útiles, un modelo para comparar y corrección opcional con Gemini.
- **Conversación:** una práctica por unidad, de la U0 a la U23, y está en todas las sesiones del plan salvo los días de simulacro sin tiempo. Primero cuatro frases hechas para repetir, luego cambiarles una palabra, después preguntas que se oyen y se contestan en pocos segundos, y al final una conversación. Desde A2 se añade una respuesta más larga, que en B1 es la presentación del examen por partes. Cada conversación vuelve dos sesiones seguidas, a los 7 días y a los 30, con otras preguntas y menos tiempo para empezar. Cada uno valora si le ha salido; Gemini corrige la conversación al final si se pide.
- **Lecturas y audios por unidad:** dos textos y dos audios cortos en cada unidad, de la U8 a la U23, con las preguntas de cada parte de Lesen y Hören del examen y cada vez más largos. Solo usan lo visto hasta esa unidad. Al corregir se ve la frase que da la respuesta y por qué. Entran en el plan cuando sobran minutos, y si llevan dos semanas sin salir ocupan el sitio de un repaso, sin alargar la sesión. Los que salen mal vuelven a los 7 días.
- **Dictados, un minuto de habla y Vida en Suiza:** frases para escribir de oído, grabación diaria corregida con Gemini, y 8 situaciones reales más suizo alemán básico.
- **Voces naturales (opcional):** con tu clave de Gemini, Hören y los diálogos suenan con voces de Gemini y quedan guardados en el dispositivo; sin clave se usa la voz del navegador.
- **Curso A1–B1 con audio y notas de Suiza:** 24 unidades (8 de A1, 8 de A2 y 8 de B1) con diálogo, preguntas rápidas y al menos 21 ejercicios propios cada una, la mayoría escribiendo la respuesta. Una unidad se completa al acertar 6 ejercicios distintos.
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
