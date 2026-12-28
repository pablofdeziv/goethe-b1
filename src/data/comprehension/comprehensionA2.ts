import type { ComprehensionExercise } from '../../types';
import { ads, dialogue, hoeren, lesen, line, match, mc, opinion, rf, who } from './build';

/** Dos lecturas y dos audios por unidad, con la gramática vista hasta ella. */
export const COMPREHENSION_A2: ComprehensionExercise[] = [
  // --- U8 · Perfekt, war y hatte ---
  lesen(
    'a2-u8',
    1,
    'Ein Wochenende in Bern',
    [
      {
        text: `Hallo zusammen! Am Samstag war ich mit meiner Schwester in Bern. Wir sind früh aufgestanden und haben den Zug um sieben Uhr genommen. Im Zug habe ich geschlafen, und meine Schwester hat Musik gehört.

Zuerst haben wir in der Altstadt gefrühstückt. Das war leider teuer: zwei Kaffee und zwei Brötchen für 19 Franken! Danach haben wir ein Museum besucht. Es war interessant, aber nach einer Stunde waren wir müde und sind wieder gegangen.

Am Nachmittag war das Wetter plötzlich schlecht. Wir hatten keinen Regenschirm, also sind wir ins Kino gegangen. Den Film haben wir nicht gut verstanden, denn die Schauspieler haben sehr schnell gesprochen. Am Ende haben wir noch Schokolade für unsere Eltern gekauft.

Um zehn Uhr abends waren wir wieder zu Hause. Müde, aber glücklich! Wart ihr auch schon in Bern?

Eure Paula`
      }
    ],
    {
      items: [
        rf('F', 'Paula ist allein nach Bern gefahren.', 'war ich mit meiner Schwester in Bern', 'Fue con su hermana.'),
        rf('F', 'Paula hat im Zug Musik gehört.', 'meine Schwester hat Musik gehört', 'La música la escuchó su hermana. Paula durmió.'),
        rf('R', 'Das Frühstück hat viel Geld gekostet.', 'Das war leider teuer', '«teuer» es lo mismo que «viel Geld kosten».'),
        rf('F', 'Der Film war für Paula leicht.', 'Den Film haben wir nicht gut verstanden', 'Los actores hablaban muy rápido.'),
        rf('R', 'Paula hat ein Geschenk für ihre Eltern.', 'Schokolade für unsere Eltern gekauft', 'El regalo es el chocolate.')
      ],
      words: [
        ['die Altstadt', 'el casco antiguo'],
        ['der Regenschirm', 'el paraguas'],
        ['der Schauspieler', 'el actor'],
        ['plötzlich', 'de repente']
      ]
    }
  ),
  lesen(
    'a2-u8',
    3,
    'Freizeit in der Stadt',
    ads([
      ['Tanzschule Rubin', 'Tanzen für Anfänger! Jeden Dienstag um 19 Uhr. Sie brauchen keinen Partner. Die erste Stunde ist gratis.'],
      ['Stadtbad', 'Schwimmkurse für Kinder von 5 bis 8 Jahren, immer am Samstagvormittag. Eltern können im Café warten.'],
      ['Kino am Park', 'Alte Filme auf Deutsch, jeden Sonntag um 17 Uhr. Karten nur an der Kasse, 8 Euro.'],
      ['Sportclub Nord', 'Fußball für Erwachsene. Wir trainieren am Montag und am Donnerstag. Du hast schon gespielt? Dann komm zu uns!'],
      ['Kochschule Olive', 'Italienisch kochen an einem Samstag, von 10 bis 14 Uhr. Das Essen ist im Preis inklusive.']
    ]),
    {
      items: [
        match('A', 'ABCDE', 'Nadia hat noch nie getanzt und möchte es lernen. Sie hat keinen Partner.', 'Sie brauchen keinen Partner', 'Es para principiantes (Anfänger) y no hace falta pareja.'),
        match('B', 'ABCDE', 'Herr Roth sucht für seinen Sohn (6) einen Sport am Wochenende.', 'Schwimmkurse für Kinder von 5 bis 8 Jahren', 'El niño tiene 6 años y el curso es el sábado. El fútbol es solo para adultos.'),
        match('0', 'ABCDE', 'Marta möchte Gitarre spielen lernen.', '', 'Ningún anuncio ofrece clases de música.'),
        match('D', 'ABCDE', 'Timo (30) hat früher Fußball gespielt und sucht jetzt eine Mannschaft.', 'Fußball für Erwachsene', 'Buscan adultos que ya hayan jugado.'),
        match('C', 'ABCDE', 'Olga hat nur am Sonntag Zeit. Sie möchte etwas sehen.', 'jeden Sonntag um 17 Uhr', 'Es lo único que hay en domingo.')
      ],
      words: [
        ['der Anfänger', 'el principiante'],
        ['der Erwachsene', 'el adulto'],
        ['die Kasse', 'la taquilla, la caja'],
        ['die Mannschaft', 'el equipo']
      ]
    }
  ),
  hoeren(
    'a2-u8',
    1,
    'Zwei Nachrichten',
    [
      {
        title: 'Nachricht von Lukas',
        lines: [
          line('A', 'Lukas', 'Hallo Eva, hier ist Lukas. Ich war gerade bei dir, aber du warst nicht zu Hause. Du hast gestern deine Brille im Restaurant vergessen. Ich habe sie mitgenommen. Morgen arbeite ich den ganzen Tag. Kannst du heute Abend um acht zu mir kommen? Dann essen wir auch etwas zusammen. Tschüss!')
        ],
        items: [
          rf('F', 'Lukas hat seine Brille vergessen.', 'Du hast gestern deine Brille im Restaurant vergessen', 'Las gafas son de Eva.'),
          mc('b', 'Wann soll Eva kommen?', ['Jetzt sofort.', 'Heute Abend.', 'Morgen.'], 'Kannst du heute Abend um acht zu mir kommen?', 'Mañana Lukas trabaja todo el día.')
        ]
      },
      {
        title: 'Nachricht von der Sprachschule',
        lines: [
          line('B', 'Frau Berger', 'Guten Tag, Herr Sanz, hier ist Frau Berger von der Sprachschule. Sie haben unseren Kurs am Montag bezahlt. Der Lehrer ist leider krank. Der Kurs beginnt deshalb erst am Mittwoch, auch um 18 Uhr. Das Buch haben wir schon für Sie bestellt. Sie bekommen es am ersten Tag. Bringen Sie bitte nur einen Stift und ein Heft mit. Auf Wiederhören!')
        ],
        items: [
          rf('R', 'Der Kurs fängt später an.', 'Der Kurs beginnt deshalb erst am Mittwoch', 'Pasa del lunes al miércoles. «erst» quiere decir «no antes».'),
          mc('c', 'Was braucht Herr Sanz am ersten Tag?', ['Das Buch.', 'Geld für den Kurs.', 'Einen Stift und ein Heft.'], 'Bringen Sie bitte nur einen Stift und ein Heft mit', 'El libro se lo dan allí y el curso ya está pagado.')
        ]
      }
    ],
    {
      words: [
        ['die Brille', 'las gafas'],
        ['mitnehmen', 'llevarse'],
        ['bestellen', 'pedir, encargar'],
        ['das Heft', 'el cuaderno']
      ]
    }
  ),
  hoeren(
    'a2-u8',
    3,
    'Nach dem Urlaub',
    [
      {
        lines: dialogue(
          { A: 'Tim', B: 'Sandra' },
          `
A Sandra! Du bist wieder da. Wie war der Urlaub?
B Schön, aber kurz. Wir waren nur fünf Tage in Wien.
A Nur fünf? Du hattest doch zwei Wochen frei.
B Ja, aber dann ist mein Sohn krank geworden. Er hatte Fieber, und wir sind früher nach Hause gefahren.
A Das tut mir leid. Geht es ihm jetzt besser?
B Ja, seit gestern geht er wieder in die Schule.
A Und was habt ihr in Wien gemacht?
B Zuerst haben wir ein Schloss besichtigt. Danach waren wir jeden Tag im Café. Der Kuchen dort ist wunderbar!
A Habt ihr auch ein Konzert gehört?
B Nein, die Karten waren schon weg. Und du? Hast du gearbeitet?
A Ja, leider. Ich fahre erst im Herbst weg. Ich habe schon ein Hotel in Italien reserviert.`
        )
      }
    ],
    {
      items: [
        rf('F', 'Sandra war zwei Wochen in Wien.', 'Wir waren nur fünf Tage in Wien', 'Dos semanas eran sus vacaciones, no el viaje.'),
        rf('R', 'Sandras Sohn war im Urlaub krank.', 'dann ist mein Sohn krank geworden', 'Tuvo fiebre y volvieron antes.'),
        rf('F', 'Der Sohn liegt noch im Bett.', 'seit gestern geht er wieder in die Schule', 'Ya está bien.'),
        rf('F', 'Sandra hat in Wien ein Konzert gehört.', 'die Karten waren schon weg', '«weg sein» aquí es «estar agotado».'),
        rf('R', 'Tim macht im Herbst Urlaub.', 'Ich fahre erst im Herbst weg', '«wegfahren» es irse de viaje.')
      ],
      words: [
        ['das Fieber', 'la fiebre'],
        ['das Schloss', 'el palacio, el castillo'],
        ['besichtigen', 'visitar (un lugar)'],
        ['wegfahren', 'irse de viaje']
      ]
    }
  ),

  // --- U9 · Dativo y preposiciones de lugar ---
  lesen(
    'a2-u9',
    1,
    'E-Mail aus der neuen Wohnung',
    [
      {
        text: `Liebe Oma,

seit zwei Wochen wohne ich in meiner neuen Wohnung! Sie liegt im vierten Stock, und leider gibt es keinen Lift. Meine Freunde haben mir beim Umzug geholfen. Am Abend waren wir alle sehr müde.

Das Wohnzimmer ist hell. Das Sofa steht am Fenster, und an der Wand hängt dein Bild mit dem See. Deinen alten Tisch habe ich in die Küche gestellt. Dort frühstücke ich jeden Morgen. Im Schlafzimmer steht nur das Bett. Meine Kleider liegen noch in Kartons auf dem Boden, denn ich habe keinen Schrank.

Die Nachbarn sind nett. Die Frau unter mir hat mir schon einen Kuchen gebracht, und ich habe ihr mit dem Computer geholfen. Nur der Hund von nebenan gefällt mir nicht: Er bellt jede Nacht!

Zur Arbeit fahre ich jetzt mit dem Fahrrad, das dauert nur zehn Minuten. Kommst du mich im Mai besuchen? Ich hole dich vom Bahnhof ab.

Viele Grüße
dein Jan`
      }
    ],
    {
      items: [
        rf('F', 'Jan kann zu Hause mit dem Lift fahren.', 'leider gibt es keinen Lift', 'Vive en un cuarto piso sin ascensor.'),
        rf('R', 'Der Tisch von der Oma steht in der Küche.', 'Deinen alten Tisch habe ich in die Küche gestellt', '«dein» es «de la abuela», porque la carta es para ella.'),
        rf('F', 'Jans Kleider sind schon im Schrank.', 'Meine Kleider liegen noch in Kartons', 'Todavía no tiene armario.'),
        rf('R', 'Jan hat einer Nachbarin geholfen.', 'ich habe ihr mit dem Computer geholfen', '«ihr» es la vecina de abajo.'),
        rf('F', 'In der Nacht ist es im Haus ruhig.', 'Er bellt jede Nacht', 'El perro de al lado ladra todas las noches.')
      ],
      words: [
        ['der Karton', 'la caja de cartón'],
        ['nebenan', 'al lado'],
        ['bellen', 'ladrar'],
        ['abholen', 'recoger'],
        ['der Lift', 'el ascensor']
      ]
    }
  ),
  lesen(
    'a2-u9',
    5,
    'Regeln im Ferienhaus Seeblick',
    [
      {
        text: `Willkommen im Ferienhaus Seeblick!

Schlüssel: Sie bekommen den Schlüssel an der Rezeption neben dem Parkplatz. Am letzten Tag legen Sie ihn bitte in den Kasten an der Tür.

Küche: Stellen Sie das Geschirr nach dem Essen in die Spülmaschine. Werfen Sie den Müll in den Container hinter dem Haus.

Tiere: Hunde dürfen mit ins Haus, aber nicht auf das Sofa und nicht ins Schlafzimmer.

Ruhe: Nach 22 Uhr sprechen Sie auf dem Balkon bitte leise. Im Haus können Sie weiter Musik hören, aber nicht laut.

Fahrräder: Im Keller stehen vier Fahrräder. Sie gehören dem Haus, und Sie können sie gratis benutzen. Stellen Sie sie am Abend bitte wieder in den Keller.

Fragen? Rufen Sie uns an oder schreiben Sie uns eine Nachricht.`
      }
    ],
    {
      items: [
        mc('b', 'Am letzten Tag …', ['bringen die Gäste den Schlüssel zur Rezeption.', 'legen die Gäste den Schlüssel in einen Kasten.', 'lassen die Gäste den Schlüssel auf dem Tisch.'], 'legen Sie ihn bitte in den Kasten an der Tür', 'En la recepción se recoge, no se devuelve.'),
        mc('c', 'Der Müll kommt …', ['in den Keller.', 'neben den Parkplatz.', 'in einen Container hinter dem Haus.'], 'in den Container hinter dem Haus', 'La basura va al contenedor de detrás de la casa.'),
        mc('b', 'Hunde dürfen nicht …', ['ins Haus.', 'ins Schlafzimmer.', 'auf den Balkon.'], 'nicht ins Schlafzimmer', 'En la casa sí pueden entrar. Del balcón no se dice nada.'),
        mc('a', 'Die Fahrräder …', ['kosten nichts.', 'stehen vor der Tür.', 'gehören den Nachbarn.'], 'Sie können sie gratis benutzen', '«gratis» es lo mismo que «kosten nichts».')
      ],
      words: [
        ['der Kasten', 'la caja, el buzón'],
        ['das Geschirr', 'los platos, la vajilla'],
        ['die Spülmaschine', 'el lavavajillas'],
        ['der Müll', 'la basura'],
        ['leise', 'en voz baja']
      ]
    }
  ),
  hoeren(
    'a2-u9',
    1,
    'Zwei Durchsagen',
    [
      {
        title: 'Durchsage im Kaufhaus',
        lines: [
          line('B', 'Sprecherin', 'Liebe Kundinnen und Kunden! Im dritten Stock finden Sie heute Geschenke für die ganze Familie. Achtung: Unser Restaurant ist umgezogen! Es ist jetzt im fünften Stock neben den Spielsachen. Dort bekommen Sie heute zu jedem Essen einen Kaffee gratis. Viel Spaß beim Einkaufen!')
        ],
        items: [
          rf('F', 'Das Restaurant ist im dritten Stock.', 'Es ist jetzt im fünften Stock', 'En el tercero están los regalos.'),
          mc('b', 'Was ist heute gratis?', ['Ein Geschenk.', 'Ein Kaffee zum Essen.', 'Das Essen für Kinder.'], 'zu jedem Essen einen Kaffee gratis', 'El café va incluido con la comida.')
        ]
      },
      {
        title: 'Durchsage am Bahnhof',
        lines: [
          line('A', 'Sprecher', 'Achtung, eine Information für die Fahrgäste nach Luzern. Ihr Zug fährt heute nicht von Gleis vier, er steht schon auf Gleis neun. Gleis neun liegt hinter dem Hauptgebäude. Gehen Sie bitte durch die Halle und dann nach links. Das Zugrestaurant ist heute geschlossen. Kaufen Sie Getränke und Essen bitte am Kiosk neben dem Eingang.')
        ],
        items: [
          rf('R', 'Der Zug nach Luzern fährt heute von einem anderen Gleis.', 'er steht schon auf Gleis neun', 'Sale del 9 y no del 4.'),
          mc('c', 'Wo bekommen die Fahrgäste etwas zu essen?', ['Im Zug.', 'Auf Gleis vier.', 'Am Kiosk.'], 'am Kiosk neben dem Eingang', 'El restaurante del tren está cerrado.')
        ]
      }
    ],
    {
      words: [
        ['umziehen', 'mudarse, cambiar de sitio'],
        ['die Spielsachen', 'los juguetes'],
        ['der Fahrgast', 'el viajero'],
        ['das Gleis', 'la vía'],
        ['der Eingang', 'la entrada']
      ]
    }
  ),
  hoeren(
    'a2-u9',
    3,
    'Ein Geschenk für Papa',
    [
      {
        lines: dialogue(
          { A: 'Max', B: 'Laura' },
          `
A Laura, ich brauche deine Hilfe. Was schenken wir Papa zum Geburtstag?
B Letztes Jahr haben wir ihm ein Buch geschenkt. Das hat ihm nicht gefallen.
A Stimmt. Das Buch liegt immer noch neben dem Fernseher.
B Und wie findest du eine Lampe für seinen Schreibtisch?
A Er hat doch schon zwei Lampen. Vielleicht einen Rucksack? Er wandert gern mit seinen Freunden.
B Gute Idee! Sein Rucksack ist schon so alt. Kaufst du einen?
A Ich kann nicht, ich arbeite bis Samstag. Kannst du nach der Arbeit ins Sportgeschäft gehen?
B Gut, das mache ich am Donnerstag. Und Mama? Backt sie den Kuchen?
A Nein, dieses Jahr backe ich ihn! Mama soll an dem Tag nichts machen.
B Super. Feiern wir im Restaurant?
A Nein, zu Hause im Garten. Dort gefällt es Papa.`
        )
      }
    ],
    {
      items: [
        rf('R', 'Letztes Jahr hat dem Vater das Geschenk nicht gefallen.', 'Das hat ihm nicht gefallen', 'El libro no le gustó.'),
        rf('R', 'Der Vater geht gern mit Freunden wandern.', 'Er wandert gern mit seinen Freunden', 'Por eso eligen una mochila.'),
        rf('F', 'Max kauft das Geschenk.', 'das mache ich am Donnerstag', 'Lo dice Laura: Max trabaja hasta el sábado.'),
        rf('F', 'Die Mutter backt den Kuchen.', 'dieses Jahr backe ich ihn', 'Este año lo hace Max.'),
        rf('R', 'Die Familie feiert draußen.', 'zu Hause im Garten', 'El jardín está fuera, «draußen».')
      ],
      words: [
        ['schenken', 'regalar'],
        ['der Rucksack', 'la mochila'],
        ['wandern', 'hacer senderismo'],
        ['backen', 'hacer al horno'],
        ['draußen', 'fuera, al aire libre']
      ]
    }
  ),

  // --- U10 · weil, dass, wenn, als ---
  lesen(
    'a2-u10',
    4,
    'Nur noch mit Karte bezahlen?',
    [
      opinion('Nina, 24, Köln', 'Ich habe fast nie Geld in der Tasche. Wenn ich einkaufe, nehme ich mein Handy. Das geht schnell, und ich glaube, dass es auch für die Verkäufer einfach ist. Ich brauche keine Münzen mehr!', 'Ja', 'Ich brauche keine Münzen mehr', 'Le parece rápido y fácil.'),
      opinion('Walter, 71, Linz', 'Meine Enkel bezahlen alles mit dem Telefon. Das können sie gern machen. Aber viele alte Leute haben keine Karte oder vergessen ihre Nummer. Sollen sie dann kein Brot bekommen? So geht das nicht!', 'Nein', 'So geht das nicht', 'Acepta que sus nietos paguen así, pero no que sea la única forma.'),
      opinion('Samira, 35, Basel', 'Am Anfang war ich dagegen, weil ich Angst um meine Daten hatte. Dann habe ich es ein paar Wochen probiert. Jetzt sehe ich jeden Abend auf dem Handy, wie viel ich bezahlt habe. Das finde ich praktisch. Bargeld? Nein, danke!', 'Ja', 'Das finde ich praktisch', 'Al principio estaba en contra, pero ha cambiado de opinión.'),
      opinion('Jens, 42, Kiel', 'Ich bezahle selbst meistens mit Karte, das ist bequem. Aber was macht man, wenn das Internet nicht funktioniert? Das habe ich schon zweimal im Supermarkt erlebt. Deshalb müssen die Geschäfte auch Bargeld nehmen.', 'Nein', 'Deshalb müssen die Geschäfte auch Bargeld nehmen', 'Usa la tarjeta, pero quiere que también se acepte efectivo.'),
      opinion('Ivana, 19, Graz', 'Ich arbeite in einem Café. Wenn die Gäste bar bezahlen, bekomme ich viel Trinkgeld. Mit Karte geben sie fast nichts. Meine Chefin möchte nur noch Karten nehmen, weil sie dann am Abend nicht zählen muss. Für mich ist das schlecht.', 'Nein', 'Für mich ist das schlecht', 'La que está a favor es su jefa.')
    ],
    {
      question: 'In manchen Geschäften kann man nur noch mit Karte bezahlen. Findet die Person das gut?',
      words: [
        ['das Bargeld', 'el dinero en efectivo'],
        ['die Münze', 'la moneda'],
        ['der Enkel', 'el nieto'],
        ['bequem', 'cómodo'],
        ['das Trinkgeld', 'la propina'],
        ['dagegen sein', 'estar en contra']
      ]
    }
  ),
  lesen(
    'a2-u10',
    3,
    'Stellenanzeigen',
    ads([
      ['Café Morgenrot', 'Wir suchen eine Hilfe für die Küche, Samstag und Sonntag von 8 bis 14 Uhr. Sie brauchen keine Erfahrung, weil wir Ihnen alles zeigen.'],
      ['Taxi Blum', 'Fahrer gesucht! Arbeit von Montag bis Freitag, immer in der Nacht. Wenn Sie den Führerschein seit drei Jahren haben, rufen Sie an.'],
      ['Familie Kern', 'Wir suchen eine Person für unsere Kinder (3 und 5), Montag bis Mittwoch am Nachmittag. Es ist wichtig, dass Sie gut Deutsch sprechen.'],
      ['Hotel Adler', 'Rezeption, Vollzeit. Sie sprechen Englisch und Spanisch und arbeiten gern mit Gästen? Bewerben Sie sich um die Stelle!'],
      ['Garten Grün', 'Arbeit im Garten, März bis Oktober, fünf Tage pro Woche. Sie müssen stark und gesund sein.']
    ]),
    {
      items: [
        match('A', 'ABCDE', 'Paul studiert von Montag bis Freitag. Er möchte am Wochenende arbeiten und hat noch keine Erfahrung.', 'Sie brauchen keine Erfahrung', 'Es el único trabajo de fin de semana.'),
        match('D', 'ABCDE', 'Carmen kommt aus Madrid, spricht auch Englisch und sucht eine Stelle für den ganzen Tag.', 'Rezeption, Vollzeit', '«Vollzeit» es jornada completa.'),
        match('E', 'ABCDE', 'Herr Vogt möchte nicht im Büro arbeiten. Er ist gern draußen in der Natur.', 'Arbeit im Garten', 'El jardín es trabajo al aire libre.'),
        match('0', 'ABCDE', 'Lisa ist Lehrerin und sucht eine Stelle in einer Schule.', '', 'La familia busca a alguien para sus hijos en casa, no una escuela.'),
        match('B', 'ABCDE', 'Erkan arbeitet gern, wenn es dunkel ist. Er fährt seit zehn Jahren Auto.', 'immer in der Nacht', 'Tiene el carné desde hace más de tres años.')
      ],
      words: [
        ['die Erfahrung', 'la experiencia'],
        ['der Führerschein', 'el carné de conducir'],
        ['Vollzeit', 'jornada completa'],
        ['stark', 'fuerte'],
        ['sich bewerben um', 'solicitar (un puesto)']
      ]
    }
  ),
  hoeren(
    'a2-u10',
    2,
    'Helfen beim Stadtfest',
    [
      {
        lines: [
          line('B', 'Frau Meier', 'Guten Abend und willkommen! Schön, dass Sie am Samstag beim Stadtfest helfen möchten. Ich erkläre Ihnen kurz, was Sie machen müssen. Das Fest beginnt um elf Uhr. Sie sollen aber schon um neun Uhr da sein, weil wir die Tische aufstellen müssen. Wir treffen uns nicht am Bahnhof, sondern auf dem Platz vor dem Rathaus.'),
          line('B', 'Frau Meier', 'Jede Person bekommt ein T-Shirt. Bitte tragen Sie es den ganzen Tag, denn die Besucher müssen sehen, dass Sie zum Team gehören. Nach dem Fest können Sie das T-Shirt behalten.'),
          line('B', 'Frau Meier', 'Essen und Getränke sind für Sie gratis. Zeigen Sie einfach Ihre Karte. Wenn Sie eine Pause machen möchten, sagen Sie es bitte zuerst Ihrem Teamchef.'),
          line('B', 'Frau Meier', 'Und wenn es regnet? Dann feiern wir trotzdem, aber in der Sporthalle. Noch eine Bitte: Kommen Sie nicht mit dem Auto, weil es am Samstag keine Parkplätze gibt. So, haben Sie Fragen?')
        ]
      }
    ],
    {
      items: [
        mc('a', 'Wann sollen die Helfer kommen?', ['Um neun Uhr.', 'Um elf Uhr.', 'Nach dem Fest.'], 'Sie sollen aber schon um neun Uhr da sein', 'A las once empieza la fiesta.'),
        mc('c', 'Warum sollen die Helfer das T-Shirt tragen?', ['Weil es am Abend kalt ist.', 'Weil sie es kaufen können.', 'Weil die Besucher das Team erkennen sollen.'], 'die Besucher müssen sehen, dass Sie zum Team gehören', '«erkennen» es «reconocer».'),
        mc('b', 'Was müssen die Helfer vor einer Pause tun?', ['Ihre Karte abgeben.', 'Mit dem Teamchef sprechen.', 'Etwas zu essen kaufen.'], 'sagen Sie es bitte zuerst Ihrem Teamchef', 'La tarjeta es para comer gratis.'),
        mc('c', 'Was passiert, wenn es regnet?', ['Es gibt kein Fest.', 'Das Fest beginnt später.', 'Das Fest ist in einer Halle.'], 'Dann feiern wir trotzdem, aber in der Sporthalle', '«trotzdem»: se celebra de todos modos.')
      ],
      words: [
        ['aufstellen', 'montar, colocar'],
        ['das Rathaus', 'el ayuntamiento'],
        ['der Besucher', 'el visitante'],
        ['gehören zu', 'formar parte de'],
        ['behalten', 'quedarse con']
      ]
    }
  ),
  hoeren(
    'a2-u10',
    3,
    'Warum lernst du Polnisch?',
    [
      {
        lines: dialogue(
          { A: 'Ben', B: 'Miriam' },
          `
A Miriam, ich habe gehört, dass du jetzt Polnisch lernst. Warum?
B Weil mein Freund aus Polen kommt. Wenn wir seine Eltern besuchen, verstehe ich kein Wort.
A Spricht er denn nicht Deutsch mit dir?
B Doch, er spricht sehr gut Deutsch. Aber seine Eltern sprechen nur Polnisch.
A Und wo lernst du? In einer Sprachschule?
B Nein, die Kurse waren schon voll. Ich lerne online, zweimal pro Woche mit einer Lehrerin.
A Ist das nicht schwer?
B Die Grammatik ist schwer, aber die Lehrerin erklärt alles sehr gut. Ich glaube, dass ich schon viel gelernt habe.
A Als ich in Italien gearbeitet habe, habe ich nie einen Kurs gemacht. Ich habe die Sprache bei der Arbeit gelernt.
B Das war bestimmt lustig! Im Sommer fahren wir zwei Wochen nach Krakau. Dann möchte ich mit seiner Mutter kochen und nur Polnisch sprechen.
A Viel Glück! Und bring mir bitte etwas mit!`
        )
      }
    ],
    {
      items: [
        rf('F', 'Miriam lernt Polnisch für ihre Arbeit.', 'Weil mein Freund aus Polen kommt', 'Lo aprende por su novio y los padres de él.'),
        rf('R', 'Miriams Freund kann gut Deutsch.', 'er spricht sehr gut Deutsch', '«Doch» contradice la pregunta negativa: sí que lo habla.'),
        rf('F', 'Miriam geht in eine Sprachschule.', 'Ich lerne online', 'Los cursos de la escuela estaban llenos.'),
        rf('F', 'Ben hat in Italien einen Sprachkurs besucht.', 'habe ich nie einen Kurs gemacht', 'Aprendió el idioma trabajando.'),
        rf('R', 'Miriam möchte im Sommer Polnisch üben.', 'nur Polnisch sprechen', 'Quiere cocinar con la madre de su novio hablando solo polaco.')
      ],
      words: [
        ['besuchen', 'visitar; asistir a (un curso)'],
        ['voll', 'lleno'],
        ['erklären', 'explicar'],
        ['mitbringen', 'traer'],
        ['bestimmt', 'seguro']
      ]
    }
  ),

  // --- U11 · Salud, reflexivos y consejos ---
  lesen(
    'a2-u11',
    2,
    'Gesund im Büro',
    [
      {
        text: `Viele Menschen sitzen jeden Tag acht Stunden am Schreibtisch. Am Abend tut ihnen der Rücken weh, und sie fühlen sich müde. „Das muss nicht sein“, sagt die Ärztin Karin Vogel. „Bewegen Sie sich! Stehen Sie jede Stunde kurz auf und gehen Sie ein paar Schritte.“

In der Firma Baumann in Graz hat man diese Idee probiert. Um elf Uhr treffen sich dort die Kollegen für zehn Minuten im Hof und machen zusammen Gymnastik. Niemand muss mitmachen, aber fast alle kommen. „Am Anfang habe ich mich ein bisschen geschämt“, sagt Mitarbeiter Oskar Lind. „Jetzt freue ich mich jeden Tag auf die Pause.“

Auch das Essen ist wichtig. Frau Vogel sagt, man sollte mittags nicht am Computer essen, sondern sich Zeit nehmen. Außerdem trinken viele Leute zu wenig. Ihr Tipp: Stellen Sie sich morgens eine Flasche Wasser auf den Tisch. Am Abend sollte sie leer sein.

Und wenn die Augen wehtun? Dann hilft ein Blick aus dem Fenster. Kaufen Sie sich nicht sofort eine Brille!`
      }
    ],
    {
      items: [
        mc('b', 'Was soll man jede Stunde tun?', ['Etwas trinken.', 'Kurz aufstehen.', 'Aus dem Fenster sehen.'], 'Stehen Sie jede Stunde kurz auf', 'Beber y mirar por la ventana también se aconsejan, pero no cada hora.'),
        mc('a', 'Was machen die Kollegen bei Baumann um elf Uhr?', ['Sie bewegen sich zusammen.', 'Sie sprechen mit der Ärztin.', 'Sie essen zu Mittag.'], 'machen zusammen Gymnastik', '«sich bewegen» es moverse, hacer ejercicio.'),
        mc('c', 'Wie findet Oskar Lind die Pause heute?', ['Zu kurz.', 'Zu anstrengend.', 'Schön.'], 'Jetzt freue ich mich jeden Tag auf die Pause', 'Al principio le daba vergüenza, pero ya no.'),
        mc('c', 'Was sagt Frau Vogel über das Mittagessen?', ['Man sollte weniger essen.', 'Man sollte schnell essen.', 'Man sollte nicht am Computer essen.'], 'man sollte mittags nicht am Computer essen', 'Aconseja tomarse su tiempo.')
      ],
      words: [
        ['sich bewegen', 'moverse'],
        ['der Schritt', 'el paso'],
        ['der Hof', 'el patio'],
        ['sich schämen', 'avergonzarse'],
        ['der Blick', 'la mirada'],
        ['leer', 'vacío']
      ]
    }
  ),
  lesen(
    'a2-u11',
    1,
    'Drei Wochen mit Gips',
    [
      {
        text: `Hallo ihr Lieben!

Am 3. Mai bin ich auf der Treppe gefallen. Zuerst habe ich gelacht, aber dann hat mir der Fuß sehr wehgetan. Mein Nachbar hat mich ins Krankenhaus gefahren. Dort habe ich zwei Stunden gewartet. Die Ärztin hat gesagt: „Der Fuß ist gebrochen. Sie brauchen einen Gips. Und bleiben Sie drei Wochen zu Hause!“

Am Anfang habe ich mich gelangweilt. Fernsehen gefällt mir nicht, und ich hatte keine Bücher mehr. Dann hat mir meine Schwester ein Buch über Brot geschenkt. Seit diesem Tag backe ich! Das erste Brot war hart wie Stein, aber das dritte hat allen geschmeckt.

Duschen ist schwierig. Ich setze mich auf einen Stuhl, und das Bein bleibt draußen. Auch das Anziehen dauert lange. Aber meine Freunde helfen mir: Sie kaufen ein und gehen mit meinem Hund spazieren.

Morgen nimmt mir die Ärztin den Gips ab. Ich freue mich sehr auf den ersten Spaziergang! Mein Tipp für euch: Lauft auf der Treppe nicht mit dem Handy in der Hand!

Eure Carla`
      }
    ],
    {
      items: [
        rf('F', 'Carla ist mit dem Bus ins Krankenhaus gefahren.', 'Mein Nachbar hat mich ins Krankenhaus gefahren', 'La llevó su vecino.'),
        rf('F', 'Carla sieht gern fern.', 'Fernsehen gefällt mir nicht', 'No le gusta la tele, por eso se aburría.'),
        rf('R', 'Carla hat zu Hause etwas Neues gelernt.', 'Seit diesem Tag backe ich', 'Ha aprendido a hacer pan.'),
        rf('F', 'Das erste Brot war gut.', 'Das erste Brot war hart wie Stein', 'El bueno fue el tercero.'),
        rf('R', 'Carla muss jetzt nicht selbst einkaufen.', 'Sie kaufen ein', 'Lo hacen sus amigos. «nicht müssen» es «no hace falta».')
      ],
      words: [
        ['fallen', 'caerse'],
        ['gebrochen', 'roto (un hueso)'],
        ['der Gips', 'la escayola'],
        ['sich langweilen', 'aburrirse'],
        ['hart', 'duro'],
        ['der Spaziergang', 'el paseo']
      ]
    }
  ),
  hoeren(
    'a2-u11',
    1,
    'Rund um die Gesundheit',
    [
      {
        title: 'Nachricht von der Zahnarztpraxis',
        lines: [
          line('B', 'Frau Keller', 'Guten Tag, Herr Martín, hier ist die Zahnarztpraxis Keller. Sie haben morgen um zehn Uhr einen Termin. Die Ärztin kommt aber erst um elf Uhr in die Praxis. Geht es bei Ihnen auch um halb zwölf? Putzen Sie sich bitte vorher die Zähne und bringen Sie Ihre Versicherungskarte mit. Wenn Sie nicht können, rufen Sie uns bitte heute noch an.')
        ],
        items: [
          rf('R', 'Die Praxis möchte den Termin ändern.', 'Geht es bei Ihnen auch um halb zwölf?', 'Proponen las 11:30 en vez de las 10. «halb zwölf» es las once y media.'),
          mc('b', 'Was soll Herr Martín mitbringen?', ['Eine Zahnbürste.', 'Seine Versicherungskarte.', 'Geld.'], 'bringen Sie Ihre Versicherungskarte mit', 'Los dientes se los lava antes, en casa.')
        ]
      },
      {
        title: 'Tipp im Radio',
        lines: [
          line('A', 'Sprecher', 'Und jetzt unser Gesundheitstipp. Es ist kalt, und viele Menschen haben sich erkältet. Was hilft? Waschen Sie sich oft die Hände und schlafen Sie genug. Sie sollten auch jeden Tag eine halbe Stunde nach draußen gehen, auch bei Regen. Und wenn Sie schon krank sind: Bleiben Sie zu Hause, trinken Sie Tee und ruhen Sie sich aus. Morgen sprechen wir über gesundes Essen für Kinder.')
        ],
        items: [
          rf('F', 'Bei Regen sollte man zu Hause bleiben.', 'auch bei Regen', 'Quedarse en casa es para quien ya está enfermo.'),
          mc('c', 'Was ist morgen das Thema?', ['Sport.', 'Schlafen.', 'Essen.'], 'Morgen sprechen wir über gesundes Essen für Kinder', 'Del sueño ya ha hablado hoy.')
        ]
      }
    ],
    {
      words: [
        ['die Praxis', 'la consulta'],
        ['die Versicherungskarte', 'la tarjeta del seguro'],
        ['vorher', 'antes'],
        ['sich erkälten', 'resfriarse'],
        ['sich ausruhen', 'descansar']
      ]
    }
  ),
  hoeren(
    'a2-u11',
    3,
    'Schmerzen im Knie',
    [
      {
        lines: dialogue(
          { A: 'Paul', B: 'Lena' },
          `
B Paul, was ist passiert? Du gehst so langsam!
A Ich habe mich beim Fußball verletzt. Mir tut das Knie weh.
B Setz dich! Warst du schon beim Arzt?
A Nein, ich habe keine Zeit. Und ich mag keine Ärzte.
B Du solltest aber hingehen! Mein Bruder hatte auch Probleme mit dem Knie. Er hat zwei Monate gewartet und dann eine Operation gebraucht.
A Wirklich? Das gefällt mir nicht.
B Ruf in der Praxis an! Und leg dir heute Abend Eis auf das Knie.
A Eis habe ich schon probiert. Es hat mir ein bisschen geholfen.
B Gut. Dann mach das weiter.
A Aber am Sonntag haben wir ein Spiel. Die Mannschaft braucht mich.
B Vergiss das Spiel! Sag deinem Trainer, dass du krank bist.
A Vielleicht hast du recht. Ich rufe ihn morgen an. Und die Praxis auch.`
        )
      }
    ],
    {
      items: [
        rf('R', 'Paul hat Schmerzen vom Fußball.', 'Ich habe mich beim Fußball verletzt', '«sich verletzen» es hacerse daño.'),
        rf('F', 'Paul war schon beim Arzt.', 'Nein, ich habe keine Zeit', 'No ha ido: no tiene tiempo y no le gustan los médicos.'),
        rf('F', 'Lenas Bruder ist sofort zum Arzt gegangen.', 'Er hat zwei Monate gewartet', 'Esperó demasiado y necesitó una operación.'),
        rf('R', 'Das Eis war gut für Pauls Knie.', 'Es hat mir ein bisschen geholfen', 'Le ayudó un poco.'),
        rf('F', 'Lena findet, dass Paul am Sonntag spielen sollte.', 'Vergiss das Spiel!', 'Le dice que se olvide del partido.')
      ],
      words: [
        ['sich verletzen', 'hacerse daño, lesionarse'],
        ['hingehen', 'ir (allí)'],
        ['das Eis', 'el hielo; el helado'],
        ['das Spiel', 'el partido'],
        ['recht haben', 'tener razón']
      ]
    }
  ),

  // --- U12 · Preguntas indirectas y gestiones ---
  lesen(
    'a2-u12',
    5,
    'Ihr Paket ist da!',
    [
      {
        text: `Sie waren nicht zu Hause, deshalb liegt Ihr Paket jetzt in der Post am Marktplatz.

Abholen: Sie können das Paket ab morgen um 9 Uhr abholen. Wir behalten es sieben Tage. Danach geht es zum Absender zurück.

Dokumente: Zeigen Sie uns diesen Zettel und Ihren Ausweis. Sie möchten wissen, ob eine andere Person das Paket abholen kann? Ja. Geben Sie ihr den Zettel mit Ihrer Unterschrift und eine Kopie von Ihrem Ausweis. Die Person muss auch ihren eigenen Ausweis mitbringen.

Noch einmal liefern: Sie haben keine Zeit? Wir bringen Ihnen das Paket gern noch einmal nach Hause. Das kostet 3 Franken. Schreiben Sie uns auf unserer Internetseite, an welchem Tag Sie zu Hause sind.

Fragen: Rufen Sie uns von Montag bis Freitag an. Der Anruf ist kostenlos.`
      }
    ],
    {
      items: [
        mc('b', 'Was passiert nach sieben Tagen?', ['Das Paket kommt noch einmal nach Hause.', 'Das Paket geht an den Absender zurück.', 'Man muss für das Paket mehr bezahlen.'], 'Danach geht es zum Absender zurück', 'El «Absender» es quien lo ha enviado.'),
        mc('c', 'Eine Freundin holt das Paket ab. Welchen Ausweis braucht sie?', ['Keinen Ausweis.', 'Nur ihren eigenen Ausweis.', 'Ihren eigenen Ausweis und eine Kopie von Ihrem Ausweis.'], 'Die Person muss auch ihren eigenen Ausweis mitbringen', 'Necesita su documento y, además, la copia del tuyo y el aviso firmado.'),
        mc('a', 'Was kostet Geld?', ['Eine zweite Lieferung.', 'Das Abholen in der Post.', 'Ein Anruf.'], 'Das kostet 3 Franken', 'Llevarlo otra vez a casa cuesta 3 francos; la llamada es gratis.'),
        mc('b', 'Was schreibt man auf der Internetseite?', ['Wo das Paket liegt.', 'Wann man zu Hause ist.', 'Ob man schon bezahlt hat.'], 'an welchem Tag Sie zu Hause sind', 'Hay que decir el día.')
      ],
      words: [
        ['der Absender', 'el remitente'],
        ['der Zettel', 'el papelito, el aviso'],
        ['der Ausweis', 'el documento de identidad'],
        ['die Unterschrift', 'la firma'],
        ['eigen', 'propio'],
        ['liefern', 'entregar']
      ]
    }
  ),
  lesen(
    'a2-u12',
    1,
    'Danke, dass du aufpasst!',
    [
      {
        text: `Liebe Ines,

vielen Dank für deine Hilfe! Morgen fliege ich für zehn Tage zu meiner Tante nach Lissabon. Den Schlüssel hast du ja schon. Ich habe ihn dir am Sonntag gegeben.

Die Pflanzen brauchen alle drei Tage Wasser, aber bitte nicht zu viel. Meine Katze bekommt morgens und abends ihr Futter. Es steht in der Küche neben dem Kühlschrank. Wenn sie nicht frisst, ruf bitte meine Mutter an. Sie wohnt seit einem Jahr in der Nähe und kann dir helfen.

Vor zwei Tagen hat mir die Post geschrieben, dass ein Paket kommt. Ich weiß nicht, wann es kommt und ob du dann da bist. Die Nachbarin nimmt es auch gern.

Du darfst natürlich in meiner Küche kochen! Nur die Kaffeemaschine ist kaputt. Ich bringe sie nach der Reise zum Techniker.

Bis bald! Ich bringe dir etwas aus Lissabon mit.

Deine Vera`
      }
    ],
    {
      items: [
        rf('F', 'Ines muss den Schlüssel noch abholen.', 'Ich habe ihn dir am Sonntag gegeben', 'Ya lo tiene: «ihn» es la llave y «dir», Ines.'),
        rf('F', 'Die Pflanzen brauchen jeden Tag Wasser.', 'alle drei Tage Wasser', '«alle drei Tage» es «cada tres días».'),
        rf('R', 'Veras Mutter wohnt nicht weit weg.', 'Sie wohnt seit einem Jahr in der Nähe', '«in der Nähe» es «cerca».'),
        rf('F', 'Vera weiß, an welchem Tag das Paket kommt.', 'Ich weiß nicht, wann es kommt', 'Solo sabe que va a llegar.'),
        rf('F', 'Ines kann mit der Maschine Kaffee machen.', 'Nur die Kaffeemaschine ist kaputt', 'Puede cocinar, pero la cafetera está rota.'),
        rf('R', 'Ines bekommt ein Geschenk aus Portugal.', 'Ich bringe dir etwas aus Lissabon mit', 'Vera le traerá algo de Lisboa.')
      ],
      words: [
        ['aufpassen', 'cuidar, estar pendiente'],
        ['das Futter', 'la comida (de animales)'],
        ['fressen', 'comer (los animales)'],
        ['in der Nähe', 'cerca'],
        ['kaputt', 'roto, estropeado']
      ]
    }
  ),
  hoeren(
    'a2-u12',
    1,
    'Zwei Nachrichten auf dem Handy',
    [
      {
        title: 'Nachricht von der Hausverwaltung',
        lines: [
          line('A', 'Herr Frei', 'Guten Tag, Frau Ruiz, hier ist Frei von der Hausverwaltung. Sie haben mich gefragt, wann der Techniker zu Ihnen kommt. Er kommt am Freitag zwischen acht und zehn Uhr und repariert die Heizung. Ich weiß, dass Sie dann arbeiten. Können Sie den Schlüssel vielleicht einer Nachbarin geben? Der Techniker holt ihn dann bei ihr ab. Die Reparatur kostet Sie nichts.')
        ],
        items: [
          rf('R', 'Der Techniker kommt am Vormittag.', 'am Freitag zwischen acht und zehn Uhr', 'De ocho a diez es por la mañana.'),
          mc('c', 'Was soll Frau Ruiz machen?', ['Die Rechnung bezahlen.', 'Am Freitag zu Hause bleiben.', 'Einer Nachbarin den Schlüssel geben.'], 'Können Sie den Schlüssel vielleicht einer Nachbarin geben?', 'Ella trabaja a esa hora y la reparación es gratis.')
        ]
      },
      {
        title: 'Nachricht von Julia',
        lines: [
          line('B', 'Julia', 'Hallo Mark, hier ist Julia. Ich stehe vor dem Restaurant, aber hier ist alles dunkel. An der Tür steht, dass sie seit gestern Ferien machen. Ich habe gerade gesehen, dass das Restaurant neben dem Theater offen ist. Ich gehe jetzt zu Fuß dorthin. Komm bitte auch dorthin und ruf mich nicht an, mein Akku ist fast leer. Bis gleich!')
        ],
        items: [
          rf('F', 'Julia und Mark essen heute im ersten Restaurant.', 'dass sie seit gestern Ferien machen', 'Está cerrado por vacaciones.'),
          mc('b', 'Was soll Mark tun?', ['Julia anrufen.', 'Zum Restaurant neben dem Theater kommen.', 'Zu Hause warten.'], 'Komm bitte auch dorthin', 'No debe llamar porque a Julia le queda poca batería.')
        ]
      }
    ],
    {
      words: [
        ['die Hausverwaltung', 'la administración de la finca'],
        ['die Heizung', 'la calefacción'],
        ['dunkel', 'oscuro'],
        ['dorthin', 'hacia allí'],
        ['der Akku', 'la batería']
      ]
    }
  ),
  hoeren(
    'a2-u12',
    3,
    'Anruf im Fundbüro',
    [
      {
        lines: dialogue(
          { A: 'Herr Costa', B: 'Frau Lang' },
          `
B Fundbüro, Lang, guten Tag.
A Guten Tag. Könnten Sie mir sagen, ob Sie meine Tasche gefunden haben? Ich habe sie gestern in der Straßenbahn vergessen.
B Wissen Sie noch, welche Linie das war?
A Ja, die Linie vier. Ich bin vom Bahnhof zu meiner Schwester gefahren.
B Und um wie viel Uhr?
A Nach der Arbeit, so gegen sechs.
B Wie sieht die Tasche aus?
A Sie ist braun und schon alt. In der Tasche sind mein Laptop und ein Geschenk für meine Schwester.
B Einen Moment, bitte. Ja, hier ist eine Tasche aus der Linie vier. Der Laptop ist da, aber ich sehe kein Geschenk.
A Ach, stimmt! Das Geschenk hatte ich in der Hand. Ich habe es ihr gestern gegeben. Kann ich die Tasche heute abholen?
B Wir haben bis fünf Uhr geöffnet. Bringen Sie bitte Ihren Ausweis mit. Es kostet zehn Franken.
A Das schaffe ich heute nicht, ich arbeite bis halb sechs. Können Sie mir die Tasche schicken?
B Das machen wir leider nicht. Kommen Sie doch morgen. Am Samstag sind wir bis zwölf Uhr da.`
        )
      }
    ],
    {
      items: [
        rf('F', 'Herr Costa hat seine Tasche am Bahnhof vergessen.', 'Ich habe sie gestern in der Straßenbahn vergessen', 'La dejó en el tranvía. En la estación empezó el viaje.'),
        rf('R', 'Der Laptop ist noch in der Tasche.', 'Der Laptop ist da', 'Lo confirma la señora Lang.'),
        rf('F', 'Jemand hat das Geschenk aus der Tasche genommen.', 'Ich habe es ihr gestern gegeben', 'Se lo dio él mismo a su hermana.'),
        rf('R', 'Herr Costa kann die Tasche heute nicht abholen.', 'Das schaffe ich heute nicht', 'La oficina cierra a las cinco y él trabaja hasta las cinco y media.'),
        rf('R', 'Das Fundbüro ist auch am Samstag geöffnet.', 'Am Samstag sind wir bis zwölf Uhr da', 'Abre hasta mediodía.')
      ],
      words: [
        ['das Fundbüro', 'la oficina de objetos perdidos'],
        ['die Straßenbahn', 'el tranvía (en Suiza, das Tram)'],
        ['aussehen', 'tener aspecto, ser'],
        ['schaffen', 'conseguir, llegar a tiempo'],
        ['geöffnet', 'abierto']
      ]
    }
  ),

  // --- U13 · Comparar, modales en pasado, würde ---
  lesen(
    'a2-u13',
    2,
    'Klein wohnen, besser leben?',
    [
      {
        text: `Früher wollte Familie Brand immer ein großes Haus. Vor fünf Jahren hat sie es gekauft: 180 Quadratmeter, mit Garten. „Aber wir waren nicht glücklicher als vorher“, erzählt Anna Brand. „Ich musste jeden Samstag putzen, und mein Mann konnte fast nie Fußball spielen, weil er im Garten arbeiten musste.“

Letztes Jahr haben die Brands das Haus verkauft. Jetzt wohnen sie zu viert in einer Wohnung mit 85 Quadratmetern. Am schwierigsten war das für die Kinder, denn sie mussten viele Spielsachen weggeben. Heute teilen sie ein Zimmer. „Wir streiten jetzt öfter“, sagt Mia (9), „aber ich habe nachts weniger Angst.“

Die Wohnung liegt näher am Zentrum, deshalb brauchen die Brands das Auto nur noch selten. Und die Miete ist billiger als die Kosten für das Haus. Mit dem Geld reisen sie mehr. Im Sommer waren sie zum ersten Mal zusammen am Meer.

Fehlt ihnen etwas? „Der Garten“, sagt Anna Brand sofort. „Ich würde gern wieder Tomaten pflanzen. Aber ein Haus? Nie wieder!“`
      }
    ],
    {
      items: [
        mc('a', 'Was war im Haus ein Problem?', ['Es gab zu viel Arbeit.', 'Es war zu laut.', 'Es war zu klein.'], 'Ich musste jeden Samstag putzen', 'Ella limpiaba y él trabajaba en el jardín.'),
        mc('c', 'Für wen war der Umzug am schwierigsten?', ['Für Anna Brand.', 'Für Annas Mann.', 'Für die Kinder.'], 'Am schwierigsten war das für die Kinder', 'Tuvieron que deshacerse de muchos juguetes.'),
        mc('b', 'Was machen die Brands heute öfter?', ['Mit dem Auto fahren.', 'Reisen.', 'Im Garten arbeiten.'], 'Mit dem Geld reisen sie mehr', 'El coche lo usan menos y jardín ya no tienen.'),
        mc('a', 'Was sagt Anna Brand am Ende?', ['Sie möchte nicht mehr in einem Haus wohnen.', 'Sie möchte bald umziehen.', 'Sie braucht keinen Garten.'], 'Aber ein Haus? Nie wieder!', 'Echa de menos el jardín, pero no quiere otra casa.')
      ],
      words: [
        ['der Quadratmeter', 'el metro cuadrado'],
        ['zu viert', 'los cuatro juntos'],
        ['teilen', 'compartir'],
        ['streiten', 'discutir, pelearse'],
        ['die Kosten', 'los gastos'],
        ['pflanzen', 'plantar']
      ]
    }
  ),
  lesen(
    'a2-u13',
    3,
    'Wo möchten Sie schlafen?',
    ads([
      ['Hotel Alpenblick', 'Das höchste Hotel der Region! Hier ist es ruhiger als im Tal. Mit Sauna. Kinder ab 12 Jahren. Hunde sind leider nicht erlaubt.'],
      ['Jugendherberge am See', 'Betten ab 35 Franken, billiger schlafen Sie nirgends! Zimmer für 4 bis 8 Personen. Bis zum Strand sind es nur 100 Meter.'],
      ['Familienhotel Bär', 'Großer Spielplatz, Schwimmbad und Kinderprogramm von 9 bis 17 Uhr. Kinder bis 6 Jahre wohnen gratis. Wir nehmen keine Tiere.'],
      ['Stadthotel Zentral', 'Kein Hotel liegt näher am Bahnhof! Frühstück schon ab 5 Uhr. Mit Sitzungszimmern für Ihre Firma. Tiere sind nicht erlaubt.'],
      ['Camping Waldruh', 'Zelten in der Natur, von Mai bis September. Hunde sind bei uns so willkommen wie ihre Besitzer.']
    ]),
    {
      items: [
        match('D', 'ABCDE', 'Frau Egger muss sehr früh mit dem Zug weiterfahren. Sie möchte vorher im Hotel frühstücken.', 'Frühstück schon ab 5 Uhr', 'Está junto a la estación y el desayuno empieza a las cinco.'),
        match('C', 'ABCDE', 'Familie Sommer hat zwei Kinder (3 und 5). Die Eltern würden gern auch einmal allein sein.', 'Kinderprogramm von 9 bis 17 Uhr', 'Los niños tienen actividades todo el día.'),
        match('B', 'ABCDE', 'Vier Studenten möchten an den See und wollen wenig bezahlen. Sie haben kein Zelt.', 'billiger schlafen Sie nirgends', 'Es lo más barato y está al lado del lago.'),
        match('E', 'ABCDE', 'Herr Nowak reist im Juli und möchte seinen Hund mitnehmen.', 'Hunde sind bei uns so willkommen wie ihre Besitzer', 'Es el único sitio que acepta perros.'),
        match('0', 'ABCDE', 'Lea möchte im Dezember mit Freunden ein ganzes Haus am Meer mieten.', '', 'Nadie alquila casas enteras ni hay nada en el mar.')
      ],
      words: [
        ['das Tal', 'el valle'],
        ['nirgends', 'en ningún sitio'],
        ['das Zelt', 'la tienda de campaña'],
        ['der Besitzer', 'el dueño'],
        ['erlaubt', 'permitido'],
        ['willkommen', 'bienvenido']
      ]
    }
  ),
  hoeren(
    'a2-u13',
    2,
    'Eine Führung durch Zürich',
    [
      {
        lines: [
          line('A', 'Herr Huber', 'Guten Tag und herzlich willkommen in Zürich! Ich heiße Beat Huber und zeige Ihnen heute die Altstadt. Wir gehen zu Fuß, das dauert ungefähr zwei Stunden. Zürich ist die größte Stadt der Schweiz. Viele denken, dass es auch die Hauptstadt ist. Aber das stimmt nicht!'),
          line('A', 'Herr Huber', 'Wir stehen hier auf dem Lindenhof. Vor zweitausend Jahren waren hier schon die Römer. Heute treffen sich hier viele Leute und spielen Schach. Von diesem Platz sieht man den Fluss am besten. Machen Sie also gern ein Foto!'),
          line('A', 'Herr Huber', 'Dort sehen Sie die Kirche Sankt Peter. Ihre Uhr ist größer als die Uhr von Big Ben in London. Früher hatten viele Leute keine eigene Uhr. Wenn sie wissen wollten, wie spät es war, mussten sie auf den Kirchturm sehen.'),
          line('A', 'Herr Huber', 'Am Ende gehen wir in ein Café. Ich würde Ihnen dort die heiße Schokolade empfehlen. Sie ist besser als der Kaffee, aber auch ein bisschen teurer. Der Kuchen ist heute für Sie gratis. Bleiben Sie bitte bei der Gruppe, denn die Straßen hier sind eng. So, gehen wir!')
        ]
      }
    ],
    {
      items: [
        mc('b', 'Was sagt Herr Huber über Zürich?', ['Es ist die Hauptstadt der Schweiz.', 'Keine Stadt in der Schweiz ist größer.', 'Es ist älter als London.'], 'Zürich ist die größte Stadt der Schweiz', 'Lo de la capital lo cree mucha gente, pero no es verdad.'),
        mc('a', 'Warum kann man auf dem Lindenhof gute Fotos machen?', ['Weil man den Fluss gut sieht.', 'Weil dort alte Häuser stehen.', 'Weil dort wenige Leute sind.'], 'Von diesem Platz sieht man den Fluss am besten', 'Es la mejor vista del río.'),
        mc('c', 'Warum war die Uhr von der Kirche früher wichtig?', ['Weil sie sehr schön war.', 'Weil viele Touristen gekommen sind.', 'Weil viele Leute keine Uhr hatten.'], 'Früher hatten viele Leute keine eigene Uhr', 'Tenían que mirar la torre para saber la hora.'),
        mc('a', 'Was müssen die Gäste im Café nicht bezahlen?', ['Den Kuchen.', 'Den Kaffee.', 'Die heiße Schokolade.'], 'Der Kuchen ist heute für Sie gratis', 'El chocolate es incluso más caro que el café.')
      ],
      words: [
        ['die Führung', 'la visita guiada'],
        ['die Hauptstadt', 'la capital'],
        ['Schach spielen', 'jugar al ajedrez'],
        ['der Kirchturm', 'la torre de la iglesia'],
        ['empfehlen', 'recomendar'],
        ['eng', 'estrecho']
      ]
    }
  ),
  hoeren(
    'a2-u13',
    4,
    'Stadt oder Land?',
    [
      {
        lines: dialogue(
          { A: 'Herr Wolf', B: 'Frau Adler', C: 'Moderator' },
          `
C Herzlich willkommen! Unser Thema heute: Wo lebt man besser, in der Stadt oder auf dem Land? Bei uns sind Sophie Adler und Peter Wolf. Frau Adler, Sie wohnen auf dem Land.
B Ja, seit vier Jahren. Früher musste ich in der Stadt jeden Monat 1.600 Euro für drei Zimmer bezahlen. Jetzt bezahle ich die Hälfte und habe einen Garten.
A Schön für Sie. Aber ich lebe gern in der Stadt. Dort brauche ich kein Auto, ich kann alles zu Fuß machen.
C Ich selbst wohne am Stadtrand, da habe ich von beidem etwas. Frau Adler, wie kommen Sie zur Arbeit?
B Mit dem Auto. Der Bus fährt nur zweimal am Tag. Das ist wirklich der größte Nachteil.
A Für mich wäre das nichts. Und am Abend? In der Stadt kann ich jeden Tag ins Theater oder ins Konzert gehen.
B Und wie oft gehen Sie wirklich hin, Herr Wolf?
A Na ja, vielleicht zweimal im Jahr. Aber ich könnte öfter gehen!
C Da muss ich lachen. Und die Kinder? Wo ist es für sie schöner?
B Auf dem Land, ganz klar. Meine Tochter spielt den ganzen Tag draußen.
A Für kleine Kinder ist das schön. Aber mit fünfzehn Jahren möchten sie lieber in der Stadt sein.`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Adler', 'Herr Wolf']);
        return [
          says('Frau Adler', 'Meine Wohnung kostet heute weniger als früher.', 'Jetzt bezahle ich die Hälfte', 'Paga la mitad que en la ciudad.'),
          says('Herr Wolf', 'Ich brauche kein Auto.', 'Dort brauche ich kein Auto', 'En la ciudad lo hace todo a pie.'),
          says('Moderator', 'Ich wohne nicht im Zentrum, aber nah an der Stadt.', 'Ich selbst wohne am Stadtrand', '«der Stadtrand» son las afueras.'),
          says('Frau Adler', 'Es gibt zu wenige Busse.', 'Der Bus fährt nur zweimal am Tag', 'Para ella es la mayor desventaja del campo.'),
          says('Herr Wolf', 'Jugendliche leben lieber in der Stadt.', 'mit fünfzehn Jahren möchten sie lieber in der Stadt sein', 'Habla de los hijos a los quince años.')
        ];
      })(),
      words: [
        ['auf dem Land', 'en el campo'],
        ['die Hälfte', 'la mitad'],
        ['der Stadtrand', 'las afueras'],
        ['der Nachteil', 'la desventaja'],
        ['beides', 'ambas cosas'],
        ['der Jugendliche', 'el adolescente']
      ]
    }
  ),

  // --- U14 · obwohl, trotzdem, darauf ---
  lesen(
    'a2-u14',
    4,
    'Kleine Portionen im Restaurant?',
    [
      opinion('Doris, 66, Ulm', 'Ich gehe gern essen, obwohl ich nie viel Hunger habe. Meistens muss ich die Hälfte auf dem Teller lassen. Darüber ärgere ich mich jedes Mal. Mit einer kleinen Portion wäre ich zufriedener.', 'Ja', 'Mit einer kleinen Portion wäre ich zufriedener', 'Siempre le sobra la mitad.'),
      opinion('Kevin, 28, Bonn', 'Wer ins Restaurant geht, möchte satt werden. Kleine Portionen kosten dann fast so viel wie große, das kenne ich aus dem Urlaub. Dafür gebe ich kein Geld aus.', 'Nein', 'Dafür gebe ich kein Geld aus', 'Quiere quedarse lleno y le parecen caras.'),
      opinion('Aylin, 39, Bern', 'Ich arbeite als Köchin. Für uns bedeutet das mehr Arbeit, weil wir anders planen müssen. Trotzdem bin ich dafür, denn wir werfen jeden Abend zu viel Essen weg.', 'Ja', 'Trotzdem bin ich dafür', '«Trotzdem» avisa del giro: más trabajo, pero a favor.'),
      opinion('Georg, 51, Wien', 'Meine Kinder essen wenig, und für sie gibt es ja schon Kinderteller. Erwachsene können den Rest einpacken und mitnehmen. Wozu braucht man dann noch andere Größen? Mir reicht es so.', 'Nein', 'Mir reicht es so', 'Con los platos infantiles y llevarse las sobras le basta.'),
      opinion('Lea, 22, Mainz', 'Ich probiere gern viele verschiedene Speisen. Mit großen Tellern geht das nicht. In Spanien bestellen Freunde zusammen viele kleine Teller und teilen sie. Darauf warte ich hier schon lange!', 'Ja', 'Darauf warte ich hier schon lange', '«Darauf» son esos platos pequeños.')
    ],
    {
      question: 'Manche Gäste möchten kleine Portionen für alle Gerichte. Findet die Person das gut?',
      words: [
        ['satt', 'lleno (de comer)'],
        ['wegwerfen', 'tirar a la basura'],
        ['der Rest', 'las sobras, el resto'],
        ['reichen', 'bastar'],
        ['die Speise', 'el plato, la comida'],
        ['dafür sein', 'estar a favor']
      ]
    }
  ),
  lesen(
    'a2-u14',
    1,
    'Ein Monat ohne Zucker',
    [
      {
        text: `Hallo! Heute ist der 31. Januar, und ich habe es geschafft: einen Monat ohne Zucker! Die Idee war von meiner Kollegin Britta. Sie macht das jedes Jahr. Ich wollte nur zwei Wochen mitmachen, aber dann habe ich nicht aufgehört.

Die ersten Tage waren furchtbar. Obwohl ich genug gegessen habe, hatte ich immer Hunger. Ich hatte Kopfschmerzen und war schlecht gelaunt. Mein Mann hat sich darüber beschwert! Nach einer Woche ist es leichter geworden.

Am schwierigsten war das Einkaufen. Zucker ist überall: im Brot, in der Wurst, sogar in der Tomatensuppe. Deshalb habe ich fast jeden Tag selbst gekocht. Das hat Zeit gekostet, trotzdem hat es mir Spaß gemacht. Während ich gekocht habe, haben die Kinder am Küchentisch Hausaufgaben gemacht, und wir haben viel geredet.

Habe ich abgenommen? Ja, ein Kilo. Damit bin ich zufrieden, aber das war nicht mein Ziel. Ich wollte wissen, ob ich es schaffe. Jetzt schlafe ich besser, und ein Apfel schmeckt mir wie Kuchen!

Und morgen? Morgen hat mein Sohn Geburtstag. Ich freue mich auf ein Stück Torte. Aber nur auf eins!

Eure Silke`
      }
    ],
    {
      items: [
        rf('F', 'Silke wollte von Anfang an einen ganzen Monat mitmachen.', 'Ich wollte nur zwei Wochen mitmachen', 'El plan era de dos semanas.'),
        rf('R', 'In der ersten Woche hat sich Silke nicht gut gefühlt.', 'Ich hatte Kopfschmerzen und war schlecht gelaunt', 'Le dolía la cabeza y estaba de mal humor.'),
        rf('F', 'Im Supermarkt hat Silke leicht Produkte ohne Zucker gefunden.', 'Zucker ist überall', 'Hacer la compra fue lo más difícil.'),
        rf('R', 'Silke hat gern gekocht.', 'trotzdem hat es mir Spaß gemacht', 'Le llevaba tiempo, pero se lo pasaba bien.'),
        rf('F', 'Silke wollte vor allem abnehmen.', 'das war nicht mein Ziel', 'Quería saber si era capaz.'),
        rf('R', 'Morgen möchte Silke etwas Süßes essen.', 'Ich freue mich auf ein Stück Torte', 'Es el cumpleaños de su hijo.')
      ],
      words: [
        ['schaffen', 'conseguir'],
        ['schlecht gelaunt', 'de mal humor'],
        ['sich beschweren über', 'quejarse de'],
        ['überall', 'en todas partes'],
        ['abnehmen', 'adelgazar'],
        ['das Ziel', 'el objetivo']
      ]
    }
  ),
  hoeren(
    'a2-u14',
    2,
    'Die frühen Fische',
    [
      {
        lines: [
          line('B', 'Reporterin', 'Es ist sechs Uhr morgens, und es ist noch dunkel. Ich stehe vor dem Hallenbad in Luzern. Obwohl das Bad erst in einer halben Stunde öffnet, warten hier schon zwanzig Leute. Sie nennen sich „Die frühen Fische“. Worauf freuen sie sich so früh am Morgen?'),
          line('B', 'Reporterin', 'Ich habe mit Rosmarie gesprochen. Sie ist vierundsiebzig und kommt seit elf Jahren jeden Tag. Am Anfang wollte sie nur etwas für ihre Gesundheit tun. Heute kommt sie vor allem, weil sie hier Freunde hat. Nach dem Schwimmen trinkt sie mit drei Frauen aus der Gruppe Kaffee.'),
          line('B', 'Reporterin', 'Der Jüngste in der Gruppe ist Nils. Er ist dreiundzwanzig, arbeitet im Krankenhaus und kommt direkt nach der Nachtarbeit ins Bad. Während andere aufstehen, schwimmt er einen Kilometer. Danach geht er ins Bett. So schläft er viel besser, sagt er.'),
          line('B', 'Reporterin', 'Und das Wasser? Es hat nur vierundzwanzig Grad. Trotzdem beschwert sich niemand darüber. Nur eine Sache gefällt ihnen nicht: Ab Juli ist das Bad drei Monate geschlossen. Und was machen die frühen Fische dann? Rosmarie lacht: Dann schwimmen wir eben im See!')
        ]
      }
    ],
    {
      items: [
        mc('b', 'Wann öffnet das Hallenbad?', ['Um sechs Uhr.', 'Um halb sieben.', 'Um sieben Uhr.'], 'erst in einer halben Stunde öffnet', 'Son las seis y falta media hora: 6:30, «halb sieben».'),
        mc('c', 'Warum kommt Rosmarie heute vor allem?', ['Weil sie abnehmen möchte.', 'Weil sie nicht schlafen kann.', 'Weil sie dort Freunde trifft.'], 'weil sie hier Freunde hat', 'La salud era el motivo al principio.'),
        mc('a', 'Was macht Nils nach dem Schwimmen?', ['Er schläft.', 'Er arbeitet.', 'Er trinkt mit der Gruppe Kaffee.'], 'Danach geht er ins Bett', 'Viene de trabajar de noche. El café lo toma Rosmarie.'),
        mc('b', 'Was gefällt der Gruppe nicht?', ['Das kalte Wasser.', 'Die lange Pause ab Juli.', 'Der Preis.'], 'Ab Juli ist das Bad drei Monate geschlossen', 'Del agua fría nadie se queja.')
      ],
      words: [
        ['das Hallenbad', 'la piscina cubierta'],
        ['sich nennen', 'llamarse a sí mismo'],
        ['die Gesundheit', 'la salud'],
        ['vor allem', 'sobre todo'],
        ['der Jüngste', 'el más joven'],
        ['eben', 'pues, simplemente (resignación)']
      ]
    }
  ),
  hoeren(
    'a2-u14',
    3,
    'Kommst du mit zum Yoga?',
    [
      {
        lines: dialogue(
          { A: 'Daniel', B: 'Nina' },
          `
B Daniel, kommst du heute mit zum Yoga?
A Zum Yoga? Davon habe ich keine Ahnung. Das ist nichts für mich.
B Das habe ich früher auch gedacht. Trotzdem bin ich hingegangen. Seit ich Yoga mache, habe ich keine Rückenschmerzen mehr.
A Ich gehe lieber laufen.
B Laufen? Deine Laufschuhe stehen seit Weihnachten im Schrank!
A Es war einfach zu kalt. Ich warte, bis der Frühling kommt.
B Im Yogaraum ist es warm. Und die erste Stunde kostet nichts.
A Hm. Und was brauche ich dafür? Eine Matte?
B Nein, die Matten sind schon dort. Du brauchst nur bequeme Kleidung.
A Und wie viele Männer sind im Kurs?
B Drei von fünfzehn. Einer ist siebzig und macht alles besser als ich!
A Na gut, ich probiere es einmal. Aber danach gehen wir essen.
B Einverstanden. Aber du bezahlst!`
        )
      }
    ],
    {
      items: [
        rf('R', 'Daniel hat noch nie Yoga gemacht.', 'Davon habe ich keine Ahnung', '«keine Ahnung haben von» es no tener ni idea de algo.'),
        rf('R', 'Nina geht es durch das Yoga besser.', 'habe ich keine Rückenschmerzen mehr', 'Ya no le duele la espalda.'),
        rf('F', 'Daniel war im Winter oft laufen.', 'Deine Laufschuhe stehen seit Weihnachten im Schrank', 'No las ha usado desde Navidad.'),
        rf('F', 'Daniel muss eine Matte mitbringen.', 'die Matten sind schon dort', 'Solo necesita ropa cómoda.'),
        rf('R', 'Daniel geht heute mit Nina zum Yoga.', 'ich probiere es einmal', 'Al final se anima a probar.')
      ],
      words: [
        ['keine Ahnung haben', 'no tener ni idea'],
        ['die Matte', 'la esterilla'],
        ['bequem', 'cómodo'],
        ['probieren', 'probar'],
        ['einverstanden', 'de acuerdo']
      ]
    }
  ),

  // --- U15 · Adjetivos, zu + infinitivo, futuro ---
  lesen(
    'a2-u15',
    2,
    'Ein neuer Laden für ein kleines Dorf',
    [
      {
        text: `Zehn Jahre lang gab es in Oberried keinen einzigen Laden mehr. Für ein frisches Brot mussten die 400 Einwohner acht Kilometer ins nächste Dorf fahren. Für alte Leute ohne Auto war das ein großes Problem.

Dann hatte die junge Lehrerin Maja Frick eine gute Idee: Warum nicht zusammen einen eigenen Laden öffnen? Sie hat die Nachbarn eingeladen, und 120 Personen haben je 200 Franken gegeben. Mit diesem Geld haben sie ein altes Haus renoviert. Viele haben auch am Wochenende geholfen, die Wände zu streichen und Regale zu bauen.

Seit März ist der Dorfladen offen. Es gibt frisches Obst, Brot und guten Käse aus der Region. Am Abend und am Sonntag arbeitet niemand im Laden. Dann öffnen die Kunden die Tür mit einer Karte, nehmen ihre Einkäufe und bezahlen allein an der Kasse. Funktioniert das? „Bis jetzt fehlt fast nie Geld“, sagt Maja Frick.

Neben der Kasse steht ein langer Tisch. Dort trinken die Leute Kaffee, und niemand hat es eilig, nach Hause zu gehen. Für nächstes Jahr gibt es schon neue Pläne: Der Laden wird auch eine kleine Post bekommen.`
      }
    ],
    {
      items: [
        mc('b', 'Was war früher in Oberried schwierig?', ['Eine Arbeit zu finden.', 'Ohne Auto einzukaufen.', 'Eine Wohnung zu mieten.'], 'acht Kilometer ins nächste Dorf fahren', 'No había tienda en el pueblo.'),
        mc('a', 'Wer hat das Geld für den Laden gegeben?', ['Die Nachbarn.', 'Eine Bank.', 'Die Schule.'], '120 Personen haben je 200 Franken gegeben', '«je» es «cada uno».'),
        mc('c', 'Wie kauft man am Sonntag ein?', ['Man bestellt im Internet.', 'Man ruft Maja Frick an.', 'Man kauft ohne Verkäufer ein.'], 'Am Abend und am Sonntag arbeitet niemand im Laden', 'Los clientes entran con una tarjeta y pagan solos.'),
        mc('b', 'Was wird es nächstes Jahr geben?', ['Ein größeres Café.', 'Eine Post im Laden.', 'Einen zweiten Laden.'], 'Der Laden wird auch eine kleine Post bekommen', '«wird … bekommen» es futuro.')
      ],
      words: [
        ['kein einziger', 'ni uno solo'],
        ['der Einwohner', 'el habitante'],
        ['die Wand streichen', 'pintar la pared'],
        ['das Regal', 'la estantería'],
        ['je', 'cada uno'],
        ['es eilig haben', 'tener prisa']
      ]
    }
  ),
  lesen(
    'a2-u15',
    3,
    'Kurse für den Frühling',
    ads([
      ['Malen am Abend', 'Für kreative Menschen mit wenig Zeit: ein Abend, ein fertiges Bild! Freitags ab 19 Uhr. Farben inklusive. Ab 18 Jahren.'],
      ['Computer 60 plus', 'Keine Angst vor neuer Technik! In kleinen Gruppen lernen Sie, E-Mails zu schreiben und Fotos zu schicken. Immer am Vormittag.'],
      ['Nähen für Kinder', 'Bunte Taschen und kleine Tiere aus Stoff. Für Kinder ab 8 Jahren. Am Mittwochnachmittag, ohne Eltern.'],
      ['Fit im Park', 'Training mit netten Leuten, bei jedem Wetter! Jeden Samstag um 8 Uhr. Einfach kommen, eine Anmeldung ist nicht nötig.'],
      ['Gut sprechen im Beruf', 'Sie müssen oft vor vielen Menschen sprechen? Lernen Sie, ruhig zu bleiben. Intensiver Kurs an zwei Wochenenden.'],
      ['Gitarre online', 'Privater Unterricht am Computer, Tag und Uhrzeit nach Wunsch. Sie brauchen eine eigene Gitarre.']
    ]),
    {
      items: [
        match('B', 'ABCDEF', 'Hannes (68) hat ein neues Tablet und möchte seinen Enkeln Bilder schicken.', 'Fotos zu schicken', 'Es para mayores de 60 y enseñan a enviar fotos.'),
        match('C', 'ABCDEF', 'Frau Öztürk sucht für ihre zehnjährige Tochter einen kreativen Kurs.', 'Für Kinder ab 8 Jahren', 'Pintar es solo para mayores de 18.'),
        match('E', 'ABCDEF', 'Robert ist bei Präsentationen in seiner Firma immer sehr nervös.', 'Lernen Sie, ruhig zu bleiben', 'Es para quien habla delante de mucha gente.'),
        match('F', 'ABCDEF', 'Judith möchte ein Instrument lernen, arbeitet aber jede Woche zu anderen Zeiten.', 'Tag und Uhrzeit nach Wunsch', '«nach Wunsch» es «a elegir».'),
        match('0', 'ABCDEF', 'Igor hat vor, mit seiner Freundin einen Kochkurs zu machen.', '', 'No hay ningún curso de cocina.'),
        match('D', 'ABCDEF', 'Selma möchte Sport machen, hat aber keine Lust, sich anzumelden.', 'eine Anmeldung ist nicht nötig', 'Basta con presentarse.')
      ],
      words: [
        ['bunt', 'de colores'],
        ['nähen', 'coser'],
        ['der Stoff', 'la tela'],
        ['die Anmeldung', 'la inscripción'],
        ['nach Wunsch', 'a elegir'],
        ['nötig', 'necesario']
      ]
    }
  ),
  hoeren(
    'a2-u15',
    1,
    'Drei kurze Texte im Radio und am Telefon',
    [
      {
        title: 'Das Wetter',
        lines: [
          line('A', 'Sprecher', 'Und nun das Wetter. Heute bleibt es noch grau und kühl. In der Nacht wird es sehr kalt, und in den Bergen fällt neuer Schnee. Morgen beginnt dann ein sonniger Tag. Am Wochenende wird es wieder wärmer, bis zu fünfzehn Grad. Vergessen Sie heute Abend nicht, Ihre Pflanzen ins Haus zu stellen!')
        ],
        items: [
          rf('F', 'Morgen ist das Wetter schlecht.', 'Morgen beginnt dann ein sonniger Tag', 'El tiempo gris es hoy.'),
          mc('b', 'Was soll man heute Abend machen?', ['Langsam fahren.', 'Die Pflanzen ins Haus stellen.', 'Zu Hause bleiben.'], 'Ihre Pflanzen ins Haus zu stellen', 'Esta noche hará mucho frío.')
        ]
      },
      {
        title: 'Nachricht von Sarah',
        lines: [
          line('B', 'Sarah', 'Hallo Tom, hier ist Sarah. Ich versuche seit einer Stunde, dich anzurufen! Ich habe eine gute und eine schlechte Nachricht. Die gute: Ich habe den neuen Job bekommen! Die schlechte: Ich werde schon am Montag anfangen. Deshalb kann ich nächste Woche nicht mit dir nach Prag fahren. Hast du vielleicht Lust, mit meinem Bruder zu fahren? Sobald du das hörst, ruf mich bitte zurück!')
        ],
        items: [
          rf('R', 'Sarah hat eine neue Stelle.', 'Ich habe den neuen Job bekommen', 'Esa es la buena noticia.'),
          mc('a', 'Warum kann Sarah nicht nach Prag fahren?', ['Weil sie arbeiten muss.', 'Weil sie krank ist.', 'Weil ihr Bruder zu Besuch kommt.'], 'Ich werde schon am Montag anfangen', 'Empieza el lunes y el viaje era esa semana.')
        ]
      },
      {
        title: 'Nachricht vom Möbelgeschäft',
        lines: [
          line('A', 'Herr Kunz', 'Guten Tag, Frau Novak, hier ist Kunz vom Möbelgeschäft. Ihr neuer Tisch ist da. Wir haben aber ein kleines Problem: Unser großer Wagen ist kaputt. Es ist also nicht möglich, den Tisch am Montag zu liefern. Wir können ihn am Donnerstag bringen, oder Sie holen ihn selbst ab. Dann bezahlen Sie vierzig Euro weniger.')
        ],
        items: [
          rf('F', 'Das Geschäft bringt den Tisch am Montag.', 'Es ist also nicht möglich, den Tisch am Montag zu liefern', 'Lo pueden llevar el jueves.'),
          mc('c', 'Wann wird es für Frau Novak billiger?', ['Wenn sie bis Donnerstag wartet.', 'Wenn sie sofort bezahlt.', 'Wenn sie den Tisch selbst abholt.'], 'Dann bezahlen Sie vierzig Euro weniger', '«Dann» se refiere a recogerla ella misma.')
        ]
      }
    ],
    {
      words: [
        ['kühl', 'fresco'],
        ['versuchen', 'intentar'],
        ['sobald', 'en cuanto'],
        ['der Wagen', 'el coche, el vehículo'],
        ['möglich', 'posible'],
        ['selbst abholen', 'recoger uno mismo']
      ]
    }
  ),
  hoeren(
    'a2-u15',
    4,
    'Gute Pläne für das neue Jahr',
    [
      {
        lines: dialogue(
          { A: 'Herr Graf', B: 'Frau Winter', C: 'Moderator' },
          `
C Guten Abend! Das neue Jahr beginnt, und viele Menschen haben große Pläne: mehr Sport, gesundes Essen, weniger Handy. Ist das sinnvoll? Frau Winter, was denken Sie?
B Ich finde es schön, im Januar etwas Neues anzufangen. Letztes Jahr habe ich angefangen, jeden Morgen zu schwimmen, und das mache ich immer noch.
A Ich habe damit schlechte Erfahrungen gemacht. Im Januar habe ich einen teuren Vertrag im Fitnessstudio unterschrieben, und im März bin ich nicht mehr hingegangen.
C Bei mir war es die Schokolade. Ich habe versucht, keine mehr zu essen. Das hat genau vier Tage funktioniert!
B Viele möchten zu viel auf einmal. Kleine Schritte sind besser. Man muss ja nicht sofort einen Marathon laufen.
A Und warum muss man bis Januar warten? Man kann auch an einem normalen Dienstag im Mai anfangen.
C Hilft es denn, anderen Leuten von den Plänen zu erzählen?
B Mir hat es geholfen. Meine beste Freundin hat mich jeden Tag gefragt: Warst du heute schwimmen?
A Mich macht das nur nervös. Ich erzähle niemandem davon.
C Dann wünsche ich Ihnen beiden ein gutes neues Jahr!`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Winter', 'Herr Graf']);
        return [
          says('Frau Winter', 'Ich mache seit letztem Jahr regelmäßig Sport.', 'das mache ich immer noch', 'Nada cada mañana desde el año pasado.'),
          says('Moderator', 'Ich habe es nur ein paar Tage geschafft.', 'Das hat genau vier Tage funktioniert', 'Aguantó cuatro días sin chocolate.'),
          says('Frau Winter', 'Es ist besser, langsam anzufangen.', 'Kleine Schritte sind besser', 'Dice que mucha gente quiere demasiado de golpe.'),
          says('Herr Graf', 'Man braucht für neue Pläne kein besonderes Datum.', 'Man kann auch an einem normalen Dienstag im Mai anfangen', 'No ve por qué esperar a enero.'),
          says('Herr Graf', 'Ich spreche nicht über meine Pläne.', 'Ich erzähle niemandem davon', 'Le pone nervioso contarlo.')
        ];
      })(),
      words: [
        ['sinnvoll', 'con sentido, útil'],
        ['der Vertrag', 'el contrato'],
        ['auf einmal', 'de golpe'],
        ['regelmäßig', 'con regularidad'],
        ['niemandem', 'a nadie'],
        ['wünschen', 'desear']
      ]
    }
  )
];
