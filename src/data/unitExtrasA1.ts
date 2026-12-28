import type { UnitExtra } from './unitExtras';

/** Diálogos, apartados añadidos y preguntas rápidas de las unidades de A1. */
export const EXTRAS_A1: Record<string, UnitExtra> = {
  'a1-u0': {
    dialogue: {
      scene: 'En la recepción de una escuela de idiomas. Pablo se apunta a un curso.',
      lines: [
        { speaker: 'Frau Roth', de: 'Guten Tag! Wie ist Ihr Name, bitte?', es: '¡Buenos días! ¿Cómo se llama, por favor?' },
        { speaker: 'Pablo', de: 'Mein Name ist Pablo Vidal.', es: 'Me llamo Pablo Vidal.' },
        { speaker: 'Frau Roth', de: 'Wie schreibt man das?', es: '¿Cómo se escribe?' },
        { speaker: 'Pablo', de: 'V, I, D, A, L.', es: 'V, I, D, A, L.' },
        { speaker: 'Frau Roth', de: 'Danke. Und Ihre Telefonnummer?', es: 'Gracias. ¿Y su número de teléfono?' },
        { speaker: 'Pablo', de: 'Null sieben neun, drei vier zwei, eins acht, sechs fünf.', es: '079 342 18 65.' },
        { speaker: 'Frau Roth', de: 'Der Kurs kostet zweihundertfünfzig Franken.', es: 'El curso cuesta 250 francos.' }
      ]
    },
    checks: {
      0: {
        question: '¿Cómo suena «ie» en «Miete»?',
        options: ['i larga', 'ai', 'ie, como en español'],
        answer: 'i larga',
        explanation: '«ie» es una i larga (Miete) y «ei» suena «ai» (Zeit). Truco: suena la segunda letra, dicha en inglés.'
      },
      1: {
        question: '¿Qué número es «siebenunddreißig»?',
        options: ['37', '73', '17'],
        answer: '37',
        explanation: 'Primero la unidad y luego la decena: siete y treinta.'
      }
    },
    sections: [
      {
        title: '3. Deletrear tu nombre',
        summary:
          'En el curso, en la oficina o por teléfono te van a pedir que deletrees. Casi todas las letras suenan parecidas al español. Estas son las que cambian.',
        table: {
          title: 'Letras que se dicen de otra forma',
          headers: ['Letra', 'Se dice', 'Letra', 'Se dice'],
          rows: [
            ['C', 'tse', 'V', 'fau'],
            ['G', 'gue', 'W', 've'],
            ['H', 'ha', 'Y', 'ýpsilon'],
            ['J', 'yot', 'Z', 'tset'],
            ['Q', 'ku', 'ß', 'es-tset']
          ]
        },
        examples: [
          { de: 'Können Sie das bitte buchstabieren?', es: '¿Puede deletrearlo, por favor?' },
          { de: 'Mit V wie Vogel, nicht mit W wie Wasser.', es: 'Con V de Vogel, no con W de Wasser.' }
        ],
        check: {
          question: 'Alguien deletrea «ve, e, gue». ¿Qué ha escrito?',
          options: ['Weg', 'Veg', 'Beg'],
          answer: 'Weg',
          explanation: 'La W se llama «ve». La V se llama «fau».'
        }
      }
    ],
    writingTask: {
      prompt: 'Preséntate con tres frases: cómo te llamas, cuántos años tienes (el número en letras) y qué idioma aprendes.',
      model: 'Ich heiße Laura. Ich bin fünfunddreißig Jahre alt. Ich lerne Deutsch.'
    }
  },
  'a1-u1': {
    dialogue: {
      scene: 'Primer día de curso. Dos alumnos hablan en la pausa.',
      lines: [
        { speaker: 'Mia', de: 'Hallo, ich heiße Mia. Und wie heißt du?', es: 'Hola, me llamo Mia. ¿Y tú?' },
        { speaker: 'Tom', de: 'Ich bin Tom. Woher kommst du?', es: 'Soy Tom. ¿De dónde eres?' },
        { speaker: 'Mia', de: 'Aus Polen. Aber ich wohne in Basel. Und du?', es: 'De Polonia. Pero vivo en Basilea. ¿Y tú?' },
        { speaker: 'Tom', de: 'Ich komme aus England. Arbeitest du hier?', es: 'Soy de Inglaterra. ¿Trabajas aquí?' },
        { speaker: 'Mia', de: 'Ja, ich bin Köchin. Hast du auch schon Arbeit?', es: 'Sí, soy cocinera. ¿Tú también tienes ya trabajo?' },
        { speaker: 'Tom', de: 'Nein, noch nicht. Ich bin erst seit einer Woche hier.', es: 'No, todavía no. Solo llevo una semana aquí.' }
      ]
    },
    checks: {
      0: {
        question: '¿Cómo se dice «tengo 30 años»?',
        options: ['Ich bin dreißig Jahre alt.', 'Ich habe dreißig Jahre.', 'Ich habe dreißig Jahre alt.'],
        answer: 'Ich bin dreißig Jahre alt.',
        explanation: 'La edad va con sein, como en inglés: I am thirty years old.'
      },
      1: {
        question: '¿Dónde va el verbo en una pregunta de sí o no?',
        options: ['Al principio', 'En segunda posición', 'Al final'],
        answer: 'Al principio',
        explanation: 'Wohnst du hier? El verbo abre la frase. Con palabra interrogativa va segundo: Wo wohnst du?'
      }
    },
    sections: [
      {
        title: '3. Verbos regulares con un pequeño cambio',
        summary:
          'Si la raíz termina en -t o -d (arbeiten, finden) se añade una -e- para poder pronunciarlo. Si termina en -s, -ß o -z (heißen, reisen), con «du» solo se añade -t.',
        table: {
          title: 'wohnen, arbeiten y heißen',
          headers: ['Pronombre', 'wohnen', 'arbeiten', 'heißen'],
          rows: [
            ['ich', 'wohne', 'arbeite', 'heiße'],
            ['du', 'wohnst', 'arbeitest', 'heißt'],
            ['er / sie / es', 'wohnt', 'arbeitet', 'heißt'],
            ['wir / sie / Sie', 'wohnen', 'arbeiten', 'heißen'],
            ['ihr', 'wohnt', 'arbeitet', 'heißt']
          ]
        },
        examples: [
          { de: 'Arbeitest du am Samstag?', es: '¿Trabajas el sábado?' },
          { de: 'Meine Schwester heißt Clara.', es: 'Mi hermana se llama Clara.' }
        ],
        check: {
          question: 'Elige la forma correcta: Er ___ bei einer Bank.',
          options: ['arbeitet', 'arbeitt', 'arbeiten'],
          answer: 'arbeitet',
          explanation: 'La raíz arbeit- acaba en -t, por eso se mete una -e-: arbeitet.'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe cuatro preguntas para conocer a un compañero de curso: nombre, origen, ciudad y trabajo.',
      model: 'Wie heißt du? Woher kommst du? Wo wohnst du? Was machst du beruflich?'
    }
  },
  'a1-u2': {
    dialogue: {
      scene: 'Dos compañeros de trabajo hablan un viernes.',
      lines: [
        { speaker: 'Lea', de: 'Kommst du heute Abend mit ins Kino?', es: '¿Te vienes esta noche al cine?' },
        { speaker: 'Jan', de: 'Heute habe ich leider keine Zeit.', es: 'Hoy no tengo tiempo, lo siento.' },
        { speaker: 'Lea', de: 'Schade! Warum nicht?', es: '¡Qué pena! ¿Por qué no?' },
        { speaker: 'Jan', de: 'Weil ich Deutsch lerne. Am Montag habe ich einen Test.', es: 'Porque estudio alemán. El lunes tengo un examen.' },
        { speaker: 'Lea', de: 'Und morgen? Morgen arbeite ich nicht.', es: '¿Y mañana? Mañana no trabajo.' },
        { speaker: 'Jan', de: 'Morgen passt mir gut!', es: '¡Mañana me viene bien!' }
      ]
    },
    checks: {
      0: {
        question: 'Elige la frase correcta.',
        options: ['Heute lerne ich Deutsch.', 'Heute ich lerne Deutsch.', 'Heute ich Deutsch lerne.'],
        answer: 'Heute lerne ich Deutsch.',
        explanation: '«Heute» ocupa la posición 1, así que el verbo va justo después y el sujeto pasa detrás.'
      },
      1: {
        question: 'Ich habe ___ Auto.',
        options: ['kein', 'nicht', 'keine'],
        answer: 'kein',
        explanation: 'En positivo sería «ein Auto». Lo que lleva ein se niega con kein.'
      }
    },
    sections: [
      {
        title: '3. ¿En qué sitio va «nicht»?',
        summary:
          'Si niegas toda la frase, «nicht» va lo más al final posible. Pero se queda delante de un adjetivo, de un lugar y de la segunda parte del verbo.',
        table: {
          title: 'El sitio de nicht',
          headers: ['Situación', 'Ejemplo'],
          rows: [
            ['Niega el verbo', 'Ich arbeite heute nicht.'],
            ['Delante de un adjetivo', 'Der Kurs ist nicht teuer.'],
            ['Delante de un lugar', 'Wir wohnen nicht in Bern.'],
            ['Delante de un infinitivo', 'Ich kann heute nicht kommen.']
          ]
        },
        examples: [
          { de: 'Ich verstehe das Wort nicht.', es: 'No entiendo la palabra.' },
          { de: 'Das Essen ist nicht gut.', es: 'La comida no está buena.' }
        ],
        check: {
          question: '¿Cuál es correcta?',
          options: ['Ich kenne den Mann nicht.', 'Ich nicht kenne den Mann.', 'Ich kenne nicht.'],
          answer: 'Ich kenne den Mann nicht.',
          explanation: 'En español «no» va delante del verbo. En alemán, nunca: aquí va al final.'
        }
      },
      {
        title: '4. Decir por qué: weil',
        summary:
          'weil es «porque» y rompe la regla del segundo lugar: manda el verbo conjugado al final de su frase. Delante de weil siempre va una coma.',
        table: {
          title: 'De dos frases a una',
          headers: ['Dos frases', 'Con weil'],
          rows: [
            ['Ich bleibe zu Hause. Ich bin müde.', 'Ich bleibe zu Hause, weil ich müde bin.'],
            ['Er lernt Deutsch. Er arbeitet in Bern.', 'Er lernt Deutsch, weil er in Bern arbeitet.'],
            ['Ich komme nicht. Ich habe keine Zeit.', 'Ich komme nicht, weil ich keine Zeit habe.']
          ]
        },
        bullets: [
          'Después de weil va el sujeto, luego todo lo demás y al final el verbo.',
          'Para contestar a Warum? (¿por qué?) puedes usar solo la segunda parte: Weil ich müde bin.'
        ],
        examples: [
          { de: 'Sie lernt Deutsch, weil sie in Basel wohnt.', es: 'Aprende alemán porque vive en Basilea.' },
          { de: 'Warum kommst du nicht? — Weil ich arbeite.', es: '¿Por qué no vienes? — Porque trabajo.' }
        ],
        check: {
          question: 'Ich trinke Wasser, weil ich ___.',
          options: ['Durst habe', 'habe Durst', 'Durst'],
          answer: 'Durst habe',
          explanation: 'Con weil, el verbo conjugado cierra la frase: … Durst habe.'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe tres frases: una que empiece por «Heute», una con «kein» y una con «weil».',
      model: 'Heute arbeite ich bis fünf Uhr. Ich habe kein Auto. Ich lerne Deutsch, weil ich in Bern arbeiten möchte.'
    }
  },
  'a1-u3': {
    dialogue: {
      scene: 'En casa, mirando una foto de familia.',
      lines: [
        { speaker: 'Sara', de: 'Wer ist das? Ist das dein Bruder?', es: '¿Quién es? ¿Es tu hermano?' },
        { speaker: 'Luis', de: 'Ja, das ist mein Bruder. Er lebt in der Schweiz.', es: 'Sí, es mi hermano. Vive en Suiza.' },
        { speaker: 'Sara', de: 'Und die Frau? Ist das seine Frau?', es: '¿Y la mujer? ¿Es su mujer?' },
        { speaker: 'Luis', de: 'Genau. Sie kommt aus der Türkei und spricht vier Sprachen.', es: 'Exacto. Es de Turquía y habla cuatro idiomas.' },
        { speaker: 'Sara', de: 'Toll! Fährst du oft in die Schweiz?', es: '¡Qué bien! ¿Vas mucho a Suiza?' },
        { speaker: 'Luis', de: 'Ja, jeden Sommer. Ihre Kinder sind noch klein.', es: 'Sí, todos los veranos. Sus hijos aún son pequeños.' }
      ]
    },
    checks: {
      0: {
        question: '¿Cuál está bien escrita?',
        options: ['Meine Wohnung ist neu.', 'Meine wohnung ist neu.', 'Meine Wohnung ist Neu.'],
        answer: 'Meine Wohnung ist neu.',
        explanation: 'Todos los sustantivos van con mayúscula, y los adjetivos no.'
      },
      1: {
        question: 'Meine Mutter und ___ Bruder wohnen hier. (el hermano de ella)',
        options: ['ihr', 'sein', 'ihre'],
        answer: 'ihr',
        explanation: 'En español «su» vale para todos. En alemán, como en inglés: sein es his, ihr es her. Con Bruder no lleva -e.'
      },
      2: {
        question: 'Ich fahre im Sommer ___.',
        options: ['in die Schweiz', 'nach Schweiz', 'in der Schweiz'],
        answer: 'in die Schweiz',
        explanation: 'Schweiz lleva artículo. Si vas hacia allí, «in die Schweiz»; si ya estás, «in der Schweiz».'
      }
    },
    sections: [
      {
        title: '4. Pistas para acertar el artículo y el plural',
        summary: 'El género hay que aprenderlo con cada palabra, pero algunas terminaciones lo dicen casi siempre.',
        table: {
          title: 'Terminación, artículo y plural',
          headers: ['Terminación', 'Artículo', 'Plural', 'Ejemplo'],
          rows: [
            ['-ung, -heit, -keit, -schaft, -tion', 'die', '-en', 'die Wohnung, die Wohnungen'],
            ['-e (muchas)', 'die', '-n', 'die Tasche, die Taschen'],
            ['-er (personas)', 'der', 'igual', 'der Lehrer, die Lehrer'],
            ['-in (mujeres)', 'die', '-nen', 'die Lehrerin, die Lehrerinnen'],
            ['-chen', 'das', 'igual', 'das Mädchen, die Mädchen'],
            ['Palabras de fuera en -o, -a', 'a menudo das', '-s', 'das Auto, die Autos']
          ]
        },
        examples: [
          { de: 'Die Wohnungen in Zürich sind teuer.', es: 'Los pisos en Zúrich son caros.' },
          { de: 'Die Lehrerinnen sprechen drei Sprachen.', es: 'Las profesoras hablan tres idiomas.' }
        ],
        check: {
          question: '¿Qué artículo lleva «Einladung»?',
          options: ['die', 'der', 'das'],
          answer: 'die',
          explanation: 'Todo lo que termina en -ung es femenino: die Einladung, die Rechnung, die Prüfung.'
        }
      },
      {
        title: '5. Mi, tu, su: los posesivos',
        summary:
          'Primero miras de quién es y eliges la palabra. Después miras lo que va detrás: con masculino y neutro no se añade nada, y con femenino y plural se añade -e.',
        table: {
          title: 'Los posesivos como sujeto',
          headers: ['De quién', 'der Bruder / das Kind', 'die Schwester / die Kinder'],
          rows: [
            ['ich', 'mein', 'meine'],
            ['du', 'dein', 'deine'],
            ['er', 'sein', 'seine'],
            ['sie (ella)', 'ihr', 'ihre'],
            ['wir', 'unser', 'unsere'],
            ['ihr (vosotros)', 'euer', 'eure'],
            ['sie (ellos)', 'ihr', 'ihre'],
            ['Sie (usted)', 'Ihr', 'Ihre']
          ]
        },
        bullets: [
          'sein y ihr dependen del dueño, no de la cosa: seine Schwester es la hermana de él, e ihre Schwester, la de ella.',
          'La -e depende de lo que va detrás: ihr Bruder, ihre Schwester.',
          'euer pierde una e al añadir la terminación: eure Kinder.'
        ],
        examples: [
          { de: 'Das ist Anna. Ihr Mann heißt Paul.', es: 'Esta es Anna. Su marido se llama Paul.', highlight: 'De ella + der Mann: ihr' },
          { de: 'Das ist Paul. Seine Frau heißt Anna.', es: 'Este es Paul. Su mujer se llama Anna.', highlight: 'De él + die Frau: seine' },
          { de: 'Unser Sohn und unsere Tochter lernen Deutsch.', es: 'Nuestro hijo y nuestra hija aprenden alemán.' },
          { de: 'Ist das Ihr Schlüssel, Herr Keller?', es: '¿Es esta su llave, señor Keller?', highlight: 'De usted: Ihr, con mayúscula' }
        ],
        check: {
          question: 'Tom und ___ Kinder wohnen in Genf. (los hijos de él)',
          options: ['sein', 'seine', 'ihre'],
          answer: 'seine',
          explanation: 'De él es sein, y Kinder es plural: seine Kinder.'
        }
      }
    ],
    writingTask: {
      prompt: 'Presenta a dos personas de tu familia: quiénes son, dónde viven y qué idiomas hablan.',
      model: 'Das ist meine Schwester. Sie lebt in Spanien und spricht Englisch. Ihr Mann kommt aus Italien.'
    }
  },
  'a1-u4': {
    dialogue: {
      scene: 'Por teléfono, para quedar.',
      lines: [
        { speaker: 'Nina', de: 'Wann kannst du morgen? Ich stehe um sieben auf.', es: '¿Cuándo puedes mañana? Yo me levanto a las siete.' },
        { speaker: 'Paul', de: 'Am Vormittag muss ich arbeiten. Wollen wir um halb zwei essen?', es: 'Por la mañana tengo que trabajar. ¿Comemos a la una y media?' },
        { speaker: 'Nina', de: 'Ja, gern. Darf ich meinen Hund mitbringen?', es: 'Sí, vale. ¿Puedo llevar a mi perro?' },
        { speaker: 'Paul', de: 'Ins Restaurant dürfen Hunde leider nicht rein.', es: 'En el restaurante no pueden entrar perros, por desgracia.' },
        { speaker: 'Nina', de: 'Kein Problem. Soll ich einen Tisch reservieren?', es: 'No pasa nada. ¿Reservo una mesa?' },
        { speaker: 'Paul', de: 'Das wäre nett. Ich rufe dich morgen früh noch einmal an.', es: 'Sería un detalle. Te vuelvo a llamar mañana por la mañana.' }
      ]
    },
    checks: {
      0: {
        question: 'Wir treffen uns um halb sechs. ¿A qué hora?',
        options: ['17:30', '18:30', '6:15'],
        answer: '17:30',
        explanation: '«halb sechs» es media hora antes de las seis. Ojo: en inglés half six es 6:30, justo al revés.'
      },
      1: {
        question: 'Der Zug ___ um neun Uhr ___. (abfahren)',
        options: ['fährt … ab', 'abfährt … –', 'fahrt … ab'],
        answer: 'fährt … ab',
        explanation: 'El prefijo se separa y va al final. Además fahren cambia la vocal: fährt.'
      }
    },
    sections: [
      {
        title: '3. dürfen y sollen: permiso y encargo',
        summary:
          '«dürfen» es tener permiso, y con «nicht» es estar prohibido. «sollen» es lo que otra persona te ha dicho que hagas, o una pregunta para ofrecerte: Soll ich …?',
        table: {
          title: 'Presente de dürfen y sollen',
          headers: ['Pronombre', 'dürfen', 'sollen'],
          rows: [
            ['ich / er / sie', 'darf', 'soll'],
            ['du', 'darfst', 'sollst'],
            ['wir / sie / Sie', 'dürfen', 'sollen'],
            ['ihr', 'dürft', 'sollt']
          ]
        },
        examples: [
          { de: 'Hier darf man nicht rauchen.', es: 'Aquí no se puede fumar.' },
          { de: 'Der Arzt sagt, ich soll viel trinken.', es: 'El médico dice que beba mucho.' },
          { de: 'Soll ich das Fenster öffnen?', es: '¿Abro la ventana?' }
        ],
        check: {
          question: '¿Puedo entrar? (pides permiso)',
          options: ['Darf ich reinkommen?', 'Soll ich reinkommen?', 'Muss ich reinkommen?'],
          answer: 'Darf ich reinkommen?',
          explanation: 'Permiso es dürfen, como may en inglés. «Muss ich …?» sería «¿tengo que entrar?».'
        }
      }
    ],
    writingTask: {
      prompt: 'Cuenta tu día en cuatro frases. Usa dos horas, un verbo separable y un verbo modal.',
      model: 'Ich stehe um halb sieben auf. Um acht Uhr fange ich an zu arbeiten. Am Abend muss ich einkaufen. Um elf gehe ich ins Bett.'
    }
  },
  'a1-u5': {
    dialogue: {
      scene: 'En el mercado.',
      lines: [
        { speaker: 'Verkäufer', de: 'Guten Morgen! Was möchten Sie?', es: '¡Buenos días! ¿Qué desea?' },
        { speaker: 'Kundin', de: 'Ich hätte gern ein Kilo Äpfel und einen Salat.', es: 'Quería un kilo de manzanas y una lechuga.' },
        { speaker: 'Verkäufer', de: 'Gern. Möchten Sie auch den Käse hier probieren?', es: 'Claro. ¿Quiere probar también este queso?' },
        { speaker: 'Kundin', de: 'Oh ja! Mmh, der schmeckt mir sehr gut. Ich nehme ihn.', es: '¡Sí! Mmm, está muy bueno. Me lo llevo.' },
        { speaker: 'Verkäufer', de: 'Sonst noch etwas?', es: '¿Algo más?' },
        { speaker: 'Kundin', de: 'Nein, danke. Was macht das zusammen?', es: 'No, gracias. ¿Cuánto es todo?' },
        { speaker: 'Verkäufer', de: 'Zwölf Franken achtzig, bitte.', es: 'Doce francos con ochenta, por favor.' }
      ]
    },
    checks: {
      0: {
        question: 'Ich kaufe ___ Mantel. (der Mantel)',
        options: ['einen', 'ein', 'eine'],
        answer: 'einen',
        explanation: 'Mantel es masculino y es lo que compras, el objeto directo: ein pasa a einen.'
      },
      1: {
        question: '¿Cómo se dice «me gusta cocinar»?',
        options: ['Ich koche gern.', 'Ich gern kochen.', 'Mir schmeckt kochen.'],
        answer: 'Ich koche gern.',
        explanation: 'Conjuga la actividad y añade gern. «schmecken» es solo para sabores.'
      }
    },
    sections: [
      {
        title: '3. Lo, la, me, te: los pronombres en acusativo',
        summary:
          'Los pronombres también cambian. Es lo mismo que en inglés entre «he» y «him». Y después de für, ohne, durch, gegen y um siempre va acusativo.',
        table: {
          title: 'Nominativo y acusativo',
          headers: ['Sujeto', 'Objeto', 'Español'],
          rows: [
            ['ich', 'mich', 'me / mí'],
            ['du', 'dich', 'te / ti'],
            ['er', 'ihn', 'lo (él, o una cosa masculina)'],
            ['sie', 'sie', 'la'],
            ['es', 'es', 'lo (neutro)'],
            ['wir', 'uns', 'nos'],
            ['ihr', 'euch', 'os'],
            ['sie / Sie', 'sie / Sie', 'los, las / a usted']
          ]
        },
        examples: [
          { de: 'Der Mantel ist schön. Ich nehme ihn.', es: 'El abrigo es bonito. Me lo llevo.' },
          { de: 'Das Geschenk ist für dich.', es: 'El regalo es para ti.' },
          { de: 'Ich trinke den Kaffee ohne Zucker.', es: 'Tomo el café sin azúcar.' }
        ],
        check: {
          question: 'Wo ist der Schlüssel? Ich finde ___ nicht.',
          options: ['ihn', 'es', 'er'],
          answer: 'ihn',
          explanation: 'Schlüssel es masculino, así que «lo» es ihn. En inglés sería it, pero en alemán manda el género de la palabra.'
        }
      }
    ],
    writingTask: {
      prompt: 'Haz tu lista de la compra en frases: tres cosas que necesitas y una que no. Añade qué te gusta comer.',
      model: 'Ich brauche einen Salat, eine Flasche Milch und ein Brot. Ich brauche keinen Käse. Ich esse gern Fisch.'
    }
  },
  'a1-u6': {
    dialogue: {
      scene: 'En la calle, alguien pregunta por una farmacia.',
      lines: [
        { speaker: 'Touristin', de: 'Entschuldigung, gibt es hier eine Apotheke?', es: 'Perdone, ¿hay una farmacia por aquí?' },
        { speaker: 'Passant', de: 'Ja, neben dem Bahnhof. Gehen Sie geradeaus und dann links.', es: 'Sí, al lado de la estación. Siga recto y luego a la izquierda.' },
        { speaker: 'Touristin', de: 'Ist das weit?', es: '¿Está lejos?' },
        { speaker: 'Passant', de: 'Zu Fuß zehn Minuten. Oder nehmen Sie den Bus, Linie 4.', es: 'A pie, diez minutos. O coja el autobús, línea 4.' },
        { speaker: 'Touristin', de: 'Und wo muss ich aussteigen?', es: '¿Y dónde tengo que bajar?' },
        { speaker: 'Passant', de: 'An der zweiten Haltestelle. Schönen Tag noch!', es: 'En la segunda parada. ¡Que tenga un buen día!' }
      ]
    },
    checks: {
      0: {
        question: 'Hier gibt es ___ Supermarkt.',
        options: ['einen', 'ein', 'einem'],
        answer: 'einen',
        explanation: 'es gibt va siempre con acusativo, y Supermarkt es masculino.'
      },
      1: {
        question: 'Wir fahren mit ___ Zug.',
        options: ['dem', 'der', 'den'],
        answer: 'dem',
        explanation: 'mit lleva dativo: der Zug pasa a «mit dem Zug», die Bahn a «mit der Bahn».'
      }
    },
    sections: [
      {
        title: '3. Preguntar y explicar un camino',
        summary:
          'Para preguntar basta con «Wo ist …?» o «Wie komme ich zu …?». Con «zu» va dativo: zum Bahnhof (masculino y neutro), zur Post (femenino).',
        bullets: [
          'Wo? pregunta dónde está algo (Wo ist die Post?). Wohin? pregunta adónde vas (Wohin gehen Sie?).',
          'gegenüber también lleva dativo: gegenüber dem Bahnhof, gegenüber der Post.'
        ],
        table: {
          title: 'Palabras para orientarte',
          headers: ['Alemán', 'Español'],
          rows: [
            ['geradeaus', 'todo recto'],
            ['links / rechts', 'a la izquierda / a la derecha'],
            ['die erste Straße links', 'la primera calle a la izquierda'],
            ['an der Ampel', 'en el semáforo'],
            ['neben / gegenüber', 'al lado de / enfrente de'],
            ['bis zur Kreuzung', 'hasta el cruce']
          ]
        },
        examples: [
          { de: 'Wie komme ich zum Bahnhof?', es: '¿Cómo llego a la estación?' },
          { de: 'Gehen Sie an der Ampel rechts.', es: 'En el semáforo, gire a la derecha.' },
          { de: 'Die Apotheke ist gegenüber der Post.', es: 'La farmacia está enfrente de Correos.' }
        ],
        check: {
          question: 'Wie komme ich ___ Post? (die Post)',
          options: ['zur', 'zum', 'zu die'],
          answer: 'zur',
          explanation: 'zu + der se contrae en zur. Con masculino y neutro es zum.'
        }
      }
    ],
    writingTask: {
      prompt: 'Explica a un turista cómo ir desde tu casa hasta la parada o la estación más cercana. Usa «Sie».',
      model: 'Gehen Sie geradeaus bis zur Ampel. Dann gehen Sie links. Der Bahnhof ist neben der Post.'
    }
  },
  'a1-u7': {
    dialogue: {
      scene: 'Lunes por la mañana, en la oficina.',
      lines: [
        { speaker: 'Eva', de: 'Na, wie war dein Wochenende? Was hast du gemacht?', es: '¿Qué tal el fin de semana? ¿Qué hiciste?' },
        { speaker: 'Tim', de: 'Am Samstag bin ich nach Luzern gefahren. Und du?', es: 'El sábado fui a Lucerna. ¿Y tú?' },
        { speaker: 'Eva', de: 'Ich habe lange geschlafen und meine Mutter angerufen.', es: 'Dormí mucho y llamé a mi madre.' },
        { speaker: 'Tim', de: 'Hast du Lust, am Freitag essen zu gehen?', es: '¿Te apetece salir a cenar el viernes?' },
        { speaker: 'Eva', de: 'Ich kann leider nicht, weil ich am Samstag früh aufstehen muss.', es: 'No puedo, porque el sábado tengo que madrugar.' },
        { speaker: 'Tim', de: 'Dann vielleicht nächste Woche!', es: '¡Entonces quizá la semana que viene!' }
      ]
    },
    checks: {
      0: {
        question: 'Ich bleibe zu Hause, weil ich ___.',
        options: ['lernen muss', 'muss lernen', 'zu lernen muss'],
        answer: 'lernen muss',
        explanation: 'Con weil el verbo conjugado cierra la frase. Aquí es el modal: … lernen muss.'
      },
      1: {
        question: 'Wir ___ gestern ins Kino gegangen.',
        options: ['sind', 'haben', 'werden'],
        answer: 'sind',
        explanation: 'Ir es moverse de un sitio a otro, así que el auxiliar es sein. Es distinto del inglés have gone.'
      }
    },
    sections: [
      {
        title: '3. Participios irregulares que necesitas ya',
        summary:
          'Los irregulares acaban en -en y a menudo cambian la vocal. No hay regla fiable: apréndelos con su auxiliar, como un bloque.',
        table: {
          title: 'Los más usados',
          headers: ['Infinitivo', 'Perfekt', 'Español'],
          rows: [
            ['essen', 'hat gegessen', 'comer'],
            ['trinken', 'hat getrunken', 'beber'],
            ['schlafen', 'hat geschlafen', 'dormir'],
            ['lesen', 'hat gelesen', 'leer'],
            ['sehen', 'hat gesehen', 'ver'],
            ['schreiben', 'hat geschrieben', 'escribir'],
            ['treffen', 'hat getroffen', 'quedar con, encontrar'],
            ['gehen', 'ist gegangen', 'ir a pie'],
            ['kommen', 'ist gekommen', 'venir'],
            ['aufstehen', 'ist aufgestanden', 'levantarse']
          ]
        },
        examples: [
          { de: 'Ich habe gestern Freunde getroffen.', es: 'Ayer quedé con amigos.' },
          { de: 'Sie ist heute spät aufgestanden.', es: 'Hoy se ha levantado tarde.' }
        ],
        check: {
          question: 'Ich habe das Buch schon ___.',
          options: ['gelesen', 'gelest', 'geliest'],
          answer: 'gelesen',
          explanation: 'lesen es irregular: gelesen, con -en. El cambio a ie solo pasa en presente (du liest).'
        }
      }
    ],
    writingTask: {
      prompt: 'Cuenta tu último fin de semana en tres frases. Usa al menos un verbo con «sein».',
      model: 'Am Samstag habe ich lange geschlafen. Danach bin ich mit Freunden an den See gefahren. Wir haben dort gegessen.'
    }
  }
};
