import type { CourseUnit } from '../types';

export const GRAMMAR_A2_UNITS: CourseUnit[] = [
  {
    id: 'a2-u8',
    code: 'U8',
    title: 'Perfekt sistemático y Präteritum de sein/haben',
    subtitle: 'Verbos en -ieren, prefijos be-/ver-/er-, war/hatte y conectores narrativos',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 16,
    tags: ['Perfekt', '-ieren', 'war/hatte', 'Narración'],
    recommendedDrillMode: 'error_hunt',
    sections: [
      {
        title: '1. Participios sin ge- y Präteritum frecuente',
        summary:
          'Además de los prefijos inseparables (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-), los verbos terminados en -ieren (studieren, telefonieren, reparieren) NUNCA llevan ge- (studiert, telefoniert). Para sein y haben se prefiere siempre el Präteritum: war y hatte.',
        table: {
          title: 'Präteritum esencial: sein y haben',
          headers: ['Pronombre', 'sein (era/estaba)', 'haben (tenía)'],
          rows: [
            ['ich / er / sie / es', 'war', 'hatte'],
            ['du', 'warst', 'hattest'],
            ['wir / sie / Sie', 'waren', 'hatten'],
            ['ihr', 'wart', 'hattet']
          ]
        },
        examples: [
          { de: 'Zuerst war ich im Büro, dann habe ich mit dem Chef telefoniert.', es: 'Primero estuve en la oficina, luego llamé al jefe.' },
          { de: 'Danach bin ich einkaufen gegangen und am Ende habe ich gekocht.', es: 'Después fui a comprar y al final cociné.' }
        ]
      },
      {
        title: '2. Marcadores de orden narrativo (V2)',
        summary:
          'zuerst (primero), dann (luego), danach (después), später (más tarde) y am Ende (al final) ocupan la posición 1 y provocan inversión (Verbo + Sujeto).',
        examples: [
          { de: 'Am Ende hatten wir eine wirklich gute Lösung.', es: 'Al final tuvimos una solución realmente buena.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich habe gestudiert.', right: 'Ich habe studiert.', tip: 'Todos los verbos en -ieren forman el participio sin ge-.' },
      { wrong: 'Danach ich bin gegangen.', right: 'Danach bin ich gegangen.', tip: 'zuerst/dann/danach/später exigen verbo en posición 2.' }
    ]
  },
  {
    id: 'a2-u9',
    code: 'U9',
    title: 'Dativo completo y Wechselpräpositionen',
    subtitle: 'dem/der/dem/den + -n, mir/dir/ihm, im/ins/am/ans/zum/zur y stellen/stehen/legen/liegen',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 20,
    tags: ['Dativ', 'Wechselpräpositionen', 'Wo/Wohin', 'Contracciones'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Artículos y pronombres en Dativo',
        summary:
          'En Dativo plural no solo cambia el artículo a "den", sino que el sustantivo añade una "-n" si no termina ya en -n o -s (den Kindern, den Freunden).',
        table: {
          title: 'Dativo completo',
          headers: ['Nominativo', 'Dativo', 'Español'],
          rows: [
            ['der / ein (masc.)', 'dem / einem', 'al / a un'],
            ['die / eine (fem.)', 'der / einer', 'a la / a una'],
            ['das / ein (neutro)', 'dem / einem', 'al / a un'],
            ['die (plural)', 'den … -n', 'a los, a las'],
            ['ich', 'mir', 'a mí'],
            ['du', 'dir', 'a ti'],
            ['er / es', 'ihm', 'a él'],
            ['sie', 'ihr', 'a ella'],
            ['wir', 'uns', 'a nosotros'],
            ['ihr', 'euch', 'a vosotros'],
            ['sie / Sie', 'ihnen / Ihnen', 'a ellos / a usted']
          ]
        },
        examples: [
          { de: 'Ich gebe dem Kollegen die Unterlagen.', es: 'Le doy los documentos al compañero.' },
          { de: 'Kannst du mir bitte helfen?', es: '¿Puedes ayudarme por favor?' }
        ]
      },
      {
        title: '2. Wechselpräpositionen, contracciones y verbos de posición',
        summary:
          'Con in, an, auf, unter, über, vor, hinter, neben, zwischen: movimiento/destino (Wohin?) → Acusativo (stellen, legen, setzen). Posición fija (Wo?) → Dativo (stehen, liegen, sitzen). Contracciones: im (in+dem), ins (in+das), am (an+dem), ans (an+das), zum (zu+dem), zur (zu+der).',
        examples: [
          { de: 'Ich stelle die Tasche neben den Stuhl. (Wohin → Akk)', es: 'Pongo la bolsa junto a la silla.' },
          { de: 'Die Tasche steht neben dem Stuhl. (Wo → Dat)', es: 'La bolsa está junto a la silla.' },
          { de: 'Ich lege den Pass ins Regal. Er liegt jetzt im Regal.', es: 'Pongo el pasaporte en la estantería. Ahora está en la estantería.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Das Bild hängt an die Wand.', right: 'Das Bild hängt an der Wand.', tip: 'hängen (estar colgado = Wo?) rige Dativo.' },
      { wrong: 'Ich helfe den Kinder.', right: 'Ich helfe den Kindern.', tip: 'En Dativo plural, el sustantivo añade -n (den Kindern).' }
    ]
  },
  {
    id: 'a2-u10',
    code: 'U10',
    title: 'weil/dass/wenn vs V2 vs Posición 0 y Verbo+Prep',
    subtitle: 'Posición verbal comparada y primeros verbos con preposición (bewerben um, teilnehmen an…)',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 18,
    tags: ['weil/dass/wenn', 'deshalb/trotzdem', 'Verbo+Prep'],
    recommendedDrillMode: 'verb_prep',
    sections: [
      {
        title: '1. Tres grupos de conectores (¡no los mezcles!)',
        summary:
          'Memoriza en qué posición cae el verbo según el tipo de conector. Es una de las claves para escribir bien en el B1.',
        table: {
          title: 'Mapa de posición verbal',
          headers: ['Tipo', 'Conectores', 'Posición del verbo'],
          rows: [
            ['Posición 0', 'und, aber, oder, denn, sondern', 'NO altera (Sujeto + Verbo)'],
            ['Adverbios (Pos. 1)', 'deshalb, darum, trotzdem, dann, außerdem', 'Inversión inmediata (Verbo + Sujeto)'],
            ['Subordinantes', 'weil, dass, wenn, als, ob', 'Verbo conjugado AL FINAL']
          ]
        },
        examples: [
          { de: 'Ich lerne Deutsch, denn ich möchte hier arbeiten.', es: 'Estudio alemán porque quiero trabajar aquí. (Pos. 0)' },
          { de: 'Ich möchte hier arbeiten, deshalb lerne ich Deutsch.', es: 'Quiero trabajar aquí, por eso estudio alemán. (V2)' },
          { de: 'Ich glaube, dass diese Methode sehr effektiv ist.', es: 'Creo que este método es muy efectivo. (Final)' }
        ]
      },
      {
        title: '2. Primeros verbos con preposición fija',
        summary:
          'Apréndelos siempre como bloque con su caso: sich bewerben um (o auf) + Akk, teilnehmen an + Dat, warten auf + Akk, sich interessieren für + Akk.',
        examples: [
          { de: 'Ich bewerbe mich um die Stelle als Techniker.', es: 'Me postulo al puesto de técnico.' },
          { de: 'Wir nehmen am nächsten Deutschkurs teil.', es: 'Participamos en el próximo curso de alemán.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich komme nicht, weil ich bin krank.', right: 'Ich komme nicht, weil ich krank bin.', tip: 'Si quieres mantener orden normal usa "denn" (..., denn ich bin krank).' },
      { wrong: 'Ich warte für den Bus.', right: 'Ich warte auf den Bus.', tip: 'warten rige siempre auf + Akk.' }
    ]
  },
  {
    id: 'a2-u11',
    code: 'U11',
    title: 'Reflexivos, Dativo de Persona, sollte e Imperativo',
    subtitle: 'mich vs mir (ich wasche mir die Hände), helfen/fehlen/gefallen/wehtun y du/ihr/Sie',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 16,
    tags: ['Reflexivos', 'Dativ-Verben', 'sollte', 'Imperativ'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Verbos reflexivos (Akk vs Dat) y Dativo de persona',
        summary:
          'Normalmente el pronombre reflexivo va en Acusativo (mich, dich, sich). Si hay OTRO objeto directo en la frase (ej. die Hände), el reflexivo pasa a Dativo (mir, dir, sich). Verbos como helfen, fehlen, gefallen, schmecken y wehtun llevan persona en Dativo.',
        examples: [
          { de: 'Ich fühle mich heute viel besser.', es: 'Hoy me siento mucho mejor. (Akk)' },
          { de: 'Ich wasche mir schnell die Hände.', es: 'Me lavo rápido las manos. (mir = Dat, die Hände = Akk)' },
          { de: 'Mein Rücken tut mir weh. Die Stadt gefällt mir sehr.', es: 'Me duele la espalda. La ciudad me gusta mucho.' }
        ]
      },
      {
        title: '2. Consejos con sollte e Imperativo (du / ihr / Sie)',
        summary:
          'Usa "du solltest + Infinitiv" para dar consejos amables en Sprechen y Schreiben. Imperativo: du (sin -st ni du), ihr (sin ihr), Sie (verbo + Sie).',
        examples: [
          { de: 'Du solltest mehr Wasser trinken und früh schlafen gehen.', es: 'Deberías beber más agua e irte a dormir temprano.' },
          { de: 'Komm bitte kurz! / Kommt rein! / Kommen Sie bitte herein!', es: '¡Ven un momento! / ¡Pasad! / ¡Pase por favor!' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich putze mich die Zähne.', right: 'Ich putze mir die Zähne.', tip: 'Con parte del cuerpo en Akk, la persona/reflexivo va en Dat (mir).' },
      { wrong: 'Das gefällt mich.', right: 'Das gefällt mir.', tip: 'gefallen exige siempre Dativo.' }
    ]
  },
  {
    id: 'a2-u12',
    code: 'U12',
    title: 'Doble Objeto, Preguntas Indirectas y Preposiciones Dativo',
    subtitle: 'Orden de pronombres, ob/W-Frage, aus/bei/mit/nach/seit/von/zu y cortesía administrativa',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 18,
    tags: ['Doppelobjekt', 'Indirekte Fragen', 'Dativ-Präpositionen', 'Passiv intro'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Doble objeto y orden de pronombres',
        summary:
          'Dos sustantivos → Dativo antes que Acusativo (Ich gebe dem Chef den Bericht). Dos pronombres → Acusativo antes que Dativo (Ich gebe ihn ihm). Un pronombre y un sustantivo → el pronombre siempre primero.',
        examples: [
          { de: 'Ich schicke dem Vermieter den Vertrag. → Ich schicke ihn ihm.', es: 'Envío el contrato al casero. → Se lo envío.' }
        ]
      },
      {
        title: '2. Preguntas indirectas (ob / W-) y preposiciones fijas de Dativo',
        summary:
          'Las 7 preposiciones que SIEMPRE rigen Dativo: aus, bei, mit, nach, seit, von, zu (más gegenüber). En preguntas indirectas, usa "ob" para sí/no y conserva la W- si es abierta, mandando el verbo al final.',
        examples: [
          { de: 'Könnten Sie mir sagen, ob das Paket schon zugestellt wurde?', es: '¿Podría decirme si el paquete ya fue entregado?', highlight: 'ob + pasiva administrativa al final' },
          { de: 'Ich wohne seit einem Jahr bei meinem Bruder.', es: 'Vivo desde hace un año con mi hermano.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich möchte wissen, wenn der Zug abfährt.', right: 'Ich möchte wissen, wann der Zug abfährt.', tip: 'Para preguntas indirectas de tiempo usa wann (NO wenn).' },
      { wrong: 'mit meinen Freund', right: 'mit meinem Freund', tip: 'mit SIEMPRE rige Dativo.' }
    ]
  },
  {
    id: 'a2-u13',
    code: 'U13',
    title: 'Comparativo, Modales en Präteritum y würde',
    subtitle: '-er + als, so...wie, am -sten, gut/viel/gern/hoch/nah, konnte/musste/wollte/durfte y würde',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 16,
    tags: ['Komparativ', 'Superlativ', 'Modal Präteritum', 'würde'],
    recommendedDrillMode: 'error_hunt',
    sections: [
      {
        title: '1. Comparativo y superlativo (regulares e irregulares)',
        summary:
          'Igualdad: so + adjetivo + wie. Superioridad: comparativo (-er) + als. Superlativo: am + -sten.',
        table: {
          title: '5 irregulares obligatorios',
          headers: ['Base', 'Komparativ', 'Superlativ'],
          rows: [
            ['gut', 'besser', 'am besten'],
            ['viel', 'mehr', 'am meisten'],
            ['gern', 'lieber', 'am liebsten'],
            ['hoch', 'höher', 'am höchsten'],
            ['nah', 'näher', 'am nächsten']
          ]
        },
        examples: [
          { de: 'Zürich ist teurer als Valencia, aber der ÖV ist genauso zuverlässig wie versprochen.', es: 'Zúrich es más caro que Valencia, pero el transporte es tan fiable como se prometió.' }
        ]
      },
      {
        title: '2. Modales en Präteritum y würde + Infinitiv',
        summary:
          'En pasado usa el Präteritum de los modales (SIN Umlaut): konnte, musste, wollte, durfte, sollte. Para deseos y peticiones educadas usa würde + Infinitiv.',
        examples: [
          { de: 'Gestern musste ich lange arbeiten, deshalb konnte ich nicht kommen.', es: 'Ayer tuve que trabajar mucho, por eso no pude venir.' },
          { de: 'Ich würde gern am Wochenende wandern gehen.', es: 'Me gustaría ir a caminar el fin de semana.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Er ist größer wie ich.', right: 'Er ist größer als ich.', tip: 'Con comparativo (-er) usa SIEMPRE als; wie solo para igualdad (so...wie).' },
      { wrong: 'Ich musse / konne', right: 'Ich musste / konnte', tip: 'En Präteritum los modales pierden el Umlaut.' }
    ]
  },
  {
    id: 'a2-u14',
    code: 'U14',
    title: 'obwohl vs trotzdem, da-/wo- y Orden TeKaMoLo',
    subtitle: 'Concesivas, compuestos darauf/worauf, campo medio TeKaMoLo y resumir textos',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 18,
    tags: ['obwohl/trotzdem', 'da-/wo-', 'TeKaMoLo', 'Konjunktiv II'],
    recommendedDrillMode: 'transform',
    sections: [
      {
        title: '1. obwohl (final) vs trotzdem (V2) y compuestos da-/wo-',
        summary:
          'Con cosas/ideas usa da(r)+prep y wo(r)+prep (worauf? → darauf, worüber? → darüber). Con personas usa prep + wen/wem.',
        examples: [
          { de: 'Obwohl es regnet, gehe ich joggen. = Es regnet. Trotzdem gehe ich joggen.', es: 'Aunque llueve, salgo a correr.' },
          { de: 'Worauf freust du dich? — Ich freue mich auf den Urlaub. Ich freue mich darauf.', es: '¿Qué te hace ilusión? — Las vacaciones. Me hacen ilusión.' }
        ]
      },
      {
        title: '2. Orden TeKaMoLo en el campo medio y resumir discurso',
        summary:
          'El orden natural de los complementos es: Temporal (cuándo) → Kausal (por qué) → Modal (cómo) → Lokal (dónde/adónde). Para resumir usa "Im Text steht, dass...".',
        examples: [
          { de: 'Ich fahre morgen (Te) wegen der Arbeit (Ka) mit dem Zug (Mo) nach Bern (Lo).', es: 'Mañana voy por trabajo en tren a Berna.' },
          { de: 'Im Artikel steht, dass viele Firmen hybride Arbeit testen.', es: 'En el artículo pone que muchas empresas prueban trabajo híbrido.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Trotzdem ich bin müde, lerne ich.', right: 'Ich bin müde. Trotzdem lerne ich.', tip: 'Tras trotzdem va el verbo. Con obwohl sería: Obwohl ich müde bin, lerne ich. No uses los dos a la vez.' },
      { wrong: 'Warten auf was?', right: 'Worauf wartest du?', tip: 'Para cosas, mejor wo(r)+prep.' }
    ]
  },
  {
    id: 'a2-u15',
    code: 'U15',
    title: 'Adjetivos, Infinitivo con zu, Futuro y sobald',
    subtitle: 'Declinación básica de adjetivos, zu + Infinitiv (vs modales), werden y sobald',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 18,
    tags: ['Adjektivdeklination', 'zu + Infinitiv', 'Futur', 'sobald'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Declinación básica de adjetivos (3 contextos)',
        summary:
          'Tras artículo definido (der/die/das) el adjetivo lleva "-e" o "-en". Tras artículo indefinido (ein/eine/kein) el adjetivo toma la marca fuerte si el artículo no la lleva (ein guter Job, eine gute Idee, ein gutes Buch). Sin artículo, el adjetivo copia la terminación del artículo definido.',
        examples: [
          { de: 'Das ist ein großer Vorteil, aber auch ein kleines Risiko.', es: 'Es una gran ventaja, pero también un pequeño riesgo.' },
          { de: 'Ich suche ruhige Wohnungen mit guter Verbindung.', es: 'Busco pisos tranquilos con buena conexión.' }
        ]
      },
      {
        title: '2. Infinitivo con zu, planes futuros y sobald',
        summary:
          'La mayoría de verbos/expresiones llevan "zu + Infinitiv" (Ich habe keine Zeit, das zu machen). Los verbos modales y gehen/bleiben/fahren/lernen/hören NO llevan "zu". El futuro suele expresarse en presente + marcador temporal, o con werden + Infinitiv.',
        examples: [
          { de: 'Es ist wichtig, jeden Tag 15 Minuten zu üben.', es: 'Es importante practicar 15 minutos cada día.' },
          { de: 'Sobald ich die Antwort bekomme, sage ich dir Bescheid.', es: 'En cuanto reciba la respuesta, te aviso.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich muss zu arbeiten.', right: 'Ich muss arbeiten.', tip: 'Los verbos modales NUNCA llevan "zu".' },
      { wrong: 'eine gut Idee', right: 'eine gute Idee', tip: 'Delante de un sustantivo, el adjetivo siempre se declina.' }
    ]
  }
];
