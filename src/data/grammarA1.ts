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
    estimatedMin: 12,
    tags: ['Pronunciación', 'Umlaute', 'Números', 'Supervivencia'],
    recommendedDrillMode: 'cloze',
    swissHighlight:
      'En Suiza (CH) la letra ß casi nunca se escribe: se sustituye siempre por "ss" (Straße → Strasse, heißen → heissen). En el examen escribe ß, que es la forma estándar en Alemania y Austria.',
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
          { de: 'Meine Telefonnummer ist null-sieben-neun, drei-vier-zwei, eins-acht.', es: 'Mi teléfono es 079 342 18.' }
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
    estimatedMin: 15,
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
    estimatedMin: 16,
    tags: ['V2', 'nicht/kein', 'weil'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. La regla V2 (Posición 2 lógica)',
        summary:
          'En toda oración afirmativa principal, el verbo conjugado va en el SEGUNDO bloque lógico (no necesariamente la segunda palabra). Si pones el tiempo o lugar delante, el sujeto pasa detrás del verbo.',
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
          { de: 'Ich lerne Deutsch, weil ich in der Schweiz arbeiten möchte.', es: 'Aprendo alemán porque quiero trabajar en Suiza.', highlight: 'Primer weil: verbo conjugado al final' }
        ]
      },
      {
        title: '2. Negación: nicht vs kein',
        summary:
          'Usa "kein/keine" para negar sustantivos SIN artículo o con artículo indefinido (ein/eine). Usa "nicht" para negar verbos, adjetivos, adverbios o sustantivos con artículo definido/posesivo.',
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
          { de: 'Er wohnt nicht in Bern, sondern in Luzern.', es: 'No vive en Berna, sino en Lucerna.' }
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
    estimatedMin: 16,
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
          { de: 'Er kommt aus der Türkei und lebt jetzt in der Schweiz.', es: 'Viene de Turquía y ahora vive en Suiza.', highlight: 'Países con artículo (die Schweiz, die Türkei, die USA) siempre llevan artículo.' }
        ]
      },
      {
        title: '3. Países y preposiciones: aus / in / nach',
        summary:
          'Países sin artículo (Spanien, Deutschland): origen = aus Spanien, destino = nach Spanien, ubicación = in Spanien. Países con artículo (die Schweiz): origen = aus der Schweiz, destino = in die Schweiz, ubicación = in der Schweiz.',
        examples: [
          { de: 'Ich fliege morgen nach Deutschland.', es: 'Mañana vuelo a Alemania.' },
          { de: 'Nächsten Monat ziehen wir in die Schweiz.', es: 'El mes que viene nos mudamos a Suiza.' }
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
    estimatedMin: 18,
    tags: ['Hora', 'Separables', 'Modales', 'Pinza verbal'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Horas oficiales y coloquiales + fechas con ordinales',
        summary:
          '¡Trampa crítica de examen! En coloquial, "halb X" significa media hora ANTES de X (halb acht = 7:30). Los días, partes del día y fechas usan "am" (excepción: in der Nacht), las horas usan "um".',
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
          { de: 'Der Zug fährt pünktlich um Viertel vor neun ab.', es: 'El tren sale puntual a las 8:45.' }
        ]
      },
      {
        title: '2. Pinza verbal: verbos separables y verbos modales',
        summary:
          'Tanto con verbos separables (aufstehen, einkaufen, anrufen, abfahren) como con modales (können, müssen, wollen, möchten, dürfen), se crea la pinza (Satzklammer): una parte en posición 2 y el prefijo o infinitivo al final absoluto.',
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
          { de: 'Kannst du mich heute Abend anrufen?', es: '¿Puedes llamarme esta noche?', highlight: 'Con modal, el separable vuelve a unirse al final' }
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
    estimatedMin: 14,
    tags: ['Akkusativ', 'gern', 'Compras'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Acusativo: SOLO cambia el masculino',
        summary:
          'El Acusativo marca el objeto directo (¿Qué? / ¿A quién?). La mejor noticia de A1: en femenino, neutro y plural todo sigue igual que en Nominativo; SOLO cambia el masculino (der→den, ein→einen, kein→keinen, mein→meinen).',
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
          { de: 'Brauchst du den Schlüssel? — Nein, ich habe keinen.', es: '¿Necesitas la llave? — No, no tengo ninguna.' }
        ]
      },
      {
        title: '2. Expresar gustos: gern / lieber / am liebsten',
        summary:
          'En alemán "me gusta hacer X" no usa un verbo como "gustar", sino el adverbio "gern" detrás del verbo conjugado.',
        examples: [
          { de: 'Ich wandere gern, aber ich schwimme lieber.', es: 'Me gusta el senderismo, pero prefiero nadar.' },
          { de: 'Der Käse schmeckt sehr gut!', es: '¡El queso está muy rico!' }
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
    estimatedMin: 15,
    tags: ['es gibt', 'Wo/Wohin', 'Transporte', 'Imperativ Sie'],
    recommendedDrillMode: 'verb_prep',
    sections: [
      {
        title: '1. es gibt + Acusativo (haber / existir)',
        summary:
          'El equivalente exacto del español "hay" es "es gibt", y SIEMPRE exige Acusativo.',
        examples: [
          { de: 'Hier gibt es einen Bahnhof und eine Apotheke.', es: 'Aquí hay una estación y una farmacia.' },
          { de: 'Gibt es heute noch einen freien Termin?', es: '¿Hay todavía una cita libre hoy?' }
        ]
      },
      {
        title: '2. Transporte e Imperativo formal con Sie',
        summary:
          'Los medios de transporte usan "mit + Dativ" (mit dem Zug, mit der S-Bahn, mit dem Velo). A pie es "zu Fuß". Para pedir algo formalmente pon el verbo en posición 1 seguido de "Sie".',
        examples: [
          { de: 'Ich fahre mit dem Bus zur Arbeit, manchmal gehe ich zu Fuß.', es: 'Voy en autobús al trabajo; a veces voy a pie.' },
          { de: 'Nehmen Sie bitte die Linie 4 und steigen Sie am Bahnhof aus!', es: '¡Tome por favor la línea 4 y bájese en la estación!' }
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
    estimatedMin: 18,
    tags: ['Invitaciones', 'Perfekt', 'haben/sein'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Invitaciones y weil con verbo modal',
        summary:
          'Para invitar usa "Hast du Lust, ... zu ...?" o "Wollen wir...?". Si usas "weil" con verbo modal, el modal conjugado se va detrás del infinitivo al final de todo.',
        examples: [
          { de: 'Hast du am Samstag Lust, einen Kaffee zu trinken?', es: '¿Te apetece tomar un café el sábado?' },
          { de: 'Ich kann nicht kommen, weil ich lange arbeiten muss.', es: 'No puedo ir porque tengo que trabajar hasta tarde.', highlight: '...arbeiten muss (modal al final absoluto)' }
        ]
      },
      {
        title: '2. Perfekt inicial: haben vs sein y formación del participio',
        summary:
          'El Perfekt es el pasado hablado estándar en Alemania y Suiza. Regulares: ge- + raíz + -t (machen → gemacht). Separables: prefijo + ge- + raíz + -t (einkaufen → eingekauft). Inseparables (be-, ver-, er-): SIN ge- (bezahlen → bezahlt).',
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
          { de: 'Wir sind um neun Uhr nach Zürich gefahren.', es: 'Fuimos a Zúrich a las nueve.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich habe nach Berlin gegangen.', right: 'Ich bin nach Berlin gegangen.', tip: 'Movimiento (A → B) usa siempre sein.' },
      { wrong: 'Ich habe gebezahlt.', right: 'Ich habe bezahlt.', tip: 'Prefijos inseparables (be-, ver-, er-, ent-) NUNCA llevan ge-.' }
    ]
  }
];
