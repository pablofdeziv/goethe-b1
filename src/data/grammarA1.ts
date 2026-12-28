import type { CourseUnit } from '../types';

export const GRAMMAR_A1_UNITS: CourseUnit[] = [
  {
    id: 'a1-u0',
    code: 'U0',
    title: 'Alfabeto, Pronunciación y Números',
    subtitle: 'ei/ie/eu/sch/z/w/ch/ä/ö/ü, números 0–100+, precios, teléfonos y supervivencia',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 15,
    tags: ['Pronunciación', 'Umlaute', 'Números', 'Supervivencia'],
    recommendedDrillMode: 'cloze',
    swissHighlight:
      'En Suiza (CH) no se usa la letra ß: se escribe siempre "ss" (Straße → Strasse, heißen → heissen). En el examen escribe ß, que es la forma estándar en Alemania y Austria.',
    sections: [
      {
        title: '1. Combinaciones y sonidos clave',
        summary:
          'El alemán es muy regular al leerse: si memorizas estas reglas de sonido, leerás correctamente cualquier palabra nueva desde el primer día.',
        table: {
          title: 'Guía rápida de pronunciación',
          headers: ['Letra / Grupo', 'Suena como…', 'Ejemplo', 'Traducción'],
          rows: [
            ['ei', 'ai', 'eins, heißen, Arbeit', 'uno, llamarse, trabajo'],
            ['ie', 'i larga', 'sieben, Miete, Brief', 'siete, alquiler, carta'],
            ['eu / äu', 'oi', 'Euro, Deutsch, Häuser', 'euro, alemán, casas'],
            ['sch', 'sh inglesa', 'Schule, Schweiz, Tisch', 'escuela, Suiza, mesa'],
            ['sp / st (inicio)', 'shp / sht', 'sprechen, Stadt, Straße', 'hablar, ciudad, calle'],
            ['z', 'ts seca', 'Zug, Zeit, zehn', 'tren, tiempo, diez'],
            ['w', 'v labiodental', 'Wohnung, Wasser, wo', 'piso, agua, dónde'],
            ['v', 'f (casi siempre)', 'Vater, Vogel, vier', 'padre, pájaro, cuatro'],
            ['ch (tras a,o,u)', 'j fuerte', 'machen, Buch, auch', 'hacer, libro, también'],
            ['ch (tras e,i,ä,ö,ü)', 'j suave / h', 'ich, nicht, München', 'yo, no, Múnich'],
            ['ä', 'e abierta', 'Bäcker, spät', 'panadero, tarde'],
            ['ö', 'di «e» con los labios redondos, como para «o»', 'schön, zwölf', 'bonito, doce'],
            ['ü', 'di «i» con los labios redondos, como para «u»', 'Zürich, fünf', 'Zúrich, cinco']
          ]
        },
        examples: [
          { de: 'Ich heiße Pablo und lerne Deutsch für die Schweiz.', es: 'Me llamo Pablo y aprendo alemán para Suiza.', highlight: 'ei = ai · eu = oi · sch = sh' },
          { de: 'Wie schreibt man das? Buchstabieren Sie bitte!', es: '¿Cómo se escribe eso? Deletree por favor.' }
        ]
      },
      {
        title: '2. Números 0–100+, precios y teléfonos',
        summary:
          'Del 21 al 99 en alemán se dice primero la UNIDAD y luego la decena unida con "und" (einundzwanzig = 1 y 20). Los teléfonos suelen leerse dígito a dígito o en parejas.',
        bullets: [
          'Tres números pierden letras: sechs pasa a sechzehn y sechzig (sin -s), y sieben a siebzehn y siebzig (sin -en).',
          'eins pierde la -s dentro de un número: einundzwanzig (21), einundvierzig (41).',
          'Ojo al oído: -zehn es del 13 al 19 y -zig son las decenas. fünfzehn es 15 y fünfzig es 50.',
          'En los precios, primero los francos o euros y luego los céntimos: 12,50 es zwölf Franken fünfzig.'
        ],
        table: {
          title: 'Bloques numéricos esenciales',
          headers: ['Rango', 'Forma', 'Ejemplo'],
          rows: [
            ['0–12', 'null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf', 'fünf Euro'],
            ['13–19', 'unidad + zehn', 'dreizehn (13), sechzehn (16), siebzehn (17)'],
            ['Decenas', 'zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig', 'dreißig (30) con ß/ss'],
            ['21–99', 'unidad + und + decena', 'vierundzwanzig (24), fünfunddreißig (35)'],
            ['100+', '(ein)hundert, (ein)tausend', 'zweihundertfünfzig (250)']
          ]
        },
        examples: [
          { de: 'Das kostet zwölf Franken fünfzig.', es: 'Eso cuesta doce francos con cincuenta.', swiss: 'En Suiza se usa CHF (Franken y Rappen).' },
          { de: 'Könnten Sie bitte etwas langsamer sprechen?', es: '¿Podría hablar un poco más despacio?' },
          { de: 'Meine Telefonnummer ist null-sieben-neun, drei-vier-zwei, eins-acht.', es: 'Mi teléfono es 079 342 18.' },
          { de: 'Das Zimmer hat die Nummer einundsechzig.', es: 'La habitación tiene el número 61.', highlight: 'ein (sin -s) + und + sechzig (sin -s)' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich lese "sieben" como "seiben".', right: 'ie = /i:/ larga ("síben"), ei = /ai/ ("áins").', tip: 'ie es una sola i, larga; no se oye la e. ei suena como en «baile».' },
      { wrong: 'dreizig, sechszehn, siebenzehn', right: 'dreißig (con ß/ss) · sechzehn (sin s) · siebzehn (sin en).', tip: 'Memoriza esas 3 excepciones de escritura.' }
    ]
  },
  {
    id: 'a1-u1',
    code: 'U1',
    title: 'Pronombres, sein/haben y Preguntas',
    subtitle: 'du vs Sie, conjugación presente regular, W-Fragen, Ja/Nein y edad con sein',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 18,
    tags: ['du/Sie', 'sein/haben', 'Präsens', 'W-Fragen'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Pronombres, du vs Sie y verbos sein / haben',
        summary:
          'Usa "du" con amigos, familia y compañeros jóvenes. Usa "Sie" (SIEMPRE con S mayúscula) con desconocidos, jefes, médicos, autoridades y en la parte formal del examen Goethe.',
        table: {
          title: 'Conjugación presente: regular, sein y haben',
          headers: ['Pronombre', 'Terminación regular (wohnen)', 'sein (ser/estar)', 'haben (tener)'],
          rows: [
            ['ich (yo)', '-e → wohne', 'bin', 'habe'],
            ['du (tú)', '-st → wohnst', 'bist', 'hast'],
            ['er / sie / es', '-t → wohnt', 'ist', 'hat'],
            ['wir (nosotros)', '-en → wohnen', 'sind', 'haben'],
            ['ihr (vosotros)', '-t → wohnt', 'seid', 'habt'],
            ['sie / Sie (ellos / Ud.)', '-en → wohnen', 'sind', 'haben']
          ]
        },
        examples: [
          { de: 'Woher kommen Sie? — Ich komme aus Spanien.', es: '¿De dónde es usted? — Soy de España.' },
          { de: 'Wie alt bist du? — Ich bin achtundzwanzig Jahre alt.', es: '¿Cuántos años tienes? — Tengo 28 años.', highlight: 'En alemán la edad va con sein, NO con haben.' }
        ]
      },
      {
        title: '2. Preguntas W- y preguntas Ja/Nein',
        summary:
          'En preguntas W- (Wer, Was, Wo, Woher, Wohin, Wann, Wie), la palabra interrogativa va en posición 1 y el verbo en posición 2. En preguntas de sí/no (Ja/Nein), el verbo abre la frase en posición 1.',
        bullets: [
          'No te fíes del inglés: wer es «quién» (who) y wo es «dónde» (where).',
          'Para pasar una frase a pregunta de sí o no, cambia de sitio el verbo y el sujeto: Du lernst Deutsch. Lernst du Deutsch?'
        ],
        table: {
          title: 'Las palabras interrogativas',
          headers: ['Palabra', 'Español', 'Ejemplo'],
          rows: [
            ['wer', 'quién', 'Wer ist das?'],
            ['was', 'qué', 'Was machst du heute?'],
            ['wo', 'dónde', 'Wo wohnst du?'],
            ['woher', 'de dónde', 'Woher kommst du?'],
            ['wohin', 'adónde', 'Wohin gehst du?'],
            ['wann', 'cuándo', 'Wann beginnt der Kurs?'],
            ['wie', 'cómo', 'Wie heißt du?'],
            ['seit wann', 'desde cuándo', 'Seit wann lernst du Deutsch?']
          ]
        },
        examples: [
          { de: 'Wohnst du schon in Basel? — Ja, seit zwei Monaten.', es: '¿Vives ya en Basilea? — Sí, desde hace dos meses.' },
          { de: 'Was machst du beruflich? — Ich bin Techniker.', es: '¿A qué te dedicas? — Soy técnico.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich habe 28 Jahre.', right: 'Ich bin 28 Jahre alt.', tip: 'La edad en alemán SIEMPRE se dice con sein.' },
      { wrong: 'Du kommst aus Spanien? (al funcionario)', right: 'Kommen Sie aus Spanien?', tip: 'Con autoridades/desconocidos usa siempre Sie + verbo en -en.' }
    ]
  },
  {
    id: 'a1-u2',
    code: 'U2',
    title: 'Regla V2, Negación nicht/kein y primer weil',
    subtitle: 'Posición 2 lógica del verbo, campo final básico, nicht vs kein y subordinada weil',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 21,
    tags: ['V2', 'nicht/kein', 'weil'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. La regla V2 (Posición 2 lógica)',
        summary:
          'En toda oración afirmativa principal, el verbo conjugado va en el SEGUNDO bloque lógico (no necesariamente la segunda palabra). Si pones el tiempo o lugar delante, el sujeto pasa detrás del verbo.',
        bullets: [
          'Un bloque puede tener varias palabras: «Am Montag» o «Heute Abend» cuentan como uno solo.',
          'Al revés que en español, no se pone coma después de ese primer bloque.'
        ],
        table: {
          title: 'Orden en oración principal',
          headers: ['Posición 1 (bloque)', 'Posición 2 (VERBO)', 'Sujeto / Resto', 'Final'],
          rows: [
            ['Ich', 'lerne', 'heute', 'Deutsch.'],
            ['Heute', 'lerne', 'ich', 'Deutsch.'],
            ['Am Montag', 'arbeiten', 'wir', 'im Büro.']
          ]
        },
        examples: [
          { de: 'Morgen fahre ich nach Zürich.', es: 'Mañana voy a Zúrich.', highlight: 'Inversión: fahre ich' },
          { de: 'Ich lerne Deutsch, weil ich in der Schweiz arbeiten möchte.', es: 'Aprendo alemán porque quiero trabajar en Suiza.', highlight: 'Primer weil: verbo conjugado al final' },
          { de: 'Heute Abend kochen wir zu Hause.', es: 'Esta noche cocinamos en casa.', highlight: 'Bloque 1: Heute Abend. Bloque 2: kochen.' }
        ]
      },
      {
        title: '2. Negación: nicht vs kein',
        summary:
          'Usa "kein/keine" para negar sustantivos SIN artículo o con artículo indefinido (ein/eine). Usa "nicht" para negar verbos, adjetivos, adverbios o sustantivos con artículo definido/posesivo.',
        bullets: [
          'kein cambia como ein: kein con masculino y neutro (kein Problem), keine con femenino y con plural (keine Zeit, keine Kinder).',
          'Si el sustantivo es masculino y es lo que tienes, bebes o necesitas, se dice keinen: Ich habe keinen Hunger. Es el acusativo, que verás a fondo en la U5.',
          'Para corregir después de negar («sino») se usa sondern.'
        ],
        table: {
          title: '¿nicht o kein?',
          headers: ['Caso', 'Negación', 'Ejemplo'],
          rows: [
            ['Sustantivo sin artículo / con ein', 'kein / keine', 'Ich habe keine Zeit. / Das ist kein Problem.'],
            ['Verbo / adjetivo / lugar', 'nicht', 'Ich arbeite heute nicht. / Die Wohnung ist nicht groß.'],
            ['Sustantivo con der/mein', 'nicht', 'Das ist nicht mein Schlüssel.']
          ]
        },
        examples: [
          { de: 'Ich trinke keinen Kaffee, ich trinke Tee.', es: 'No bebo café, bebo té.' },
          { de: 'Er wohnt nicht in Bern, sondern in Luzern.', es: 'No vive en Berna, sino en Lucerna.' },
          { de: 'Wir haben keine Kinder.', es: 'No tenemos hijos.', highlight: 'Plural: keine' },
          { de: 'Das ist nicht meine Tasche.', es: 'Ese no es mi bolso.', highlight: 'Con un posesivo delante: nicht' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Heute ich lerne Deutsch.', right: 'Heute lerne ich Deutsch.', tip: 'Nunca pongas el sujeto antes del verbo si abres con tiempo/lugar.' },
      { wrong: 'Ich habe nicht Zeit.', right: 'Ich habe keine Zeit.', tip: 'Zeit es un sustantivo sin artículo → negación con keine.' }
    ]
  },
  {
    id: 'a1-u3',
    code: 'U3',
    title: 'Sustantivos, Posesivos, Cambio Vocálico y Países',
    subtitle: 'Artículo + mayúscula + plural, posesivos en Nom, sprechen/fahren/lesen/sehen, aus/in/nach',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 21,
    tags: ['Artículos', 'Posesivos', 'Vokalwechsel', 'Países'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. El sustantivo como paquete (siempre mayúscula)',
        summary:
          'En alemán TODOS los sustantivos empiezan en mayúscula y deben memorizarse siempre como paquete inseparable: artículo + sustantivo + plural (ej. der Termin, die Termine).',
        examples: [
          { de: 'der Schlüssel, die Schlüssel / die Wohnung, die Wohnungen', es: 'la llave (pl. igual) / el piso (pl. -en)' },
          { de: 'Das ist meine neue Kollegin aus Bern.', es: 'Esta es mi nueva compañera de Berna.' }
        ]
      },
      {
        title: '2. Posesivos en Nominativo y verbos con cambio vocálico',
        summary:
          'En Nominativo femenino/plural los posesivos añaden -e (meine, deine, seine, ihre, unsere, Ihre). Los verbos con cambio vocálico cambian solo en las personas du y er/sie/es.',
        bullets: [
          'Otros verbos frecuentes que cambian igual: essen (du isst, er isst), geben (du gibst, er gibt), helfen (du hilfst, er hilft), schlafen (du schläfst, er schläft).'
        ],
        table: {
          title: 'Verbos frecuentes con cambio vocálico (du / er)',
          headers: ['Infinitiv', 'Cambio', 'du', 'er / sie / es'],
          rows: [
            ['sprechen (hablar)', 'e → i', 'sprichst', 'spricht'],
            ['lesen (leer)', 'e → ie', 'liest', 'liest'],
            ['sehen (ver)', 'e → ie', 'siehst', 'sieht'],
            ['fahren (conducir/ir)', 'a → ä', 'fährst', 'fährt'],
            ['nehmen (tomar)', 'e → i (mm)', 'nimmst', 'nimmt']
          ]
        },
        examples: [
          { de: 'Sie spricht sehr gut Deutsch und fährt mit dem Velo.', es: 'Habla muy bien alemán y va en bici.' },
          { de: 'Er kommt aus der Türkei und lebt jetzt in der Schweiz.', es: 'Viene de Turquía y ahora vive en Suiza.', highlight: 'Países con artículo (die Schweiz, die Türkei, die USA) siempre llevan artículo.' },
          { de: 'Isst du gern Fisch? — Nein, aber mein Bruder isst viel Fisch.', es: '¿Te gusta el pescado? — No, pero mi hermano come mucho pescado.' }
        ]
      },
      {
        title: '3. Países y preposiciones: aus / in / nach',
        summary:
          'Países sin artículo (Spanien, Deutschland): origen = aus Spanien, destino = nach Spanien, ubicación = in Spanien. Países con artículo (die Schweiz): origen = aus der Schweiz, destino = in die Schweiz, ubicación = in der Schweiz.',
        bullets: [
          'La mayoría de países y todas las ciudades van sin artículo: nach Italien, nach Bern.',
          'Llevan artículo, entre otros, die Schweiz, die Türkei y, en plural, die USA: Ich komme aus den USA.'
        ],
        table: {
          title: 'Según tenga artículo o no',
          headers: ['', 'Spanien', 'die Schweiz'],
          rows: [
            ['¿De dónde? (aus)', 'aus Spanien', 'aus der Schweiz'],
            ['¿Dónde? (in)', 'in Spanien', 'in der Schweiz'],
            ['¿Adónde?', 'nach Spanien', 'in die Schweiz']
          ]
        },
        examples: [
          { de: 'Ich fliege morgen nach Deutschland.', es: 'Mañana vuelo a Alemania.' },
          { de: 'Nächsten Monat ziehen wir in die Schweiz.', es: 'El mes que viene nos mudamos a Suiza.' },
          { de: 'Meine Freundin kommt aus der Türkei und wohnt in der Schweiz.', es: 'Mi amiga es de Turquía y vive en Suiza.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich wohne in Schweiz.', right: 'Ich wohne in der Schweiz.', tip: 'die Schweiz siempre lleva artículo (in der Schweiz / in die Schweiz).' },
      { wrong: 'Er fahrt nach Basel.', right: 'Er fährt nach Basel.', tip: 'En du/er cambia la vocal: a → ä (fährst/fährt).' }
    ]
  },
  {
    id: 'a1-u4',
    code: 'U4',
    title: 'Horas, Fechas, Separables y Modales',
    subtitle: 'halb acht = 7:30, días/meses, ordinales, pinza verbal separable y können/müssen/wollen/möchten',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 21,
    tags: ['Hora', 'Separables', 'Modales', 'Pinza verbal'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Horas oficiales y coloquiales + fechas con ordinales',
        summary:
          '¡Trampa crítica de examen! En coloquial, "halb X" significa media hora ANTES de X (halb acht = 7:30). Los días, partes del día y fechas usan "am" (excepción: in der Nacht), las horas usan "um".',
        bullets: [
          'um con la hora: um acht Uhr. am con los días, las partes del día y las fechas: am Montag, am Abend, am dritten Mai. im con los meses y las estaciones: im Mai, im Sommer.',
          'Los ordinales del 1 al 19 acaban en -te (der zweite, der zehnte), y desde el 20 en -ste (der zwanzigste). Son irregulares der erste, der dritte, der siebte y der achte (con una sola t).',
          'Con am, el ordinal acaba en -n: am ersten August, am zwanzigsten Juni.',
          'nach es «y» y vor es «menos»: zehn nach acht (8:10), zehn vor acht (7:50).'
        ],
        table: {
          title: 'Horas clave',
          headers: ['Reloj', 'Oficial', 'Coloquial'],
          rows: [
            ['07:30', 'sieben Uhr dreißig', 'halb acht'],
            ['07:15', 'sieben Uhr fünfzehn', 'Viertel nach sieben'],
            ['07:45', 'sieben Uhr fünfundvierzig', 'Viertel vor acht']
          ]
        },
        examples: [
          { de: 'Unser Termin ist am Montag, dem dritten Mai, um halb zehn.', es: 'Nuestra cita es el lunes 3 de mayo a las 9:30.' },
          { de: 'Der Zug fährt pünktlich um Viertel vor neun ab.', es: 'El tren sale puntual a las 8:45.' },
          { de: 'Mein Geburtstag ist am zwanzigsten Juni.', es: 'Mi cumpleaños es el veinte de junio.' },
          { de: 'Im Sommer beginnt der Kurs um neun Uhr.', es: 'En verano el curso empieza a las nueve.', highlight: 'im + estación, um + hora' }
        ]
      },
      {
        title: '2. Pinza verbal: verbos separables y verbos modales',
        summary:
          'Tanto con verbos separables (aufstehen, einkaufen, anrufen, abfahren) como con modales (können, müssen, wollen, möchten, dürfen), se crea la pinza (Satzklammer): una parte en posición 2 y el prefijo o infinitivo al final absoluto.',
        bullets: [
          'können es poder o saber hacer algo; müssen, tener que; wollen, querer; möchten, querer dicho con educación.',
          'ich y er tienen la misma forma y nunca llevan -t: er kann, er muss, er will.',
          'Separables que usarás a diario: aufstehen (levantarse), anrufen (llamar), anfangen (empezar), ankommen (llegar), abfahren (salir), einkaufen (comprar), mitkommen (venir también), fernsehen (ver la tele).'
        ],
        table: {
          title: 'Verbos modales (ich / er comparten forma)',
          headers: ['Pronombre', 'können', 'müssen', 'wollen', 'möchten'],
          rows: [
            ['ich / er / sie', 'kann', 'muss', 'will', 'möchte'],
            ['du', 'kannst', 'musst', 'willst', 'möchtest'],
            ['wir / sie / Sie', 'können', 'müssen', 'wollen', 'möchten'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'möchtet']
          ]
        },
        examples: [
          { de: 'Ich stehe jeden Tag um halb sieben auf.', es: 'Me levanto todos los días a las 6:30.', highlight: 'auf- al final absoluto' },
          { de: 'Kannst du mich heute Abend anrufen?', es: '¿Puedes llamarme esta noche?', highlight: 'Con modal, el separable vuelve a unirse al final' },
          { de: 'Der Film fängt um acht Uhr an.', es: 'La película empieza a las ocho.', highlight: 'anfangen cambia a por ä: fängt … an' },
          { de: 'Ich muss morgen früh aufstehen.', es: 'Mañana tengo que levantarme temprano.' },
          { de: 'Kommst du heute Abend mit?', es: '¿Vienes esta noche?' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'halb zehn = 10:30', right: 'halb zehn = 9:30', tip: 'Piensa "mitad camino hacia las 10".' },
      { wrong: 'Ich aufstehe um sieben Uhr.', right: 'Ich stehe um sieben Uhr auf.', tip: 'El prefijo tónico (auf-, an-, ein-, ab-) salta al final.' }
    ]
  },
  {
    id: 'a1-u5',
    code: 'U5',
    title: 'Acusativo, gern/schmecken y Compras',
    subtitle: 'Objeto directo (den/einen/keinen), preferencias con gern y cantidades/precios',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 17,
    tags: ['Akkusativ', 'gern', 'Compras'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Acusativo: SOLO cambia el masculino',
        summary:
          'El Acusativo marca el objeto directo (¿Qué? / ¿A quién?). La mejor noticia de A1: en femenino, neutro y plural todo sigue igual que en Nominativo; SOLO cambia el masculino (der→den, ein→einen, kein→keinen, mein→meinen).',
        bullets: [
          'Para saber si es objeto directo, busca quién hace la acción (sujeto) y qué cosa la recibe: Ich (sujeto) suche den Schlüssel (objeto).',
          'Casi todos los verbos de cada día piden acusativo: haben, kaufen, brauchen, suchen, nehmen, essen, trinken, sehen, finden.',
          'Con sein no hay objeto directo: Das ist ein Tisch, pero Ich kaufe einen Tisch.'
        ],
        table: {
          title: 'Nominativ vs Akkusativ',
          headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
          rows: [
            ['Nominativ', 'der / ein / kein', 'die / eine / keine', 'das / ein / kein', 'die / – / keine'],
            ['Akkusativ', 'den / einen / keinen', 'die / eine / keine', 'das / ein / kein', 'die / – / keine']
          ]
        },
        examples: [
          { de: 'Ich kaufe einen Apfel, eine Zeitung und ein Brot.', es: 'Compro una manzana, un periódico y un pan.', highlight: 'der Apfel → einen Apfel' },
          { de: 'Brauchst du den Schlüssel? — Nein, ich habe keinen.', es: '¿Necesitas la llave? — No, no tengo ninguna.' },
          { de: 'Ich sehe den Mann, aber ich kenne seine Frau nicht.', es: 'Veo al hombre, pero no conozco a su mujer.', highlight: 'Masculino: den Mann. Femenino, igual que siempre: seine Frau.' }
        ]
      },
      {
        title: '2. Expresar gustos: gern / lieber / am liebsten',
        summary:
          'En alemán "me gusta hacer X" no usa un verbo como "gustar", sino el adverbio "gern" detrás del verbo conjugado.',
        bullets: [
          'Para cosas y personas también vale mögen: Ich mag Käse. Er mag seine Chefin.',
          'El sabor de una comida se dice con schmecken: Die Suppe schmeckt gut.',
          'Para pedir en una tienda o en un bar: Ich hätte gern …, «querría».'
        ],
        table: {
          title: 'De menos a más',
          headers: ['Alemán', 'Español', 'Ejemplo'],
          rows: [
            ['gern', 'me gusta', 'Ich trinke gern Tee.'],
            ['lieber', 'prefiero', 'Ich trinke lieber Kaffee.'],
            ['am liebsten', 'lo que más me gusta', 'Am liebsten trinke ich Wasser.']
          ]
        },
        examples: [
          { de: 'Ich wandere gern, aber ich schwimme lieber.', es: 'Me gusta el senderismo, pero prefiero nadar.' },
          { de: 'Der Käse schmeckt sehr gut!', es: '¡El queso está muy rico!' },
          { de: 'Am liebsten esse ich Pizza.', es: 'Lo que más me gusta comer es pizza.', highlight: 'am liebsten en posición 1: verbo y luego sujeto' },
          { de: 'Ich hätte gern einen Kaffee und ein Wasser, bitte.', es: 'Querría un café y un agua, por favor.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich suche ein Termin.', right: 'Ich suche einen Termin.', tip: 'der Termin es masculino y objeto directo de suchen → einen Termin.' },
      { wrong: 'Ich mag wandern (poco habitual).', right: 'Ich wandere gern.', tip: 'Para decir que te gusta una actividad, lo más natural es verbo + gern.' }
    ]
  },
  {
    id: 'a1-u6',
    code: 'U6',
    title: 'es gibt, Wo/Wohin, Transporte e Imperativo Sie',
    subtitle: 'Hay (es gibt + Akk), orientación básica, mit dem + medio e imperativo formal',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 18,
    tags: ['es gibt', 'Wo/Wohin', 'Transporte', 'Imperativ Sie'],
    recommendedDrillMode: 'verb_prep',
    sections: [
      {
        title: '1. es gibt + Acusativo (haber / existir)',
        summary:
          'El equivalente exacto del español "hay" es "es gibt", y SIEMPRE exige Acusativo.',
        bullets: [
          'es gibt no cambia en plural: Es gibt eine Bank. Es gibt zwei Banken.',
          'Si empiezas por el lugar, es va detrás del verbo: In der Stadt gibt es viele Cafés.',
          'Para decir «no hay»: es gibt keinen, keine o kein: Hier gibt es keinen Parkplatz.'
        ],
        examples: [
          { de: 'Hier gibt es einen Bahnhof und eine Apotheke.', es: 'Aquí hay una estación y una farmacia.' },
          { de: 'Gibt es heute noch einen freien Termin?', es: '¿Hay todavía una cita libre hoy?' },
          { de: 'In meiner Straße gibt es zwei Supermärkte.', es: 'En mi calle hay dos supermercados.' }
        ]
      },
      {
        title: '2. Transporte e Imperativo formal con Sie',
        summary:
          'Los medios de transporte usan "mit + Dativ" (mit dem Zug, mit der S-Bahn, mit dem Velo). A pie es "zu Fuß". Para pedir algo formalmente pon el verbo en posición 1 seguido de "Sie".',
        bullets: [
          'Con mit, el artículo cambia: der Bus y das Velo pasan a mit dem Bus y mit dem Velo; die Bahn pasa a mit der Bahn.',
          'Con un verbo separable, el prefijo sigue yendo al final de la orden: Steigen Sie hier aus!'
        ],
        examples: [
          { de: 'Ich fahre mit dem Bus zur Arbeit, manchmal gehe ich zu Fuß.', es: 'Voy en autobús al trabajo; a veces voy a pie.' },
          { de: 'Nehmen Sie bitte die Linie 4 und steigen Sie am Bahnhof aus!', es: '¡Tome por favor la línea 4 y bájese en la estación!' },
          { de: 'Fahren Sie mit der S-Bahn, das ist schneller.', es: 'Vaya en tren de cercanías, es más rápido.', highlight: 'die S-Bahn → mit der S-Bahn' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Es gibt ein Supermarkt.', right: 'Es gibt einen Supermarkt.', tip: 'es gibt SIEMPRE rige Acusativo.' },
      { wrong: 'Ich gehe mit dem Fuß.', right: 'Ich gehe zu Fuß.', tip: 'A pie es una expresión fija: zu Fuß.' }
    ]
  },
  {
    id: 'a1-u7',
    code: 'U7',
    title: 'Invitaciones, weil + modal y Perfekt inicial',
    subtitle: 'Hast du Lust...?, subordinada con modal al final y Perfekt básico (haben vs sein)',
    level: 'A1-A2',
    cefrLevel: 'A1',
    complete: true,
    estimatedMin: 21,
    tags: ['Invitaciones', 'Perfekt', 'haben/sein'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Invitaciones y weil con verbo modal',
        summary:
          'Para invitar usa "Hast du Lust, ... zu ...?" o "Wollen wir...?". Si usas "weil" con verbo modal, el modal conjugado se va detrás del infinitivo al final de todo.',
        bullets: [
          'Después de Hast du Lust, el infinitivo va al final con zu delante: ins Kino zu gehen. Con un verbo separable, zu se mete en medio: mitzukommen.',
          'Con Wollen wir …? no hay zu: Wollen wir ins Kino gehen?',
          'Para aceptar: Ja, gern! o Gute Idee! Para decir que no: Ich kann leider nicht, weil …'
        ],
        examples: [
          { de: 'Hast du am Samstag Lust, einen Kaffee zu trinken?', es: '¿Te apetece tomar un café el sábado?' },
          { de: 'Ich kann nicht kommen, weil ich lange arbeiten muss.', es: 'No puedo ir porque tengo que trabajar hasta tarde.', highlight: '...arbeiten muss (modal al final absoluto)' },
          { de: 'Wollen wir am Freitag zusammen essen?', es: '¿Comemos juntos el viernes?' },
          { de: 'Hast du Lust, mit uns zu wandern?', es: '¿Te apetece hacer senderismo con nosotros?' }
        ]
      },
      {
        title: '2. Perfekt inicial: haben vs sein y formación del participio',
        summary:
          'El Perfekt es el pasado hablado estándar en Alemania y Suiza. Regulares: ge- + raíz + -t (machen → gemacht). Separables: prefijo + ge- + raíz + -t (einkaufen → eingekauft). Inseparables (be-, ver-, er-): SIN ge- (bezahlen → bezahlt).',
        bullets: [
          'haben o sein va en la posición 2 y el participio cierra la frase: Ich habe gestern Fisch gekauft.',
          'Si la raíz acaba en -t o -d, se añade -et: arbeiten, gearbeitet.',
          'El cambio de estado también va con sein: aufstehen (levantarse) y einschlafen (dormirse). bleiben va con sein aunque no te muevas.'
        ],
        table: {
          title: 'Auxiliar haben vs sein en A1',
          headers: ['Auxiliar', 'Regla práctica', 'Ejemplos'],
          rows: [
            ['haben', 'Acciones generales, objetos directos', 'gemacht, gekauft, gegessen, geschlafen'],
            ['sein', 'Movimiento A → B o cambio de estado + sein/bleiben', 'gegangen, gefahren, geflogen, gekommen, gewesen, geblieben']
          ]
        },
        examples: [
          { de: 'Am Wochenende habe ich Deutsch gelernt und eingekauft.', es: 'El fin de semana estudié alemán e hice la compra.' },
          { de: 'Wir sind um neun Uhr nach Zürich gefahren.', es: 'Fuimos a Zúrich a las nueve.' },
          { de: 'Er hat bis acht Uhr gearbeitet.', es: 'Ha trabajado hasta las ocho.' },
          { de: 'Am Sonntag sind wir zu Hause geblieben.', es: 'El domingo nos quedamos en casa.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich habe nach Berlin gegangen.', right: 'Ich bin nach Berlin gegangen.', tip: 'Movimiento (A → B) usa siempre sein.' },
      { wrong: 'Ich habe gebezahlt.', right: 'Ich habe bezahlt.', tip: 'Prefijos inseparables (be-, ver-, er-, ent-) NUNCA llevan ge-.' }
    ]
  }
];
