import type { ExamGuide } from './types';
import { PLANNING, PRESENTATION } from './sprechenVariants';

export const SPRECHEN_GUIDE: ExamGuide = {
  module: 'sprechen',
  label: 'Sprechen',
  summary: 'Unos 15 minutos en pareja: planear algo juntos, presentar un tema y hablar de las dos presentaciones. Cuenta más seguir hablando que no fallar.',
  facts: [
    'Antes tienes 15 minutos para prepararte a solas, sin diccionario ni móvil.',
    'Puedes entrar con tus notas, pero no leerlas en voz alta.',
    'Lo normal es hacerlo con otro candidato y delante de dos examinadores.',
    'Empieza con un minuto de presentación personal que no puntúa.'
  ],
  scoring: {
    title: 'Cómo te puntúan',
    lines: [
      'Planear juntos: 28 puntos. Cuentan cumplir la tarea (8), la interacción (4), el vocabulario (8) y la gramática (8).',
      'Presentación: 40 puntos. Cuentan cumplir la tarea (12), el orden (4), el vocabulario (12) y la gramática (12).',
      'Comentarios y preguntas: 16 puntos.',
      'Pronunciación en todo el examen: 16 puntos. El acento no baja la nota mientras se te entienda bien.',
      'Si en la presentación solo tratas bien tres o cuatro de las cinco láminas, bajas de 12 a 9 en cumplir la tarea; con dos, a 6.'
    ]
  },
  timePlan: [
    { minutes: '4 min', task: 'Teil 1: una propuesta para cada punto y una alternativa' },
    { minutes: '9 min', task: 'Teil 2: elige el tema en un minuto y apunta 3 o 4 palabras por lámina' },
    { minutes: '2 min', task: 'Teil 3: piensa qué te podrían preguntar y repasa cómo dar tu opinión sobre la otra presentación' }
  ],
  parts: [
    {
      id: 't1',
      name: 'Teil 1',
      title: 'Planear algo juntos',
      minutes: '2 a 3 min',
      points: 28,
      what: 'Con tu compañero organizas algo, por ejemplo una fiesta o una visita. Te dan una situación y varios puntos: cuándo, dónde, qué llevar, quién hace qué.',
      steps: [
        'Empieza tú si puedes: propón algo del primer punto.',
        'Reacciona siempre a lo que dice la otra persona antes de proponer lo tuyo.',
        'No aceptes todo. Di que no a algo con educación y ofrece otra idea.',
        'Termina cada turno con una pregunta para devolver la palabra.',
        'Antes de acabar, resume lo que habéis decidido.'
      ],
      mistakes: [
        'Contestar solo «Ja, gut» (sí, bien).',
        'Leer los puntos en voz alta uno detrás de otro.',
        'Hablar tanto que la otra persona no pueda. Si se queda en blanco, ayúdala con una pregunta.',
        'Acabar sin un plan concreto.'
      ],
      template: {
        tip: 'Repite las cuatro primeras líneas con cada punto de la hoja y usa la última una sola vez, para acabar.',
        lines: [
          { role: 'Proponer', de: 'Ich schlage vor, dass wir ___. Was meinst du?', es: 'Propongo que ___. ¿Qué opinas?' },
          { role: 'Decir que no', de: 'Das ist eine gute Idee, aber am ___ kann ich leider nicht.', es: 'Es buena idea, pero el ___ por desgracia no puedo.' },
          { role: 'Dar otra idea', de: 'Wie wäre es mit ___?', es: '¿Qué tal ___?' },
          { role: 'Aceptar y repartir', de: 'Einverstanden! Ich kann ___, und du kannst ___.', es: '¡De acuerdo! Yo puedo ___, y tú puedes ___.' },
          { role: 'Resumir', de: 'Also, wir treffen uns am ___ um ___ Uhr. Ich ___, und du ___.', es: 'Entonces, quedamos el ___ a las ___. Yo ___, y tú ___.' }
        ]
      },
      variants: PLANNING,
      task: { prompt: 'Ein Freund hat eine neue Wohnung. Planen Sie zusammen eine kleine Überraschungsparty für ihn.', bullets: ['Wann?', 'Was mitbringen?', 'Wer macht was?'] },
      structure: [
        { role: 'Proponer', de: 'Ich schlage vor, dass wir am Samstagabend feiern. Was meinst du?', alt: ['Wie wäre es, wenn wir …?', 'Wir könnten …'] },
        { role: 'Decir que no y dar otra idea', de: 'Das ist eine gute Idee, aber am Samstag muss ich leider arbeiten. Geht es bei dir auch am Sonntag?', alt: ['Da kann ich leider nicht.', 'Ich würde lieber …'] },
        { role: 'Aceptar', de: 'Einverstanden! Dann kaufe ich die Getränke. Könntest du einen Kuchen backen?', alt: ['Ja, das passt mir gut.', 'So machen wir das.'] },
        { role: 'Resumir', de: 'Also, wir treffen uns am Sonntag um 17 Uhr. Ich bringe die Getränke mit und du den Kuchen.', alt: ['Dann haben wir alles geplant!'] }
      ]
    },
    {
      id: 't2',
      name: 'Teil 2',
      title: 'Presentar un tema',
      minutes: '3 a 4 min',
      points: 40,
      what: 'Eliges uno de dos temas y lo presentas siguiendo cinco láminas que son siempre las mismas.',
      steps: [
        'Elige el tema del que tengas algo que contar, no el más interesante.',
        'Apunta 3 o 4 palabras por lámina. Si escribes frases, acabarás leyéndolas.',
        'Di en voz alta cuándo cambias de parte: «Jetzt komme ich zu …» (ahora paso a …).',
        'Calcula unos 40 segundos por lámina en las tres centrales.',
        'El ejemplo de abajo es el esqueleto y dura poco más de un minuto. Alarga las láminas 2, 3 y 4 con detalles tuyos hasta llegar a 3 minutos.',
        'Si te equivocas, corrígete solo cuando cambie el sentido y sigue.'
      ],
      mistakes: [
        'Saltarte la lámina de tu país.',
        'Leer un texto o recitarlo de memoria.',
        'Quedarte callado buscando una palabra. Descríbela con otras.',
        'Terminar sin dar las gracias ni invitar a preguntar.'
      ],
      template: {
        tip: 'La primera y la última lámina valen casi tal cual para cualquier tema. En las otras tres, añade detalles tuyos.',
        lines: [
          { role: 'Lámina 1: tema y orden', de: 'Ich möchte heute über das Thema „___“ sprechen. Zuerst erzähle ich von meiner Erfahrung, dann von der Situation in meinem Heimatland. Danach nenne ich Vor- und Nachteile und sage meine Meinung.', es: 'Hoy me gustaría hablar sobre el tema «___». Primero cuento mi experiencia, luego la situación en mi país. Después nombro ventajas y desventajas y doy mi opinión.' },
          { role: 'Lámina 2: tu experiencia', de: 'Ich beginne mit meiner persönlichen Erfahrung. Ich selbst ___. Das finde ich ___, weil ___.', es: 'Empiezo con mi experiencia personal. Yo mismo ___. Eso me parece ___, porque ___.' },
          { role: 'Lámina 3: tu país', de: 'Jetzt komme ich zur Situation in meinem Heimatland. In Spanien ist es so, dass viele Leute ___. Ein Beispiel dafür ist ___.', es: 'Ahora paso a la situación en mi país. En España ocurre que mucha gente ___. Un ejemplo de ello es ___.' },
          { role: 'Lámina 4: a favor, en contra y opinión', de: 'Nun nenne ich die Vor- und Nachteile. Ein Vorteil ist, dass ___. Ein Nachteil ist, dass ___. Ich bin der Meinung, dass ___.', es: 'Ahora nombro las ventajas y las desventajas. Una ventaja es que ___. Una desventaja es que ___. Opino que ___.' },
          { role: 'Lámina 5: cierre', de: 'Das war meine Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?', es: 'Esta ha sido mi presentación. ¡Muchas gracias por escuchar! ¿Tienen alguna pregunta?' }
        ]
      },
      variants: PRESENTATION,
      task: { prompt: '„Ist ein gutes Frühstück wichtig?“', bullets: [] },
      structure: [
        {
          role: 'Lámina 1: tema y orden',
          de: 'Ich möchte heute über das Thema „Ist ein gutes Frühstück wichtig?“ sprechen. Zuerst erzähle ich von meiner Erfahrung, dann von der Situation in Spanien. Danach nenne ich Vor- und Nachteile und sage meine Meinung.',
          alt: ['Meine Präsentation hat folgende Teile: …']
        },
        {
          role: 'Lámina 2: tu experiencia',
          de: 'Früher bin ich oft ohne Frühstück aus dem Haus gegangen und war um zehn Uhr schon müde. Seit einem Jahr frühstücke ich jeden Tag, und jetzt geht es mir besser.',
          alt: ['Aus eigener Erfahrung kann ich sagen, dass …', 'Als ich Student war, …']
        },
        {
          role: 'Lámina 3: tu país',
          de: 'Jetzt komme ich zur Situation in meinem Heimatland. In Spanien frühstücken viele Leute zu Hause nur wenig. Später gehen sie in ein Café und essen dort Brot mit Tomate.',
          alt: ['In meinem Heimatland ist es üblich, … zu …']
        },
        {
          role: 'Lámina 4: a favor, en contra y opinión',
          de: 'Ein Vorteil ist, dass man sich besser konzentrieren kann. Ein Nachteil ist, dass man früher aufstehen muss. Ich bin der Meinung, dass man sich diese Zeit nehmen sollte.',
          alt: ['Einerseits …, andererseits …', 'Für mich ist am wichtigsten, dass …']
        },
        {
          role: 'Lámina 5: cierre',
          de: 'Das war meine Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
          alt: ['Damit bin ich am Ende meiner Präsentation.']
        }
      ]
    },
    {
      id: 't3',
      name: 'Teil 3',
      title: 'Comentar y preguntar',
      minutes: '1 a 2 min',
      points: 16,
      what: 'Después de cada presentación, quien escucha da su opinión y hace una pregunta. Tú haces las dos cosas y contestas a las que te hagan.',
      steps: [
        'Mientras tu compañero presenta, apunta un detalle que te llame la atención.',
        'Di algo bueno y concreto, y después haz una pregunta abierta: «Wie …?» (¿cómo?), «Warum …?» (¿por qué?), «Was …?» (¿qué?).',
        'Contesta con dos o tres frases: respuesta, razón y ejemplo.',
        'Si no entiendes una pregunta, pide que la repitan. Es normal.'
      ],
      mistakes: ['Relajarte porque ya has presentado: aquí hay 16 puntos.', 'Contestar con una palabra.', 'Hacer una pregunta que ya ha respondido.'],
      template: {
        tip: 'Las dos primeras líneas las usas tú con tu compañero. La tercera, cuando te pregunten a ti.',
        lines: [
          { role: 'Opinar', de: 'Vielen Dank für deine Präsentation! Sie hat mir gut gefallen. Besonders interessant fand ich, dass ___.', es: '¡Muchas gracias por tu presentación! Me ha gustado. Me ha parecido muy interesante que ___.' },
          { role: 'Preguntar', de: 'Ich habe noch eine Frage: Was denkst du über ___?', es: 'Tengo una pregunta: ¿qué piensas sobre ___?' },
          { role: 'Contestar', de: 'Das ist eine gute Frage. Ich denke, dass ___, weil ___.', es: 'Es una buena pregunta. Pienso que ___, porque ___.' }
        ]
      },
      structure: [
        { role: 'Opinar', de: 'Vielen Dank für deine Präsentation! Besonders interessant fand ich, was du über das Frühstück in deinem Land erzählt hast.', alt: ['Deine Präsentation hat mir gut gefallen.', 'Für mich war neu, dass …'] },
        { role: 'Preguntar', de: 'Ich habe noch eine Frage: Was isst du am Wochenende zum Frühstück?', alt: ['Mich würde interessieren, wie …'] },
        { role: 'Contestar', de: 'Das ist eine gute Frage. Am Wochenende esse ich gern Eier, weil ich dann mehr Zeit habe.', alt: ['Ich denke, dass …, weil …'] },
        { role: 'Si no entiendes', de: 'Entschuldigung, könnten Sie die Frage bitte wiederholen?', alt: ['Meinen Sie, ob …?'] }
      ],
      phrases: [
        { de: 'Einen Moment, ich muss kurz überlegen.', es: 'Un momento, tengo que pensarlo.' },
        { de: 'Mir fällt das Wort nicht ein. Das ist ein Ding, mit dem man …', es: 'No me sale la palabra. Es una cosa con la que se …' },
        { de: 'Was ich sagen wollte, ist …', es: 'Lo que quería decir es …' }
      ]
    }
  ],
  finalCheck: [
    '¿Tengo una propuesta y una alternativa para planear?',
    '¿Tengo algo apuntado en las cinco láminas, también en la de mi país?',
    '¿Mis notas son palabras sueltas y no frases?',
    '¿Sé cómo voy a empezar y cómo voy a terminar?',
    '¿Tengo lista una frase para opinar y otra para pedir que repitan?'
  ],
  voices: [
    {
      text: 'Le dieron un tema raro para planear, una fiesta para familias numerosas. Conviene practicar la forma de hablar y no temas concretos.',
      source: 'Relato de examen de Alba Vilanova',
      url: 'https://albavilanova.es/destinos/alemania/aprender-aleman-obtener-certificado-b1-goethe/'
    },
    {
      text: 'Sacó el máximo: tener siempre algo que decir pesó más que los fallos pequeños. Usó notas cortas y no leyó.',
      source: 'Relato de examen en Der graue Schmetterling',
      url: 'https://dergraueschmetterling.wordpress.com/category/goethe-b1/'
    },
    {
      text: 'Habló un rato con su compañera antes de entrar, para acostumbrarse cada uno al acento del otro. Se pasó un poco de tiempo y le dejaron acabar. Sacó un 84.',
      source: 'Relato de examen en Berlín, 2021',
      url: 'https://polarpersonal.medium.com/my-path-to-the-goethe-zertificat-b1-3fc8716e2fbe'
    },
    {
      text: 'Pide no estar de acuerdo al menos una vez, con educación, porque la interacción puntúa.',
      source: 'Carol, que da clases de alemán',
      url: 'https://germanwithcarol.com/guides/goethe-b1-exam'
    },
    {
      text: 'Entre los fallos que señala: acaparar el diálogo, leer un texto y callarse mucho rato después de un error.',
      source: 'Evgeny Eroshev, que da clases de alemán',
      url: 'https://erosheve.ru/blog/ekzamen/goethe-b1-sprechen-expert-sim/'
    }
  ],
  recallFrom: 'es',
  recall: [
    { es: 'Proponer: «Propongo que quedemos el domingo.»', de: 'Ich schlage vor, dass wir uns am Sonntag treffen.' },
    { es: 'Pedir opinión a tu compañero', de: 'Was meinst du?' },
    { es: 'Decir que no: «Buena idea, pero el sábado por desgracia no puedo.»', de: 'Gute Idee, aber am Samstag kann ich leider nicht.' },
    { es: 'Aceptar: «¡De acuerdo! Así lo hacemos.»', de: 'Einverstanden! So machen wir das.' },
    { es: 'Empezar la presentación: «Hoy me gustaría hablar sobre el tema …»', de: 'Ich möchte heute über das Thema … sprechen.' },
    { es: 'Pasar a tu país: «Ahora paso a la situación en mi país.»', de: 'Jetzt komme ich zur Situation in meinem Heimatland.' },
    { es: 'Terminar la presentación', de: 'Vielen Dank fürs Zuhören! Haben Sie noch Fragen?' },
    { es: 'Opinar: «Tu presentación me ha gustado mucho.»', de: 'Deine Präsentation hat mir sehr gut gefallen.' },
    { es: 'Pedir que repitan la pregunta, de usted', de: 'Könnten Sie die Frage bitte wiederholen?' }
  ],
  quiz: [
    {
      question: 'Tu compañero propone el sábado y te parece bien. ¿Qué contestas?',
      options: ['«Einverstanden!» (¡de acuerdo!), añado algo y pregunto por el siguiente punto', 'Solo «Ja, gut» (sí, bien)', 'Nada, espero a que siga'],
      answer: '«Einverstanden!» (¡de acuerdo!), añado algo y pregunto por el siguiente punto',
      explanation: 'La interacción puntúa: reacciona, aporta y devuelve la palabra.'
    },
    {
      question: '¿Qué tema eliges para presentar?',
      options: ['El que me deja contar una experiencia mía', 'El que parece más culto', 'Siempre el primero'],
      answer: 'El que me deja contar una experiencia mía',
      explanation: 'La segunda lámina pide tu experiencia, y es más fácil hablar de algo vivido.'
    },
    {
      question: '¿Qué escribes en los 15 minutos de preparación?',
      options: ['Palabras clave para cada lámina', 'El texto completo', 'Nada'],
      answer: 'Palabras clave para cada lámina',
      explanation: 'Las notas se pueden mirar, pero no leer en voz alta.'
    },
    {
      question: 'No te sale una palabra. ¿Qué haces?',
      options: ['La describo con otras palabras', 'Me callo hasta que la recuerde', 'La digo en español'],
      answer: 'La describo con otras palabras',
      explanation: 'Por ejemplo: «Das ist ein Ding, mit dem man …» (es una cosa con la que se …). Lo importante es no parar.'
    }
  ],
  sources: [
    { label: 'Goethe-Institut: examen modelo interactivo de Sprechen, con puntos', url: 'https://bfu.goethe.de/b1_mod/sprechen.php' },
    { label: 'Goethe-Institut: examen de práctica con los criterios de los examinadores', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf' },
    { label: 'Goethe-Institut Praga: consejos para preparar B1 a C1', url: 'https://goethe.de/resources/files/pdf328/gi-tipps_pruefungsvorbereitung-v1.pdf' },
    { label: 'Papagei: 24 temas de planear, por tipos', url: 'https://www.getpapagei.app/blog/gemeinsam-etwas-planen-b1' },
    { label: 'SagaDeutsch: temas de Teil 1 y Teil 2', url: 'https://sagadeutsch.com/blog/goethe-b1-sprechen-topics' },
    { label: 'Lingogrind: esquema del diálogo para planear', url: 'https://www.lingogrind.com/blog/goethe-b1-speaking-part-1-planning' },
    { label: 'Deutsch-Vorbereitung: presentación lámina a lámina', url: 'https://deutsch-vorbereitung.com/114-blog-artikel.html' },
    { label: 'Deutsch1: frases para cada lámina', url: 'https://deutsch1.net/blog/b1-muendliche-pruefung/' },
    { label: 'Certium: puntos y fallos en Sprechen', url: 'https://certium.ai/de/guide/goethe-b1-sprechen' }
  ]
};
