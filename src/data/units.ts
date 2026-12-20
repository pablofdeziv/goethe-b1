import type { CourseUnit } from '../types';

export const COURSE_UNITS: CourseUnit[] = [
  {
    id: 'bridge',
    code: 'A1–A2',
    title: 'Puente A1–A2 (Bases Esenciales)',
    subtitle: 'V2, Perfekt, Akkusativ/Dativ, Wechselpräpositionen y subordinadas básicas',
    level: 'A1-A2',
    complete: true,
    estimatedMin: 18,
    tags: ['V2', 'Perfekt', 'Akk/Dat', 'Wo/Wohin', 'weil/dass/wenn'],
    swissHighlight:
      'En Suiza se usa muchísimo el Perfekt en la lengua hablada (incluso para haben/sein: "Ich bin gsi" en dialecto, "Ich bin gewesen" en Hochdeutsch). En el examen Goethe usa siempre Hochdeutsch estándar.',
    sections: [
      {
        title: '1. La regla de oro: Verbo en posición 2 (V2) y paréntesis verbal',
        summary:
          'En toda oración principal afirmativa, el verbo conjugado ocupa SIEMPRE la segunda posición (no necesariamente la segunda palabra). Si empiezas con tiempo o lugar, el sujeto pasa detrás del verbo.',
        table: {
          title: 'Satzklammer (Paréntesis verbal)',
          headers: ['Posición 1', 'Posición 2 (Verbo conj.)', 'Centro (Mittelfeld)', 'Final (Inf./Part.)'],
          rows: [
            ['Ich', 'lerne', 'jeden Tag intensiv', 'Deutsch.'],
            ['Heute', 'lerne', 'ich zwei Stunden', 'Deutsch.'],
            ['Morgen', 'muss', 'ich zur Gemeinde', 'gehen.'],
            ['Ich', 'habe', 'gestern ein Velo', 'gekauft.']
          ]
        },
        examples: [
          {
            de: 'Heute arbeite ich im Homeoffice.',
            es: 'Hoy trabajo desde casa. (NO: Heute ich arbeite...)',
            highlight: 'Inversión obligatoria tras "Heute"'
          },
          {
            de: 'Nach dem Kurs fahre ich sofort nach Hause.',
            es: 'Después del curso vuelvo enseguida a casa.',
            highlight: 'Todo el bloque "Nach dem Kurs" ocupa la Posición 1'
          }
        ]
      },
      {
        title: '2. Perfekt: haben vs. sein',
        summary:
          'Usa "sein" con verbos de movimiento (A → B), cambio de estado o los fijos sein, bleiben y passieren/geschehen. El resto (la mayoría y todos los transitivos/reflexivos) va con "haben".',
        table: {
          title: 'Elección rápida de auxiliar',
          headers: ['Auxiliar', 'Cuándo usarlo', 'Ejemplos clave'],
          rows: [
            ['sein', 'Desplazamiento / cambio de estado', 'fahren, gehen, fliegen, kommen, aufstehen, einschlafen, bleiben, werden'],
            ['haben', 'Acción normal / objeto directo / reflexivos', 'machen, kaufen, arbeiten, treffen, sich treffen, essen, trinken']
          ]
        },
        examples: [
          {
            de: 'Am Wochenende sind wir nach Zürich gefahren.',
            es: 'El fin de semana fuimos a Zúrich.',
            swiss: 'En Suiza el tren (SBB/CFF) y el transporte público siempre se expresan con fahren.'
          },
          {
            de: 'Ich habe die Unterlagen schon per E-Mail geschickt.',
            es: 'Ya he enviado los documentos por correo electrónico.'
          }
        ]
      },
      {
        title: '3. Acusativo vs. Dativo y Wechselpräpositionen (Wo vs. Wohin)',
        summary:
          'Memoriza las terminaciones en bloques. Con las 9 Wechselpräpositionen (in, an, auf, unter, über, vor, hinter, neben, zwischen): ¿hay desplazamiento a un destino (Wohin)? → Acusativo. ¿Posición estática (Wo)? → Dativo.',
        table: {
          title: 'Artículos definidos / indefinidos + parejas Wo vs. Wohin',
          headers: ['Caso / Verbo', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
          rows: [
            ['Nominativ (sujeto)', 'der / ein', 'die / eine', 'das / ein', 'die / –'],
            ['Akkusativ (Wohin?: legen, stellen, setzen)', 'den / einen', 'die / eine', 'das / ein', 'die / –'],
            ['Dativ (Wo?: liegen, stehen, sitzen)', 'dem / einem', 'der / einer', 'dem / einem', 'den (+n) / –']
          ]
        },
        examples: [
          {
            de: 'Ich lege den Vertrag auf den Tisch. (Wohin → Akk)',
            es: 'Pongo el contrato sobre la mesa.'
          },
          {
            de: 'Der Vertrag liegt auf dem Tisch. (Wo → Dat)',
            es: 'El contrato está sobre la mesa.'
          }
        ]
      },
      {
        title: '4. Subordinadas básicas: weil, dass, wenn (verbo al final)',
        summary:
          'Estos conectores mandan el verbo conjugado al final absoluto de la frase secundaria, precedido siempre por coma. Si la subordinada va primero, la principal empieza directamente por el verbo ("Verbo, Verbo").',
        examples: [
          {
            de: 'Ich lerne Deutsch, weil ich in der Schweiz arbeiten möchte.',
            es: 'Aprendo alemán porque quiero trabajar en Suiza.'
          },
          {
            de: 'Wenn ich Zeit habe, gehe ich joggen.',
            es: 'Cuando tengo tiempo, salgo a correr.',
            highlight: 'Regla "Verbo, Verbo": ...habe, gehe ich...'
          },
          {
            de: 'Ich glaube, dass der Kurs sehr hilfreich ist.',
            es: 'Creo que el curso es muy útil.'
          }
        ]
      }
    ]
  },
  {
    id: 'u16',
    code: 'U16',
    title: 'Narración, Plusquamperfekt y Consecuencia',
    subtitle: 'Tiempos narrativos, nachdem / bevor, deshalb, dadurch y sodass',
    level: 'B1',
    complete: true,
    estimatedMin: 20,
    tags: ['Plusquamperfekt', 'nachdem', 'bevor', 'deshalb', 'sodass'],
    swissHighlight:
      'En textos escritos y noticias suizas (SRF, NZZ) encontrarás muy a menudo el Präteritum para narrar. En Schreiben B1, combinar Perfekt + Plusquamperfekt con nachdem te asegura puntos altos en Strukturen.',
    sections: [
      {
        title: '1. Plusquamperfekt (el pasado del pasado)',
        summary:
          'Se forma con "hatte" o "war" + Partizip II al final. Sirve para dejar claro qué acción ocurrió ANTES de otra acción pasada.',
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
          {
            de: 'Nachdem ich meinen Vertrag unterschrieben hatte, zog ich nach Bern um.',
            es: 'Después de haber firmado mi contrato, me mudé a Berna.'
          },
          {
            de: 'Als wir am Bahnhof ankamen, war der Zug schon abgefahren.',
            es: 'Cuando llegamos a la estación, el tren ya había salido.'
          }
        ]
      },
      {
        title: '2. nachdem vs. bevor',
        summary:
          'Ambos son conectores subordinantes (verbo al final). Con "nachdem" cambia el tiempo verbal (Plusquamperfekt → Präteritum/Perfekt; Perfekt → Präsens). Con "bevor" ambos verbos pueden ir en el mismo tiempo.',
        examples: [
          {
            de: 'Nachdem ich gefrühstückt habe, fahre ich zur Arbeit.',
            es: 'Después de desayunar, voy al trabajo. (Perfekt → Präsens)'
          },
          {
            de: 'Bevor ich eine Wohnung miete, prüfe ich die Nebenkosten.',
            es: 'Antes de alquilar un piso, reviso los gastos comunitarios.',
            swiss: 'En Suiza los gastos (Nebenkosten) se calculan aparte del Nettomiete.'
          }
        ]
      },
      {
        title: '3. Consecuencia: deshalb, darum, dadurch, sodass',
        summary:
          '¡Ojo con la posición del verbo! "deshalb / darum / deswegen / dadurch" ocupan la Posición 1 (inversión → V2). En cambio, "sodass / so dass" es subordinante (verbo al final).',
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
          {
            de: 'Der Bus hatte Verspätung, deshalb bin ich zu spät gekommen.',
            es: 'El autobús llevaba retraso; por eso llegué tarde.'
          },
          {
            de: 'Sie spricht sehr deutlich, sodass man alles gut versteht.',
            es: 'Habla muy claro, de modo que se entiende todo bien.'
          }
        ]
      }
    ]
  },
  {
    id: 'u17',
    code: 'U17',
    title: 'Voz Pasiva y Oraciones Relativas',
    subtitle: 'Vorgangspassiv (werden), Zustandspassiv (sein) y Relativsätze Nom/Akk/Dat',
    level: 'B1',
    complete: true,
    estimatedMin: 22,
    tags: ['Passiv', 'werden', 'sein', 'Relativsätze'],
    swissHighlight:
      'La pasiva es clave en carteles, normas (Lesen Teil 5), trámites y anuncios laborales en Suiza: "Die Bewerbung wird online eingereicht", "Das Haus ist ab sofort vermietet".',
    sections: [
      {
        title: '1. Pasiva de proceso (werden) vs. de estado (sein)',
        summary:
          'La pasiva de proceso (werden + Partizip II) destaca la ACCIÓN en curso. La pasiva de estado (sein + Partizip II) describe el RESULTADO terminado. El agente lleva "von + Dativ" (personas/instituciones) o "durch + Akkusativ" (causas/medios).',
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
          {
            de: 'Der Termin wird vom Arzt verschoben.',
            es: 'La cita es aplazada por el médico.'
          },
          {
            de: 'Das Formular ist bereits ausgefüllt.',
            es: 'El formulario ya está rellenado. (Estado)'
          }
        ]
      },
      {
        title: '2. Oraciones Relativas (Nom / Akk / Dat)',
        summary:
          'El pronombre relativo toma el GÉNERO y NÚMERO del sustantivo al que se refiere, pero su CASO depende de su función DENTRO de la oración relativa. El verbo siempre va al final.',
        table: {
          title: 'Pronombres relativos',
          headers: ['Caso', 'Mask.', 'Fem.', 'Neut.', 'Plural'],
          rows: [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'den', 'die', 'das', 'die'],
            ['Dativ', 'dem', 'der', 'dem', 'denen']
          ]
        },
        examples: [
          {
            de: 'Der Kollege, der mir geholfen hat, kommt aus Basel.',
            es: 'El compañero que me ayudó es de Basilea. (der = Nom)'
          },
          {
            de: 'Die Wohnung, die ich besichtigt habe, war zu teuer.',
            es: 'El piso que visité era demasiado caro. (die = Akk)'
          },
          {
            de: 'Die Freunde, denen ich geschrieben habe, kommen am Samstag.',
            es: 'Los amigos a quienes escribí vienen el sábado. (denen = Dat plural)'
          }
        ]
      },
      {
        title: '3. Pasiva en la práctica B1: von vs. durch y normas (Lesen T5)',
        summary:
          'Usa "von + Dativ" para personas o instituciones que realizan la acción, y "durch + Akkusativ" para causas, fenómenos o medios. En carteles y normas suele aparecer la pasiva impersonal sin sujeto ("Hier wird nicht geraucht").',
        examples: [
          {
            de: 'Die Heizung wurde durch ein technisches Problem gestört.',
            es: 'La calefacción se averió debido a un problema técnico. (durch + Akk)'
          },
          {
            de: 'Die Wohnung wird von einer Verwaltung vermietet.',
            es: 'El piso es alquilado por una administradora. (von + Dat)'
          },
          {
            de: 'Im Treppenhaus dürfen keine Velos abgestellt werden.',
            es: 'En la escalera no se pueden dejar bicicletas. (Pasiva modal)'
          }
        ]
      }
    ]
  },
  {
    id: 'u18',
    code: 'U18',
    title: 'Modalidad, Konjunktiv II Cortés y Genitivo',
    subtitle: 'müssen/sollen/dürfen, würde/könnte/hätte, wegen/trotz/während/innerhalb y trámites Suiza',
    level: 'B1',
    complete: true,
    estimatedMin: 22,
    tags: ['Modalverben', 'Konjunktiv II', 'Genitiv', 'Schweiz'],
    swissHighlight:
      'En Suiza el Genitivo es más frecuente en el lenguaje administrativo ("innerhalb von 14 Tagen", "wegen des Umzugs"). Vocabulario clave de trámites: Einwohnerkontrolle (empadronamiento), Aufenthaltsbewilligung B/L (permiso), Krankenkasse (seguro obligatorio), Betreibungsregisterauszug (certificado de no deudas).',
    sections: [
      {
        title: '1. Verbos modales clave y trampas para hispanohablantes',
        summary:
          '¡Atención máxima! "nicht müssen" = NO hace falta (no es prohibición). "nicht dürfen" = PROHIBIDO. "sollen" expresa consejo, encargo o norma externa (debería / dicen que...).',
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
          {
            de: 'Im Zug darf man nicht rauchen.',
            es: 'En el tren está prohibido fumar.'
          },
          {
            de: 'Du musst heute nicht kommen, wir machen das morgen.',
            es: 'No hace falta que vengas hoy, lo hacemos mañana.'
          }
        ]
      },
      {
        title: '2. Konjunktiv II cortés (Schreiben Formal y Sprechen)',
        summary:
          'Imprescindible para pedir favores, quejas formales y proponer planes en el examen: könnte, hätte, wäre, würde + Infinitiv.',
        examples: [
          {
            de: 'Könnten Sie mir bitte die Unterlagen bis Freitag zusenden?',
            es: '¿Podría enviarme por favor los documentos antes del viernes?'
          },
          {
            de: 'Ich hätte gern einen Termin für die Anmeldung.',
            es: 'Querría una cita para el empadronamiento.',
            swiss: 'En la Gemeinde/Einwohnerkontrolle dispones normalmente de 14 días tras mudarte.'
          },
          {
            de: 'Würden Sie mir dabei helfen, den Vertrag zu prüfen?',
            es: '¿Me ayudaría a revisar el contrato?'
          }
        ]
      },
      {
        title: '3. Preposiciones con Genitivo',
        summary:
          'Las 4 esenciales de B1: wegen (a causa de), trotz (a pesar de), während (durante), innerhalb (dentro de). En masculino y neutro el artículo es "des" y el sustantivo suele añadir "-s/-es".',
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
          {
            de: 'Wegen des schlechten Wetters wurde das Fest abgesagt.',
            es: 'A causa del mal tiempo se canceló la fiesta.'
          },
          {
            de: 'Trotz der hohen Kosten möchte ich in der Nähe arbeiten.',
            es: 'A pesar de los altos costes quiero trabajar cerca.'
          }
        ],
        swissTip:
          'En correos formales a la Gemeinde o Verwaltung usa "innerhalb von 10 Tagen" o "innerhalb einer Frist von zwei Wochen" + "Ich danke Ihnen im Voraus für Ihre Mühe".'
      },
      {
        title: '4. Trámites esenciales en Suiza (vocabulario real B1)',
        summary:
          'Terminología oficial que encontrarás en cartas, correos y entrevistas al llegar a la Suiza germanoparlante.',
        table: {
          title: 'Glosario rápido de trámites CH',
          headers: ['Término en Suiza', 'Traducción / Equivalente', 'Plazo o nota clave'],
          rows: [
            ['die Einwohnerkontrolle', 'Empadronamiento (Gemeinde)', 'Obligatorio en 14 días tras mudarte'],
            ['die Aufenthaltsbewilligung (B/L)', 'Permiso de residencia', 'Necesario para cuenta bancaria y contrato'],
            ['die Krankenkasse', 'Seguro médico obligatorio', 'Contratar en los 3 primeros meses'],
            ['der Betreibungsregisterauszug', 'Certificado de no deudas', 'Lo piden casi todos los caseros'],
            ['die Mietkaution', 'Depósito / fianza de alquiler', 'Máximo 3 meses de alquiler en cuenta bloqueada'],
            ['die QR-Rechnung', 'Factura con código QR', 'Estándar para pagar alquiler y servicios en CH']
          ]
        },
        examples: [
          {
            de: 'Könnten Sie mir bitte bestätigen, wann ich den Betreibungsregisterauszug abholen kann?',
            es: '¿Podría confirmarme cuándo puedo recoger el certificado de no deudas?'
          },
          {
            de: 'Ich habe die QR-Rechnung innerhalb der Frist bezahlt.',
            es: 'He pagado la factura QR dentro del plazo.'
          }
        ]
      }
    ]
  },
  {
    id: 'u19',
    code: 'U19',
    title: 'Finalidad, Infinitivo con zu y n-Deklination',
    subtitle: 'um...zu vs. damit, Konjunktiv II funcional y sustantivos masculinos débiles',
    level: 'B1',
    complete: false,
    estimatedMin: 16,
    tags: ['um...zu', 'damit', 'zu + Infinitiv', 'n-Deklination'],
    sections: [
      {
        title: '1. Finalidad: um...zu vs. damit',
        summary:
          'Mismo sujeto en ambas frases → "um ... zu + Infinitiv". Sujetos diferentes → "damit" + verbo conjugado al final.',
        examples: [
          {
            de: 'Ich lerne jeden Tag, um die B1-Prüfung zu bestehen.',
            es: 'Estudio cada día para aprobar el examen B1. (mismo sujeto)'
          },
          {
            de: 'Ich erkläre es langsam, damit du es gut verstehst.',
            es: 'Lo explico despacio para que lo entiendas bien. (sujetos distintos)'
          }
        ]
      },
      {
        title: '2. n-Deklination (solo masculinos)',
        summary:
          'Sustantivos masculinos acabados en -e (der Kollege, der Kunde, der Name) o profesiones internacionales (-ant, -ent, -ist, -oge) añaden "-n/-en" en Akkusativ, Dativ y Genitiv.',
        examples: [
          {
            de: 'Ich rufe meinen Kollegen morgen an.',
            es: 'Llamo a mi compañero mañana. (Akk: den Kollegen)'
          },
          {
            de: 'Ich habe mit dem Kunden gesprochen.',
            es: 'He hablado con el cliente. (Dat: dem Kunden)'
          }
        ]
      }
    ]
  },
  {
    id: 'u20',
    code: 'U20',
    title: 'Conectores Dobles y Pasiva Modal',
    subtitle: 'entweder...oder, weder...noch, sowohl...als auch, nicht nur...sondern auch, statt/ohne...zu',
    level: 'B1',
    complete: false,
    estimatedMin: 16,
    tags: ['Doppelkonnektoren', 'Passiv Modal', 'statt/ohne...zu'],
    sections: [
      {
        title: '1. Conectores dobles de alto valor en Schreiben/Sprechen',
        summary:
          'Suben inmediatamente tu nota de cohesión (Kohärenz) en el examen B1.',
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
          {
            de: 'Die Rechnung muss bis Montag bezahlt werden.',
            es: 'La factura debe ser pagada antes del lunes. (Pasiva modal)'
          },
          {
            de: 'Statt zu klagen, sollten wir eine Lösung suchen.',
            es: 'En lugar de quejarnos, deberíamos buscar una solución.'
          }
        ]
      }
    ]
  },
  {
    id: 'u21',
    code: 'U21',
    title: 'Atribución, Relativas con Preposición y Participios',
    subtitle: 'laut/behaupten, preguntas indirectas (ob/W-Frage) y Partizip I/II como adjetivo',
    level: 'B1',
    complete: false,
    estimatedMin: 15,
    tags: ['Indirekte Fragen', 'Präposition+Relativ', 'Partizip'],
    sections: [
      {
        title: '1. Preguntas indirectas (Cortesía en Sprechen y Schreiben)',
        summary:
          'Con pregunta sí/no usa "ob". Con pregunta W- conserva el pronombre (wann, wo, wie viel...). El verbo va siempre al final.',
        examples: [
          {
            de: 'Können Sie mir sagen, ob die Wohnung noch frei ist?',
            es: '¿Puede decirme si el piso sigue libre?'
          },
          {
            de: 'Ich möchte wissen, wann der Deutschkurs beginnt.',
            es: 'Me gustaría saber cuándo empieza el curso de alemán.'
          }
        ]
      },
      {
        title: '2. Relativas con preposición y atribución',
        summary:
          'La preposición del verbo se coloca justo delante del pronombre relativo y decide su caso.',
        examples: [
          {
            de: 'Das ist die Stelle, um die ich mich beworben habe.',
            es: 'Este es el puesto al que me postulé. (sich bewerben um + Akk)'
          },
          {
            de: 'Laut einer Studie arbeiten immer mehr Menschen mobil.',
            es: 'Según un estudio, cada vez más personas trabajan en remoto.'
          }
        ]
      }
    ]
  },
  {
    id: 'u22',
    code: 'U22',
    title: 'Argumentación y Negociación B1',
    subtitle: 'je...desto, da/zumal, reformulación y acuerdos en Sprechen Teil 1',
    level: 'B1',
    complete: false,
    estimatedMin: 15,
    tags: ['je...desto', 'da/zumal', 'Argumentation'],
    sections: [
      {
        title: '1. Comparativa proporcional: je ... desto / umso',
        summary:
          'La parte con "je" es subordinada (verbo al final). La parte con "desto/umso" invierte y pone el comparativo + verbo juntos.',
        examples: [
          {
            de: 'Je mehr ich spreche, desto sicherer fühle ich mich.',
            es: 'Cuanto más hablo, más seguro me siento.'
          },
          {
            de: 'Das wäre eine gute Idee, zumal es dann günstiger ist.',
            es: 'Sería una buena idea, sobre todo porque entonces es más barato.'
          }
        ]
      }
    ]
  },
  {
    id: 'u23',
    code: 'U23',
    title: 'Consolidación Goethe B1 y Campo Verbal',
    subtitle: 'Control total de V2/Final, declinación adjetival y checklist final de examen',
    level: 'B1',
    complete: false,
    estimatedMin: 15,
    tags: ['Adjektivdeklination', 'Satzbau', 'Goethe-Strategie'],
    sections: [
      {
        title: '1. Resumen exprés de declinación adjetival',
        summary:
          'Truco rápido: si el artículo YA marca claramente el caso/género (der/die/das/den/dem), el adjetivo suele llevar "-e" (Nom/Akk fem/neut/sg) o "-en" (casi todo lo demás).',
        table: {
          title: 'Declinación tras artículo definido',
          headers: ['Caso', 'Mask.', 'Fem.', 'Neut.', 'Plural'],
          rows: [
            ['Nom', 'der gute Mann', 'die gute Frau', 'das gute Buch', 'die guten Leute'],
            ['Akk', 'den guten Mann', 'die gute Frau', 'das gute Buch', 'die guten Leute'],
            ['Dat', 'dem guten Mann', 'der guten Frau', 'dem guten Buch', 'den guten Leuten']
          ]
        },
        examples: [
          {
            de: 'Ich suche eine ruhige Wohnung mit einem kleinen Balkon.',
            es: 'Busco un piso tranquilo con un balcón pequeño.'
          }
        ]
      },
      {
        title: '2. Checklist de supervivencia el día del examen',
        summary:
          'Aplica esta rutina en los 4 módulos para no perder puntos tontos por tiempo o formato.',
        bullets: [
          'Lesen (65 min): empieza por Teil 3 y 4 si te da seguridad; deja 3 min para pasar respuestas al Antwortbogen.',
          'Hören (40 min): lee siempre las opciones antes de pulsar Play; presta atención a palabras trampa (aber, doch, nicht, erst, schon).',
          'Schreiben (60 min): dedica 5 min a esquematizar los 3 puntos + 5 min finales para revisar V2, verbo final tras weil/dass y mayúsculas.',
          'Sprechen (15 min): mantén calma, usa Redemittel de rescate y formula siempre una pregunta real en Teil 3.'
        ],
        examples: [
          {
            de: 'Könnten Sie bitte etwas langsamer sprechen?',
            es: '¿Podría hablar un poco más despacio, por favor?'
          }
        ]
      }
    ]
  }
];
