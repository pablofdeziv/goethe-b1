import type { UnitExtra } from './unitExtras';

/** Diálogos, apartados añadidos y preguntas rápidas de las unidades de A2. */
export const EXTRAS_A2: Record<string, UnitExtra> = {
  'a2-u8': {
    dialogue: {
      scene: 'Una amiga pregunta por el primer día en el trabajo nuevo.',
      lines: [
        { speaker: 'Rita', de: 'Und, wie war dein erster Tag?', es: '¿Y qué tal tu primer día?' },
        { speaker: 'Marc', de: 'Anstrengend! Zuerst hatten wir eine lange Besprechung.', es: '¡Agotador! Primero tuvimos una reunión larga.' },
        { speaker: 'Rita', de: 'Und danach?', es: '¿Y después?' },
        { speaker: 'Marc', de: 'Danach habe ich mit Kunden telefoniert und viele Namen vergessen.', es: 'Después hablé por teléfono con clientes y olvidé muchos nombres.' },
        { speaker: 'Rita', de: 'Das ist normal. Waren die Kollegen nett?', es: 'Es normal. ¿Fueron simpáticos los compañeros?' },
        { speaker: 'Marc', de: 'Ja, sehr. Am Ende haben sie mir alles noch einmal erklärt.', es: 'Sí, mucho. Al final me lo explicaron todo otra vez.' }
      ]
    },
    checks: {
      0: {
        question: 'Ich habe gestern mit meiner Chefin ___.',
        options: ['telefoniert', 'getelefoniert', 'telefonieren'],
        answer: 'telefoniert',
        explanation: 'Los verbos en -ieren nunca llevan ge-.'
      },
      1: {
        question: 'Zuerst ___ gefrühstückt.',
        options: ['habe ich', 'ich habe', 'ich'],
        answer: 'habe ich',
        explanation: '«Zuerst» ocupa la posición 1, así que el verbo va antes del sujeto.'
      }
    },
    sections: [
      {
        title: '3. ¿Con ge- o sin ge-? Las cuatro formas del participio',
        summary: 'Mira cómo empieza y cómo termina el infinitivo, y sabrás dónde va el ge-.',
        bullets: [
          'bringen y sus separables son irregulares: gebracht, mitgebracht.',
          'Los separables irregulares siguen el mismo patrón: anrufen, angerufen; aufstehen, aufgestanden.'
        ],
        table: {
          title: 'Dónde va el ge-',
          headers: ['Tipo de verbo', 'Infinitivo', 'Participio'],
          rows: [
            ['Normal', 'machen', 'gemacht'],
            ['Separable (an-, auf-, ein-, mit-…)', 'einkaufen', 'eingekauft'],
            ['Inseparable (be-, er-, ver-, ent-…)', 'erklären', 'erklärt'],
            ['Terminado en -ieren', 'reparieren', 'repariert']
          ]
        },
        examples: [
          { de: 'Ich habe die Rechnung schon bezahlt.', es: 'Ya he pagado la factura.' },
          { de: 'Er hat das Fenster aufgemacht.', es: 'Ha abierto la ventana.' },
          { de: 'Sie hat einen Kuchen mitgebracht.', es: 'Ha traído un pastel.', highlight: 'mit + ge + bracht' }
        ],
        check: {
          question: '¿Cuál es el participio de «besuchen»?',
          options: ['besucht', 'gebesucht', 'besuchen'],
          answer: 'besucht',
          explanation: 'be- es inseparable: no admite ge-. Lo mismo pasa con verkauft, erzählt y entschieden.'
        }
      }
    ],
    writingTask: {
      prompt: 'Cuenta qué hiciste ayer con zuerst, dann y am Ende. Usa «war» o «hatte» una vez.',
      model: 'Zuerst habe ich gearbeitet. Dann bin ich nach Hause gefahren und habe gekocht. Am Ende war ich sehr müde.'
    }
  },
  'a2-u9': {
    dialogue: {
      scene: 'Mudanza. Dos amigos colocan las cosas en el piso nuevo.',
      lines: [
        { speaker: 'Ben', de: 'Wohin soll ich die Lampe stellen?', es: '¿Dónde pongo la lámpara?' },
        { speaker: 'Ida', de: 'Stell sie bitte neben das Sofa.', es: 'Ponla al lado del sofá, por favor.' },
        { speaker: 'Ben', de: 'Und wo sind deine Bücher?', es: '¿Y dónde están tus libros?' },
        { speaker: 'Ida', de: 'Die liegen noch auf dem Boden, neben der Tür.', es: 'Aún están en el suelo, al lado de la puerta.' },
        { speaker: 'Ben', de: 'Wem gehört die Gitarre?', es: '¿De quién es la guitarra?' },
        { speaker: 'Ida', de: 'Meiner Schwester. Ich bringe sie ihr morgen.', es: 'De mi hermana. Se la llevo mañana.' },
        { speaker: 'Ben', de: 'Soll ich dir mit dem Regal helfen?', es: '¿Te ayudo con la estantería?' },
        { speaker: 'Ida', de: 'Ja, gern! Wir hängen es an die Wand.', es: '¡Sí, por favor! La colgamos en la pared.' }
      ]
    },
    checks: {
      0: {
        question: 'Ich kaufe dem Kind ein Eis. ¿Quién está en dativo?',
        options: ['Ich', 'dem Kind', 'ein Eis'],
        answer: 'dem Kind',
        explanation: 'El niño recibe el helado. Lo que compras, ein Eis, va en acusativo.'
      },
      1: {
        question: 'Ich schreibe ___ Lehrerin eine Nachricht. (die Lehrerin)',
        options: ['die', 'dem', 'der'],
        answer: 'der',
        explanation: 'La profesora recibe el mensaje: dativo. En femenino, die pasa a der.'
      },
      2: {
        question: 'Ich helfe ___ Freunden beim Umzug. (mis amigos)',
        options: ['meine', 'meinen', 'meiner'],
        answer: 'meinen',
        explanation: 'helfen pide dativo. En plural el posesivo acaba en -en y el sustantivo en -n: meinen Freunden.'
      },
      3: {
        question: 'Lukas hat Geburtstag. Ich schenke ___ ein Buch.',
        options: ['ihn', 'ihr', 'ihm'],
        answer: 'ihm',
        explanation: 'A él, en dativo: ihm. ihn es acusativo, e ihr sería «a ella».'
      },
      4: {
        question: 'Die Schuhe ___ mir sehr.',
        options: ['gefallen', 'gefalle', 'gefällt'],
        answer: 'gefallen',
        explanation: 'Como en «me gustan los zapatos»: el sujeto son los zapatos, así que el verbo va en plural.'
      },
      5: {
        question: 'Ich gehe heute ___ Post. (die Post)',
        options: ['zum', 'zur', 'zu die'],
        answer: 'zur',
        explanation: 'zu pide dativo: die Post pasa a der Post, y zu + der = zur.'
      },
      6: {
        question: 'Das Bild hängt an ___ Wand. (die Wand)',
        options: ['der', 'die', 'den'],
        answer: 'der',
        explanation: 'El cuadro ya está ahí, no se mueve: Wo? pide dativo, y die pasa a der.'
      }
    },
    sections: [
      {
        title: '8. Poner y estar: las parejas de verbos',
        summary:
          'El español usa «poner» y «estar» para todo. El alemán mira si el objeto queda de pie, tumbado o colgado. Los verbos de poner son regulares y van con acusativo; los de estar son irregulares y van con dativo.',
        table: {
          title: 'Wohin? y Wo?',
          headers: ['Posición', 'Poner (Wohin? + Akk)', 'Estar (Wo? + Dat)'],
          rows: [
            ['De pie', 'stellen, hat gestellt', 'stehen, hat gestanden'],
            ['Tumbado', 'legen, hat gelegt', 'liegen, hat gelegen'],
            ['Colgado', 'hängen, hat gehängt', 'hängen, hat gehangen'],
            ['Sentado', 'setzen, hat gesetzt', 'sitzen, hat gesessen']
          ]
        },
        bullets: [
          'De pie van también las cosas con base o patas: botellas, platos, muebles, coches. Tumbado: papeles, ropa, el móvil.',
          'En Suiza y el sur de Alemania se dice ist gestanden, ist gelegen e ist gesessen.'
        ],
        examples: [
          { de: 'Ich stelle die Flasche auf den Tisch.', es: 'Pongo la botella en la mesa.' },
          { de: 'Die Flasche steht auf dem Tisch.', es: 'La botella está en la mesa.' },
          { de: 'Ich lege den Pass ins Regal. Jetzt liegt er im Regal.', es: 'Pongo el pasaporte en la estantería. Ahora está en la estantería.' },
          { de: 'Sie hängt die Jacke an die Tür. Jetzt hängt die Jacke an der Tür.', es: 'Cuelga la chaqueta en la puerta. Ahora la chaqueta está colgada en la puerta.' },
          { de: 'Er setzt das Kind auf den Stuhl. Jetzt sitzt es auf dem Stuhl.', es: 'Sienta al niño en la silla. Ahora está sentado en la silla.' }
        ],
        check: {
          question: 'Ich ___ das Buch auf den Tisch.',
          options: ['liege', 'stehe', 'lege'],
          answer: 'lege',
          explanation: 'Haces algo con el libro y queda tumbado: legen, y después acusativo (auf den Tisch).'
        }
      }
    ],
    writingTask: {
      prompt:
        'Describe tu habitación en tres frases, con stehen, liegen o hängen. Después escribe dos frases sobre tu familia o tus amigos con helfen, schenken o gehören y un posesivo.',
      model:
        'Der Schreibtisch steht am Fenster. Auf dem Tisch liegen meine Bücher. Über dem Bett hängt ein Bild. Das Bild gehört meiner Schwester. Ich helfe meinen Freunden oft beim Umzug.'
    }
  },
  'a2-u10': {
    dialogue: {
      scene: 'En la cafetería. Una compañera habla de su búsqueda de trabajo.',
      lines: [
        { speaker: 'Olga', de: 'Ich habe mich gestern um eine neue Stelle beworben.', es: 'Ayer solicité un puesto nuevo.' },
        { speaker: 'Finn', de: 'Schon wieder? Bist du nicht zufrieden?', es: '¿Otra vez? ¿No estás contenta?' },
        { speaker: 'Olga', de: 'Doch, aber ich möchte näher bei meiner Familie arbeiten.', es: 'Sí, pero quiero trabajar más cerca de mi familia.' },
        { speaker: 'Finn', de: 'Als ich so alt war wie du, wollte ich nur weit weg!', es: 'Cuando yo tenía tu edad, ¡solo quería irme lejos!' },
        { speaker: 'Olga', de: 'Wenn ich die Stelle bekomme, lade ich dich zum Essen ein.', es: 'Si me dan el puesto, te invito a comer.' },
        { speaker: 'Finn', de: 'Ich glaube, dass du gute Chancen hast.', es: 'Creo que tienes buenas posibilidades.' }
      ]
    },
    checks: {
      0: {
        question: 'Es regnet, ___ bleiben wir zu Hause.',
        options: ['deshalb', 'denn', 'weil'],
        answer: 'deshalb',
        explanation: 'Detrás viene el verbo y luego el sujeto: eso solo lo hace deshalb. Con denn sería «denn wir bleiben» y con weil el verbo iría al final.'
      },
      1: {
        question: 'Ich warte ___ den Bus.',
        options: ['auf', 'für', 'an'],
        answer: 'auf',
        explanation: 'warten auf + acusativo. No copies el inglés wait for.'
      }
    },
    sections: [
      {
        title: '3. «Cuando»: als o wenn',
        summary:
          'El español dice «cuando» para todo. En alemán, als es para algo que pasó una sola vez en el pasado, o una época. Para lo demás se usa wenn: presente, futuro y lo que se repetía. Los dos mandan el verbo al final.',
        table: {
          title: 'als o wenn',
          headers: ['Situación', 'Conector', 'Ejemplo'],
          rows: [
            ['Una vez en el pasado', 'als', 'Als ich ankam, war niemand da.'],
            ['Una época pasada', 'als', 'Als ich klein war, hatten wir einen Hund.'],
            ['Se repetía en el pasado', '(immer) wenn', 'Immer wenn es regnete, blieben wir zu Hause.'],
            ['Presente o futuro', 'wenn', 'Wenn ich Zeit habe, rufe ich dich an.'],
            ['Condición: «si»', 'wenn', 'Wenn es regnet, nehme ich den Bus.']
          ]
        },
        examples: [
          { de: 'Als ich achtzehn war, habe ich den Führerschein gemacht.', es: 'Cuando tenía dieciocho años, me saqué el carné.' },
          { de: 'Wenn ich müde bin, trinke ich einen Kaffee.', es: 'Cuando estoy cansado, me tomo un café.' }
        ],
        check: {
          question: '___ ich gestern nach Hause kam, war das Licht an.',
          options: ['Als', 'Wenn', 'Wann'],
          answer: 'Als',
          explanation: 'Ayer, una sola vez: als. «Wann» es solo para preguntar: Wann kommst du?'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe tres frases: una con «als», una con «wenn» y una con «deshalb».',
      model: 'Als ich ein Kind war, habe ich auf dem Land gewohnt. Wenn ich Zeit habe, besuche ich meine Großeltern. Ich mag die Natur, deshalb wandere ich gern.'
    }
  },
  'a2-u11': {
    dialogue: {
      scene: 'En la consulta del médico.',
      lines: [
        { speaker: 'Ärztin', de: 'Was fehlt Ihnen denn?', es: '¿Qué le pasa?' },
        { speaker: 'Patient', de: 'Mir tut der Hals weh und ich fühle mich nicht gut.', es: 'Me duele la garganta y no me encuentro bien.' },
        { speaker: 'Ärztin', de: 'Seit wann haben Sie die Schmerzen?', es: '¿Desde cuándo tiene los dolores?' },
        { speaker: 'Patient', de: 'Seit drei Tagen. Vielleicht habe ich mich erkältet.', es: 'Desde hace tres días. Quizá me he resfriado.' },
        { speaker: 'Ärztin', de: 'Sie sollten sich ausruhen. Trinken Sie viel Tee!', es: 'Debería descansar. ¡Beba mucho té!' },
        { speaker: 'Patient', de: 'Gut. Brauche ich ein Rezept?', es: 'Vale. ¿Necesito una receta?' }
      ]
    },
    checks: {
      0: {
        question: 'Ich putze ___ die Zähne.',
        options: ['mir', 'mich', 'sich'],
        answer: 'mir',
        explanation: 'Ya hay un objeto directo (die Zähne), así que el reflexivo pasa a dativo.'
      },
      1: {
        question: 'Consejo a un amigo: ___ mehr schlafen.',
        options: ['Du solltest', 'Du sollst', 'Du musst nicht'],
        answer: 'Du solltest',
        explanation: '«Du solltest» es «deberías», como you should. «Du sollst» suena a orden de otra persona.'
      }
    },
    sections: [
      {
        title: '3. Reflexivos e imperativos que se salen de la regla',
        summary:
          'El reflexivo solo es distinto del pronombre normal en la tercera persona: siempre sich. Y con «du», los verbos que cambian e por i mantienen el cambio en el imperativo; los que cambian a por ä, no.',
        table: {
          title: 'Imperativo con du, ihr y Sie',
          headers: ['Infinitivo', 'du', 'ihr', 'Sie'],
          rows: [
            ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'],
            ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'],
            ['lesen', 'Lies!', 'Lest!', 'Lesen Sie!'],
            ['fahren', 'Fahr!', 'Fahrt!', 'Fahren Sie!'],
            ['warten', 'Warte!', 'Wartet!', 'Warten Sie!'],
            ['sein', 'Sei …!', 'Seid …!', 'Seien Sie …!']
          ]
        },
        examples: [
          { de: 'Nimm bitte deinen Schlüssel mit!', es: '¡Llévate la llave, por favor!' },
          { de: 'Sei bitte pünktlich!', es: '¡Sé puntual, por favor!' },
          { de: 'Er freut sich über das Geschenk.', es: 'Se alegra por el regalo.' }
        ],
        check: {
          question: 'A un amigo: ___ bitte langsamer! (fahren)',
          options: ['Fahr', 'Fähr', 'Fahrst'],
          answer: 'Fahr',
          explanation: 'En el imperativo la a no cambia: du fährst, pero Fahr!'
        }
      }
    ],
    writingTask: {
      prompt: 'Un amigo está resfriado. Dale tres consejos: uno con «solltest» y dos con imperativo.',
      model: 'Du solltest zu Hause bleiben. Trink viel Tee und schlaf genug! Ruf den Arzt an, wenn es nicht besser wird.'
    }
  },
  'a2-u12': {
    dialogue: {
      scene: 'Por teléfono con la administración de la casa.',
      lines: [
        { speaker: 'Frau Kunz', de: 'Verwaltung Kunz, guten Tag.', es: 'Administración Kunz, buenos días.' },
        { speaker: 'Mieter', de: 'Guten Tag. Könnten Sie mir sagen, wann der Techniker kommt?', es: 'Buenos días. ¿Podría decirme cuándo viene el técnico?' },
        { speaker: 'Frau Kunz', de: 'Um welche Wohnung geht es?', es: '¿De qué piso se trata?' },
        { speaker: 'Mieter', de: 'Um die Wohnung im dritten Stock. Seit einer Woche ist die Heizung kaputt.', es: 'Del tercero. La calefacción está rota desde hace una semana.' },
        { speaker: 'Frau Kunz', de: 'Ich weiß nicht, ob er heute noch Zeit hat. Können Sie mir bitte ein Foto schicken?', es: 'No sé si hoy tendrá tiempo. ¿Me puede mandar una foto?' },
        { speaker: 'Mieter', de: 'Natürlich, ich schicke es Ihnen sofort.', es: 'Claro, se la mando ahora mismo.' }
      ]
    },
    checks: {
      0: {
        question: 'Das Foto? Ich schicke ___ sofort.',
        options: ['es dir', 'dir es', 'dir ihn'],
        answer: 'es dir',
        explanation: 'Con dos pronombres, primero el acusativo (es) y luego el dativo (dir). Al revés que en español: «te lo».'
      },
      1: {
        question: 'Ich weiß nicht, ___ er heute kommt. (si viene o no)',
        options: ['ob', 'wenn', 'als'],
        answer: 'ob',
        explanation: 'Si en inglés podrías decir whether, en alemán es ob. «wenn» es el «si» de condición.'
      }
    },
    sections: [
      {
        title: '3. ¿Desde, hace o dentro de? seit, vor, in',
        summary:
          'Las tres llevan dativo y se confunden mucho. «seit» es algo que empezó antes y sigue ahora, y va en presente. «vor» es algo ya terminado: hace una semana. «in» mira al futuro: dentro de.',
        table: {
          title: 'seit, vor, in',
          headers: ['Preposición', 'Idea', 'Ejemplo'],
          rows: [
            ['seit', 'empezó y continúa', 'Ich wohne seit einem Jahr hier.'],
            ['vor', 'hace …', 'Vor einem Jahr bin ich umgezogen.'],
            ['in', 'dentro de …', 'In einem Monat beginnt der Kurs.']
          ]
        },
        examples: [
          { de: 'Ich lerne seit zwei Jahren Deutsch.', es: 'Llevo dos años aprendiendo alemán.' },
          { de: 'Vor drei Tagen habe ich den Brief bekommen.', es: 'Hace tres días recibí la carta.' }
        ],
        check: {
          question: '¿Cómo se dice «llevo un año trabajando aquí»?',
          options: [
            'Ich arbeite seit einem Jahr hier.',
            'Ich habe vor einem Jahr hier gearbeitet.',
            'Ich habe seit einem Jahr hier gearbeitet.'
          ],
          answer: 'Ich arbeite seit einem Jahr hier.',
          explanation: 'Sigues trabajando, así que va en presente con seit. El inglés diría I have been working; el alemán, no.'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe a la administración: di desde cuándo tienes un problema en el piso y pregunta con cortesía cuándo lo arreglan.',
      model: 'Guten Tag, seit drei Tagen ist das Licht im Bad kaputt. Könnten Sie mir sagen, wann der Techniker kommt? Vielen Dank.'
    }
  },
  'a2-u13': {
    dialogue: {
      scene: 'Dos amigos comparan pisos en internet.',
      lines: [
        { speaker: 'Kim', de: 'Schau mal, diese Wohnung ist größer als deine.', es: 'Mira, este piso es más grande que el tuyo.' },
        { speaker: 'Leo', de: 'Aber sie ist auch viel teurer. Und älter!', es: 'Pero también es mucho más caro. ¡Y más viejo!' },
        { speaker: 'Kim', de: 'Und die hier? Das ist die billigste von allen.', es: '¿Y este? Es el más barato de todos.' },
        { speaker: 'Leo', de: 'Gestern wollte ich sie besichtigen, aber ich konnte nicht.', es: 'Ayer quería visitarlo, pero no pude.' },
        { speaker: 'Kim', de: 'Warum nicht?', es: '¿Por qué no?' },
        { speaker: 'Leo', de: 'Ich musste länger arbeiten. Ich würde gern am Samstag hingehen.', es: 'Tuve que trabajar más rato. Me gustaría ir el sábado.' }
      ]
    },
    checks: {
      0: {
        question: 'Mein Bruder ist ___ ich.',
        options: ['älter als', 'älter wie', 'mehr alt als'],
        answer: 'älter als',
        explanation: 'Desigualdad: -er + als. El alemán nunca usa «mehr» delante de un adjetivo para comparar.'
      },
      1: {
        question: 'Gestern ___ ich nicht kommen.',
        options: ['konnte', 'könnte', 'kannte'],
        answer: 'konnte',
        explanation: 'Sin diéresis es pasado (pude). Con diéresis, könnte, es «podría».'
      }
    },
    sections: [
      {
        title: '3. älter, größer, der größte: la diéresis y el superlativo',
        summary:
          'Muchos adjetivos de una sílaba añaden diéresis: a, o, u pasan a ä, ö, ü. El superlativo tiene dos formas: «am …sten» si va solo, y «der, die, das …ste» delante de un sustantivo.',
        table: {
          title: 'Con diéresis',
          headers: ['Base', 'Comparativo', 'Solo', 'Con sustantivo'],
          rows: [
            ['alt', 'älter', 'am ältesten', 'das älteste Haus'],
            ['groß', 'größer', 'am größten', 'die größte Stadt'],
            ['jung', 'jünger', 'am jüngsten', 'der jüngste Sohn'],
            ['warm', 'wärmer', 'am wärmsten', 'der wärmste Tag'],
            ['kurz', 'kürzer', 'am kürzesten', 'der kürzeste Weg'],
            ['teuer (sin diéresis)', 'teurer', 'am teuersten', 'das teuerste Auto']
          ]
        },
        examples: [
          { de: 'Zürich ist die größte Stadt der Schweiz.', es: 'Zúrich es la ciudad más grande de Suiza.' },
          { de: 'Im August ist es am wärmsten.', es: 'En agosto es cuando hace más calor.' }
        ],
        check: {
          question: 'Das ist ___ Haus in der Straße. (el más viejo)',
          options: ['das älteste', 'am ältesten', 'das mehr alte'],
          answer: 'das älteste',
          explanation: 'Va delante de un sustantivo, así que lleva artículo: das älteste Haus.'
        }
      }
    ],
    writingTask: {
      prompt: 'Compara tu ciudad con otra en tres frases. Usa «als», «so … wie» y un superlativo.',
      model: 'Madrid ist größer als Sevilla. Sevilla ist aber genauso schön wie Madrid. Im Juli ist es in Sevilla am heißesten.'
    }
  },
  'a2-u14': {
    dialogue: {
      scene: 'Dos amigas hablan de deporte por la mañana.',
      lines: [
        { speaker: 'Pia', de: 'Bist du heute wirklich joggen gegangen? Bei dem Regen?', es: '¿De verdad has salido a correr? ¿Con esta lluvia?' },
        { speaker: 'Eva', de: 'Ja, obwohl ich keine Lust hatte.', es: 'Sí, aunque no tenía ganas.' },
        { speaker: 'Pia', de: 'Ich habe geschlafen, während du gelaufen bist!', es: '¡Yo dormía mientras tú corrías!' },
        { speaker: 'Eva', de: 'Seit ich Sport mache, schlafe ich viel besser.', es: 'Desde que hago deporte, duermo mucho mejor.' },
        { speaker: 'Pia', de: 'Worauf freust du dich danach am meisten?', es: '¿Y qué es lo que más ilusión te hace después?' },
        { speaker: 'Eva', de: 'Auf den Kaffee! Darauf freue ich mich jeden Morgen.', es: '¡El café! Me hace ilusión todas las mañanas.' }
      ]
    },
    checks: {
      0: {
        question: '___ er krank ist, geht er zur Arbeit.',
        options: ['Obwohl', 'Trotzdem', 'Deshalb'],
        answer: 'Obwohl',
        explanation: 'El primer verbo (ist) va al final, así que hace falta un subordinante: obwohl.'
      },
      1: {
        question: 'Elige el orden más natural: Ich fahre ___.',
        options: ['morgen mit dem Zug nach Bern', 'nach Bern morgen mit dem Zug', 'mit dem Zug nach Bern morgen'],
        answer: 'morgen mit dem Zug nach Bern',
        explanation: 'Cuándo, por qué, cómo, dónde. El lugar cierra; en inglés cierra el tiempo.'
      }
    },
    sections: [
      {
        title: '3. Conectores de tiempo: während, seit, bis',
        summary:
          'Son subordinantes: verbo al final. «während» es mientras, «seit» o «seitdem» es desde que, y «bis» es hasta que. Con «seit» se usa el presente si la situación sigue.',
        table: {
          title: 'Verbo al final',
          headers: ['Conector', 'Español', 'Ejemplo'],
          rows: [
            ['während', 'mientras', 'Während ich koche, höre ich Radio.'],
            ['seit / seitdem', 'desde que', 'Seit ich hier wohne, fahre ich Velo.'],
            ['bis', 'hasta que', 'Ich warte, bis du fertig bist.'],
            ['sobald', 'en cuanto', 'Sobald ich ankomme, rufe ich an.']
          ]
        },
        examples: [
          { de: 'Während sie arbeitet, passt ihr Mann auf die Kinder auf.', es: 'Mientras ella trabaja, su marido cuida de los niños.' },
          { de: 'Bleib hier, bis der Regen aufhört.', es: 'Quédate aquí hasta que pare de llover.' }
        ],
        check: {
          question: '___ ich in Basel wohne, spreche ich jeden Tag Deutsch. (desde que)',
          options: ['Seit', 'Während', 'Bis'],
          answer: 'Seit',
          explanation: 'Empezó cuando me mudé y sigue: «desde que vivo en Basilea».'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe tres frases sobre tu rutina: una con «obwohl», una con «während» y una con «seit».',
      model: 'Obwohl ich müde bin, lerne ich jeden Abend. Während ich koche, höre ich einen Podcast. Seit ich Deutsch lerne, verstehe ich mehr Lieder.'
    }
  },
  'a2-u15': {
    dialogue: {
      scene: 'Dos amigos hablan de planes para el año que viene.',
      lines: [
        { speaker: 'Nico', de: 'Was wirst du nächstes Jahr machen?', es: '¿Qué vas a hacer el año que viene?' },
        { speaker: 'Lia', de: 'Ich habe vor, eine neue Stelle zu suchen.', es: 'Tengo pensado buscar un trabajo nuevo.' },
        { speaker: 'Nico', de: 'In einer großen Firma?', es: '¿En una empresa grande?' },
        { speaker: 'Lia', de: 'Nein, lieber in einem kleinen Team mit netten Kollegen.', es: 'No, mejor en un equipo pequeño con compañeros simpáticos.' },
        { speaker: 'Nico', de: 'Und wann fängst du an zu suchen?', es: '¿Y cuándo empiezas a buscar?' },
        { speaker: 'Lia', de: 'Sobald ich die Prüfung bestanden habe. Dann wird alles leichter!', es: 'En cuanto apruebe el examen. ¡Entonces todo será más fácil!' }
      ]
    },
    checks: {
      0: {
        question: 'Das ist ein ___ Buch. (das Buch)',
        options: ['gutes', 'guter', 'gute'],
        answer: 'gutes',
        explanation: '«ein» no dice si es der o das, así que lo dice el adjetivo: das Buch, ein gutes Buch.'
      },
      1: {
        question: 'Ich versuche, jeden Tag ___.',
        options: ['zu üben', 'üben', 'zu übe'],
        answer: 'zu üben',
        explanation: 'versuchen pide zu + infinitivo. Con un verbo separable, zu va en medio: anzurufen.'
      }
    },
    sections: [
      {
        title: '3. Tabla básica del adjetivo',
        summary:
          'Dos preguntas bastan. ¿El artículo ya muestra el género y el caso? Entonces el adjetivo lleva -e o -en. ¿No lo muestra, como «ein»? Entonces lo muestra el adjetivo: -er, -es. En dativo con artículo, siempre -en.',
        table: {
          title: 'Con der/die/das y con ein/eine',
          headers: ['Caso', 'Masc.', 'Fem.', 'Neutro', 'Plural'],
          rows: [
            ['Nominativo', 'der neue / ein neuer Job', 'die neue / eine neue Idee', 'das neue / ein neues Auto', 'die neuen / neue Schuhe'],
            ['Acusativo', 'den neuen / einen neuen Job', 'die neue / eine neue Idee', 'das neue / ein neues Auto', 'die neuen / neue Schuhe'],
            ['Dativo', 'dem neuen / einem neuen Job', 'der neuen / einer neuen Idee', 'dem neuen / einem neuen Auto', 'den neuen / neuen Schuhen']
          ]
        },
        examples: [
          { de: 'Ich suche einen neuen Job in einer kleinen Stadt.', es: 'Busco un trabajo nuevo en una ciudad pequeña.' },
          { de: 'Sie trägt neue Schuhe.', es: 'Lleva zapatos nuevos.' }
        ],
        check: {
          question: 'Wir wohnen in einer ___ Wohnung.',
          options: ['kleinen', 'kleine', 'kleiner'],
          answer: 'kleinen',
          explanation: 'in + lugar fijo es dativo, y en dativo con artículo el adjetivo siempre lleva -en.'
        }
      },
      {
        title: '4. El verbo werden',
        summary:
          'werden tiene tres trabajos. Solo significa «ponerse, hacerse» (Ich werde müde). Con infinitivo es futuro o suposición. Con participio es la pasiva, que verás en B1. No lo confundas con «wollen»: Ich will es querer.',
        table: {
          title: 'Presente y pasado',
          headers: ['Pronombre', 'Presente', 'Pasado'],
          rows: [
            ['ich', 'werde', 'wurde'],
            ['du', 'wirst', 'wurdest'],
            ['er / sie / es', 'wird', 'wurde'],
            ['wir / sie / Sie', 'werden', 'wurden'],
            ['ihr', 'werdet', 'wurdet']
          ]
        },
        examples: [
          { de: 'Meine Tochter wird Ärztin.', es: 'Mi hija va a ser médica.' },
          { de: 'Im Herbst wird es früh dunkel.', es: 'En otoño oscurece pronto.' },
          { de: 'Ich werde dich morgen anrufen.', es: 'Te llamaré mañana.' }
        ],
        check: {
          question: 'Es ___ kalt. (se está poniendo frío)',
          options: ['wird', 'will', 'werdet'],
          answer: 'wird',
          explanation: 'Un cambio de estado se dice con werden. «will» en alemán no es futuro: es «quiere».'
        }
      }
    ],
    writingTask: {
      prompt: 'Cuenta dos planes con «Ich habe vor, … zu …» y describe el trabajo o la casa que buscas con dos adjetivos.',
      model: 'Ich habe vor, im Sommer die Prüfung zu machen. Ich habe auch vor umzuziehen. Ich suche eine helle Wohnung mit einem kleinen Balkon.'
    }
  }
};
