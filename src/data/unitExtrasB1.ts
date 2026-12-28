import type { UnitExtra } from './unitExtras';

/** Diálogos, apartados añadidos y preguntas rápidas de las unidades de B1. */
export const EXTRAS_B1: Record<string, UnitExtra> = {
  u16: {
    dialogue: {
      scene: 'Una compañera cuenta un viaje que empezó mal.',
      lines: [
        { speaker: 'Anja', de: 'Du siehst müde aus. Ist gestern etwas passiert?', es: 'Pareces cansado. ¿Pasó algo ayer?' },
        { speaker: 'Rolf', de: 'Als ich am Flughafen ankam, war mein Flug schon weg.', es: 'Cuando llegué al aeropuerto, mi vuelo ya había salido.' },
        { speaker: 'Anja', de: 'Nein! Wie konnte das passieren?', es: '¡No! ¿Cómo pudo pasar?' },
        { speaker: 'Rolf', de: 'Ich hatte die falsche Uhrzeit notiert. Deshalb musste ich im Hotel übernachten.', es: 'Había apuntado mal la hora. Por eso tuve que dormir en un hotel.' },
        { speaker: 'Anja', de: 'Und nachdem du geschlafen hattest, ging alles gut?', es: '¿Y después de dormir salió todo bien?' },
        { speaker: 'Rolf', de: 'Ja, aber bevor ich wieder fliege, lese ich das Ticket zweimal!', es: 'Sí, pero antes de volver a volar, ¡leeré el billete dos veces!' }
      ]
    },
    checks: {
      0: {
        question: 'Als wir ankamen, ___ der Film schon begonnen.',
        options: ['hatte', 'hat', 'war'],
        answer: 'hatte',
        explanation: 'Empezó antes de que llegáramos: pasado del pasado. beginnen va con haben, igual que en inglés had begun.'
      },
      1: {
        question: 'Nachdem er ___, ging er ins Bett.',
        options: ['gegessen hatte', 'isst', 'aß'],
        answer: 'gegessen hatte',
        explanation: 'Con nachdem, el primer hecho va un paso más atrás: gegessen hatte … ging.'
      },
      2: {
        question: 'Es war laut, ___ ich nicht schlafen konnte.',
        options: ['sodass', 'deshalb', 'dadurch'],
        answer: 'sodass',
        explanation: 'El verbo (konnte) está al final, así que toca sodass. Con deshalb sería «deshalb konnte ich nicht schlafen».'
      }
    },
    sections: [
      {
        title: '4. Präteritum: la forma de los relatos escritos',
        summary:
          'Al hablar se usa el Perfekt. En noticias, cuentos y textos de Lesen verás el Präteritum. Los verbos regulares añaden -te; los irregulares cambian la raíz y no llevan terminación con ich y er.',
        table: {
          title: 'Regulares e irregulares',
          headers: ['Pronombre', 'machen', 'arbeiten', 'gehen', 'kommen'],
          rows: [
            ['ich', 'machte', 'arbeitete', 'ging', 'kam'],
            ['du', 'machtest', 'arbeitetest', 'gingst', 'kamst'],
            ['er / sie / es', 'machte', 'arbeitete', 'ging', 'kam'],
            ['wir / sie / Sie', 'machten', 'arbeiteten', 'gingen', 'kamen'],
            ['ihr', 'machtet', 'arbeitetet', 'gingt', 'kamt']
          ]
        },
        bullets: [
          'Al hablar también se usan en Präteritum: sein, haben, los modales, es gab, ich wusste y ich fand.',
          'Mezcla de los dos tipos: bringen, brachte; denken, dachte; kennen, kannte; wissen, wusste.',
          'Irregulares que más verás: geben, gab; finden, fand; stehen, stand; sehen, sah; nehmen, nahm; schreiben, schrieb; schlafen, schlief; fahren, fuhr; ziehen, zog; beginnen, begann.',
          'Los separables se separan también en pasado: Er stand auf. Der Zug kam an.'
        ],
        examples: [
          { de: 'Er öffnete die Tür und ging hinaus.', es: 'Abrió la puerta y salió.' },
          { de: 'Es gab ein Problem, aber niemand wusste davon.', es: 'Había un problema, pero nadie lo sabía.' },
          { de: 'Sie fand eine Wohnung und zog nach Bern um.', es: 'Encontró un piso y se mudó a Berna.' }
        ],
        check: {
          question: 'Die Firma ___ früher Uhren. (produzieren)',
          options: ['produzierte', 'produzierete', 'produziert'],
          answer: 'produzierte',
          explanation: 'Regular: raíz produzier- más -te. Solo se mete una -e- extra tras -t o -d (arbeitete) y en algunos en -nen (öffnete, regnete).'
        }
      }
    ],
    writingTask: {
      prompt: 'Cuenta en cuatro frases un viaje con problemas. Usa «als», «nachdem» y «deshalb».',
      model: 'Als wir am Bahnhof ankamen, war der Zug schon abgefahren. Deshalb mussten wir zwei Stunden warten. Nachdem wir einen Kaffee getrunken hatten, kam endlich der nächste Zug. Am Ende war es doch ein schöner Tag.'
    }
  },
  u17: {
    dialogue: {
      scene: 'Un inquilino pregunta por el ascensor de la casa.',
      lines: [
        { speaker: 'Herr Bucher', de: 'Der Lift, der letzte Woche repariert wurde, ist schon wieder kaputt!', es: 'El ascensor que repararon la semana pasada ya está otra vez roto.' },
        { speaker: 'Frau Senn', de: 'Ich weiß. Der Techniker, den ich angerufen habe, kommt um drei.', es: 'Ya lo sé. El técnico al que he llamado viene a las tres.' },
        { speaker: 'Herr Bucher', de: 'Wird er heute noch repariert?', es: '¿Lo arreglan hoy?' },
        { speaker: 'Frau Senn', de: 'Ich hoffe es. Ein Ersatzteil muss bestellt werden.', es: 'Eso espero. Hay que pedir una pieza.' },
        { speaker: 'Herr Bucher', de: 'Und die Mieter, denen das Treppensteigen schwerfällt?', es: '¿Y los inquilinos a los que les cuesta subir escaleras?' },
        { speaker: 'Frau Senn', de: 'Die sind schon informiert. Ihnen wird geholfen.', es: 'Ya están avisados. Se les va a ayudar.' }
      ]
    },
    checks: {
      0: {
        question: 'La puerta está cerrada (así está ahora):',
        options: ['Die Tür ist geschlossen.', 'Die Tür wird geschlossen.', 'Die Tür wurde geschlossen.'],
        answer: 'Die Tür ist geschlossen.',
        explanation: 'Estado: sein. Si alguien la está cerrando en este momento: wird geschlossen.'
      },
      1: {
        question: 'Der Mann, ___ ich gestern getroffen habe, ist mein Nachbar.',
        options: ['den', 'der', 'dem'],
        answer: 'den',
        explanation: 'Tapa la frase principal: ich habe ihn getroffen. «ihn» es acusativo, por eso den.'
      },
      2: {
        question: 'Die Straße wurde ___ den Sturm blockiert.',
        options: ['durch', 'von', 'mit'],
        answer: 'durch',
        explanation: 'Causa sin intención: durch + acusativo. Para personas se usa von + dativo.'
      }
    },
    sections: [
      {
        title: '4. wird, wurde, würde y worden',
        summary:
          'Cuatro formas de werden que se parecen mucho. Fíjate en la diéresis y en qué hay al final de la frase: participio o infinitivo.',
        table: {
          title: 'Cómo distinguirlas',
          headers: ['Forma', 'Al final', 'Significado', 'Ejemplo'],
          rows: [
            ['wird', 'participio', 'pasiva, ahora', 'Das Haus wird gebaut.'],
            ['wurde', 'participio', 'pasiva, pasado', 'Das Haus wurde 1990 gebaut.'],
            ['ist … worden', 'worden', 'pasiva, Perfekt', 'Das Haus ist gebaut worden.'],
            ['würde', 'infinitivo', '«haría»', 'Ich würde das Haus kaufen.'],
            ['wird', 'infinitivo', 'futuro', 'Er wird das Haus kaufen.']
          ]
        },
        examples: [
          { de: 'Die Brücke wurde letztes Jahr renoviert.', es: 'El puente fue renovado el año pasado.' },
          { de: 'Ich würde lieber zu Fuß gehen.', es: 'Preferiría ir a pie.' }
        ],
        check: {
          question: 'Das Museum ___ 1950 eröffnet.',
          options: ['wurde', 'würde', 'ist'],
          answer: 'wurde',
          explanation: 'Pasiva en pasado, sin diéresis. Con «ist» faltaría worden: ist 1950 eröffnet worden.'
        }
      }
    ],
    writingTask: {
      prompt: 'Describe a tres personas o cosas con una relativa cada una: una con «der/die/das», una con «den» y una con «dem» o «der».',
      model: 'Das ist die Kollegin, die mir immer hilft. Der Film, den ich gestern gesehen habe, war lustig. Der Freund, mit dem ich wohne, kommt aus Chile.'
    }
  },
  u18: {
    dialogue: {
      scene: 'En la oficina municipal, para empadronarse.',
      lines: [
        { speaker: 'Beamtin', de: 'Guten Tag. Sie möchten sich anmelden?', es: 'Buenos días. ¿Quiere empadronarse?' },
        { speaker: 'Herr Ortiz', de: 'Ja, genau. Könnten Sie mir sagen, was ich dafür brauche?', es: 'Sí. ¿Podría decirme qué necesito?' },
        { speaker: 'Beamtin', de: 'Ihren Pass und den Mietvertrag. Ein Foto müssen Sie nicht mitbringen.', es: 'Su pasaporte y el contrato de alquiler. No hace falta que traiga foto.' },
        { speaker: 'Herr Ortiz', de: 'Wegen des Umzugs habe ich den Vertrag leider nicht dabei.', es: 'Por la mudanza no llevo el contrato encima.' },
        { speaker: 'Beamtin', de: 'Das macht nichts. Sie sollten ihn aber innerhalb einer Woche schicken.', es: 'No importa. Pero debería enviarlo en el plazo de una semana.' },
        { speaker: 'Herr Ortiz', de: 'Gern. Dürfte ich ihn auch per E-Mail schicken?', es: 'Claro. ¿Podría enviarlo también por correo electrónico?' }
      ]
    },
    checks: {
      0: {
        question: 'Du ___ das nicht bezahlen, es ist gratis.',
        options: ['musst', 'darfst', 'sollst'],
        answer: 'musst',
        explanation: '«nicht müssen» es «no hace falta». Cuidado con el inglés: you must not es du darfst nicht.'
      },
      1: {
        question: 'La forma más educada en un correo formal:',
        options: ['Könnten Sie mir bitte helfen?', 'Können Sie mir helfen?', 'Sie helfen mir bitte.'],
        answer: 'Könnten Sie mir bitte helfen?',
        explanation: 'La diéresis suaviza: könnten es «podría», como could you.'
      },
      2: {
        question: 'Trotz ___ Regens gehen wir spazieren.',
        options: ['des', 'dem', 'den'],
        answer: 'des',
        explanation: 'trotz + genitivo: der Regen, trotz des Regens.'
      }
    },
    sections: [
      {
        title: '5. lassen: dejar y mandar hacer',
        summary:
          'lassen + infinitivo, sin «zu», sirve para dos cosas: permitir algo, o encargar a otra persona que lo haga. Por eso «Ich lasse mein Auto reparieren» no es «lo reparo yo», sino «lo llevo a reparar».',
        table: {
          title: 'Usos de lassen',
          headers: ['Uso', 'Ejemplo', 'Español'],
          rows: [
            ['Encargar', 'Ich lasse mir die Haare schneiden.', 'Me corto el pelo (en la peluquería).'],
            ['Permitir', 'Sie lässt ihn allein fahren.', 'Le deja conducir solo.'],
            ['Dejar en un sitio', 'Ich habe den Schirm im Zug gelassen.', 'Me he dejado el paraguas en el tren.'],
            ['Se puede', 'Das lässt sich reparieren.', 'Se puede reparar.']
          ]
        },
        bullets: [
          'Presente: ich lasse, du lässt, er lässt, wir lassen, ihr lasst.',
          'En Perfekt con otro verbo no se usa «gelassen»: Ich habe das Auto reparieren lassen.'
        ],
        examples: [
          { de: 'Wir lassen die Heizung kontrollieren.', es: 'Mandamos revisar la calefacción.' },
          { de: 'Lass mich bitte ausreden!', es: '¡Déjame terminar, por favor!' }
        ],
        check: {
          question: 'El técnico te arregla la bici. ¿Qué dices?',
          options: ['Ich lasse mein Velo reparieren.', 'Ich repariere mein Velo.', 'Ich lasse mein Velo zu reparieren.'],
          answer: 'Ich lasse mein Velo reparieren.',
          explanation: 'Lo hace otro: lassen + infinitivo sin zu. Es como have something repaired en inglés.'
        }
      },
      {
        title: '6. Escribir un correo formal',
        summary:
          'En un correo formal se repiten siempre las mismas fórmulas, y muchas llevan un verbo con preposición fija. Apréndelas enteras: te sirven para la Aufgabe 3 de Schreiben y para cualquier trámite.',
        table: {
          title: 'Verbos con preposición para quejarse, pedir y organizar',
          headers: ['Verbo', 'Español', 'Ejemplo'],
          rows: [
            ['bitten um + Akk', 'pedir', 'Ich bitte um eine Antwort.'],
            ['sich beschweren über + Akk', 'quejarse de', 'Ich beschwere mich über den Lärm.'],
            ['sich kümmern um + Akk', 'encargarse de', 'Ich kümmere mich um die Tickets.'],
            ['teilnehmen an + Dat', 'participar en', 'Ich nehme am Kurs teil.'],
            ['abhängen von + Dat', 'depender de', 'Das hängt vom Wetter ab.']
          ]
        },
        bullets: [
          'Saludo: Sehr geehrte Frau Keller, o Sehr geehrter Herr Keller, y la frase siguiente empieza en minúscula. Si no sabes el nombre: Sehr geehrte Damen und Herren.',
          'Para agradecer por adelantado: Vielen Dank im Voraus. Voraus va con mayúscula y con una sola r.',
          'absagen es cancelar y verschieben, aplazar.',
          'Despedida: Mit freundlichen Grüßen, sin coma detrás.'
        ],
        examples: [
          { de: 'Leider muss ich den Termin am Montag absagen.', es: 'Lamentablemente tengo que cancelar la cita del lunes.' },
          { de: 'Ich bitte um Prüfung, ob ein anderer Termin möglich ist.', es: 'Le ruego que compruebe si es posible otra cita.' },
          { de: 'Vielen Dank im Voraus für Ihre Hilfe.', es: 'Muchas gracias de antemano por su ayuda.' }
        ],
        check: {
          question: 'Ich möchte mich ___ die kaputte Heizung beschweren.',
          options: ['über', 'um', 'von'],
          answer: 'über',
          explanation: 'sich beschweren über + acusativo: quejarse de algo.'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe un correo formal de tres frases: pide una cita, explica el motivo con «wegen» y pregunta algo con «könnten» o «dürfte».',
      model: 'Sehr geehrte Frau Meier, wegen meines Umzugs brauche ich einen Termin für die Anmeldung. Könnten Sie mir bitte sagen, welche Unterlagen ich mitbringen muss? Mit freundlichen Grüßen'
    }
  },
  u19: {
    dialogue: {
      scene: 'Dos amigos sueñan con cambiar de vida.',
      lines: [
        { speaker: 'Gabi', de: 'Was würdest du machen, wenn du ein Jahr frei hättest?', es: '¿Qué harías si tuvieras un año libre?' },
        { speaker: 'Urs', de: 'Ich würde nach Norwegen fahren, um die Fjorde zu sehen.', es: 'Me iría a Noruega para ver los fiordos.' },
        { speaker: 'Gabi', de: 'Ganz allein? Das wäre mir zu einsam.', es: '¿Tú solo? Para mí sería demasiado solitario.' },
        { speaker: 'Urs', de: 'Ich könnte einen Kollegen fragen. Der reist auch gern.', es: 'Podría preguntarle a un compañero. También le gusta viajar.' },
        { speaker: 'Gabi', de: 'An deiner Stelle würde ich früh buchen, damit es nicht so teuer wird.', es: 'Yo en tu lugar reservaría pronto, para que no salga tan caro.' },
        { speaker: 'Urs', de: 'Ich wünschte, ich hätte dein Talent zum Planen!', es: '¡Ojalá tuviera tu talento para planificar!' }
      ]
    },
    checks: {
      0: {
        question: 'Ich spreche langsam, ___ du mich verstehst. (para que)',
        options: ['damit', 'um', 'weil'],
        answer: 'damit',
        explanation: 'Yo hablo y tú entiendes: dos sujetos, así que damit. «um … zu» solo vale con el mismo sujeto.'
      },
      1: {
        question: 'Wenn ich reich ___, würde ich weniger arbeiten.',
        options: ['wäre', 'bin', 'war'],
        answer: 'wäre',
        explanation: 'sein tiene forma propia: wäre, como if I were rich.'
      },
      2: {
        question: 'Ich kenne ___ nicht. (der Kunde)',
        options: ['den Kunden', 'den Kunde', 'der Kunde'],
        answer: 'den Kunden',
        explanation: 'Masculino en -e: fuera del nominativo lleva -n.'
      }
    },
    sections: [
      {
        title: '4. Lo que habría pasado: hätte y wäre con participio',
        summary:
          'Para hablar de algo que ya no se puede cambiar, usa hätte o wäre con el participio. El auxiliar es el mismo que en el Perfekt: con verbos de movimiento, wäre.',
        table: {
          title: 'De lo real a lo irreal',
          headers: ['Pasó', 'Habría pasado'],
          rows: [
            ['Ich habe dich nicht angerufen.', 'Ich hätte dich gern angerufen.'],
            ['Wir sind mit dem Auto gefahren.', 'Mit dem Zug wären wir schneller gewesen.'],
            ['Ich wusste das nicht.', 'Wenn ich das gewusst hätte, wäre ich gekommen.']
          ]
        },
        examples: [
          { de: 'Wenn du mich gefragt hättest, hätte ich dir geholfen.', es: 'Si me hubieras preguntado, te habría ayudado.' },
          { de: 'Ohne Stau wären wir pünktlich gewesen.', es: 'Sin atasco habríamos llegado a tiempo.' }
        ],
        check: {
          question: 'Ohne dich ___ ich zu spät gekommen.',
          options: ['wäre', 'hätte', 'würde'],
          answer: 'wäre',
          explanation: 'kommen forma el Perfekt con sein, así que aquí toca wäre.'
        }
      }
    ],
    writingTask: {
      prompt: 'Completa con tres frases: qué harías con más tiempo, un consejo a un amigo («An deiner Stelle …») y para qué aprendes alemán («um … zu»).',
      model: 'Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen. An deiner Stelle würde ich mit dem Chef sprechen. Ich lerne Deutsch, um in der Schweiz arbeiten zu können.'
    }
  },
  u20: {
    dialogue: {
      scene: 'Una pareja decide cómo celebrar un cumpleaños.',
      lines: [
        { speaker: 'Vera', de: 'Entweder feiern wir zu Hause oder wir mieten einen Raum.', es: 'O lo celebramos en casa o alquilamos una sala.' },
        { speaker: 'Olaf', de: 'Ein Raum ist zwar teurer, aber wir haben mehr Platz.', es: 'Una sala es más cara, pero tenemos más sitio.' },
        { speaker: 'Vera', de: 'Stimmt. Sowohl deine Familie als auch meine Freunde kommen.', es: 'Es verdad. Vienen tanto tu familia como mis amigos.' },
        { speaker: 'Olaf', de: 'Der Raum muss aber bald reserviert werden.', es: 'Pero hay que reservar la sala pronto.' },
        { speaker: 'Vera', de: 'Statt lange zu diskutieren, rufe ich gleich an!', es: 'En vez de discutir tanto, ¡llamo ahora mismo!' },
        { speaker: 'Olaf', de: 'Aber nicht, ohne nach dem Preis zu fragen!', es: '¡Pero no sin preguntar el precio!' }
      ]
    },
    checks: {
      0: {
        question: 'Ich trinke ___ Kaffee noch Tee.',
        options: ['weder', 'entweder', 'nicht'],
        answer: 'weder',
        explanation: 'weder … noch es «ni … ni» y ya niega: no añadas nicht ni kein.'
      },
      1: {
        question: 'Die Rechnung muss heute ___.',
        options: ['bezahlt werden', 'werden bezahlt', 'bezahlen werden'],
        answer: 'bezahlt werden',
        explanation: 'Modal en posición 2 y, al final, participio + werden. Es el must be paid del inglés.'
      },
      2: {
        question: 'Er ging, ohne ___.',
        options: ['etwas zu sagen', 'sagen etwas', 'etwas sagen'],
        answer: 'etwas zu sagen',
        explanation: 'ohne … zu + infinitivo al final. El complemento va antes de zu.'
      }
    },
    sections: [
      {
        title: '4. Matizar: zwar … aber, einerseits … andererseits',
        summary:
          'Son perfectos para la Aufgabe 2 de Schreiben, porque muestran que ves los dos lados. «zwar» va después del verbo y anuncia el «aber». «einerseits» y «andererseits» suelen abrir la frase, y entonces el verbo va justo detrás.',
        table: {
          title: 'Dos formas de comparar puntos de vista',
          headers: ['Conector', 'Ejemplo'],
          rows: [
            ['zwar …, aber …', 'Die Wohnung ist zwar klein, aber sie liegt zentral.'],
            ['einerseits …, andererseits …', 'Einerseits spare ich Geld, andererseits brauche ich mehr Zeit.']
          ]
        },
        examples: [
          { de: 'Online-Kurse sind zwar praktisch, aber mir fehlt der Kontakt.', es: 'Los cursos en línea son prácticos, sí, pero echo de menos el contacto.' },
          { de: 'Einerseits mag ich die Stadt, andererseits ist sie mir zu laut.', es: 'Por un lado me gusta la ciudad, por otro me resulta demasiado ruidosa.' }
        ],
        check: {
          question: 'Das Hotel war ___ günstig, aber sehr laut.',
          options: ['zwar', 'weder', 'sowohl'],
          answer: 'zwar',
          explanation: 'zwar concede una parte y aber trae la objeción: «es cierto que era barato, pero …».'
        }
      }
    ],
    writingTask: {
      prompt: '¿Vivir en la ciudad o en el campo? Escribe tres frases con «einerseits … andererseits», «zwar … aber» y «weder … noch».',
      model: 'Einerseits ist das Leben in der Stadt spannend, andererseits ist es teuer. Auf dem Land ist es zwar ruhig, aber man braucht ein Auto. In meinem Dorf gibt es weder ein Kino noch ein Café.'
    }
  },
  u21: {
    dialogue: {
      scene: 'Una inmobiliaria enseña un piso.',
      lines: [
        { speaker: 'Maklerin', de: 'Das ist die Wohnung, von der ich Ihnen erzählt habe.', es: 'Este es el piso del que le hablé.' },
        { speaker: 'Frau Lang', de: 'Schön! Wissen Sie, ob die Küche neu ist?', es: '¡Qué bonito! ¿Sabe si la cocina es nueva?' },
        { speaker: 'Maklerin', de: 'Ja, die renovierte Küche ist das, was den meisten gefällt.', es: 'Sí, la cocina reformada es lo que más gusta a la gente.' },
        { speaker: 'Frau Lang', de: 'Gibt es einen Ort, wo ich mein Velo abstellen kann?', es: '¿Hay algún sitio donde pueda dejar la bici?' },
        { speaker: 'Maklerin', de: 'Im Keller. Laut Hausordnung darf dort jeder zwei Velos haben.', es: 'En el sótano. Según las normas, cada uno puede tener allí dos bicis.' },
        { speaker: 'Frau Lang', de: 'Gut. Das ist alles, was ich wissen wollte.', es: 'Bien. Es todo lo que quería saber.' }
      ]
    },
    checks: {
      0: {
        question: 'Weißt du, wo ___?',
        options: ['er wohnt', 'wohnt er', 'er wohnen'],
        answer: 'er wohnt',
        explanation: 'Pregunta indirecta: verbo al final. También en inglés cambia el orden: where he lives, no where does he live.'
      },
      1: {
        question: 'Der Bus, ___ ich warte, hat Verspätung. (warten auf)',
        options: ['auf den', 'auf dem', 'den'],
        answer: 'auf den',
        explanation: 'La preposición del verbo no desaparece: warten auf + acusativo, der Bus, auf den.'
      }
    },
    sections: [
      {
        title: '3. Relativas con wo y was',
        summary:
          'Para lugares puedes usar «wo» en vez de in dem o in der. Y «was» sustituye a der, die, das cuando no hay un sustantivo concreto: después de alles, etwas, nichts, das, o de una frase entera.',
        table: {
          title: 'Cuándo se usan',
          headers: ['Relativo', 'Después de', 'Ejemplo'],
          rows: [
            ['wo', 'un lugar', 'Das ist die Stadt, wo ich geboren bin.'],
            ['was', 'alles, etwas, nichts, vieles', 'Das ist alles, was ich weiß.'],
            ['was', 'das', 'Ich mache das, was mir gefällt.'],
            ['was', 'toda la frase anterior', 'Er kommt nicht, was ich schade finde.']
          ]
        },
        examples: [
          { de: 'Das Dorf, wo meine Eltern leben, ist sehr klein.', es: 'El pueblo donde viven mis padres es muy pequeño.' },
          { de: 'Es gibt nichts, was mich stört.', es: 'No hay nada que me moleste.' }
        ],
        check: {
          question: 'Das ist alles, ___ ich brauche.',
          options: ['was', 'das', 'wo'],
          answer: 'was',
          explanation: 'Después de alles, etwas y nichts va was. «dass» con dos eses sería otra cosa: el «que» de creo que.'
        }
      }
    ],
    writingTask: {
      prompt: 'Escribe tres frases: una pregunta indirecta con «ob», una relativa con preposición y una con «alles, was».',
      model: 'Ich weiß nicht, ob im Kurs noch Plätze frei sind. Das ist der Lehrer, mit dem ich gesprochen habe. Das ist alles, was ich bisher gelernt habe.'
    }
  },
  u22: {
    dialogue: {
      scene: 'Como en Sprechen Teil 1: dos personas planean una excursión.',
      lines: [
        { speaker: 'Ella', de: 'Wie wäre es, wenn wir am Sonntag an den See fahren?', es: '¿Qué tal si vamos el domingo al lago?' },
        { speaker: 'Ivo', de: 'Gute Idee! Allerdings soll es am Sonntag regnen.', es: '¡Buena idea! Aunque dicen que el domingo va a llover.' },
        { speaker: 'Ella', de: 'Da hast du recht. Dann lieber am Samstag?', es: 'Tienes razón. ¿Entonces mejor el sábado?' },
        { speaker: 'Ivo', de: 'Einverstanden. Je früher wir losfahren, desto weniger Leute sind dort.', es: 'De acuerdo. Cuanto antes salgamos, menos gente habrá.' },
        { speaker: 'Ella', de: 'Ich kümmere mich um das Essen. Könntest du die Tickets kaufen?', es: 'Yo me encargo de la comida. ¿Podrías comprar los billetes?' },
        { speaker: 'Ivo', de: 'Kein Problem. Dann halten wir fest: Samstag, acht Uhr, am Bahnhof.', es: 'Sin problema. Entonces quedamos así: sábado, a las ocho, en la estación.' }
      ]
    },
    checks: {
      0: {
        question: 'Je länger ich warte, desto ___.',
        options: ['nervöser werde ich', 'ich werde nervöser', 'werde ich nervöser'],
        answer: 'nervöser werde ich',
        explanation: 'desto + comparativo + verbo + sujeto. El comparativo va pegado a desto.'
      },
      1: {
        question: 'Quieres rechazar una idea con educación:',
        options: ['Das ist eine gute Idee, aber …', 'Nein, das will ich nicht.', 'Das ist falsch.'],
        answer: 'Das ist eine gute Idee, aber …',
        explanation: 'En Sprechen Teil 1 suma reaccionar a la idea del otro antes de proponer la tuya.'
      }
    },
    sections: [
      {
        title: '3. Contrastar ideas: jedoch, allerdings, dagegen, während',
        summary:
          'Con esto evitas repetir «aber» en todas las frases. «jedoch», «allerdings» y «dagegen» son adverbios: si abren la frase, el verbo va detrás. «während» también puede contrastar, y manda el verbo al final.',
        table: {
          title: 'Alternativas a aber',
          headers: ['Conector', 'Español', 'Ejemplo'],
          rows: [
            ['jedoch', 'sin embargo', 'Der Kurs ist gut, jedoch ist er teuer.'],
            ['allerdings', 'eso sí, aunque', 'Ich komme gern. Allerdings erst um acht.'],
            ['dagegen', 'en cambio', 'Ich mag Tee. Mein Bruder dagegen trinkt nur Kaffee.'],
            ['während', 'mientras que', 'Er ist ruhig, während sie viel redet.']
          ]
        },
        examples: [
          { de: 'Das Angebot ist interessant. Allerdings habe ich noch eine Frage.', es: 'La oferta es interesante. Eso sí, todavía tengo una pregunta.' },
          { de: 'Früher schrieb man Briefe, während man heute Nachrichten schickt.', es: 'Antes se escribían cartas, mientras que hoy se mandan mensajes.' }
        ],
        check: {
          question: 'Die Idee ist gut. Allerdings ___.',
          options: ['kostet sie viel', 'sie kostet viel', 'sie viel kostet'],
          answer: 'kostet sie viel',
          explanation: '«Allerdings» ocupa la posición 1: verbo y luego sujeto.'
        }
      }
    ],
    writingTask: {
      prompt: 'Planifica una fiesta con un amigo. Escribe cuatro frases: una propuesta, una objeción con «allerdings», un acuerdo y un reparto de tareas.',
      model: 'Wie wäre es, wenn wir im Park feiern? Allerdings könnte es regnen. Einverstanden, dann feiern wir bei mir. Ich kaufe die Getränke und du bringst Musik mit.'
    }
  },
  u23: {
    dialogue: {
      scene: 'Dos candidatos hablan justo antes del examen oral.',
      lines: [
        { speaker: 'Sami', de: 'Bist du auch so nervös?', es: '¿Tú también estás tan nerviosa?' },
        { speaker: 'Rosa', de: 'Ein bisschen. Obwohl ich viel geübt habe, habe ich Angst vor den Fragen.', es: 'Un poco. Aunque he practicado mucho, me dan miedo las preguntas.' },
        { speaker: 'Sami', de: 'Wenn du etwas nicht verstehst, bitte einfach um Wiederholung.', es: 'Si no entiendes algo, pide simplemente que lo repitan.' },
        { speaker: 'Rosa', de: 'Stimmt. Ein kleiner Fehler ist auch kein großes Problem.', es: 'Es verdad. Un pequeño error tampoco es un gran problema.' },
        { speaker: 'Sami', de: 'Genau. Hauptsache, wir reden miteinander und hören gut zu.', es: 'Exacto. Lo importante es que hablemos entre nosotros y escuchemos bien.' },
        { speaker: 'Rosa', de: 'Viel Erfolg! Nach der Prüfung trinken wir einen starken Kaffee.', es: '¡Mucha suerte! Después del examen nos tomamos un café bien fuerte.' }
      ]
    },
    checks: {
      0: {
        question: 'Ich danke der ___ Kollegin. (nett)',
        options: ['netten', 'nette', 'netter'],
        answer: 'netten',
        explanation: 'danken pide dativo: der netten Kollegin. En dativo con artículo, siempre -en.'
      },
      1: {
        question: 'Ich trinke gern ___ Tee. (heiß; der Tee)',
        options: ['heißen', 'heiße', 'heißer'],
        answer: 'heißen',
        explanation: 'Sin artículo, el adjetivo toma la terminación de «den»: den Tee, heißen Tee.'
      },
      2: {
        question: 'En Lesen no sabes una respuesta y queda un minuto. ¿Qué haces?',
        options: ['Marco una opción', 'La dejo en blanco', 'Escribo «no sé»'],
        answer: 'Marco una opción',
        explanation: 'Una respuesta equivocada no resta, así que nunca dejes huecos.'
      }
    },
    writingTask: {
      prompt: 'Escribe un correo de cuatro frases a un amigo sobre tu examen: cómo te has preparado, qué te cuesta más y qué harás después. Usa tres adjetivos delante de sustantivos.',
      model: 'Liebe Ana, in zwei Wochen habe ich meine wichtige Prüfung. Ich habe jeden zweiten Tag gelernt und viele kurze Texte geschrieben. Am schwierigsten finde ich lange Hörtexte. Danach fahre ich für ein ruhiges Wochenende ans Meer. Liebe Grüße'
    }
  }
};
