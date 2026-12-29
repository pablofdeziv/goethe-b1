import type { ExamGuide } from './types';

export const SCHREIBEN_GUIDE: ExamGuide = {
  module: 'schreiben',
  label: 'Schreiben',
  summary: 'Tres textos cortos en 60 minutos. Cada uno tiene una estructura fija: apréndetela y el día del examen solo cambias el contenido.',
  facts: [
    '60 minutos para los tres textos, sin diccionario ni móvil.',
    'Puedes hacerlos en el orden que quieras.',
    'En papel solo cuenta lo que pasas a la hoja de respuestas (Antwortbogen), no el borrador.',
    'Te corrigen dos personas por separado y se hace la media.'
  ],
  scoring: {
    title: 'Cómo te puntúan',
    lines: [
      'Erfüllung (cumplir la tarea): responder a todo lo que piden, con la extensión y el trato adecuados.',
      'Kohärenz (orden): que el texto se siga bien y las frases estén unidas.',
      'Wortschatz (vocabulario): variado y adecuado al tema.',
      'Strukturen (gramática): verbo en su sitio, casos, tiempos y ortografía.',
      'En las tareas 1 y 2 cada criterio vale 10 puntos. En la 3, los dos primeros valen 4 y los otros dos, 6.',
      'Cada criterio se puntúa de A (todo) a E (nada). Con una C en todo te quedas en 50 y suspendes: necesitas varias B.',
      'Si escribes menos de la mitad de las palabras o no hablas del tema, la tarea entera vale 0.'
    ]
  },
  timePlan: [
    { minutes: '20 min', task: 'Aufgabe 1: 3 para apuntar ideas, 13 para escribir y 4 para revisar' },
    { minutes: '25 min', task: 'Aufgabe 2: 5 para apuntar ideas, 15 para escribir y 5 para revisar' },
    { minutes: '15 min', task: 'Aufgabe 3: 2 para apuntar ideas, 9 para escribir y 4 para revisar' }
  ],
  parts: [
    {
      id: 'a1',
      name: 'Aufgabe 1',
      title: 'Correo a un amigo',
      minutes: '20 min',
      points: 40,
      what: 'Un correo de unas 80 palabras a un amigo o una amiga, de «du». Te dan tres puntos y tienes que responder a los tres.',
      steps: [
        'Subraya el verbo de cada punto. «Beschreiben» es describir, «begründen» es decir por qué y «einen Vorschlag machen» es proponer algo.',
        'Apunta dos o tres palabras en alemán para cada punto. No escribas frases en el borrador.',
        'Dedica unas dos frases a cada punto, en el mismo orden del enunciado.',
        'Añade el saludo, una frase de entrada y la despedida: son siempre casi iguales.',
        'Marca en el enunciado cada punto que ya has respondido.'
      ],
      mistakes: [
        'Olvidar un punto. Cuesta más que varios fallos de gramática.',
        'Mezclar «du» (tú) y «Sie» (usted).',
        'Describir cuando piden una razón: «begründen» necesita un «weil» o un «denn» (los dos significan «porque»).',
        'Pasar de 100 palabras: no da más puntos y te quita tiempo.'
      ],
      template: {
        tip: 'Después de «weil» (porque), el verbo va al final: «weil ich keine Zeit habe». El punto 1 sirve para contar algo pasado; si te piden otra cosa, cambia esa frase.',
        lines: [
          { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
          { role: 'Entrada', de: 'wie geht es dir? Mir geht es gut.', es: '¿cómo estás? Yo estoy bien.' },
          { role: 'Punto 1: describir', de: '___ war sehr schön. Zuerst haben wir ___, und danach haben wir ___.', es: '___ estuvo muy bien. Primero ___, y después ___.' },
          { role: 'Punto 2: dar una razón', de: 'Am besten hat mir ___ gefallen, weil ___.', es: 'Lo que más me gustó fue ___, porque ___.' },
          { role: 'Punto 3: proponer', de: 'Hast du am ___ Zeit? Wir könnten zusammen ___.', es: '¿Tienes tiempo el ___? Podríamos ___ juntos.' },
          { role: 'Cierre', de: 'Ich freue mich auf deine Antwort.', es: 'Espero tu respuesta.' },
          { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
        ]
      },
      task: {
        prompt: 'Sie waren am Samstag auf einem Konzert. Ihr Freund Tom konnte nicht mitkommen, weil er arbeiten musste. Schreiben Sie ihm eine E-Mail.',
        bullets: [
          'Beschreiben Sie: Wie war das Konzert?',
          'Begründen Sie: Was hat Ihnen am besten gefallen und warum?',
          'Machen Sie einen Vorschlag für ein Treffen.'
        ]
      },
      structure: [
        { role: 'Saludo', de: 'Lieber Tom,', alt: ['Liebe Jana, (a una chica)', 'Hallo Tom,'] },
        {
          role: 'Entrada',
          de: 'wie geht es dir? Schade, dass du am Samstag arbeiten musstest!',
          alt: ['vielen Dank für deine Nachricht!', 'ich habe lange nichts von dir gehört.']
        },
        {
          role: 'Punto 1: describir',
          de: 'Das Konzert war super! Es hat um acht Uhr angefangen, und die Band hat mehr als zwei Stunden gespielt. Es waren sehr viele Leute da. Danach sind wir noch etwas trinken gegangen.',
          alt: ['Zuerst haben wir …, danach …']
        },
        {
          role: 'Punto 2: dar una razón',
          de: 'Am besten hat mir das letzte Lied gefallen, weil wir alle zusammen gesungen haben.',
          alt: ['Besonders toll war …, denn …', 'Ich habe mich sehr gefreut, weil …']
        },
        {
          role: 'Punto 3: proponer',
          de: 'Hast du am nächsten Sonntag Zeit? Wir könnten zusammen bei mir kochen. Dann zeige ich dir auch die Fotos vom Konzert.',
          alt: ['Wollen wir uns am … treffen?', 'Was hältst du davon, wenn wir …?']
        },
        { role: 'Cierre', de: 'Schreib mir bald!', alt: ['Ich freue mich auf deine Antwort.', 'Sag mir bitte bis Freitag, ob du kommen kannst.'] },
        { role: 'Despedida y nombre', de: 'Liebe Grüße\nAlex', alt: ['Viele Grüße', 'Bis bald'] }
      ],
      phrases: [
        { de: 'Es tut mir leid, dass ich nicht kommen konnte.', es: 'Siento no haber podido ir.' },
        { de: 'Stell dir vor, ich habe eine neue Wohnung gefunden!', es: '¡Imagínate, he encontrado piso nuevo!' },
        { de: 'Am besten hat mir … gefallen, weil …', es: 'Lo que más me ha gustado es …, porque …' },
        { de: 'Wir könnten zusammen …', es: 'Podríamos … juntos.' }
      ]
    },
    {
      id: 'a2',
      name: 'Aufgabe 2',
      title: 'Tu opinión en un foro',
      minutes: '25 min',
      points: 40,
      what: 'Un comentario de unas 80 palabras sobre un tema. Lees la opinión de otra persona y escribes la tuya.',
      steps: [
        'En el modelo oficial no hay puntos que te guíen: solo pone «Schreiben Sie nun Ihre Meinung» (escriba ahora su opinión). La estructura la pones tú.',
        'Decide en un minuto si estás a favor o en contra. Elige lo que sepas decir en alemán, aunque no sea lo que piensas.',
        'Apunta una razón, un ejemplo tuyo y un argumento del otro lado.',
        'Escribe en este orden: reacción, opinión y razón, ejemplo, la otra cara y conclusión.',
        'Une las ideas con «weil» (porque), «deshalb» (por eso), «trotzdem» (aun así) o «zum Beispiel» (por ejemplo).'
      ],
      mistakes: [
        'Hablar del tema sin decir qué opinas tú.',
        'Escribirlo como un correo. Es un comentario: no necesita saludo ni despedida.',
        'Poner el verbo mal después del conector: con «weil» (porque) y «dass» (que) va al final; después de «deshalb» (por eso) y «trotzdem» (aun así) va justo detrás.',
        'Repetir «Ich finde» (me parece) en cada frase.'
      ],
      template: {
        tip: 'Todos los huecos que siguen a «dass» (que) son una frase con el verbo al final: «dass Bargeld wichtig ist».',
        lines: [
          { role: 'Reaccionar', de: 'Ich habe den Kommentar von ___ gelesen und finde das Thema sehr interessant.', es: 'He leído el comentario de ___ y el tema me parece muy interesante.' },
          { role: 'Opinión', de: 'Ich bin der Meinung, dass ___.', es: 'Opino que ___.' },
          { role: 'Razón', de: 'Ein wichtiger Grund ist, dass ___.', es: 'Una razón importante es que ___.' },
          { role: 'Ejemplo', de: 'In meinem Heimatland ist es zum Beispiel so, dass ___.', es: 'En mi país, por ejemplo, ocurre que ___.' },
          { role: 'La otra cara', de: 'Einerseits stimmt es, dass ___. Andererseits darf man nicht vergessen, dass ___.', es: 'Por un lado es verdad que ___. Por otro, no hay que olvidar que ___.' },
          { role: 'Conclusión', de: 'Deshalb denke ich, dass ___.', es: 'Por eso pienso que ___.' }
        ]
      },
      task: {
        prompt: 'Im Forum einer Online-Zeitung lesen Sie diesen Kommentar von Leon: „Bargeld braucht heute niemand mehr. Man kann doch überall mit der Karte oder dem Handy bezahlen!“ Schreiben Sie nun Ihre Meinung.',
        bullets: []
      },
      structure: [
        {
          role: 'Reaccionar',
          de: 'Ich habe Leons Kommentar gelesen, aber ich bin nicht seiner Meinung.',
          alt: ['Ich bin der gleichen Meinung wie Leon.', 'Das Thema finde ich sehr interessant.']
        },
        {
          role: 'Opinión y razón',
          de: 'Ich finde, dass wir Bargeld weiter brauchen, weil nicht alle Menschen mit dem Handy bezahlen können.',
          alt: ['Meiner Meinung nach sollte man …', 'Ich bin dafür / dagegen, dass …']
        },
        {
          role: 'Ejemplo tuyo',
          de: 'Meine Großmutter zum Beispiel hat kein Smartphone. Sie bezahlt im Supermarkt immer bar und weiß so genau, wie viel sie ausgibt.',
          alt: ['Aus eigener Erfahrung weiß ich, dass …', 'In meinem Heimatland …']
        },
        {
          role: 'La otra cara',
          de: 'Natürlich ist es praktisch, mit der Karte zu bezahlen. Man muss kein Geld holen und es geht schneller.',
          alt: ['Einerseits …, andererseits …', 'Ein Nachteil ist aber, dass …']
        },
        {
          role: 'Conclusión',
          de: 'Trotzdem sollte jeder selbst entscheiden können, wie er bezahlt. Deshalb bin ich dagegen, dass man das Bargeld abschafft.',
          alt: ['Deshalb denke ich, dass …', 'Zusammenfassend kann man sagen, dass …']
        }
      ],
      phrases: [
        { de: 'Da hat Leon recht.', es: 'En eso Leon tiene razón.' },
        { de: 'Das sehe ich anders.', es: 'Yo lo veo de otra manera.' },
        { de: 'Ein großer Vorteil ist, dass …', es: 'Una gran ventaja es que …' },
        { de: 'Man darf nicht vergessen, dass …', es: 'No hay que olvidar que …' }
      ]
    },
    {
      id: 'a3',
      name: 'Aufgabe 3',
      title: 'Correo formal corto',
      minutes: '15 min',
      points: 20,
      what: 'Un mensaje de unas 40 palabras, de «Sie». Lo habitual es disculparse, explicar el motivo o pedir algo con educación.',
      steps: [
        'Mira a quién escribes y si es hombre o mujer: «Sehr geehrter Herr …» (estimado señor …) o «Sehr geehrte Frau …» (estimada señora …).',
        'Escribe el motivo en la primera o la segunda frase.',
        'Da una razón concreta con «weil».',
        'Termina con una petición educada y la despedida completa.',
        'Para ahí: con cuatro o cinco frases ya tienes 40 palabras.'
      ],
      mistakes: [
        'Dejarla para el final y quedarte sin tiempo: son 20 puntos por 40 palabras.',
        'Usar «du» (tú), «dein» (tu) o «Liebe Grüße» (un abrazo).',
        'Escribir en minúscula «Sie» (usted) o «Ihnen» (a usted).',
        'Olvidar el saludo o la despedida: también cuentan.'
      ],
      template: {
        tip: 'Con usted todo va en mayúscula: «Sie» (usted), «Ihnen» (a usted), «Ihr» (su).',
        lines: [
          { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
          { role: 'Motivo y razón', de: 'leider kann ich am ___ nicht kommen, weil ich ___ muss.', es: 'por desgracia no puedo ir el ___, porque tengo que ___.' },
          { role: 'Disculpa', de: 'Das tut mir sehr leid.', es: 'Lo siento mucho.' },
          { role: 'Petición', de: 'Könnten Sie mir bitte ___? / Könnten wir einen neuen Termin finden?', es: '¿Podría usted ___, por favor? / ¿Podríamos buscar otra fecha?' },
          { role: 'Cierre', de: 'Vielen Dank für Ihr Verständnis.', es: 'Muchas gracias por su comprensión.' },
          { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
        ]
      },
      task: {
        prompt: 'Sie machen einen Kochkurs, aber am Dienstag können Sie nicht kommen. Schreiben Sie an den Kursleiter, Herrn Vogel. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.',
        bullets: []
      },
      structure: [
        { role: 'Saludo', de: 'Sehr geehrter Herr Vogel,', alt: ['Sehr geehrte Frau Vogel,', 'Sehr geehrte Damen und Herren, (si no sabes el nombre)'] },
        {
          role: 'Motivo y razón',
          de: 'leider kann ich am Dienstag nicht zum Kochkurs kommen, weil ich für meine Firma nach Bern fahren muss.',
          alt: ['ich schreibe Ihnen, weil …']
        },
        { role: 'Disculpa', de: 'Das tut mir sehr leid.', alt: ['Ich bitte um Entschuldigung.', 'Ich hoffe auf Ihr Verständnis.'] },
        {
          role: 'Petición',
          de: 'Könnten Sie mir bitte die Rezepte per E-Mail schicken?',
          alt: ['Könnten wir den Termin auf … verschieben?', 'Wäre es möglich, einen neuen Termin zu bekommen?']
        },
        { role: 'Cierre', de: 'Vielen Dank im Voraus.', alt: ['Ich freue mich auf Ihre Antwort.'] },
        { role: 'Despedida y nombre', de: 'Mit freundlichen Grüßen\nAlex Ruiz' }
      ]
    }
  ],
  finalCheck: [
    '¿He respondido a todo lo que piden?',
    '¿El verbo está en segunda posición, y al final después de «weil» (porque), «dass» (que) y «wenn» (si, cuando)?',
    '¿Los sustantivos llevan mayúscula?',
    '¿Uso solo «du» (tú) o solo «Sie» (usted) en todo el texto?',
    '¿Llego a unas 80, 80 y 40 palabras?',
    'Después del saludo con coma, ¿sigo en minúscula? Y después de «Grüße», ¿sin coma?'
  ],
  voices: [
    {
      text: 'En casa sus textos salían bien, pero en el examen suspendió Schreiben por poco: le fallaron la precisión con nervios y la velocidad. Recomienda escribir al menos una frase al día y revisar géneros y declinaciones.',
      source: 'Relato de examen en Latinas en Alemania',
      url: 'https://www.latinasenalemania.com/post/preparaci%C3%B3n-del-examen-goethe-b1-mi-experiencia-real'
    },
    {
      text: 'Aconseja textos breves y sencillos, aprovechando palabras del propio enunciado.',
      source: 'Relato de examen en Múnich, 2023',
      url: 'https://escapesanddiaries.com/b1-german-exam-and-certificate-all-you-need-to-know/'
    },
    {
      text: 'Sacó el máximo: saludos y despedidas de memoria, unas pocas frases para opinar, vocabulario variado y responder a todo.',
      source: 'Relato de examen en Der graue Schmetterling',
      url: 'https://dergraueschmetterling.wordpress.com/category/goethe-b1/'
    },
    {
      text: 'Hizo el examen por ordenador y le despistó el teclado alemán, con la Y y la Z cambiadas. Si el tuyo es digital, practica antes con él.',
      source: 'Relato de examen en Berlín, 2021',
      url: 'https://polarpersonal.medium.com/my-path-to-the-goethe-zertificat-b1-3fc8716e2fbe'
    }
  ],
  recallFrom: 'es',
  recall: [
    { es: 'Saludo formal a una mujer, de apellido Weber', de: 'Sehr geehrte Frau Weber,' },
    { es: 'Despedida formal', de: 'Mit freundlichen Grüßen' },
    { es: 'Despedida a un amigo', de: 'Liebe Grüße' },
    { es: 'Ofrecer un plan: «Podríamos cocinar juntos.»', de: 'Wir könnten zusammen kochen.' },
    { es: 'Dar una razón: «Lo que más me gustó fue la comida, porque estaba muy buena.»', de: 'Am besten hat mir das Essen gefallen, weil es sehr gut war.' },
    { es: 'Opinar: «En mi opinión, se debería comer menos carne.»', de: 'Meiner Meinung nach sollte man weniger Fleisch essen.' },
    { es: 'La otra cara: «Una desventaja es que cuesta mucho.»', de: 'Ein Nachteil ist, dass es viel kostet.' },
    { es: 'Disculparte de usted: «Por desgracia no puedo ir, porque tengo que trabajar.»', de: 'Leider kann ich nicht kommen, weil ich arbeiten muss.' },
    { es: 'Pedir con educación: «¿Podríamos aplazar la cita?»', de: 'Könnten wir den Termin verschieben?' }
  ],
  quiz: [
    {
      question: 'En la Aufgabe 1 no sabes cómo decir uno de los tres puntos. ¿Qué haces?',
      options: ['Lo respondo con una frase sencilla', 'Lo salto y escribo más de los otros dos', 'Lo escribo en inglés'],
      answer: 'Lo respondo con una frase sencilla',
      explanation: 'Un punto sin responder baja la nota de Erfüllung (cumplir la tarea). Una frase simple ya cuenta.'
    },
    {
      question: '¿Qué pasa si escribes 30 palabras en una tarea de 80?',
      options: ['La tarea vale 0', 'Pierdo solo los puntos de vocabulario', 'Nada, si está bien escrita'],
      answer: 'La tarea vale 0',
      explanation: 'Por debajo de la mitad de las palabras, la tarea entera se queda en 0.'
    },
    {
      question: '¿Cuál es el orden de la opinión en la Aufgabe 2?',
      options: [
        'Reacción, opinión y razón, ejemplo, otra cara y conclusión',
        'Saludo, tres puntos y despedida',
        'Ventajas, desventajas y nada más'
      ],
      answer: 'Reacción, opinión y razón, ejemplo, otra cara y conclusión',
      explanation: 'Tiene que quedar claro qué opinas tú, y cerrar con una conclusión.'
    },
    {
      question: '¿Dónde va el verbo después de «trotzdem» (aun así)?',
      options: ['Justo detrás', 'Al final de la frase', 'Delante'],
      answer: 'Justo detrás',
      explanation: '«Trotzdem sollte man …» (aun así se debería …). Al final va con «weil» (porque), «dass» (que), «wenn» (si) u «obwohl» (aunque).'
    }
  ],
  sources: [
    { label: 'Goethe-Institut: examen modelo interactivo de Schreiben, con puntos', url: 'https://bfu.goethe.de/b1_mod/schreiben.php' },
    { label: 'Goethe-Institut: examen de práctica con los criterios de los examinadores', url: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf' },
    { label: 'Goethe-Institut Praga: consejos para preparar B1 a C1', url: 'https://goethe.de/resources/files/pdf328/gi-tipps_pruefungsvorbereitung-v1.pdf' },
    { label: 'Test German: 15 errores en Schreiben', url: 'https://www.testgerman.de/blog/goethe-b1-schreiben-15-mistakes-that-cost-you-points-and-how-to-fix-each-one/' },
    { label: 'Heylama: plantillas para las tres tareas', url: 'https://www.heylama.com/blog/goethe-b1-schreiben' },
    { label: 'Goethecoach: estructura de los dos correos', url: 'https://goethecoach.de/en/writing-letters-b1.html' },
    { label: 'Home Studies: frases para las tareas 2 y 3', url: 'https://www.homestudies.ch/wp-content/uploads/2023/08/Goethe-B1-Schreiben-Teil-23.pdf' },
    { label: 'Lingviko: bloques de frases para correos', url: 'https://www.lingviko.com/blog/b1-brief-schreiben' }
  ]
};
