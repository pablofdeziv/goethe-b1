import type { ExamGuide } from './types';
import { FORMAL_EMAIL, FORUM_OPINION, PERSONAL_EMAIL } from './schreibenVariants';

export const SCHREIBEN_GUIDE: ExamGuide = {
  module: 'schreiben',
  label: 'Schreiben',
  summary: 'Tres textos cortos en 60 minutos. Mira qué te piden, elige la plantilla de ese tipo y cambia el contenido.',
  facts: [
    '60 minutos para los tres textos, sin diccionario ni móvil.',
    'Puedes hacerlos en el orden que quieras.',
    'En papel solo cuenta lo que pasas a la hoja de respuestas (Antwortbogen), no el borrador.',
    'Te corrigen dos personas por separado y se hace la media.'
  ],
  scoring: {
    title: 'Cómo te puntúan',
    lines: [
      'Erfüllung (cumplir la tarea): responder a todo lo que piden, con la extensión y el trato adecuados.',
      'Kohärenz (orden): que el texto se siga bien y las frases estén unidas.',
      'Wortschatz (vocabulario): variado y adecuado al tema.',
      'Strukturen (gramática): verbo en su sitio, casos, tiempos y ortografía.',
      'En las tareas 1 y 2 cada criterio vale 10 puntos. En la 3, los dos primeros valen 4 y los otros dos, 6.',
      'Cada criterio se puntúa de A (todo) a E (nada). Con una C en todo te quedas en 50 y suspendes: necesitas varias B.',
      'Si escribes menos de la mitad de las palabras o no hablas del tema, la tarea entera vale 0.'
    ]
  },
  timePlan: [
    { minutes: '20 min', task: 'Aufgabe 1: 3 para apuntar ideas, 13 para escribir y 4 para revisar' },
    { minutes: '25 min', task: 'Aufgabe 2: 5 para apuntar ideas, 15 para escribir y 5 para revisar' },
    { minutes: '15 min', task: 'Aufgabe 3: 2 para apuntar ideas, 9 para escribir y 4 para revisar' }
  ],
  parts: [
    {
      id: 'a1',
      name: 'Aufgabe 1',
      title: 'Correo a un amigo',
      minutes: '20 min',
      points: 40,
      what: 'Un correo de unas 80 palabras a un amigo o una amiga, de «du». Te dan tres puntos y tienes que responder a los tres.',
      steps: [
        'Decide qué tipo de correo es: contar algo, dar una novedad, pedir ayuda, contestar a una invitación, invitar o dar consejos.',
        'Subraya el verbo de cada punto. «Beschreiben» es describir, «begründen» es decir por qué y «einen Vorschlag machen» es proponer algo.',
        'Apunta dos o tres palabras en alemán para cada punto. No escribas frases en el borrador.',
        'Dedica unas dos frases a cada punto, en el mismo orden del enunciado.',
        'Añade el saludo, una frase de entrada y la despedida: son siempre casi iguales.',
        'Marca en el enunciado cada punto que ya has respondido.'
      ],
      mistakes: [
        'Olvidar un punto. Cuesta más que varios fallos de gramática.',
        'Mezclar «du» (tú) y «Sie» (usted).',
        'Describir cuando piden una razón: «begründen» necesita un «weil» o un «denn» (los dos significan «porque»).',
        'Pasar de 100 palabras: no da más puntos y te quita tiempo.'
      ],
      variants: PERSONAL_EMAIL,
      phrases: [
        { de: 'ich habe lange nichts von dir gehört.', es: 'hace mucho que no sé nada de ti. (entrada)' },
        { de: 'Stell dir vor, …', es: 'Imagínate, … (contar una sorpresa)' },
        { de: 'Es tut mir leid, dass …', es: 'Siento que … (disculparse)' },
        { de: 'Ich bin dir sehr dankbar für …', es: 'Te agradezco mucho … (dar las gracias)' },
        { de: 'Was hältst du davon, wenn wir …?', es: '¿Qué te parece si …? (proponer)' },
        { de: 'An deiner Stelle würde ich …', es: 'Yo en tu lugar … (dar un consejo)' },
        { de: 'Ich kann dir … sehr empfehlen.', es: 'Te recomiendo mucho … (recomendar)' },
        { de: 'Hast du schon Erfahrung mit …?', es: '¿Tienes ya experiencia con …? (preguntar)' }
      ]
    },
    {
      id: 'a2',
      name: 'Aufgabe 2',
      title: 'Tu opinión en un foro',
      minutes: '25 min',
      points: 40,
      what: 'Un comentario de unas 80 palabras sobre un tema. Lees la opinión de otra persona y escribes la tuya.',
      steps: [
        'En el modelo oficial no hay puntos que te guíen: solo pone «Schreiben Sie nun Ihre Meinung» (escriba ahora su opinión). La estructura la pones tú.',
        'Mira qué hace el comentario: ¿exagera, dice algo razonable, compara dos cosas o pide una prohibición? Cada caso tiene su plantilla.',
        'Decide en un minuto si estás a favor o en contra. Elige lo que sepas decir en alemán, aunque no sea lo que piensas.',
        'Apunta una razón, un ejemplo tuyo y un argumento del otro lado.',
        'Escribe en este orden: reacción, opinión y razón, ejemplo, la otra cara y conclusión.',
        'Une las ideas con «weil» (porque), «deshalb» (por eso), «trotzdem» (aun así) o «zum Beispiel» (por ejemplo).'
      ],
      mistakes: [
        'Hablar del tema sin decir qué opinas tú.',
        'Escribirlo como un correo. Es un comentario: no necesita saludo ni despedida.',
        'Poner el verbo mal después del conector: con «weil» (porque) y «dass» (que) va al final; después de «deshalb» (por eso) y «trotzdem» (aun así) va justo detrás.',
        'Repetir «Ich finde» (me parece) en cada frase.'
      ],
      variants: FORUM_OPINION,
      phrases: [
        { de: 'Da hat Leon recht.', es: 'En eso Leon tiene razón.' },
        { de: 'Meiner Meinung nach sollte man …', es: 'En mi opinión, se debería …' },
        { de: 'Aus eigener Erfahrung weiß ich, dass …', es: 'Por mi propia experiencia sé que …' },
        { de: 'Das sehe ich anders.', es: 'Yo lo veo de otra manera.' },
        { de: 'Ein großer Vorteil ist, dass …', es: 'Una gran ventaja es que …' },
        { de: 'Man darf nicht vergessen, dass …', es: 'No hay que olvidar que …' }
      ]
    },
    {
      id: 'a3',
      name: 'Aufgabe 3',
      title: 'Correo formal corto',
      minutes: '15 min',
      points: 20,
      what: 'Un mensaje de unas 40 palabras, de «Sie». Lo más habitual es disculparse por no poder ir o pedir otra cita.',
      steps: [
        'Decide qué te piden: casi siempre, disculparte por no ir o cambiar una cita.',
        'Mira a quién escribes y si es hombre o mujer: «Sehr geehrter Herr …» (estimado señor …) o «Sehr geehrte Frau …» (estimada señora …).',
        'Escribe el motivo en la primera o la segunda frase.',
        'Da una razón concreta con «weil».',
        'Termina con una petición educada y la despedida completa.',
        'Para ahí: con cuatro o cinco frases ya tienes 40 palabras.'
      ],
      mistakes: [
        'Dejarla para el final y quedarte sin tiempo: son 20 puntos por 40 palabras.',
        'Usar «du» (tú), «dein» (tu) o «Liebe Grüße» (un abrazo).',
        'Escribir en minúscula «Sie» (usted) o «Ihnen» (a usted).',
        'Olvidar el saludo o la despedida: también cuentan.'
      ],
      variants: FORMAL_EMAIL
    }
  ],
  finalCheck: [
    '¿He respondido a todo lo que piden?',
    '¿El verbo está en segunda posición, y al final después de «weil» (porque), «dass» (que) y «wenn» (si, cuando)?',
    '¿Los sustantivos llevan mayúscula?',
    '¿Uso solo «du» (tú) o solo «Sie» (usted) en todo el texto?',
    '¿Llego a unas 80, 80 y 40 palabras?',
    'Después del saludo con coma, ¿sigo en minúscula? Y después de «Grüße», ¿sin coma?'
  ],
  voices: [
    {
      text: 'En casa sus textos salían bien, pero en el examen suspendió Schreiben por poco: le fallaron la precisión con nervios y la velocidad. Recomienda escribir al menos una frase al día y revisar géneros y declinaciones.',
      source: 'Relato de examen en Latinas en Alemania',
      url: 'https://www.latinasenalemania.com/post/preparaci%C3%B3n-del-examen-goethe-b1-mi-experiencia-real'
    },
    {
      text: 'Aconseja textos breves y sencillos, aprovechando palabras del propio enunciado.',
      source: 'Relato de examen en Múnich, 2023',
      url: 'https://escapesanddiaries.com/b1-german-exam-and-certificate-all-you-need-to-know/'
    },
    {
      text: 'Sacó el máximo: saludos y despedidas de memoria, unas pocas frases para opinar, vocabulario variado y responder a todo.',
      source: 'Relato de examen en Der graue Schmetterling',
      url: 'https://dergraueschmetterling.wordpress.com/category/goethe-b1/'
    },
    {
      text: 'Hizo el examen por ordenador y le despistó el teclado alemán, con la Y y la Z cambiadas. Si el tuyo es digital, practica antes con él.',
      source: 'Relato de examen en Berlín, 2021',
      url: 'https://polarpersonal.medium.com/my-path-to-the-goethe-zertificat-b1-3fc8716e2fbe'
    }
  ],
  recallFrom: 'es',
  recall: [
    { es: 'Saludo formal a una mujer, de apellido Weber', de: 'Sehr geehrte Frau Weber,' },
    { es: 'Despedida formal', de: 'Mit freundlichen Grüßen' },
    { es: 'Despedida a un amigo', de: 'Liebe Grüße' },
    { es: 'Ofrecer un plan: «Podríamos cocinar juntos.»', de: 'Wir könnten zusammen kochen.' },
    { es: 'Dar una razón: «Lo que más me gustó fue la comida, porque estaba muy buena.»', de: 'Am besten hat mir das Essen gefallen, weil es sehr gut war.' },
    { es: 'Opinar: «En mi opinión, se debería comer menos carne.»', de: 'Meiner Meinung nach sollte man weniger Fleisch essen.' },
    { es: 'La otra cara: «Una desventaja es que cuesta mucho.»', de: 'Ein Nachteil ist, dass es viel kostet.' },
    { es: 'Disculparte de usted: «Por desgracia no puedo ir, porque tengo que trabajar.»', de: 'Leider kann ich nicht kommen, weil ich arbeiten muss.' },
    { es: 'Pedir con educación: «¿Podríamos aplazar la cita?»', de: 'Könnten wir den Termin verschieben?' }
  ],
  quiz: [
    {
      question: 'En la Aufgabe 1 no sabes cómo decir uno de los tres puntos. ¿Qué haces?',
      options: ['Lo respondo con una frase sencilla', 'Lo salto y escribo más de los otros dos', 'Lo escribo en inglés'],
      answer: 'Lo respondo con una frase sencilla',
      explanation: 'Un punto sin responder baja la nota de Erfüllung (cumplir la tarea). Una frase simple ya cuenta.'
    },
    {
      question: '¿Qué pasa si escribes 30 palabras en una tarea de 80?',
      options: ['La tarea vale 0', 'Pierdo solo los puntos de vocabulario', 'Nada, si está bien escrita'],
      answer: 'La tarea vale 0',
      explanation: 'Por debajo de la mitad de las palabras, la tarea entera se queda en 0.'
    },
    {
      question: 'Aufgabe 1: «Bitten Sie Ihre Freundin um einen Rat.» ¿Qué plantilla usas?',
      options: ['Pedir ayuda o consejo', 'Contar algo que pasó', 'Invitar o proponer un plan'],
      answer: 'Pedir ayuda o consejo',
      explanation: '«Bitten Sie … um einen Rat» significa «pida un consejo».'
    },
    {
      question: 'Aufgabe 2: «Hunde sollten in Restaurants verboten sein!» ¿Qué plantilla usas?',
      options: ['Prohibir u obligar', 'Comparar dos opciones', 'La de un correo formal'],
      answer: 'Prohibir u obligar',
      explanation: 'Dice «Los perros deberían estar prohibidos en los restaurantes». «Verboten» (prohibido) es la pista.'
    },
    {
      question: 'Aufgabe 3: «Bitten Sie um einen neuen Termin.» ¿Qué plantilla usas?',
      options: ['Cambiar una cita', 'Avisar de un problema', 'Pedir información o apuntarte'],
      answer: 'Cambiar una cita',
      explanation: '«Ein neuer Termin» es otra cita. Ofrece tú un día y una hora.'
    },
    {
      question: '¿Cuál es el orden de la opinión en la Aufgabe 2?',
      options: [
        'Reacción, opinión y razón, ejemplo, otra cara y conclusión',
        'Saludo, tres puntos y despedida',
        'Ventajas, desventajas y nada más'
      ],
      answer: 'Reacción, opinión y razón, ejemplo, otra cara y conclusión',
      explanation: 'Tiene que quedar claro qué opinas tú, y cerrar con una conclusión.'
    },
    {
      question: '¿Dónde va el verbo después de «trotzdem» (aun así)?',
      options: ['Justo detrás', 'Al final de la frase', 'Delante'],
      answer: 'Justo detrás',
      explanation: '«Trotzdem sollte man …» (aun así se debería …). Al final va con «weil» (porque), «dass» (que), «wenn» (si) u «obwohl» (aunque).'
    }
  ],
  sources: [
    { label: 'Goethe-Institut: examen modelo interactivo de Schreiben, con puntos', url: 'https://bfu.goethe.de/b1_mod/schreiben.php' },
    { label: 'Goethe-Institut: examen de práctica con los criterios de los examinadores', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf' },
    { label: 'Goethe-Institut Praga: consejos para preparar B1 a C1', url: 'https://goethe.de/resources/files/pdf328/gi-tipps_pruefungsvorbereitung-v1.pdf' },
    { label: 'Test German: 15 errores en Schreiben', url: 'https://www.testgerman.de/blog/goethe-b1-schreiben-15-mistakes-that-cost-you-points-and-how-to-fix-each-one/' },
    { label: 'Heylama: plantillas para las tres tareas', url: 'https://www.heylama.com/blog/goethe-b1-schreiben' },
    { label: 'Papagei: tipos de encargo y 34 temas de la Aufgabe 1', url: 'https://www.getpapagei.app/blog/schreiben-teil-1-zertifikat-goethe-b1' },
    { label: 'Réussir ob Led: 20 enunciados con corrección', url: 'https://reussirobled.com/sujets-ee-b1-avec-corrections/' },
    { label: 'Goethe-Institut: examen modelo para jóvenes', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_jugend.pdf' },
    { label: 'Deutsch-Vorbereitung: 128 ejercicios de Schreiben', url: 'https://deutsch-vorbereitung.com/en/schreiben-b1-goethe-uebungen-6-pruefung-3.html' },
    { label: 'Papagei: situaciones de la Aufgabe 3', url: 'https://www.getpapagei.app/blog/schreiben-b1-teil-3' },
    { label: 'Sprachpass: nueve enunciados con modelo', url: 'https://sprachpass.com/writing-samples/goethe-b1' },
    { label: 'Goethecoach: estructura de los dos correos', url: 'https://goethecoach.de/en/writing-letters-b1.html' },
    { label: 'Home Studies: frases para las tareas 2 y 3', url: 'https://www.homestudies.ch/wp-content/uploads/2023/08/Goethe-B1-Schreiben-Teil-23.pdf' },
    { label: 'Lingviko: bloques de frases para correos', url: 'https://www.lingviko.com/blog/b1-brief-schreiben' }
  ]
};
