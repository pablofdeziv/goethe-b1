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
    estimatedMin: 19,
    tags: ['Perfekt', '-ieren', 'war/hatte', 'Narración'],
    recommendedDrillMode: 'error_hunt',
    sections: [
      {
        title: '1. Participios sin ge- y Präteritum frecuente',
        summary:
          'Además de los prefijos inseparables (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-), los verbos terminados en -ieren (studieren, telefonieren, reparieren) NUNCA llevan ge- (studiert, telefoniert). Para sein y haben se prefiere casi siempre el Präteritum: war y hatte.',
        bullets: [
          'Hay participios sin ge- que además son irregulares: verstehen, verstanden; bekommen, bekommen; vergessen, vergessen; beginnen, begonnen.',
          'ich y er tienen la misma forma en pasado, sin -t: ich war, er war; ich hatte, er hatte.'
        ],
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
          { de: 'Zuerst war ich im Büro, dann habe ich mit dem Chef telefoniert.', es: 'Primero estuve en la oficina, luego hablé por teléfono con el jefe.' },
          { de: 'Danach bin ich einkaufen gegangen und am Ende habe ich gekocht.', es: 'Después fui a comprar y al final cociné.' },
          { de: 'Ich habe die Frage nicht verstanden.', es: 'No he entendido la pregunta.' },
          { de: 'Gestern hatten wir keine Zeit.', es: 'Ayer no teníamos tiempo.' }
        ]
      },
      {
        title: '2. Marcadores de orden narrativo (V2)',
        summary:
          'zuerst (primero), dann (luego), danach (después), später (más tarde) y am Ende (al final) ocupan la posición 1 y provocan inversión (Verbo + Sujeto).',
        bullets: [
          'Si no abren la frase, el orden es el normal: Wir haben danach gekocht.'
        ],
        examples: [
          { de: 'Am Ende hatten wir eine wirklich gute Lösung.', es: 'Al final tuvimos una solución realmente buena.' },
          { de: 'Zuerst habe ich gefrühstückt, dann bin ich zur Arbeit gefahren.', es: 'Primero desayuné y luego fui al trabajo.', highlight: 'Los dos conectores abren su frase: verbo y luego sujeto' },
          { de: 'Später haben wir noch einen Kaffee getrunken.', es: 'Más tarde nos tomamos otro café.' }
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
    subtitle: 'dem/der/den + -n, meinem/meiner/meinen, mir/dir/ihm, verbos con dativo, mit/bei/zu, Wo/Wohin y stellen/stehen',
    level: 'A1-A2',
    cefrLevel: 'A2',
    complete: true,
    estimatedMin: 35,
    tags: ['Dativ', 'Posesivos', 'Wechselpräpositionen', 'Wo/Wohin', 'Contracciones'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Qué es el dativo y cuándo se usa',
        summary:
          'El dativo marca a la persona que recibe algo o a quien afecta la acción: el «le» o «a mi madre» del español, y el «to him» del inglés. Se pregunta con wem? (¿a quién?). Aparece en tres situaciones, y en esta unidad las ves una por una.',
        table: {
          title: 'Las tres situaciones',
          headers: ['Situación', 'Ejemplo', 'Por qué'],
          rows: [
            ['Alguien recibe algo', 'Ich gebe dem Kind einen Apfel.', 'El niño recibe la manzana'],
            ['El verbo lo pide', 'Ich helfe dem Kind.', 'helfen va siempre con dativo'],
            ['La preposición lo pide', 'Ich spiele mit dem Kind.', 'mit va siempre con dativo']
          ]
        },
        examples: [
          {
            de: 'Der Vater kauft der Tochter ein Fahrrad.',
            es: 'El padre le compra una bici a la hija.',
            highlight: 'Quién compra: der Vater (nominativo). Qué compra: ein Fahrrad (acusativo). Para quién: der Tochter (dativo).',
            swiss: 'ein Velo'
          },
          { de: 'Wem gibst du den Schlüssel?', es: '¿A quién le das la llave?' },
          { de: 'Ich gebe dem Nachbarn den Schlüssel.', es: 'Le doy la llave al vecino.' }
        ]
      },
      {
        title: '2. Los artículos en dativo',
        summary:
          'En acusativo solo cambiaba el masculino. En dativo cambian todos. Quédate con la última letra: -m en masculino y neutro, -r en femenino y -n en plural.',
        table: {
          title: 'El artículo en los tres casos',
          headers: ['', 'Nom.', 'Acus.', 'Dativo'],
          rows: [
            ['Masc.', 'der / ein', 'den / einen', 'dem / einem'],
            ['Fem.', 'die / eine', 'die / eine', 'der / einer'],
            ['Neutro', 'das / ein', 'das / ein', 'dem / einem'],
            ['Plural', 'die', 'die', 'den (+ -n)']
          ]
        },
        bullets: [
          'El plural añade una -n al sustantivo: die Kinder pasa a den Kindern, die Freunde a den Freunden.',
          'No se añade si el plural ya acaba en -n o en -s: den Frauen, den Autos.',
          'Ojo con der: der Frau no es masculino, es el femenino en dativo.',
          'Unos pocos masculinos añaden -n o -en en singular, en acusativo y en dativo: dem Kollegen, dem Kunden, dem Nachbarn, dem Herrn, dem Studenten.'
        ],
        examples: [
          { de: 'Ich schreibe dem Chef eine E-Mail.', es: 'Le escribo un correo al jefe.', highlight: 'Masculino: der Chef → dem Chef', swiss: 'ein E-Mail' },
          { de: 'Er zeigt einer Touristin den Weg.', es: 'Le enseña el camino a una turista.', highlight: 'Femenino: eine Touristin → einer Touristin' },
          { de: 'Wir helfen einem Kind.', es: 'Ayudamos a un niño.', highlight: 'Neutro: ein Kind → einem Kind' },
          { de: 'Sie liest den Kindern ein Buch vor.', es: 'Les lee un libro a los niños.', highlight: 'Plural: die Kinder → den Kindern' },
          { de: 'Ich gebe dem Kollegen die Unterlagen.', es: 'Le doy los documentos al compañero.', highlight: 'der Kollege es de los que añaden -n: dem Kollegen' }
        ]
      },
      {
        title: '3. Mi, tu, su: posesivos y kein en dativo',
        summary:
          'Los posesivos y kein llevan las mismas terminaciones que ein: -em, -er y -em. En plural, donde ein no existe, acaban en -en. Primero eliges la palabra según de quién es (mein, dein, sein…) y luego la terminación según el género de lo que va detrás.',
        table: {
          title: 'Posesivos en dativo',
          headers: ['', 'Masc. y neutro', 'Fem.', 'Plural'],
          rows: [
            ['mein', 'meinem', 'meiner', 'meinen'],
            ['dein', 'deinem', 'deiner', 'deinen'],
            ['sein', 'seinem', 'seiner', 'seinen'],
            ['ihr', 'ihrem', 'ihrer', 'ihren'],
            ['unser', 'unserem', 'unserer', 'unseren'],
            ['euer', 'eurem', 'eurer', 'euren'],
            ['Ihr', 'Ihrem', 'Ihrer', 'Ihren'],
            ['kein', 'keinem', 'keiner', 'keinen']
          ]
        },
        bullets: [
          'De quién es: mein (mi), dein (tu), sein (su, de él), ihr (su, de ella o de ellos), unser (nuestro), euer (vuestro) e Ihr (su, de usted). kein es «ningún».',
          'En plural cambian dos cosas a la vez: meine Freunde pasa a meinen Freunden, con -en en el posesivo y -n en el sustantivo.',
          'No confundas meinen Freund (a mi amigo, uno solo, acusativo) con meinen Freunden (a mis amigos, dativo plural). La -en del final lo aclara.',
          'euer pierde una e al añadir la terminación: eurem, eurer, euren.'
        ],
        examples: [
          { de: 'Ich schenke meinem Bruder ein Buch.', es: 'Le regalo un libro a mi hermano.', highlight: 'der Bruder → meinem Bruder' },
          { de: 'Sie schreibt ihrer Mutter jeden Tag.', es: 'Le escribe a su madre todos los días.', highlight: 'die Mutter → ihrer Mutter' },
          { de: 'Wir zeigen unseren Freunden die Stadt.', es: 'Les enseñamos la ciudad a nuestros amigos.', highlight: 'die Freunde → unseren Freunden' },
          { de: 'Er wohnt noch bei seinen Eltern.', es: 'Todavía vive con sus padres.', highlight: 'die Eltern ya acaba en -n: no se añade otra' },
          { de: 'Ich habe keinem Kollegen etwas gesagt.', es: 'No le he dicho nada a ningún compañero.' }
        ]
      },
      {
        title: '4. Me, te, le: los pronombres en dativo',
        summary:
          'Ya conoces los pronombres en acusativo (mich, dich, ihn). En español «me» y «te» sirven para todo, pero en alemán hay dos formas: Er sieht mich (me ve) y Er hilft mir (me ayuda). Solo uns y euch son iguales en los dos casos.',
        table: {
          title: 'Los pronombres en los tres casos',
          headers: ['Nom.', 'Acus.', 'Dativo', 'Español'],
          rows: [
            ['ich', 'mich', 'mir', 'me'],
            ['du', 'dich', 'dir', 'te'],
            ['er', 'ihn', 'ihm', 'le (él)'],
            ['sie (ella)', 'sie', 'ihr', 'le (ella)'],
            ['es', 'es', 'ihm', 'le'],
            ['wir', 'uns', 'uns', 'nos'],
            ['ihr', 'euch', 'euch', 'os'],
            ['sie (ellos)', 'sie', 'ihnen', 'les'],
            ['Sie (usted)', 'Sie', 'Ihnen', 'le (usted)']
          ]
        },
        bullets: [
          'Las últimas letras se repiten: dem y ihm, der y ihr.',
          'ihr puede ser «vosotros» (Ihr kommt), «a ella» (Ich helfe ihr) o «su» (ihr Bruder). Mira el verbo y lo que va detrás.'
        ],
        examples: [
          { de: 'Kannst du mir bitte helfen?', es: '¿Puedes ayudarme, por favor?' },
          { de: 'Ich schicke dir die Adresse.', es: 'Te mando la dirección.' },
          { de: 'Das ist Paul. Ich kaufe ihm ein Geschenk.', es: 'Este es Paul. Le compro un regalo.' },
          { de: 'Meine Oma ist krank. Ich bringe ihr eine Suppe.', es: 'Mi abuela está enferma. Le llevo una sopa.' },
          { de: 'Kann ich Ihnen helfen?', es: '¿Puedo ayudarle? (a usted)' }
        ]
      },
      {
        title: '5. Verbos que piden dativo',
        summary:
          'Algunos verbos van siempre con dativo aunque en español no se note. No hay regla: apréndelos con una frase. Otros, como geben o schenken, llevan dos objetos: la persona en dativo y la cosa en acusativo.',
        table: {
          title: 'Los más frecuentes',
          headers: ['Verbo', 'Español', 'Ejemplo'],
          rows: [
            ['helfen', 'ayudar', 'Ich helfe dir.'],
            ['danken', 'dar las gracias', 'Wir danken Ihnen.'],
            ['antworten', 'responder', 'Er antwortet der Lehrerin.'],
            ['gehören', 'pertenecer, ser de', 'Das Auto gehört meinem Vater.'],
            ['gefallen', 'gustar', 'Die Wohnung gefällt mir.'],
            ['schmecken', 'gustar (comida)', 'Der Käse schmeckt ihm.'],
            ['passen', 'venir bien, quedar bien', 'Der Termin passt mir.'],
            ['geben, schenken, zeigen, schicken', 'dar, regalar, enseñar, enviar', 'Sie zeigt uns das Haus.']
          ]
        },
        bullets: [
          'gefallen funciona como «gustar»: lo que gusta es el sujeto. Die Schuhe gefallen mir, con el verbo en plural.',
          'Con dos sustantivos, primero la persona y luego la cosa: Ich gebe dem Kind das Buch.'
        ],
        examples: [
          { de: 'Ich danke Ihnen für die Einladung.', es: 'Le doy las gracias por la invitación.' },
          { de: 'Wem gehört dieser Koffer? Er gehört meiner Freundin.', es: '¿De quién es esta maleta? Es de mi amiga.' },
          { de: 'Gefällt dir die Stadt?', es: '¿Te gusta la ciudad?' },
          { de: 'Wir schenken unserem Lehrer eine Flasche Wein.', es: 'Le regalamos una botella de vino a nuestro profesor.', highlight: 'Persona en dativo: unserem Lehrer. Cosa en acusativo: eine Flasche Wein.' }
        ]
      },
      {
        title: '6. Preposiciones que siempre van con dativo',
        summary:
          'Con aus, bei, mit, nach, seit, von y zu va siempre dativo, haya movimiento o no. Cuatro combinaciones se juntan en una sola palabra: zum (zu + dem), zur (zu + der), beim (bei + dem) y vom (von + dem).',
        table: {
          title: 'Las siete preposiciones',
          headers: ['Preposición', 'Español', 'Ejemplo'],
          rows: [
            ['aus', 'de (origen), de dentro de', 'aus der Schweiz'],
            ['bei', 'en casa de, en (empresa), junto a', 'bei meiner Tante'],
            ['mit', 'con, en (transporte)', 'mit dem Zug'],
            ['nach', 'después de, a (ciudades)', 'nach dem Essen'],
            ['seit', 'desde hace, desde', 'seit einem Jahr'],
            ['von', 'de, desde', 'von meinem Chef'],
            ['zu', 'a (personas y lugares)', 'zum Arzt, zur Post']
          ]
        },
        examples: [
          { de: 'Ich fahre mit dem Fahrrad zur Arbeit.', es: 'Voy al trabajo en bici.', highlight: 'zur = zu + der Arbeit', swiss: 'mit dem Velo' },
          { de: 'Nach dem Kurs gehe ich zum Supermarkt.', es: 'Después del curso voy al supermercado.', highlight: 'zum = zu + dem Supermarkt' },
          { de: 'Ich wohne seit einem Monat bei meinen Freunden.', es: 'Vivo en casa de mis amigos desde hace un mes.' },
          { de: 'Sie kommt gerade vom Zahnarzt.', es: 'Ahora mismo viene del dentista.', highlight: 'vom = von + dem Zahnarzt' }
        ]
      },
      {
        title: '7. ¿Adónde o dónde? Preposiciones con dos casos',
        summary:
          'Nueve preposiciones de lugar cambian de caso según la pregunta. Si algo va hacia un sitio, preguntas wohin? (¿adónde?) y usas acusativo. Si ya está allí, preguntas wo? (¿dónde?) y usas dativo.',
        table: {
          title: 'Las nueve preposiciones',
          headers: ['Preposición', 'Wohin? + acusativo', 'Wo? + dativo'],
          rows: [
            ['in (en, dentro de)', 'Ich gehe in die Küche.', 'Ich bin in der Küche.'],
            ['an (en, junto a, tocando)', 'Ich gehe an die Tür.', 'Ich stehe an der Tür.'],
            ['auf (sobre, encima de)', 'Ich lege es auf den Tisch.', 'Es liegt auf dem Tisch.'],
            ['unter (debajo de)', 'Ich stelle sie unter das Bett.', 'Sie stehen unter dem Bett.'],
            ['über (por encima de)', 'Ich hänge es über das Sofa.', 'Es hängt über dem Sofa.'],
            ['vor (delante de)', 'Ich stelle es vor das Haus.', 'Es steht vor dem Haus.'],
            ['hinter (detrás de)', 'Ich gehe hinter das Haus.', 'Ich bin hinter dem Haus.'],
            ['neben (al lado de)', 'Ich setze mich neben den Mann.', 'Ich sitze neben dem Mann.'],
            ['zwischen (entre)', 'Ich stelle ihn zwischen die Stühle.', 'Er steht zwischen den Stühlen.']
          ]
        },
        bullets: [
          'Con el artículo se juntan casi siempre: im (in + dem), ins (in + das), am (an + dem) y ans (an + das).',
          'Lo que cuenta es el destino, no el movimiento. Ich laufe im Park va con dativo: corres, pero sin salir del parque.'
        ],
        examples: [
          { de: 'Ich stelle die Tasche neben den Stuhl.', es: 'Pongo la bolsa junto a la silla.', highlight: 'Wohin? Acusativo: den Stuhl' },
          { de: 'Die Tasche steht neben dem Stuhl.', es: 'La bolsa está junto a la silla.', highlight: 'Wo? Dativo: dem Stuhl' },
          { de: 'Am Samstag gehen wir ins Kino.', es: 'El sábado vamos al cine.', highlight: 'Wohin? ins = in + das Kino' },
          { de: 'Wir sind schon im Kino.', es: 'Ya estamos en el cine.', highlight: 'Wo? im = in + dem Kino' },
          { de: 'Die Kinder spielen hinter dem Haus.', es: 'Los niños juegan detrás de la casa.', highlight: 'Se mueven, pero no cambian de sitio: Wo?' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Das Bild hängt an die Wand.', right: 'Das Bild hängt an der Wand.', tip: 'Ya está colgado: Wo? pide dativo.' },
      { wrong: 'Ich helfe den Kinder.', right: 'Ich helfe den Kindern.', tip: 'En dativo plural, el sustantivo añade -n.' },
      { wrong: 'Ich helfe meine Freunde.', right: 'Ich helfe meinen Freunden.', tip: 'helfen pide dativo: cambian el posesivo y el sustantivo.' },
      { wrong: 'Kannst du mich helfen?', right: 'Kannst du mir helfen?', tip: '«Ayúdame» parece acusativo, pero helfen va con mir.' },
      { wrong: 'Ich gehe zu der Arzt.', right: 'Ich gehe zum Arzt.', tip: 'zu + dativo: der Arzt pasa a dem, y zu + dem = zum.' }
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
    estimatedMin: 21,
    tags: ['weil/dass/wenn', 'deshalb/trotzdem', 'Verbo+Prep'],
    recommendedDrillMode: 'verb_prep',
    sections: [
      {
        title: '1. Tres grupos de conectores (¡no los mezcles!)',
        summary:
          'Memoriza en qué posición cae el verbo según el tipo de conector. Es una de las claves para escribir bien en el B1.',
        bullets: [
          'denn y weil son «porque»; deshalb y darum, «por eso»; trotzdem, «aun así»; außerdem, «además»; dass, «que»; ob, «si» en una pregunta indirecta.',
          'aber es «pero», y sondern es «sino»: solo se usa para corregir algo que acabas de negar.',
          'Si la subordinada va primero, tras la coma viene directamente el verbo: Wenn ich Zeit habe, rufe ich dich an.',
          'Con un verbo modal, el modal es el conjugado y va el último: …, weil ich arbeiten muss.',
          'No confundas dass (que) con das (el, eso).'
        ],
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
          { de: 'Ich glaube, dass diese Methode sehr effektiv ist.', es: 'Creo que este método es muy efectivo. (Final)' },
          { de: 'Er ist nicht krank, sondern müde.', es: 'No está enfermo, sino cansado.', highlight: 'Negación y corrección: sondern' },
          { de: 'Es regnet. Trotzdem gehen wir spazieren.', es: 'Llueve. Aun así salimos a pasear.', highlight: 'Posición 1: verbo y luego sujeto' },
          { de: 'Weil ich krank bin, bleibe ich zu Hause.', es: 'Como estoy enfermo, me quedo en casa.', highlight: 'La subordinada abre: verbo, coma, verbo' }
        ]
      },
      {
        title: '2. Primeros verbos con preposición fija',
        summary:
          'Apréndelos siempre como bloque con su caso: sich bewerben um (o auf) + Akk, teilnehmen an + Dat, warten auf + Akk, sich interessieren für + Akk.',
        bullets: [
          'La preposición no se traduce, se memoriza: el español dice «esperar el bus» y el alemán, auf den Bus warten.',
          'Los que llevan sich cambian con la persona: ich interessiere mich, du interessierst dich, er interessiert sich. Lo verás en la U11.'
        ],
        table: {
          title: 'Verbo, preposición y caso',
          headers: ['Verbo', 'Español', 'Ejemplo'],
          rows: [
            ['warten auf + Akk', 'esperar', 'Ich warte auf den Bus.'],
            ['sich interessieren für + Akk', 'interesarse por', 'Er interessiert sich für Musik.'],
            ['sich bewerben um + Akk', 'solicitar', 'Sie bewirbt sich um die Stelle.'],
            ['teilnehmen an + Dat', 'participar en', 'Wir nehmen an einem Kurs teil.'],
            ['denken an + Akk', 'pensar en', 'Ich denke an dich.'],
            ['sprechen mit + Dat, über + Akk', 'hablar con, sobre', 'Ich spreche mit ihm über das Problem.']
          ]
        },
        examples: [
          { de: 'Ich bewerbe mich um die Stelle als Techniker.', es: 'Me postulo al puesto de técnico.' },
          { de: 'Wir nehmen am nächsten Deutschkurs teil.', es: 'Participamos en el próximo curso de alemán.' },
          { de: 'Ich interessiere mich sehr für Geschichte.', es: 'Me interesa mucho la historia.' }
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
    estimatedMin: 19,
    tags: ['Reflexivos', 'Dativ-Verben', 'sollte', 'Imperativ'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Verbos reflexivos (Akk vs Dat) y Dativo de persona',
        summary:
          'Normalmente el pronombre reflexivo va en Acusativo (mich, dich, sich). Si hay OTRO objeto directo en la frase (ej. die Hände), el reflexivo pasa a Dativo (mir, dir, sich). Verbos como helfen, fehlen, gefallen, schmecken y wehtun llevan persona en Dativo.',
        bullets: [
          'Solo ich y du tienen formas distintas en acusativo y en dativo.',
          'Van con acusativo sich fühlen (sentirse), sich freuen (alegrarse), sich ärgern (enfadarse), sich erkälten (resfriarse) y sich ausruhen (descansar).',
          'sich freuen auf es alegrarse por algo que viene; sich freuen über, por algo que ya está aquí.',
          'wehtun se separa y concuerda con lo que duele: Der Kopf tut mir weh. Die Füße tun mir weh.',
          'En una pregunta, el reflexivo va detrás del sujeto: Hast du dich erkältet?'
        ],
        table: {
          title: 'Los pronombres reflexivos',
          headers: ['Persona', 'Acusativo', 'Dativo'],
          rows: [
            ['ich', 'mich', 'mir'],
            ['du', 'dich', 'dir'],
            ['er / sie / es', 'sich', 'sich'],
            ['wir', 'uns', 'uns'],
            ['ihr', 'euch', 'euch'],
            ['sie / Sie', 'sich', 'sich']
          ]
        },
        examples: [
          { de: 'Ich fühle mich heute viel besser.', es: 'Hoy me siento mucho mejor. (Akk)' },
          { de: 'Ich wasche mir schnell die Hände.', es: 'Me lavo rápido las manos. (mir = Dat, die Hände = Akk)' },
          { de: 'Mein Rücken tut mir weh. Die Stadt gefällt mir sehr.', es: 'Me duele la espalda. La ciudad me gusta mucho.' },
          { de: 'Wir freuen uns auf die Ferien.', es: 'Tenemos ganas de que lleguen las vacaciones.' },
          { de: 'Hast du dir schon die Zähne geputzt?', es: '¿Te has lavado ya los dientes?', highlight: 'die Zähne es el objeto directo: dir' },
          { de: 'Die Bilder gefallen ihm nicht.', es: 'No le gustan los cuadros.' }
        ]
      },
      {
        title: '2. Consejos con sollte e Imperativo (du / ihr / Sie)',
        summary:
          'Usa "du solltest + Infinitiv" para dar consejos amables en Sprechen y Schreiben. Imperativo: du (sin -st ni du), ihr (sin ihr), Sie (verbo + Sie).',
        bullets: [
          'sollte va en posición 2 y el otro verbo en infinitivo al final.',
          'Imperativo con du: quita -st y el pronombre. du trinkst pasa a Trink!',
          'Con ihr, la forma normal sin el pronombre (Kommt!). Con Sie, verbo y Sie (Kommen Sie!).'
        ],
        table: {
          title: 'sollte, para aconsejar',
          headers: ['Persona', 'sollte', 'Ejemplo'],
          rows: [
            ['ich / er / sie', 'sollte', 'Er sollte mehr schlafen.'],
            ['du', 'solltest', 'Du solltest zum Arzt gehen.'],
            ['wir / sie / Sie', 'sollten', 'Sie sollten Tee trinken.'],
            ['ihr', 'solltet', 'Ihr solltet früher kommen.']
          ]
        },
        examples: [
          { de: 'Du solltest mehr Wasser trinken und früh schlafen gehen.', es: 'Deberías beber más agua e irte a dormir temprano.' },
          { de: 'Komm bitte kurz! / Kommt rein! / Kommen Sie bitte herein!', es: '¡Ven un momento! / ¡Pasad! / ¡Pase por favor!' },
          { de: 'Trink viel Tee und bleib im Bett!', es: '¡Bebe mucho té y quédate en la cama!' }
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
    estimatedMin: 21,
    tags: ['Doppelobjekt', 'Indirekte Fragen', 'Dativ-Präpositionen', 'Passiv intro'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Doble objeto y orden de pronombres',
        summary:
          'Dos sustantivos → Dativo antes que Acusativo (Ich gebe dem Chef den Bericht). Dos pronombres → Acusativo antes que Dativo (Ich gebe ihn ihm). Un pronombre y un sustantivo → el pronombre siempre primero.',
        bullets: [
          'Para cambiar la cosa por un pronombre, mira su género: den Brief es ihn, die Karte es sie, das Foto es es y los plurales son sie.',
          'Para la persona usa el dativo: dem Mann es ihm, der Frau es ihr y den Kindern es ihnen.'
        ],
        table: {
          title: 'El orden según lo que uses',
          headers: ['Qué tienes', 'Orden', 'Ejemplo'],
          rows: [
            ['Dos sustantivos', 'Dativo + acusativo', 'Ich gebe der Frau den Schlüssel.'],
            ['Un pronombre', 'El pronombre primero', 'Ich gebe ihr den Schlüssel. / Ich gebe ihn der Frau.'],
            ['Dos pronombres', 'Acusativo + dativo', 'Ich gebe ihn ihr.']
          ]
        },
        examples: [
          { de: 'Ich schicke dem Vermieter den Vertrag. → Ich schicke ihn ihm.', es: 'Envío el contrato al casero. → Se lo envío.' },
          { de: 'Ich zeige dem Kollegen die Fotos. Ich zeige sie ihm.', es: 'Le enseño las fotos al compañero. Se las enseño.', highlight: 'die Fotos → sie, dem Kollegen → ihm' },
          { de: 'Der Brief? Ich schicke ihn dir morgen.', es: '¿La carta? Te la mando mañana.' }
        ]
      },
      {
        title: '2. Preguntas indirectas (ob / W-) y preposiciones fijas de Dativo',
        summary:
          'Las 7 preposiciones que SIEMPRE rigen Dativo: aus, bei, mit, nach, seit, von, zu (más gegenüber). En preguntas indirectas, usa "ob" para sí/no y conserva la W- si es abierta, mandando el verbo al final.',
        bullets: [
          'wenn nunca introduce una pregunta indirecta. Si puedes decir «si … o no», es ob.',
          'Las preposiciones de dativo: aus (de), bei (en casa de), mit (con), nach (después de, a), seit (desde hace), von (de) y zu (a). Las viste con ejemplos en la U9.'
        ],
        table: {
          title: 'De directa a indirecta',
          headers: ['Directa', 'Indirecta'],
          rows: [
            ['Wann kommt der Zug?', 'Ich weiß nicht, wann der Zug kommt.'],
            ['Wo ist die Post?', 'Können Sie mir sagen, wo die Post ist?'],
            ['Ist die Wohnung frei?', 'Wissen Sie, ob die Wohnung frei ist?']
          ]
        },
        examples: [
          { de: 'Könnten Sie mir sagen, ob das Paket schon zugestellt wurde?', es: '¿Podría decirme si el paquete ya fue entregado?', highlight: 'ob + pasiva administrativa al final' },
          { de: 'Ich wohne seit einem Jahr bei meinem Bruder.', es: 'Vivo desde hace un año con mi hermano.' },
          { de: 'Wissen Sie, wie lange die Sitzung dauert?', es: '¿Sabe cuánto dura la reunión?' },
          { de: 'Nach der Arbeit gehe ich zu meiner Schwester.', es: 'Después del trabajo voy a casa de mi hermana.', highlight: 'nach y zu, siempre con dativo' }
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
    estimatedMin: 19,
    tags: ['Komparativ', 'Superlativ', 'Modal Präteritum', 'würde'],
    recommendedDrillMode: 'error_hunt',
    sections: [
      {
        title: '1. Comparativo y superlativo (regulares e irregulares)',
        summary:
          'Igualdad: so + adjetivo + wie. Superioridad: comparativo (-er) + als. Superlativo: am + -sten.',
        bullets: [
          'La regla general es añadir -er y -sten: schnell, schneller, am schnellsten. Vale también para adjetivos largos: interessanter, no «mehr interessant».',
          'Si el adjetivo acaba en -t, -d, -s, -ß o -z, el superlativo suele llevar una e: am lautesten.',
          'teuer y dunkel pierden una e: teurer, dunkler.',
          'Para decir «no tan … como»: nicht so … wie.'
        ],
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
          { de: 'Zürich ist teurer als Valencia, aber der ÖV ist genauso zuverlässig wie versprochen.', es: 'Zúrich es más caro que Valencia, pero el transporte es tan fiable como se prometió.' },
          { de: 'Der Zug ist schneller als der Bus.', es: 'El tren es más rápido que el autobús.' },
          { de: 'Mein Zimmer ist nicht so groß wie deins.', es: 'Mi habitación no es tan grande como la tuya.' },
          { de: 'Ich trinke gern Tee, aber lieber Kaffee.', es: 'Me gusta el té, pero prefiero el café.' }
        ]
      },
      {
        title: '2. Modales en Präteritum y würde + Infinitiv',
        summary:
          'En pasado usa el Präteritum de los modales (SIN Umlaut): konnte, musste, wollte, durfte, sollte. Para deseos y peticiones educadas usa würde + Infinitiv.',
        bullets: [
          'dürfen y sollen siguen el mismo modelo: ich durfte, ich sollte.',
          'El pasado de möchten es wollte: Ich wollte dich anrufen.',
          'würde se conjuga así: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden.'
        ],
        table: {
          title: 'Los modales en pasado',
          headers: ['Persona', 'können', 'müssen', 'wollen'],
          rows: [
            ['ich / er / sie', 'konnte', 'musste', 'wollte'],
            ['du', 'konntest', 'musstest', 'wolltest'],
            ['wir / sie / Sie', 'konnten', 'mussten', 'wollten'],
            ['ihr', 'konntet', 'musstet', 'wolltet']
          ]
        },
        examples: [
          { de: 'Gestern musste ich lange arbeiten, deshalb konnte ich nicht kommen.', es: 'Ayer tuve que trabajar mucho, por eso no pude venir.' },
          { de: 'Ich würde gern am Wochenende wandern gehen.', es: 'Me gustaría ir a caminar el fin de semana.' },
          { de: 'Als Kind durfte ich nicht fernsehen.', es: 'De niño no me dejaban ver la tele.' },
          { de: 'Würdest du mir bitte helfen?', es: '¿Me ayudarías, por favor?' }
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
    estimatedMin: 21,
    tags: ['obwohl/trotzdem', 'da-/wo-', 'TeKaMoLo', 'Konjunktiv II'],
    recommendedDrillMode: 'transform',
    sections: [
      {
        title: '1. obwohl (final) vs trotzdem (V2) y compuestos da-/wo-',
        summary:
          'Con cosas/ideas usa da(r)+prep y wo(r)+prep (worauf? → darauf, worüber? → darüber). Con personas usa prep + wen/wem.',
        bullets: [
          'obwohl es «aunque» y manda el verbo al final. trotzdem es «aun así», abre la segunda frase y lleva el verbo detrás.',
          'Si empiezas por obwohl, tras la coma va el verbo: Obwohl es regnet, gehe ich joggen.',
          'La r solo aparece si la preposición empieza por vocal: worauf, darüber, pero womit, dafür.'
        ],
        table: {
          title: 'Preguntar y responder',
          headers: ['Verbo', 'Con una cosa', 'Con una persona'],
          rows: [
            ['warten auf', 'Worauf wartest du? Darauf.', 'Auf wen wartest du? Auf ihn.'],
            ['sprechen über', 'Worüber sprecht ihr? Darüber.', 'Über wen sprecht ihr? Über sie.'],
            ['fahren mit', 'Womit fährst du? Damit.', 'Mit wem fährst du? Mit ihr.']
          ]
        },
        examples: [
          { de: 'Obwohl es regnet, gehe ich joggen. = Es regnet. Trotzdem gehe ich joggen.', es: 'Aunque llueve, salgo a correr.' },
          { de: 'Worauf freust du dich? — Ich freue mich auf den Urlaub. Ich freue mich darauf.', es: '¿Qué te hace ilusión? — Las vacaciones. Me hacen ilusión.' },
          { de: 'Sie arbeitet, obwohl sie krank ist.', es: 'Trabaja aunque está enferma.' },
          { de: 'Womit schreibst du? — Mit dem Bleistift.', es: '¿Con qué escribes? — Con el lápiz.' },
          { de: 'Ich bin sehr zufrieden damit.', es: 'Estoy muy contento con ello.' }
        ]
      },
      {
        title: '2. Orden TeKaMoLo en el campo medio y resumir discurso',
        summary:
          'El orden natural de los complementos es: Temporal (cuándo) → Kausal (por qué) → Modal (cómo) → Lokal (dónde/adónde). Para resumir usa "Im Text steht, dass...".',
        bullets: [
          'No hace falta usar los cuatro: quita los que no necesites y mantén el orden.',
          'Puedes llevar uno a la posición 1 para destacarlo. El resto sigue igual: Morgen fahre ich mit dem Zug nach Bern.'
        ],
        examples: [
          {
            de: 'Ich fahre morgen wegen der Arbeit mit dem Zug nach Bern.',
            es: 'Mañana voy por trabajo en tren a Berna.',
            highlight: 'Cuándo: morgen. Por qué: wegen der Arbeit. Cómo: mit dem Zug. Dónde: nach Bern.'
          },
          { de: 'Im Artikel steht, dass viele Firmen hybride Arbeit testen.', es: 'En el artículo pone que muchas empresas prueban trabajo híbrido.' },
          { de: 'Wir gehen heute zu Fuß ins Büro.', es: 'Hoy vamos andando a la oficina.', highlight: 'Cuándo: heute. Cómo: zu Fuß. Dónde: ins Büro.' }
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
    estimatedMin: 21,
    tags: ['Adjektivdeklination', 'zu + Infinitiv', 'Futur', 'sobald'],
    recommendedDrillMode: 'cloze',
    sections: [
      {
        title: '1. Declinación básica de adjetivos (3 contextos)',
        summary:
          'Tras artículo definido (der/die/das) el adjetivo lleva "-e" o "-en". Tras artículo indefinido (ein/eine/kein) el adjetivo toma la marca fuerte si el artículo no la lleva (ein guter Job, eine gute Idee, ein gutes Buch). Sin artículo, el adjetivo copia la terminación del artículo definido.',
        bullets: [
          'Tras der, die, das en nominativo singular: -e (der alte Mann, die alte Frau, das alte Haus).',
          'Tras ein: ein alter Mann, eine alte Frau, ein altes Haus.',
          'Sin artículo en plural: alte Häuser. Con artículo, posesivo o kein en plural, siempre -en: die alten Häuser, meine alten Schuhe.'
        ],
        examples: [
          { de: 'Das ist ein großer Vorteil, aber auch ein kleines Risiko.', es: 'Es una gran ventaja, pero también un pequeño riesgo.' },
          { de: 'Ich suche ruhige Wohnungen mit großer Küche.', es: 'Busco pisos tranquilos con cocina grande.' },
          { de: 'Der neue Kollege ist sehr nett.', es: 'El nuevo compañero es muy simpático.', highlight: 'der + -e' },
          { de: 'Das rote Kleid gefällt mir.', es: 'El vestido rojo me gusta.', highlight: 'das + -e' }
        ]
      },
      {
        title: '2. Infinitivo con zu, planes futuros y sobald',
        summary:
          'La mayoría de verbos/expresiones llevan "zu + Infinitiv" (Ich habe keine Zeit, das zu machen). Los verbos modales y gehen/bleiben/fahren/hören NO llevan "zu". Con lernen, tampoco si va solo con otro verbo: Ich lerne schwimmen. El futuro suele expresarse en presente + marcador temporal, o con werden + Infinitiv.',
        bullets: [
          'Piden zu: versuchen (intentar), vergessen (olvidar), anfangen (empezar), vorhaben (tener previsto), Zeit o Lust haben, y expresiones como Es ist wichtig o Es ist schön.',
          'En los separables, zu va en medio y todo junto: anzurufen, aufzustehen, einzukaufen.',
          'sobald es «en cuanto» y manda el verbo al final.'
        ],
        examples: [
          { de: 'Es ist wichtig, jeden Tag 15 Minuten zu üben.', es: 'Es importante practicar 15 minutos cada día.' },
          { de: 'Sobald ich die Antwort bekomme, sage ich dir Bescheid.', es: 'En cuanto reciba la respuesta, te aviso.' },
          { de: 'Ich habe keine Lust, heute einzukaufen.', es: 'No tengo ganas de ir a comprar hoy.' },
          { de: 'Vergiss nicht, die Rechnung zu bezahlen!', es: '¡No te olvides de pagar la factura!' },
          { de: 'Ich gehe heute schwimmen.', es: 'Hoy voy a nadar.', highlight: 'Con gehen no hay zu' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich muss zu arbeiten.', right: 'Ich muss arbeiten.', tip: 'Los verbos modales NUNCA llevan "zu".' },
      { wrong: 'eine gut Idee', right: 'eine gute Idee', tip: 'Delante de un sustantivo, el adjetivo siempre se declina.' }
    ]
  }
];
