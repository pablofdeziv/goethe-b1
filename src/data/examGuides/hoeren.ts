import type { ExamGuide } from './types';

export const HOEREN_GUIDE: ExamGuide = {
  module: 'hoeren',
  label: 'Hören',
  summary: 'Cuatro partes y 30 preguntas en unos 40 minutos. Dos partes se oyen una sola vez, así que lo que decide es leer bien las preguntas antes.',
  facts: [
    'El Teil 1 y el Teil 4 se oyen dos veces. El Teil 2 y el Teil 3, solo una.',
    'Antes de escuchar tienes tiempo para leer: unos 10 segundos por texto en el Teil 1 y 60 en los demás.',
    'Las preguntas van en el orden del audio.',
    'Los fallos no restan: no dejes ninguna en blanco.'
  ],
  scoring: {
    title: 'Cómo te puntúan',
    lines: ['Cada acierto vale 1 punto y el total se pasa a una nota sobre 100.', 'Para aprobar necesitas 18 aciertos de 30.']
  },
  timePlan: [
    { minutes: 'Antes', task: 'Lee las preguntas, subraya la palabra clave y piensa cómo podrían decirla de otra forma' },
    { minutes: 'Durante', task: 'Marca lo seguro al momento y pon un «?» en lo dudoso' },
    { minutes: 'Si pierdes una', task: 'Pasa a la siguiente: si te quedas pensando, pierdes dos' },
    { minutes: 'Final', task: 'Unos 5 minutos para pasar las respuestas, si es en papel' }
  ],
  parts: [
    {
      id: 't1',
      name: 'Teil 1',
      title: 'Cinco mensajes cortos',
      minutes: 'Dos veces',
      points: 10,
      what: 'Avisos, mensajes de voz o radio. En cada uno hay una pregunta de «Richtig» (verdadero) o «Falsch» (falso) y otra de opciones a, b y c.',
      steps: [
        'En los 10 segundos, lee la primera pregunta y las palabras que cambian en a, b y c.',
        'Primera escucha: la idea general, para «Richtig» o «Falsch».',
        'Segunda escucha: el detalle, para a, b o c.',
        'Atiende a la primera frase: dice quién habla y dónde.'
      ],
      mistakes: ['Marcar el primer número o la primera hora que oyes: a menudo la corrigen después.', 'Pensar en el mensaje anterior cuando ya empieza el siguiente.'],
      phrases: [
        { de: 'Achtung, eine Änderung!', es: '¡Atención, un cambio!' },
        { de: 'verspätet sich um 20 Minuten', es: 'se retrasa 20 minutos' },
        { de: 'Bitte rufen Sie zurück.', es: 'Por favor, devuelva la llamada.' },
        { de: 'Der Termin wird verschoben.', es: 'La cita se aplaza.' },
        { de: 'statt', es: 'en lugar de' }
      ],
      trap: {
        audio: [
          { speaker: 'B', speakerName: 'Durchsage', text: 'Der Zug nach Basel fährt heute nicht um 10 Uhr 15, sondern erst um 10 Uhr 40. Bitte gehen Sie zu Gleis 7.' }
        ],
        question: 'Wann fährt der Zug? a) um 10.15 Uhr, b) um 10.40 Uhr, c) um 10.07 Uhr',
        answer: 'b) um 10.40 Uhr',
        why: 'Con «nicht …, sondern …» (no …, sino …) la buena es la segunda. El 7 es la vía.'
      }
    },
    {
      id: 't2',
      name: 'Teil 2',
      title: 'Una visita o una charla',
      minutes: 'Una vez',
      points: 5,
      what: 'Una persona habla a un grupo, por ejemplo en un museo o en una visita. Cinco preguntas de opciones a, b y c.',
      steps: [
        'Usa los 60 segundos enteros: lee la introducción e imagina la situación.',
        'Subraya una palabra en la pregunta y otra en cada opción.',
        'Marca mientras escuchas. No habrá segunda vez.',
        'Las palabras como «zuerst» (primero), «danach» (después) y «zum Schluss» (para terminar) te dicen por dónde va.'
      ],
      mistakes: ['Querer entenderlo todo y perder el hilo.', 'Elegir la opción que repite una palabra del audio sin comprobar la frase.'],
      phrases: [
        { de: 'Zuerst …, danach …, zum Schluss …', es: 'Primero …, después …, para terminar …' },
        { de: 'Hier sehen Sie …', es: 'Aquí ven ustedes …' },
        { de: 'Wichtig ist, dass …', es: 'Es importante que …' },
        { de: 'Bitte denken Sie daran, … zu …', es: 'Por favor, acuérdense de …' },
        { de: 'Treffpunkt ist um drei am Eingang.', es: 'El punto de encuentro es a las tres en la entrada.' }
      ],
      trap: {
        audio: [
          { speaker: 'B', speakerName: 'Führerin', text: 'Normalerweise beginnen wir im Garten. Heute regnet es aber, deshalb gehen wir zuerst in die Bibliothek.' }
        ],
        question: 'Wo beginnt die Führung heute? a) im Garten, b) in der Bibliothek, c) im Café',
        answer: 'b) in der Bibliothek',
        why: '«Normalerweise» (normalmente) avisa de que hoy es distinto. La respuesta va detrás de «heute» (hoy).'
      }
    },
    {
      id: 't3',
      name: 'Teil 3',
      title: 'Una conversación',
      minutes: 'Una vez',
      points: 7,
      what: 'Dos personas hablan de algo cotidiano. Siete afirmaciones de «Richtig» o «Falsch».',
      steps: [
        'En los 60 segundos, subraya en cada afirmación quién hace qué y cuándo.',
        'Decide qué palabra haría falsa la frase: «immer» (siempre), «allein» (solo), «schon» (ya).',
        'Sigue el orden: si ya hablan de la siguiente, déjala y avanza.'
      ],
      mistakes: ['Confundir a las dos personas: a quién le pasa importa tanto como qué pasa.', 'No oír la reacción: un «Leider nicht» (por desgracia no) cambia toda la frase anterior.'],
      phrases: [
        { de: 'Ach, wirklich?', es: '¿Ah, de verdad?' },
        { de: 'Eigentlich schon, aber …', es: 'En principio sí, pero … (al final es que no)' },
        { de: 'Das hat leider nicht geklappt.', es: 'Por desgracia no salió bien.' },
        { de: 'Stimmt!', es: '¡Es verdad!' },
        { de: 'Auf keinen Fall!', es: '¡Ni hablar!' }
      ],
      trap: {
        audio: [
          { speaker: 'A', speakerName: 'Jan', text: 'Und, hast du die Stelle bekommen?' },
          { speaker: 'B', speakerName: 'Mira', text: 'Fast! Sie haben eine andere Person genommen. Aber ich darf im Herbst noch einmal kommen.' }
        ],
        question: '„Mira hat eine neue Stelle.“ ¿Richtig o Falsch?',
        answer: 'Falsch',
        why: '«Fast» significa «casi». El tono es alegre, pero cogieron a otra persona.'
      }
    },
    {
      id: 't4',
      name: 'Teil 4',
      title: 'Un debate en la radio',
      minutes: 'Dos veces',
      points: 8,
      what: 'Un moderador y dos invitados. Para cada una de las ocho afirmaciones, dices quién la dice.',
      steps: [
        'En los 60 segundos, mira los nombres y quién es hombre o mujer.',
        'Primera escucha: reconoce las voces y marca solo lo seguro.',
        'Segunda escucha: resuelve lo que falta y comprueba lo marcado.',
        'Pregúntate quién lo piensa de verdad, no quién usa esa palabra.'
      ],
      mistakes: [
        'Olvidar al moderador: también puede ser la respuesta.',
        'Elegir a quien solo contesta «Genau!» (¡exacto!). Vale quien dice la idea.',
        'Marcar a quien repite la palabra para llevar la contraria.'
      ],
      trap: {
        audio: [
          { speaker: 'A', speakerName: 'Moderator', text: 'Viele Eltern sagen, dass ihre Kinder zu viele Termine haben.' },
          { speaker: 'B', speakerName: 'Frau Lenz', text: 'Ja, das höre ich auch oft. Aber ich finde, ein Hobby tut jedem Kind gut.' }
        ],
        question: '„Jedes Kind sollte ein Hobby haben.“ ¿Quién lo dice, el moderador o Frau Lenz?',
        answer: 'Frau Lenz',
        why: 'Empieza dando la razón, pero su opinión viene después de «aber ich finde» (pero a mí me parece).'
      },
      phrases: [
        { de: 'Da bin ich anderer Meinung.', es: 'Ahí no estoy de acuerdo.' },
        { de: 'Das stimmt schon, aber …', es: 'Es verdad, pero … (ahora viene su opinión)' },
        { de: 'Ganz im Gegenteil!', es: '¡Todo lo contrario!' },
        { de: 'Das sehe ich genauso.', es: 'Yo lo veo igual.' }
      ]
    }
  ],
  finalCheck: [
    '¿Hay alguna pregunta sin marcar?',
    '¿He resuelto los «?» en la segunda escucha del Teil 1 y del Teil 4?',
    'En papel, ¿coincide cada número con su casilla?',
    'No cambio una respuesta en el último segundo sin una razón.'
  ],
  voices: [
    {
      text: 'Fue su módulo más difícil y lo suspendió, sobre todo por los audios que suenan una vez. Aconseja no despistarse y apuntar palabras clave.',
      source: 'Relato de examen en Múnich, 2023',
      url: 'https://escapesanddiaries.com/b1-german-exam-and-certificate-all-you-need-to-know/'
    },
    {
      text: 'Perdió la concentración en el segundo ejercicio, que se oye una vez, y aun así acertó 29 de 30: siguió adelante con las demás.',
      source: 'Relato de examen en Der graue Schmetterling',
      url: 'https://dergraueschmetterling.wordpress.com/category/goethe-b1/'
    },
    {
      text: 'Se preparó sobre todo con ejercicios de Deutsche Welle y sacó 90 de 100.',
      source: 'Relato de examen en Berlín, 2021',
      url: 'https://polarpersonal.medium.com/my-path-to-the-goethe-zertificat-b1-3fc8716e2fbe'
    },
    {
      text: 'Suspendió su primer B1 con un 58. Su aviso: el audio dice primero un dato y luego lo corrige; espera a que acabe la frase.',
      source: 'Relato en el blog de Lingviko, una empresa de cursos',
      url: 'https://www.lingviko.com/blog/goethe-exam-secrets'
    }
  ],
  recallFrom: 'de',
  recall: [
    { de: 'nicht am Montag, sondern am Dienstag', es: 'Vale el martes: la buena va detrás de «sondern».' },
    { de: 'halb acht', es: 'Las siete y media.' },
    { de: 'Viertel vor neun', es: 'Las nueve menos cuarto.' },
    { de: 'normalerweise …, aber heute …', es: 'Vale lo de hoy.' },
    { de: 'leider', es: 'Por desgracia. Viene una mala noticia o un no.' },
    { de: 'Das stimmt schon, aber …', es: 'Da la razón un momento. Su opinión viene después.' },
    { de: 'Der Kurs fällt aus.', es: 'La clase se cancela.' },
    { de: 'übermorgen', es: 'Pasado mañana.' }
  ],
  quiz: [
    {
      question: '¿Qué partes se oyen una sola vez?',
      options: ['Teil 2 y Teil 3', 'Teil 1 y Teil 4', 'Todas'],
      answer: 'Teil 2 y Teil 3',
      explanation: 'En esas dos hay que marcar mientras escuchas.'
    },
    {
      question: 'No has oído la respuesta de la pregunta 13. ¿Qué haces?',
      options: ['Paso ya a la 14 y la marco al final', 'Intento recordarla mientras sigue el audio', 'Dejo de escuchar'],
      answer: 'Paso ya a la 14 y la marco al final',
      explanation: 'Las preguntas van en orden: si te quedas en una, pierdes también la siguiente.'
    },
    {
      question: '¿Para qué sirve la primera escucha del debate?',
      options: ['Para reconocer las voces y marcar lo seguro', 'Para contestar todo', 'Para leer las preguntas'],
      answer: 'Para reconocer las voces y marcar lo seguro',
      explanation: 'Lo dudoso se resuelve en la segunda.'
    },
    {
      question: 'En el debate, ¿puede ser el moderador la respuesta?',
      options: ['Sí', 'No, solo hace preguntas'],
      answer: 'Sí',
      explanation: 'Las afirmaciones se reparten entre los tres.'
    }
  ],
  sources: [
    { label: 'Goethe-Institut: consejos oficiales para Hören, parte por parte', url: 'https://www.goethe.de/resources/files/pdf347/tipps_vorbereitung_b1_hoeren-v1.pdf' },
    { label: 'Goethe-Institut: examen modelo B1', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf' },
    { label: 'Deutsch-Vorbereitung: trampas del Teil 4', url: 'https://deutsch-vorbereitung.com/109-blog-artikel.html' }
  ]
};
