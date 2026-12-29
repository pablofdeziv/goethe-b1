import type { ExamGuide } from './types';

export const LESEN_GUIDE: ExamGuide = {
  module: 'lesen',
  label: 'Lesen',
  summary: 'Cinco partes y 30 preguntas en 65 minutos. No tienes que entender cada palabra, sino encontrar la frase que responde.',
  facts: [
    '65 minutos en total, incluidos unos 5 para pasar las respuestas a la hoja si es en papel.',
    'Puedes hacer las partes en el orden que quieras.',
    'Cada pregunta tiene una sola respuesta correcta.',
    'Los fallos no restan: no dejes ninguna en blanco.'
  ],
  scoring: {
    title: 'Cómo te puntúan',
    lines: ['Cada acierto vale 1 punto y el total se pasa a una nota sobre 100.', 'Para aprobar necesitas 18 aciertos de 30.', 'Todas las preguntas valen lo mismo: asegura primero las fáciles.']
  },
  timePlan: [
    { minutes: '10 min', task: 'Teil 3, anuncios: puntos rápidos para empezar' },
    { minutes: '10 min', task: 'Teil 5, normas' },
    { minutes: '10 min', task: 'Teil 1, blog o correo' },
    { minutes: '15 min', task: 'Teil 4, opiniones' },
    { minutes: '15 min', task: 'Teil 2, artículos: lo más denso (el Goethe calcula 20; quita tiempo de lo que te sobre)' },
    { minutes: '5 min', task: 'Pasar las respuestas y rellenar los huecos' }
  ],
  parts: [
    {
      id: 't1',
      name: 'Teil 1',
      title: 'Un blog o un correo',
      minutes: '10 min',
      points: 6,
      what: 'Un texto personal y seis afirmaciones. Marcas «Richtig» (verdadero) o «Falsch» (falso).',
      steps: [
        'Lee las dos primeras frases para saber de qué va.',
        'Lee las seis afirmaciones y subraya la palabra clave de cada una.',
        'Lee el texto entero y apunta al margen qué párrafo va con cada afirmación.',
        'Compara la afirmación con la frase exacta y marca.'
      ],
      mistakes: [
        'Marcar «Richtig» porque aparecen las mismas palabras: el contexto puede decir lo contrario.',
        'Contestar con lo que tú sabes y no con lo que pone.'
      ],
      phrases: [
        { de: 'zum ersten Mal', es: 'por primera vez' },
        { de: 'immer noch', es: 'todavía' },
        { de: 'nicht mehr', es: 'ya no' },
        { de: 'zum Glück', es: 'por suerte' },
        { de: 'Ich hatte Angst, dass …, aber …', es: 'Tenía miedo de que …, pero … (al final no pasó)' }
      ],
      trap: {
        text: 'Eigentlich wollte ich mit dem Auto fahren, aber dann habe ich doch den Zug genommen.',
        question: '„Sie ist mit dem Auto gefahren.“ ¿Richtig o Falsch?',
        answer: 'Falsch',
        why: '«Eigentlich wollte ich» (en principio quería) anuncia un plan que no se cumplió. Lo que vale viene después de «aber» (pero).'
      }
    },
    {
      id: 't2',
      name: 'Teil 2',
      title: 'Dos artículos de prensa',
      minutes: '15 a 20 min',
      points: 6,
      what: 'Dos textos informativos con tres preguntas cada uno, de opciones a, b y c.',
      steps: [
        'Lee el título y las preguntas antes que el texto.',
        'La primera pregunta suele ser sobre la idea general. Contéstala después de leer el texto entero una vez.',
        'Para las de detalle, busca la frase y subráyala.',
        'Descarta las dos opciones falsas, en vez de buscar solo la que te suena.'
      ],
      mistakes: [
        'Atascarte aquí. Si una pregunta te lleva más de tres minutos, marca algo y sigue.',
        'Dar por hecho que las preguntas van en el orden del texto: a veces no.'
      ],
      phrases: [
        { de: 'immer mehr / immer weniger', es: 'cada vez más / cada vez menos' },
        { de: 'die meisten', es: 'la mayoría' },
        { de: 'laut einer Umfrage', es: 'según una encuesta' },
        { de: 'Das Ziel ist, …', es: 'El objetivo es … (suele responder a la idea general)' },
        { de: 'allerdings', es: 'aunque, eso sí (introduce una pega)' }
      ],
      trap: {
        text: 'Die meisten Kunden sind mit den Preisen zufrieden. Nur die Öffnungszeiten finden viele zu kurz.',
        question: 'Was kritisieren viele Kunden? a) die Preise, b) die Öffnungszeiten, c) das Personal',
        answer: 'b) die Öffnungszeiten',
        why: 'Los precios también aparecen, pero con «zufrieden» (contentos). La crítica está en «zu kurz» (demasiado corto).'
      }
    },
    {
      id: 't3',
      name: 'Teil 3',
      title: 'Anuncios para cada persona',
      minutes: '10 min',
      points: 7,
      what: 'Siete situaciones y diez anuncios. Buscas el anuncio de cada persona; una se queda sin ninguno y se marca con 0.',
      steps: [
        'Subraya las condiciones de la persona: qué busca, cuándo, dónde y para quién.',
        'Echa un vistazo a los anuncios y quédate con los dos que podrían servir.',
        'Lee esos dos con cuidado: tienen que cumplir todas las condiciones.',
        'Tacha cada anuncio usado: solo vale una vez.'
      ],
      mistakes: [
        'Elegir por el tema sin mirar el día, la edad o el precio.',
        'Forzar una pareja. Una persona, y solo una, se queda con 0.'
      ],
      phrases: [
        { de: 'ab 6 Jahren', es: 'a partir de 6 años' },
        { de: 'für Anfänger / für Fortgeschrittene', es: 'para principiantes / para nivel avanzado' },
        { de: 'kostenlos', es: 'gratis' },
        { de: 'ohne Anmeldung', es: 'sin inscripción' },
        { de: 'täglich außer sonntags', es: 'todos los días menos los domingos' }
      ],
      trap: {
        text: 'Tanzen für Kinder ab 6 Jahren, Mittwoch und Freitag, 16 Uhr.',
        question: 'Nina sucht am Wochenende einen Tanzkurs für ihren Sohn (8). ¿Le sirve este anuncio?',
        answer: 'No',
        why: 'Coinciden el baile y la edad, pero no el día: miércoles y viernes no son «Wochenende» (fin de semana).'
      }
    },
    {
      id: 't4',
      name: 'Teil 4',
      title: 'Opiniones a favor o en contra',
      minutes: '15 min',
      points: 7,
      what: 'Siete personas opinan sobre un tema. Decides si cada una está a favor («Ja», sí) o en contra («Nein», no).',
      steps: [
        'Lee muy bien la pregunta. Si te preguntan por una prohibición («Verbot»), «Ja» significa que lo prohibirías.',
        'Escribe al lado qué significa cada respuesta, por ejemplo «Ja = prohibir».',
        'Busca la conclusión de cada persona, que suele estar al final o después de «aber» (pero) y «trotzdem» (aun así).',
        'Fíjate en las palabras que valoran: «zum Glück» (por suerte), «leider» (por desgracia), «übertrieben» (exagerado), «sinnvoll» (útil, con sentido).'
      ],
      mistakes: [
        'Confundir estar a favor de algo con estar a favor de prohibirlo.',
        'Quedarte con el primer argumento: mucha gente admite algo antes de decir lo contrario.'
      ],
      trap: {
        text: 'Natürlich stört es, wenn jemand im Restaurant laut telefoniert. Aber man kann den Leuten doch nicht alles vorschreiben.',
        question: 'Ist die Person für ein Handyverbot im Restaurant? ¿Ja o Nein?',
        answer: 'Nein',
        why: 'La primera frase parece a favor de prohibir. La opinión real viene después de «aber» (pero).'
      },
      phrases: [
        { de: 'Das finde ich übertrieben.', es: 'Me parece exagerado. (en contra)' },
        { de: 'Es wird höchste Zeit!', es: '¡Ya era hora! (a favor)' },
        { de: 'Davon halte ich nichts.', es: 'No me convence nada. (en contra)' },
        { de: 'Das soll jeder selbst entscheiden.', es: 'Que lo decida cada uno. (contra una prohibición)' }
      ]
    },
    {
      id: 't5',
      name: 'Teil 5',
      title: 'Normas e instrucciones',
      minutes: '10 min',
      points: 4,
      what: 'Un reglamento, por ejemplo de una casa o una biblioteca, con cuatro preguntas de opciones a, b y c.',
      steps: [
        'Lee la pregunta y después solo los subtítulos, para saber en qué apartado mirar.',
        'Lee ese apartado con calma: la respuesta está en un solo sitio.',
        'Mira si es una obligación («müssen», tener que), un permiso («dürfen», poder) o una prohibición («nicht dürfen», no poder).',
        'Las palabras largas se leen desde el final: «Fahrradkeller» es un sótano («Keller») para bicicletas.'
      ],
      mistakes: ['Leer el reglamento entero palabra por palabra.', 'No ver las excepciones: «außer» (excepto), «nur» (solo), «erst ab» (no antes de), «spätestens» (como muy tarde).'],
      phrases: [
        { de: 'Es ist verboten, … zu …', es: 'Está prohibido …' },
        { de: 'Man darf nur …', es: 'Solo se puede …' },
        { de: 'mindestens / höchstens', es: 'como mínimo / como máximo' },
        { de: 'Wenden Sie sich an …', es: 'Diríjase a …' },
        { de: 'innerhalb von drei Tagen', es: 'en un plazo de tres días' }
      ],
      trap: {
        text: 'Besucher melden sich bitte an der Rezeption an. Nach 22 Uhr ist kein Besuch erlaubt.',
        question: 'Besucher a) dürfen über Nacht bleiben, b) müssen sich anmelden, c) brauchen einen Schlüssel.',
        answer: 'b) müssen sich anmelden',
        why: '«Melden sich bitte an» (se registran, por favor) es una norma, aunque no aparezca «müssen» (tener que).'
      }
    }
  ],
  finalCheck: [
    '¿Hay alguna pregunta sin marcar?',
    'En el Teil 3, ¿he puesto un 0 y ningún anuncio repetido?',
    'En el Teil 4, ¿he respetado lo que significa «Ja»?',
    'En papel, ¿coincide cada número con su casilla?',
    'No cambio nada en el último minuto si no he encontrado la frase que lo demuestra.'
  ],
  voices: [
    {
      text: 'Fue su módulo más difícil y lo suspendió por poco la primera vez: textos largos, normas y falta de tiempo. Aconseja entender por qué falla cada ejercicio y no solo hacer muchos.',
      source: 'Relato de examen en Latinas en Alemania',
      url: 'https://www.latinasenalemania.com/post/preparaci%C3%B3n-del-examen-goethe-b1-mi-experiencia-real'
    },
    {
      text: 'Acertó las 30. En los anuncios un solo detalle, como niños o adolescentes, cambia la respuesta. En las opiniones se guio por las palabras negativas.',
      source: 'Relato de examen en Der graue Schmetterling',
      url: 'https://dergraueschmetterling.wordpress.com/category/goethe-b1/'
    },
    {
      text: 'Le tocó Lesen al final del día y bajó la nota por cansancio. Recomienda descansar de verdad en las pausas.',
      source: 'Relato de examen en Berlín, 2021',
      url: 'https://polarpersonal.medium.com/my-path-to-the-goethe-zertificat-b1-3fc8716e2fbe'
    }
  ],
  recallFrom: 'de',
  recall: [
    { de: 'eigentlich wollte ich …, aber', es: 'Un plan que no se cumplió. Vale lo que viene después de «aber».' },
    { de: 'erst ab 18 Uhr', es: 'No antes de las 18 h.' },
    { de: 'außer montags', es: 'Todos los días menos los lunes.' },
    { de: 'spätestens am Freitag', es: 'El viernes como muy tarde.' },
    { de: 'Davon halte ich nichts.', es: 'Está en contra.' },
    { de: 'trotzdem', es: 'A pesar de eso. Detrás suele venir la opinión real.' },
    { de: 'kaum', es: 'Casi nada o casi nunca.' },
    { de: 'höchstens zehn Personen', es: 'Diez personas como máximo.' }
  ],
  quiz: [
    {
      question: '¿Qué lees primero en casi todas las partes?',
      options: ['Las preguntas', 'El texto entero, despacio', 'Los ejemplos'],
      answer: 'Las preguntas',
      explanation: 'Así sabes qué buscar. El ejemplo te lo puedes saltar.'
    },
    {
      question: 'La afirmación usa las mismas palabras que el texto. ¿Es «Richtig»?',
      options: ['No siempre: miro el contexto', 'Sí, seguro', 'No, nunca'],
      answer: 'No siempre: miro el contexto',
      explanation: 'El Goethe avisa de que una frase puede estar copiada del texto y ser falsa.'
    },
    {
      question: 'En los anuncios, ¿cuántas personas se quedan con 0?',
      options: ['Una', 'Ninguna', 'Dos o tres'],
      answer: 'Una',
      explanation: 'Solo una situación no tiene anuncio.'
    },
    {
      question: 'Quedan dos minutos y te faltan tres preguntas. ¿Qué haces?',
      options: ['Marco algo en las tres', 'Las dejo en blanco', 'Leo otra vez el Teil 2'],
      answer: 'Marco algo en las tres',
      explanation: 'Los fallos no restan.'
    }
  ],
  sources: [
    { label: 'Goethe-Institut: consejos oficiales para Lesen, parte por parte', url: 'https://www.goethe.de/resources/files/pdf347/tipps_vorbereitung_b1_lesen.pdf' },
    { label: 'Goethe-Institut: examen modelo B1', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf' },
    { label: 'Levelkraft: orden y tiempos en Lesen', url: 'https://levelkraft.de/blog/goethe-b1-lesen-strategie-zeitmanagement' }
  ]
};
