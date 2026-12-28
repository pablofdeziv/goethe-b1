import type { CourseUnit } from '../types';
import { GRAMMAR_A1_UNITS as A1_UNITS } from './grammarA1';
import { GRAMMAR_A2_UNITS as A2_UNITS } from './grammarA2';
import { withExtras } from './unitExtras';

const B1_UNITS: CourseUnit[] = [
  {
    id: 'u16',
    code: 'U16',
    title: 'Narración, Plusquamperfekt y Consecuencia',
    subtitle: 'Tiempos narrativos, nachdem / bevor, deshalb, dadurch y sodass',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 23,
    tags: ['Plusquamperfekt', 'nachdem', 'bevor', 'deshalb', 'sodass'],
    recommendedDrillMode: 'order',
    swissHighlight:
      'En textos escritos y noticias suizas (SRF, NZZ) encontrarás muy a menudo el Präteritum para narrar. En Schreiben B1, combinar Perfekt + Plusquamperfekt con nachdem te asegura puntos altos en Strukturen.',
    sections: [
      {
        title: '1. Plusquamperfekt (el pasado del pasado)',
        summary:
          'Se forma con "hatte" o "war" + Partizip II al final. Sirve para dejar claro qué acción ocurrió ANTES de otra acción pasada.',
        bullets: [
          'El auxiliar es el mismo que en el Perfekt, pero en pasado: habe pasa a hatte y bin a war.',
          'Movimiento y cambio de estado van con war: Er war schon gegangen.'
        ],
        table: {
          title: 'Secuencia temporal y verbos narrativos clave (Präteritum / Perfekt / Plusquamperfekt)',
          headers: ['Infinitiv', 'Präteritum', 'Perfekt', 'Plusquamperfekt'],
          rows: [
            ['sein (ser/estar)', 'war', 'ist gewesen', 'war gewesen'],
            ['haben (tener)', 'hatte', 'hat gehabt', 'hatte gehabt'],
            ['gehen (ir a pie)', 'ging', 'ist gegangen', 'war gegangen'],
            ['fahren (ir vehículo)', 'fuhr', 'ist gefahren', 'war gefahren'],
            ['unterschreiben (firmar)', 'unterschrieb', 'hat unterschrieben', 'hatte unterschrieben']
          ]
        },
        examples: [
          { de: 'Nachdem ich meinen Vertrag unterschrieben hatte, zog ich nach Bern um.', es: 'Después de haber firmado mi contrato, me mudé a Berna.' },
          { de: 'Als wir am Bahnhof ankamen, war der Zug schon abgefahren.', es: 'Cuando llegamos a la estación, el tren ya había salido.' },
          { de: 'Ich war müde, weil ich schlecht geschlafen hatte.', es: 'Estaba cansado porque había dormido mal.' }
        ]
      },
      {
        title: '2. nachdem vs. bevor',
        summary:
          'Ambos son conectores subordinantes (verbo al final). Con "nachdem" cambia el tiempo verbal (Plusquamperfekt → Präteritum/Perfekt; Perfekt → Präsens). Con "bevor" ambos verbos pueden ir en el mismo tiempo.',
        bullets: [
          'Si la principal está en pasado, nachdem lleva hatte o war. Si está en presente, lleva habe o bin.',
          'Si nachdem o bevor abren la frase, tras la coma va el verbo principal.'
        ],
        examples: [
          { de: 'Nachdem ich gefrühstückt habe, fahre ich zur Arbeit.', es: 'Después de desayunar, voy al trabajo. (Perfekt → Präsens)' },
          { de: 'Bevor ich eine Wohnung miete, prüfe ich die Nebenkosten.', es: 'Antes de alquilar un piso, reviso los gastos comunitarios.', swiss: 'En Suiza los gastos (Nebenkosten) se calculan aparte de la Nettomiete.' },
          { de: 'Nachdem wir gegessen hatten, gingen wir spazieren.', es: 'Después de comer salimos a pasear.', highlight: 'Principal en pasado: hatten' },
          { de: 'Ruf mich an, bevor du kommst.', es: 'Llámame antes de venir.' }
        ]
      },
      {
        title: '3. Consecuencia: deshalb, darum, dadurch, sodass',
        summary:
          '"deshalb / darum / deswegen / dadurch" ocupan la Posición 1 (inversión → V2). En cambio, "sodass / so dass" es subordinante (verbo al final).',
        table: {
          title: 'Comparativa de posición verbal',
          headers: ['Conector', 'Estructura', 'Ejemplo'],
          rows: [
            ['deshalb / darum / deswegen', 'Posición 1 → Verbo → Sujeto', 'Es regnet. Deshalb nehme ich den Bus.'],
            ['dadurch (por medio de esto)', 'Posición 1 → Verbo → Sujeto', 'Ich übe täglich. Dadurch lerne ich schneller.'],
            ['sodass / so dass', 'Coma + subordinada → Verbo al final', 'Es regnet stark, sodass wir zu Hause bleiben.']
          ]
        },
        examples: [
          { de: 'Der Bus hatte Verspätung, deshalb bin ich zu spät gekommen.', es: 'El autobús llevaba retraso; por eso llegué tarde.' },
          { de: 'Sie spricht sehr deutlich, sodass man alles gut versteht.', es: 'Habla muy claro, de modo que se entiende todo bien.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Nachdem ich angekommen bin, ging ich los.', right: 'Nachdem ich angekommen war, ging ich los.', tip: 'Si la principal está en pasado (ging), nachdem exige Plusquamperfekt (war angekommen).' },
      { wrong: '..., sodass ich verstehe alles.', right: '..., sodass ich alles verstehe.', tip: 'sodass es subordinante: verbo conjugado al final.' }
    ]
  },
  {
    id: 'u17',
    code: 'U17',
    title: 'Voz Pasiva y Oraciones Relativas',
    subtitle: 'Vorgangspassiv (werden), Zustandspassiv (sein) y Relativsätze Nom/Akk/Dat/Gen',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 25,
    tags: ['Passiv', 'werden', 'sein', 'Relativsätze'],
    recommendedDrillMode: 'transform',
    swissHighlight:
      'La pasiva es clave en carteles, normas (Lesen Teil 5), trámites y anuncios laborales en Suiza: "Die Bewerbung wird online eingereicht". «sein + zu + Infinitiv» también tiene sentido pasivo: "Die Wohnung ist ab sofort zu vermieten".',
    sections: [
      {
        title: '1. Pasiva de proceso (werden) vs. de estado (sein)',
        summary:
          'La pasiva de proceso (werden + Partizip II) destaca la ACCIÓN en curso. La pasiva de estado (sein + Partizip II) describe el RESULTADO terminado. El agente lleva "von + Dativ" o "durch + Akkusativ".',
        bullets: [
          'Para pasar a pasiva: 1) el acusativo se convierte en sujeto; 2) werden concuerda con ese sujeto; 3) el participio va al final. Man repariert den Lift. Der Lift wird repariert.',
          'man desaparece. Quien hace la acción solo se dice si importa, con von + dativo.',
          'Si el sujeto es plural, werden o wurden: Die Briefe werden geschickt.'
        ],
        table: {
          title: 'Fórmulas rápidas de la pasiva',
          headers: ['Tiempo / Tipo', 'Fórmula', 'Ejemplo'],
          rows: [
            ['Präsens (proceso)', 'werden + Partizip II', 'Der Brief wird heute geschickt.'],
            ['Präteritum (proceso)', 'wurde + Partizip II', 'Der Vertrag wurde gestern unterschrieben.'],
            ['Perfekt (proceso)', 'sein + Part. II + worden', 'Die Wohnung ist schon renoviert worden.'],
            ['Zustandspassiv (estado)', 'sein + Partizip II', 'Die Tür ist geschlossen.']
          ]
        },
        examples: [
          { de: 'Der Termin wird vom Arzt verschoben.', es: 'La cita es aplazada por el médico.' },
          { de: 'Das Formular ist bereits ausgefüllt.', es: 'El formulario ya está rellenado. (Estado)' },
          { de: 'Der Chef unterschreibt den Vertrag. Der Vertrag wird vom Chef unterschrieben.', es: 'El jefe firma el contrato. El contrato es firmado por el jefe.', highlight: 'den Vertrag (acusativo) → der Vertrag (sujeto)' },
          { de: 'Die Briefe wurden gestern geschickt.', es: 'Las cartas se enviaron ayer.' }
        ]
      },
      {
        title: '2. Oraciones Relativas (Nom / Akk / Dat / Gen)',
        summary:
          'El pronombre relativo toma el género y número del antecedente, pero su caso depende de su función dentro de la relativa. El verbo siempre va al final.',
        bullets: [
          'Para elegir el caso, convierte la relativa en frase suelta: Ich habe den Mann getroffen. Es acusativo, luego den.',
          'Si el verbo pide dativo (helfen, danken, gefallen), el relativo va en dativo: dem, der, denen.',
          'Con preposición, esta va delante y decide el caso: mit dem, für die.',
          'dessen y deren son «cuyo»: miras el género del dueño, no el de la cosa.',
          'La relativa va siempre entre comas.'
        ],
        table: {
          title: 'Pronombres relativos completos',
          headers: ['Caso', 'Mask.', 'Fem.', 'Neut.', 'Plural'],
          rows: [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'den', 'die', 'das', 'die'],
            ['Dativ', 'dem', 'der', 'dem', 'denen'],
            ['Genitiv', 'dessen', 'deren', 'dessen', 'deren']
          ]
        },
        examples: [
          { de: 'Der Kollege, der mir geholfen hat, kommt aus Basel.', es: 'El compañero que me ayudó es de Basilea.' },
          { de: 'Die Freunde, denen ich geschrieben habe, kommen am Samstag.', es: 'Los amigos a quienes escribí vienen el sábado.' },
          { de: 'Die Frau, deren Auto kaputt ist, fährt mit dem Zug.', es: 'La mujer cuyo coche está averiado va en tren.' },
          { de: 'Der Film, den wir gesehen haben, war lang.', es: 'La película que vimos era larga.', highlight: 'Wir haben den Film gesehen: acusativo' },
          { de: 'Das ist die Freundin, mit der ich verreise.', es: 'Esa es la amiga con la que viajo.', highlight: 'mit + dativo femenino' },
          { de: 'Der Nachbar, dessen Hund so laut ist, zieht um.', es: 'El vecino cuyo perro hace tanto ruido se muda.', highlight: 'El dueño es masculino: dessen' }
        ]
      },
      {
        title: '3. Pasiva práctica: von vs. durch y normas (Lesen T5)',
        summary:
          'Usa "von + Dativ" para personas/instituciones, y "durch + Akkusativ" para causas o medios. En normas aparece mucho la pasiva modal sin sujeto.',
        bullets: [
          'En la pasiva con modal, el modal va en posición 2 y la frase acaba en participio + werden: Hier darf nicht geraucht werden.'
        ],
        examples: [
          { de: 'Der Zugverkehr wurde durch ein technisches Problem gestört.', es: 'La circulación de trenes se vio afectada por un problema técnico.' },
          { de: 'Im Treppenhaus dürfen keine Velos abgestellt werden.', es: 'En la escalera no se pueden dejar bicicletas.' },
          { de: 'Der Brief wurde von meiner Chefin geschrieben.', es: 'La carta la escribió mi jefa.', highlight: 'Una persona: von + dativo' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Die Wohnung ist renoviert geworden.', right: 'Die Wohnung ist renoviert worden.', tip: 'En pasiva Perfekt se dice worden (sin ge-).' },
      { wrong: 'Die Freunde, den ich geschrieben habe...', right: 'Die Freunde, denen ich geschrieben habe...', tip: 'En Dativo plural el pronombre relativo es denen.' }
    ]
  },
  {
    id: 'u18',
    code: 'U18',
    title: 'Modalidad, Konjunktiv II Cortés y Genitivo',
    subtitle: 'müssen/sollen/dürfen, würde/könnte/hätte, wegen/trotz/während/innerhalb y trámites Suiza',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 27,
    tags: ['Modalverben', 'Konjunktiv II', 'Genitiv', 'Schweiz'],
    recommendedDrillMode: 'cloze',
    swissHighlight:
      'En Suiza el Genitivo es habitual en el lenguaje administrativo ("innerhalb einer Woche", "wegen des Umzugs"). Con un número se dice "innerhalb von 14 Tagen", que es dativo. Vocabulario clave: Einwohnerkontrolle, Aufenthaltsbewilligung B/L, Krankenkasse y Betreibungsregisterauszug.',
    sections: [
      {
        title: '1. Verbos modales clave y trampas',
        summary:
          '"nicht müssen" = NO hace falta (no es prohibición). "nicht dürfen" = PROHIBIDO. "sollen" expresa recomendación o encargo externo.',
        bullets: [
          'nicht brauchen lleva zu: Du brauchst nicht zu kommen. Significa lo mismo que Du musst nicht kommen.'
        ],
        table: {
          title: 'Contraste obligatorio en Goethe B1',
          headers: ['Verbo', 'Matiz exacto', 'Traducción'],
          rows: [
            ['müssen', 'Necesidad/obligación', 'tener que'],
            ['nicht müssen / nicht brauchen zu', 'Ausencia de obligación', 'no hace falta que'],
            ['nicht dürfen', 'Prohibición estricta', 'no se puede / prohibido'],
            ['sollen', 'Recomendación o encargo de otro', 'debería / me han dicho que']
          ]
        },
        examples: [
          { de: 'Im Zug darf man nicht rauchen.', es: 'En el tren está prohibido fumar.' },
          { de: 'Du musst heute nicht kommen, wir machen das morgen.', es: 'No hace falta que vengas hoy, lo hacemos mañana.' },
          { de: 'Sie brauchen das Formular nicht zu unterschreiben.', es: 'No hace falta que firme el formulario.' },
          { de: 'Mein Arzt sagt, ich soll mehr Sport machen.', es: 'Mi médico dice que haga más deporte.' }
        ]
      },
      {
        title: '2. Konjunktiv II cortés',
        summary: 'Imprescindible en Schreiben Formal y Sprechen: könnte, hätte, wäre, würde + Infinitiv.',
        bullets: [
          'Parte del pasado y añade diéresis: hatte, hätte; konnte, könnte; durfte, dürfte; war, wäre.',
          'Para pedir algo: Ich hätte gern … o Könnten Sie …? Para pedir permiso: Dürfte ich …?',
          'Para pasar de du a Sie, cambia también los pronombres: dir pasa a Ihnen y dein a Ihr.'
        ],
        table: {
          title: 'Las formas para pedir con educación',
          headers: ['Persona', 'haben', 'können', 'dürfen'],
          rows: [
            ['ich / er / sie', 'hätte', 'könnte', 'dürfte'],
            ['du', 'hättest', 'könntest', 'dürftest'],
            ['wir / sie / Sie', 'hätten', 'könnten', 'dürften']
          ]
        },
        examples: [
          { de: 'Könnten Sie mir bitte die Unterlagen bis Freitag zusenden?', es: '¿Podría enviarme por favor los documentos el viernes como muy tarde?' },
          { de: 'Ich hätte gern einen Termin für die Anmeldung.', es: 'Querría una cita para el empadronamiento.' },
          { de: 'Dürfte ich Sie etwas fragen?', es: '¿Podría preguntarle algo?' },
          { de: 'Wäre es möglich, den Termin zu verschieben?', es: '¿Sería posible aplazar la cita?' }
        ]
      },
      {
        title: '3. Preposiciones con Genitivo',
        summary: 'wegen, trotz, während, innerhalb. En masculino y neutro el artículo es "des" y el sustantivo añade "-s/-es".',
        bullets: [
          'wegen es «a causa de»; trotz, «a pesar de»; während, «durante»; innerhalb, «dentro de» un plazo.',
          'Las palabras cortas suelen llevar -es (des Kurses, des Jahres); las largas, -s (des Wetters, des Umzugs).',
          'ein pasa a eines en masculino y neutro, y a einer en femenino. Los adjetivos tras el artículo acaban en -en: des schlechten Wetters.',
          'Para cambiar weil por wegen, quédate con el sustantivo y quita el verbo: weil es Stau gibt pasa a wegen des Staus.'
        ],
        table: {
          title: 'Terminaciones del Genitivo',
          headers: ['Preposición', 'Mask./Neut.', 'Fem./Plural', 'Ejemplo'],
          rows: [
            ['wegen', 'des + -(e)s', 'der', 'wegen des Regens / wegen der Arbeit'],
            ['trotz', 'des + -(e)s', 'der', 'trotz des Staus / trotz der Kälte'],
            ['während', 'des + -(e)s', 'der', 'während des Kurses / während der Pause'],
            ['innerhalb', 'des + -(e)s', 'der', 'innerhalb einer Woche (o von + Dat)']
          ]
        },
        examples: [
          { de: 'Wegen des schlechten Wetters wurde das Fest abgesagt.', es: 'A causa del mal tiempo se canceló la fiesta.' },
          { de: 'Während der Sitzung ist mein Handy aus.', es: 'Durante la reunión tengo el móvil apagado.', highlight: 'die Sitzung → der Sitzung' },
          { de: 'Trotz des Staus waren wir pünktlich.', es: 'A pesar del atasco fuimos puntuales.', highlight: 'der Stau → des Staus' },
          { de: 'Bitte antworten Sie innerhalb eines Monats.', es: 'Conteste en el plazo de un mes, por favor.' }
        ],
        swissTip: 'En correos formales a la Gemeinde usa "innerhalb von 10 Tagen" + "Vielen Dank im Voraus für Ihre Mühe".'
      },
      {
        title: '4. Trámites esenciales en Suiza (vocabulario real B1)',
        summary: 'Terminología oficial frecuente al llegar a la Suiza germanoparlante.',
        table: {
          title: 'Glosario rápido de trámites CH',
          headers: ['Término en Suiza', 'Traducción / Equivalente', 'Plazo o nota clave'],
          rows: [
            ['die Einwohnerkontrolle', 'Empadronamiento (Gemeinde)', 'Obligatorio en 14 días'],
            ['die Aufenthaltsbewilligung (B/L)', 'Permiso de residencia', 'Necesario para banco y contrato'],
            ['die Krankenkasse', 'Seguro médico obligatorio', 'Contratar en los 3 primeros meses'],
            ['der Betreibungsregisterauszug', 'Certificado de no deudas', 'Lo piden casi todos los caseros'],
            ['die Mietkaution', 'Depósito de alquiler', 'Máx. 3 meses en cuenta bloqueada'],
            ['die QR-Rechnung', 'Factura con código QR', 'Estándar de pago en CH']
          ]
        },
        examples: [
          { de: 'Könnten Sie mir bestätigen, wann ich den Betreibungsregisterauszug abholen kann?', es: '¿Podría confirmarme cuándo puedo recoger el certificado de no deudas?' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Hier muss man nicht rauchen (= prohibido).', right: 'Hier darf man nicht rauchen.', tip: 'nicht dürfen = prohibido; nicht müssen = no hace falta.' },
      { wrong: 'wegen dem Regen (en examen escrito)', right: 'wegen des Regens', tip: 'En Schreiben B1 usa siempre Genitivo estándar con wegen/trotz/während.' }
    ]
  },
  {
    id: 'u19',
    code: 'U19',
    title: 'Konjunktiv II, Finalidad y n-Deklination',
    subtitle: 'um...zu vs damit, wäre/hätte/würde y sustantivos masculinos débiles',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 21,
    tags: ['um...zu', 'damit', 'Konjunktiv II', 'n-Deklination'],
    recommendedDrillMode: 'transform',
    sections: [
      {
        title: '1. Finalidad: um...zu vs damit',
        summary: 'Mismo sujeto en ambas frases → "um ... zu + Infinitiv". Sujetos diferentes → "damit" + verbo conjugado al final.',
        bullets: [
          'Con um … zu desaparecen el sujeto y el verbo «querer»: Ich spare. Ich will reisen. Ich spare, um zu reisen.',
          'um abre la frase, el complemento va en medio y zu + infinitivo la cierra. En los separables: um früh aufzustehen.'
        ],
        examples: [
          { de: 'Ich lerne jeden Tag, um die B1-Prüfung zu bestehen.', es: 'Estudio cada día para aprobar el examen B1. (mismo sujeto)' },
          { de: 'Ich erkläre es langsam, damit du es gut verstehst.', es: 'Lo explico despacio para que lo entiendas bien. (sujetos distintos)' },
          { de: 'Er ruft an, um einen Termin zu machen.', es: 'Llama para pedir cita.' },
          { de: 'Ich schreibe es auf, damit wir es nicht vergessen.', es: 'Lo apunto para que no se nos olvide.', highlight: 'Yo apunto, nosotros no olvidamos: damit' }
        ]
      },
      {
        title: '2. Konjunktiv II: deseos, consejos y condiciones irreales',
        summary: 'Con sein, haben y los modales se usa la forma propia (wäre, hätte, könnte, müsste, sollte). Con los demás verbos, "würde + Infinitiv" al final.',
        table: {
          title: 'Formas que necesitas para el B1',
          headers: ['Persona', 'sein', 'haben', 'können', 'otros verbos'],
          rows: [
            ['ich / er / sie / es', 'wäre', 'hätte', 'könnte', 'würde ... kaufen'],
            ['du', 'wärst', 'hättest', 'könntest', 'würdest ... kaufen'],
            ['wir / sie / Sie', 'wären', 'hätten', 'könnten', 'würden ... kaufen'],
            ['ihr', 'wärt', 'hättet', 'könntet', 'würdet ... kaufen']
          ]
        },
        bullets: [
          'Condición irreal: Wenn + Konjunktiv II al final, Konjunktiv II + sujeto.',
          'Consejo: "An deiner Stelle würde ich ..." o "Du solltest ...".',
          'Pasado irreal: hätte/wäre + Partizip II (Ich hätte dich angerufen).'
        ],
        examples: [
          { de: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch lernen.', es: 'Si tuviera más tiempo, estudiaría alemán todos los días.' },
          { de: 'An deiner Stelle würde ich den Vertrag genau lesen.', es: 'Yo en tu lugar leería bien el contrato.' },
          { de: 'Es wäre schön, wenn du am Samstag kommen könntest.', es: 'Sería bonito que pudieras venir el sábado.' }
        ]
      },
      {
        title: '3. n-Deklination (solo masculinos)',
        summary: 'Sustantivos masculinos en -e (der Kollege, der Kunde; no der Käse) o terminados en -ant/-ent/-ist/-oge añaden "-n/-en" en Akk, Dat y Gen. "Der Name" es especial: den/dem Namen, pero Genitiv "des Namens".',
        bullets: [
          'Otros muy usados: der Student (den Studenten), der Nachbar (den Nachbarn), der Mensch (den Menschen), der Junge (den Jungen) y der Polizist (den Polizisten).',
          'Herr añade -n en singular y -en en plural: Herrn Meier, meine Herren.'
        ],
        table: {
          title: 'Declinación de der Kollege / der Kunde',
          headers: ['Caso', 'Singular', 'Plural'],
          rows: [
            ['Nominativ', 'der Kollege / der Kunde', 'die Kollegen / Kunden'],
            ['Akkusativ', 'den Kollegen / den Kunden', 'die Kollegen / Kunden'],
            ['Dativ', 'dem Kollegen / dem Kunden', 'den Kollegen / Kunden'],
            ['Genitiv', 'des Kollegen / des Kunden', 'der Kollegen / Kunden']
          ]
        },
        examples: [
          { de: 'Ich rufe meinen Kollegen morgen an.', es: 'Llamo a mi compañero mañana.' },
          { de: 'Ich habe mit dem Kunden gesprochen.', es: 'He hablado con el cliente.' },
          { de: 'Haben Sie Herrn Weber gesehen?', es: '¿Ha visto al señor Weber?' },
          { de: 'Sie hilft einem Studenten.', es: 'Ayuda a un estudiante.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Ich lerne, damit die Prüfung zu bestehen.', right: 'Ich lerne, um die Prüfung zu bestehen.', tip: 'Tras damit va una frase con sujeto y verbo conjugado, nunca zu + Infinitiv. Con el mismo sujeto, lo natural es um...zu.' },
      { wrong: 'Wenn ich würde Zeit haben, ...', right: 'Wenn ich Zeit hätte, ...', tip: 'Con haben y sein usa hätte y wäre, y pon el verbo al final tras wenn.' },
      { wrong: 'mit dem Kunde', right: 'mit dem Kunden', tip: 'der Kunde sigue la n-Deklination (añade -n).' }
    ]
  },
  {
    id: 'u20',
    code: 'U20',
    title: 'Conectores Dobles, Pasiva Modal y statt/ohne...zu',
    subtitle: 'entweder...oder, weder...noch, sowohl...als auch, nicht nur...sondern auch',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 21,
    tags: ['Doppelkonnektoren', 'Passiv Modal', 'statt/ohne...zu'],
    recommendedDrillMode: 'order',
    sections: [
      {
        title: '1. Conectores dobles de alto valor en Schreiben/Sprechen',
        summary: 'Suben inmediatamente tu nota de cohesión (Kohärenz) en el examen B1.',
        bullets: [
          'nicht nur …, sondern auch lleva coma. weder … noch y sowohl … als auch unen palabras sin coma.',
          'entweder y weder se ponen justo delante de lo primero que comparas: weder Zeit noch Geld.'
        ],
        table: {
          title: 'Los 4 conectores dobles esenciales',
          headers: ['Conector', 'Significado', 'Ejemplo'],
          rows: [
            ['entweder ... oder', 'o ... o', 'Wir fahren entweder mit dem Zug oder mit dem Auto.'],
            ['weder ... noch', 'ni ... ni', 'Er trinkt weder Kaffee noch Tee.'],
            ['sowohl ... als auch', 'tanto ... como', 'Ich spreche sowohl Spanisch als auch Deutsch.'],
            ['nicht nur ... sondern auch', 'no solo ... sino también', 'Der Kurs ist nicht nur günstig, sondern auch effektiv.']
          ]
        },
        examples: [
          { de: 'Ich kann entweder am Montag oder am Dienstag kommen.', es: 'Puedo venir o el lunes o el martes.' },
          { de: 'Die Wohnung hat weder einen Balkon noch einen Keller.', es: 'El piso no tiene ni balcón ni trastero.' },
          { de: 'Sowohl mein Bruder als auch ich arbeiten in Zürich.', es: 'Tanto mi hermano como yo trabajamos en Zúrich.' },
          { de: 'Sie ist nicht nur nett, sondern auch sehr klug.', es: 'No solo es simpática, sino también muy lista.' }
        ]
      },
      {
        title: '2. Pasiva con verbo modal',
        summary: 'Modal conjugado en posición 2 + Partizip II + "werden" al final. Es la forma típica de normas, avisos y Hausordnungen.',
        bullets: [
          'man desaparece, el objeto pasa a ser el sujeto y el modal concuerda con él: Man muss die Fenster putzen. Die Fenster müssen geputzt werden.',
          'werden va siempre en infinitivo y el último. El participio va justo delante.'
        ],
        table: {
          title: 'De activa a pasiva modal',
          headers: ['Activa', 'Pasiva modal'],
          rows: [
            ['Man muss die Rechnung bezahlen.', 'Die Rechnung muss bezahlt werden.'],
            ['Man darf hier keine Fahrräder abstellen.', 'Hier dürfen keine Fahrräder abgestellt werden.'],
            ['Man kann den Termin verschieben.', 'Der Termin kann verschoben werden.']
          ]
        },
        examples: [
          { de: 'Die Rechnung muss bis Montag bezahlt werden.', es: 'La factura tiene que pagarse el lunes como muy tarde.' },
          { de: 'Das Formular kann online ausgefüllt werden.', es: 'El formulario se puede rellenar por internet.' },
          { de: 'Die Fenster müssen heute geputzt werden.', es: 'Hoy hay que limpiar las ventanas.', highlight: 'Sujeto plural: müssen' }
        ]
      },
      {
        title: '3. statt ... zu y ohne ... zu',
        summary: 'Funcionan como "um ... zu": mismo sujeto en las dos partes e infinitivo con "zu" al final. "statt" = en lugar de; "ohne" = sin.',
        bullets: [
          'ohne ya es negativo: nichts pasa a etwas. Er sagt nichts. Er geht, ohne etwas zu sagen.',
          'En los separables, zu va en medio: ohne anzurufen.',
          'Si statt u ohne abren la frase, tras la coma va el verbo: Statt zu kochen, bestellen wir eine Pizza.'
        ],
        examples: [
          { de: 'Statt zu klagen, sollten wir eine Lösung suchen.', es: 'En lugar de quejarnos, deberíamos buscar una solución.' },
          { de: 'Er hat den Vertrag unterschrieben, ohne ihn zu lesen.', es: 'Firmó el contrato sin leerlo.' },
          { de: 'Sie kam zu Besuch, ohne vorher anzurufen.', es: 'Vino de visita sin llamar antes.' },
          { de: 'Statt den Bus zu nehmen, gehe ich zu Fuß.', es: 'En vez de coger el autobús, voy andando.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Er trinkt nicht weder Kaffee noch Tee.', right: 'Er trinkt weder Kaffee noch Tee.', tip: 'weder...noch ya niega; no añadas nicht.' },
      { wrong: 'Die Rechnung muss bezahlt sein werden.', right: 'Die Rechnung muss bezahlt werden.', tip: 'Pasiva modal = modal + Partizip II + werden.' },
      { wrong: 'Er ging, ohne sagen etwas.', right: 'Er ging, ohne etwas zu sagen.', tip: 'El infinitivo con zu va al final, después del objeto.' }
    ]
  },
  {
    id: 'u21',
    code: 'U21',
    title: 'Atribución, Relativas con Preposición y Participios',
    subtitle: 'laut/behaupten, preguntas indirectas (ob/W-Frage) y Partizip I/II como adjetivo',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 19,
    tags: ['Indirekte Fragen', 'Präposition+Relativ', 'Partizip'],
    recommendedDrillMode: 'verb_prep',
    sections: [
      {
        title: '1. Preguntas indirectas y atribución de fuentes',
        summary: 'Usa "ob" en preguntas sí/no y conserva la W- en abiertas (verbo al final). Para citar fuentes en Lesen/Schreiben usa "laut + Dat/Gen" o "behaupten, dass...".',
        bullets: [
          'La palabra interrogativa se queda entera: wie viel, wie lange, mit wem. Weißt du, wie viel das kostet?',
          'laut es «según» y suele llevar dativo: laut einem Bericht. behaupten es afirmar algo que puede no ser cierto.'
        ],
        examples: [
          { de: 'Können Sie mir sagen, ob die Wohnung noch frei ist?', es: '¿Puede decirme si el piso sigue libre?' },
          { de: 'Ich weiß nicht, wann der Kurs beginnt.', es: 'No sé cuándo empieza el curso.' },
          { de: 'Laut einer Studie arbeiten immer mehr Menschen mobil.', es: 'Según un estudio, cada vez más personas trabajan en remoto.' },
          { de: 'Der Autor behauptet, dass die Mieten sinken.', es: 'El autor afirma que los alquileres bajan.' }
        ]
      },
      {
        title: '2. Relativas con preposición y participios adjetivales',
        summary: 'La preposición del verbo se coloca justo delante del pronombre relativo y decide su caso. Partizip I (Infinitiv+-d) = acción activa/en curso; Partizip II = resultado pasivo.',
        bullets: [
          'Paso 1: busca la preposición del verbo (warten auf). Paso 2: mira su caso (acusativo). Paso 3: mira el género de la palabra de delante (der Bus). Resultado: der Bus, auf den ich warte.',
          'El participio delante de un sustantivo se declina como cualquier adjetivo: das schlafende Kind, mit dem kochenden Wasser, die verlorenen Schlüssel.',
          'Partizip I es infinitivo + d: schlafen, schlafend; kochen, kochend.'
        ],
        table: {
          title: 'Participios como adjetivo',
          headers: ['Forma', 'Ejemplo', 'Significado'],
          rows: [
            ['Partizip I', 'der wartende Kunde', 'el cliente que espera'],
            ['Partizip I', 'die steigenden Preise', 'los precios que suben'],
            ['Partizip II', 'das reparierte Velo', 'la bici reparada'],
            ['Partizip II', 'die verlorenen Schlüssel', 'las llaves perdidas']
          ]
        },
        examples: [
          { de: 'Die Kollegin, mit der ich arbeite, kommt aus Bern.', es: 'La compañera con la que trabajo es de Berna.' },
          { de: 'Das ist die Stelle, um die ich mich beworben habe.', es: 'Este es el puesto al que me postulé.' },
          { de: 'Die unterschriebenen Verträge liegen auf dem Schreibtisch.', es: 'Los contratos firmados están sobre el escritorio.' },
          { de: 'Der Mann, mit dem ich gesprochen habe, ist Arzt.', es: 'El hombre con el que hablé es médico.', highlight: 'sprechen mit + dativo: mit dem' },
          { de: 'Vorsicht, das ist kochendes Wasser!', es: '¡Cuidado, es agua hirviendo!', highlight: 'kochend + -es, como das Wasser' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'die Stelle, für die ich mich beworben habe', right: 'die Stelle, um die ich mich beworben habe', tip: 'sich bewerben va con um o auf + Akk, nunca con für. También es correcto: die Stelle, auf die ich mich beworben habe.' },
      { wrong: 'Ich weiß nicht, ob kommt er.', right: 'Ich weiß nicht, ob er kommt.', tip: 'En la pregunta indirecta el verbo conjugado va al final.' }
    ]
  },
  {
    id: 'u22',
    code: 'U22',
    title: 'Argumentación, je...desto y Negociación B1',
    subtitle: 'je...desto/umso, da/zumal, reformulación y acuerdos en Sprechen Teil 1',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 19,
    tags: ['je...desto', 'da/zumal', 'Argumentation'],
    recommendedDrillMode: 'transform',
    sections: [
      {
        title: '1. Comparativa proporcional: je ... desto / umso',
        summary: 'La parte con "je" es subordinada (verbo al final). La parte con "desto/umso" invierte y coloca el comparativo pegado al verbo.',
        bullets: [
          'Las dos partes llevan siempre comparativo: mehr, besser, schneller, älter. Nunca «viel» ni «gut».',
          'desto y umso significan lo mismo.',
          'zumal es «sobre todo porque» y manda el verbo al final.'
        ],
        table: {
          title: 'El orden de las dos partes',
          headers: ['Parte', 'Orden', 'Ejemplo'],
          rows: [
            ['je', 'comparativo + … + verbo al final', 'Je länger ich hier wohne,'],
            ['desto / umso', 'comparativo + verbo + sujeto', 'desto besser verstehe ich die Leute.']
          ]
        },
        examples: [
          { de: 'Je mehr ich spreche, desto sicherer fühle ich mich.', es: 'Cuanto más hablo, más seguro me siento.' },
          { de: 'Das wäre eine gute Idee, zumal es dann günstiger ist.', es: 'Sería una buena idea, sobre todo porque entonces es más barato.' },
          { de: 'Je früher du kommst, desto mehr Zeit haben wir.', es: 'Cuanto antes vengas, más tiempo tendremos.', highlight: 'mehr va unido a su sustantivo: mehr Zeit' },
          { de: 'Je kleiner die Wohnung ist, desto billiger ist sie.', es: 'Cuanto más pequeño es el piso, más barato es.' }
        ]
      },
      {
        title: '2. Reformulación y negociación oral',
        summary: 'Estructuras clave para demostrar nivel B1 sólido en Sprechen Teil 1 y Schreiben Aufgabe 2.',
        bullets: [
          'Meiner Meinung nach ocupa la posición 1: después va el verbo, sin coma.',
          'einverstanden sein lleva mit + dativo: Ich bin mit dem Plan einverstanden.',
          'da es «como, ya que»: presenta una causa conocida, suele abrir la frase y manda el verbo al final.'
        ],
        table: {
          title: 'Frases para negociar en Sprechen',
          headers: ['Para…', 'Frase'],
          rows: [
            ['proponer', 'Wie wäre es, wenn wir …? / Wir könnten …'],
            ['opinar', 'Meiner Meinung nach ist das …'],
            ['aceptar', 'Ich bin damit einverstanden. / Gute Idee!'],
            ['objetar', 'Das sehe ich anders. / Das stimmt, aber …'],
            ['repartir tareas', 'Ich kümmere mich um …, und du …'],
            ['cerrar', 'Dann machen wir es so.']
          ]
        },
        examples: [
          { de: 'Ich sehe das anders, denn der Kurs ist ziemlich teuer.', es: 'Yo lo veo de otra manera, porque el curso es bastante caro.' },
          { de: 'Wie wäre es, wenn wir uns am Bahnhof treffen?', es: '¿Qué te parece si quedamos en la estación?' },
          { de: 'Da es schon spät ist, sollten wir uns jetzt einigen.', es: 'Ya que es tarde, deberíamos ponernos de acuerdo ahora.' },
          { de: 'Mit anderen Worten: Ein hybrides Modell wäre für alle besser.', es: 'En otras palabras: un modelo híbrido sería mejor para todos.' },
          { de: 'Meiner Meinung nach ist der Zug bequemer.', es: 'En mi opinión, el tren es más cómodo.' },
          { de: 'Ich bin mit deiner Idee einverstanden.', es: 'Estoy de acuerdo con tu idea.' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'Je mehr ich übe, desto ich spreche besser.', right: 'Je mehr ich übe, desto besser spreche ich.', tip: 'Tras desto va inmediatamente el comparativo + el verbo.' },
      { wrong: 'Ich bin einverstanden mit dein Vorschlag.', right: 'Ich bin mit deinem Vorschlag einverstanden.', tip: 'mit + Dativo; einverstanden suele cerrar la frase.' }
    ]
  },
  {
    id: 'u23',
    code: 'U23',
    title: 'Consolidación Goethe B1 y Campo Verbal',
    subtitle: 'Control total de V2/Final, declinación adjetival y checklist final de examen',
    level: 'B1',
    cefrLevel: 'B1',
    complete: true,
    estimatedMin: 19,
    tags: ['Adjektivdeklination', 'Satzbau', 'Goethe-Strategie'],
    recommendedDrillMode: 'error_hunt',
    sections: [
      {
        title: '1. Declinación adjetival consolidada',
        summary: 'Truco rápido: si el artículo YA marca claramente el caso/género (der/die/das/den/dem), el adjetivo suele llevar "-e" (Nom sg + Akk f/n) o "-en" (casi todo lo demás).',
        bullets: [
          'Solo hay cinco casillas con -e: der, die y das en nominativo, y die y das en acusativo. En todas las demás, -en.',
          'En genitivo también es -en: trotz des schlechten Wetters.'
        ],
        table: {
          title: 'Declinación tras artículo definido',
          headers: ['Caso', 'Mask.', 'Fem.', 'Neut.', 'Plural'],
          rows: [
            ['Nom', 'der gute Mann', 'die gute Frau', 'das gute Buch', 'die guten Leute'],
            ['Akk', 'den guten Mann', 'die gute Frau', 'das gute Buch', 'die guten Leute'],
            ['Dat', 'dem guten Mann', 'der guten Frau', 'dem guten Buch', 'den guten Leuten'],
            ['Gen', 'des guten Mannes', 'der guten Frau', 'des guten Buches', 'der guten Leute']
          ]
        },
        examples: [
          { de: 'Der neue Nachbar hat uns mit den schweren Kisten geholfen.', es: 'El vecino nuevo nos ha ayudado con las cajas pesadas.' },
          { de: 'Ich helfe dem alten Nachbarn.', es: 'Ayudo al vecino mayor.', highlight: 'Dativo: -en' },
          { de: 'Kennst du die neuen Kollegen?', es: '¿Conoces a los nuevos compañeros?', highlight: 'Plural con artículo: -en' }
        ]
      },
      {
        title: '2. Declinación tras ein / kein / mein y sin artículo',
        summary: 'Cuando "ein" no muestra el género (Nom. masc., Nom./Akk. neutro), lo muestra el adjetivo: ein guter Mann, ein gutes Buch. Sin artículo, el adjetivo toma la terminación de der/die/das: kaltes Wasser, mit frischem Brot.',
        bullets: [
          'Los posesivos funcionan como ein en singular (mein alter Freund) y como keine en plural (meine alten Freunde).',
          'Sin artículo, copia la última letra que tendría el artículo: der, guter Wein; die, frische Milch; das, kaltes Wasser; dem, bei kaltem Wetter; der en dativo, mit großer Freude; plural, neue Schuhe. Excepción: en genitivo masculino y neutro es -en (trotz schlechten Wetters).'
        ],
        table: {
          title: 'Declinación tras ein / kein / mein',
          headers: ['Caso', 'Mask.', 'Fem.', 'Neut.', 'Plural (keine)'],
          rows: [
            ['Nom', 'ein guter Mann', 'eine gute Frau', 'ein gutes Buch', 'keine guten Leute'],
            ['Akk', 'einen guten Mann', 'eine gute Frau', 'ein gutes Buch', 'keine guten Leute'],
            ['Dat', 'einem guten Mann', 'einer guten Frau', 'einem guten Buch', 'keinen guten Leuten'],
            ['Gen', 'eines guten Mannes', 'einer guten Frau', 'eines guten Buches', 'keiner guten Leute']
          ]
        },
        examples: [
          { de: 'Ich suche eine ruhige Wohnung mit einem kleinen Balkon.', es: 'Busco un piso tranquilo con un balcón pequeño.' },
          { de: 'Das ist ein interessantes Angebot.', es: 'Es una oferta interesante.' },
          { de: 'Wir suchen freundliche Mitarbeiter mit guten Deutschkenntnissen.', es: 'Buscamos empleados amables con buenos conocimientos de alemán.' },
          { de: 'Bei schlechtem Wetter bleiben wir zu Hause.', es: 'Con mal tiempo nos quedamos en casa.', highlight: 'bei + dem Wetter → schlechtem' },
          { de: 'Meine alten Schuhe sind kaputt.', es: 'Mis zapatos viejos están rotos.', highlight: 'Plural con posesivo: -en' }
        ]
      },
      {
        title: '3. Checklist de supervivencia el día del examen',
        summary: 'Aplica esta rutina en los 4 módulos para no perder puntos por tiempo o formato.',
        bullets: [
          'Lesen (65 min): lee primero las opciones y deja unos 5 min para pasar las respuestas al Antwortbogen.',
          'Hören (40 min): detecta palabras trampa (aber, doch, nicht, erst, schon, halb zehn).',
          'Schreiben (60 min): 5 min esquema + 50 min redacción + 5 min revisión de V2, verbo final y mayúsculas.',
          'Sprechen (15 min): mantén calma, usa Redemittel de rescate y formula siempre una pregunta real en Teil 3.'
        ],
        examples: [
          { de: 'Könnten Sie bitte etwas langsamer sprechen?', es: '¿Podría hablar un poco más despacio, por favor?' }
        ]
      }
    ],
    commonErrors: [
      { wrong: 'mit einem kleiner Balkon', right: 'mit einem kleinen Balkon', tip: 'En Dativo/Genitivo tras artículo, el adjetivo lleva siempre -en.' },
      { wrong: 'ein interessante Angebot', right: 'ein interessantes Angebot', tip: '"ein" no marca el neutro, así que lo marca el adjetivo (-es).' }
    ]
  }
];

export const GRAMMAR_A1_UNITS = A1_UNITS.map(withExtras);
export const GRAMMAR_A2_UNITS = A2_UNITS.map(withExtras);
export const GRAMMAR_B1_UNITS = B1_UNITS.map(withExtras);

export const COURSE_UNITS: CourseUnit[] = [...GRAMMAR_A1_UNITS, ...GRAMMAR_A2_UNITS, ...GRAMMAR_B1_UNITS];
