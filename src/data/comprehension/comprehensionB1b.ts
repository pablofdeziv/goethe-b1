import type { ComprehensionExercise } from '../../types';
import { ads, dialogue, hoeren, lesen, line, match, mc, opinion, rf, who } from './build';

/** Dos lecturas y dos audios por unidad: U20 a U23. */
export const COMPREHENSION_B1B: ComprehensionExercise[] = [
  // --- U20 · Conectores dobles, pasiva modal, statt/ohne … zu ---
  lesen(
    'u20',
    3,
    'Alles für Ihr Fest',
    ads([
      ['Schloss Weiden', 'Für Hochzeiten und große Feste ab 80 Personen. Sowohl die Küche als auch die Musik werden von uns organisiert. Ab 4.000 Euro.'],
      ['Vereinshaus Süd', 'Einfacher Raum für bis zu 40 Personen, 90 Euro pro Abend. Küche vorhanden. Getränke und Essen müssen selbst mitgebracht werden.'],
      ['Partyschiff „Luna“', 'Feiern auf dem See! Nur von Mai bis September, höchstens 60 Gäste. Essen vom Grill.'],
      ['Kinderland Hopsa', 'Geburtstage für Kinder von 4 bis 10: entweder mit Schatzsuche oder mit Zauberer. Kuchen inklusive. Eltern können bleiben oder eine Pause machen.'],
      ['Catering Rosmarin', 'Wir kochen, Sie feiern: Unser warmes Essen wird zu Ihnen nach Hause geliefert. Sie müssen weder einkaufen noch abwaschen! Ab 15 Personen.'],
      ['DJ Marek', 'Musik von den Achtzigern bis heute, eigene Technik. Nicht nur am Abend, sondern auch für Feste am Nachmittag.'],
      ['Gasthof Krone', 'Eigener Raum für 20 bis 30 Gäste, mit Menü ab 35 Euro. Keine Treppen, auch mit dem Rollstuhl gut erreichbar. Montag geschlossen.'],
      ['Blumen Fink', 'Dekoration für Ihr Fest: Tische, Eingang, Kirche. Kostenlose Beratung.']
    ]),
    {
      items: [
        match('B', 'ABCDEFGH', 'Nora feiert ihren 30. Geburtstag mit 35 Freunden. Sie hat wenig Geld und möchte selbst kochen.', 'Getränke und Essen müssen selbst mitgebracht werden', 'Es barato, tiene cocina y caben 40 personas.'),
        match('G', 'ABCDEFGH', 'Herr und Frau Zeller möchten am Sonntag mit 25 Verwandten essen gehen. Die Großmutter sitzt im Rollstuhl.', 'auch mit dem Rollstuhl gut erreichbar', 'Sala para 20 a 30, con menú y sin escaleras.'),
        match('E', 'ABCDEFGH', 'Familie Demir feiert mit 20 Gästen zu Hause, aber niemand hat Zeit zu kochen.', 'wird zu Ihnen nach Hause geliefert', 'Es el único que lleva la comida a casa.'),
        match('0', 'ABCDEFGH', 'Eine Firma möchte ihre Weihnachtsfeier im Dezember auf einem Schiff machen.', '', 'El barco solo funciona de mayo a septiembre.'),
        match('D', 'ABCDEFGH', 'Tina sucht für den sechsten Geburtstag ihres Sohnes ein Angebot mit Programm.', 'entweder mit Schatzsuche oder mit Zauberer', 'Para niños de 4 a 10 años, con actividades.'),
        match('F', 'ABCDEFGH', 'Jakob hat für seine Party schon einen Raum und das Essen. Jetzt fehlt ihm noch die Musik.', 'eigene Technik', 'El castillo también pone música, pero solo si celebras allí.')
      ],
      words: [
        ['vorhanden', 'disponible, que hay'],
        ['die Schatzsuche', 'la búsqueda del tesoro'],
        ['der Zauberer', 'el mago'],
        ['abwaschen', 'fregar los platos'],
        ['der Rollstuhl', 'la silla de ruedas'],
        ['der Verwandte', 'el pariente'],
        ['die Beratung', 'el asesoramiento']
      ]
    }
  ),
  lesen(
    'u20',
    5,
    'So funktioniert „Teilauto“',
    [
      {
        text: `Wer kann mitmachen? Sie müssen mindestens 21 Jahre alt sein und den Führerschein seit mehr als einem Jahr besitzen. Der Führerschein wird entweder in unserem Büro oder per Video geprüft.

Reservieren: Ein Auto kann bis zu drei Monate im Voraus reserviert werden. Bis 24 Stunden vor der Fahrt kann die Reservierung kostenlos abgesagt werden. Danach muss die Hälfte des Preises bezahlt werden.

Unterwegs: Sowohl das Benzin als auch die Versicherung sind im Preis enthalten. Wenn getankt werden muss, benutzen Sie bitte die Tankkarte im Auto. Fahrten ins Ausland müssen vorher angemeldet werden.

Rückgabe: Das Auto muss pünktlich und auf demselben Parkplatz zurückgegeben werden. Wer zu spät kommt, ohne vorher anzurufen, bezahlt 25 Euro.

Sauberkeit: Im Auto darf weder geraucht noch gegessen werden. Tiere dürfen mitfahren, aber nur in einer Box.

Schäden: Kontrollieren Sie das Auto vor der Fahrt. Wenn Sie einen Schaden sehen, rufen Sie uns sofort an, statt einfach loszufahren. Sonst müssen Sie vielleicht für etwas bezahlen, was jemand anders kaputt gemacht hat.`
      }
    ],
    {
      items: [
        mc('b', 'Den Führerschein …', ['muss man per Post schicken.', 'kann man auch online zeigen.', 'braucht man erst nach einem Jahr.'], 'entweder in unserem Büro oder per Video geprüft', 'Por vídeo cuenta como «online».'),
        mc('c', 'Wer zwei Stunden vor der Fahrt absagt, …', ['bezahlt nichts.', 'bezahlt den ganzen Preis.', 'bezahlt die Hälfte.'], 'Danach muss die Hälfte des Preises bezahlt werden', 'Gratis solo hasta 24 horas antes.'),
        mc('a', 'Das Benzin …', ['muss man nicht extra bezahlen.', 'bezahlt man bei der Rückgabe.', 'bezahlt man mit der eigenen Karte.'], 'Sowohl das Benzin als auch die Versicherung sind im Preis enthalten', 'Se paga con la tarjeta que hay en el coche.'),
        mc('b', 'Wer später zurückkommt, soll …', ['immer 25 Euro bezahlen.', 'vorher anrufen.', 'einen anderen Parkplatz suchen.'], 'ohne vorher anzurufen', 'Los 25 euros son solo para quien no avisa.'),
        mc('c', 'Ein Hund …', ['darf nie mitfahren.', 'kostet 25 Euro extra.', 'muss in einer Box sein.'], 'Tiere dürfen mitfahren, aber nur in einer Box', 'Pueden ir, pero con transportín.')
      ],
      words: [
        ['mindestens', 'como mínimo'],
        ['prüfen', 'comprobar'],
        ['absagen', 'cancelar'],
        ['das Benzin', 'la gasolina'],
        ['enthalten sein', 'estar incluido'],
        ['tanken', 'echar gasolina'],
        ['der Schaden', 'el daño, el desperfecto']
      ]
    }
  ),
  hoeren(
    'u20',
    1,
    'Drei Nachrichten für unterwegs',
    [
      {
        title: 'Durchsage am Flughafen',
        lines: [
          line('B', 'Sprecherin', 'Achtung, eine Durchsage für die Passagiere nach Porto. Ihr Flug kann wegen des Nebels nicht pünktlich starten. Die neue Abflugzeit ist sechzehn Uhr zwanzig. Der Ausgang bleibt gleich. Im Restaurant „Horizont“ bekommen Sie mit Ihrer Bordkarte entweder ein Getränk oder einen kleinen Snack. Bitte seien Sie um Viertel vor vier wieder am Ausgang.')
        ],
        items: [
          rf('F', 'Die Passagiere müssen zu einem anderen Ausgang gehen.', 'Der Ausgang bleibt gleich', 'Solo cambia la hora.'),
          mc('b', 'Was bekommen die Passagiere?', ['Ein neues Ticket.', 'Etwas zu trinken oder zu essen.', 'Ihr Geld zurück.'], 'entweder ein Getränk oder einen kleinen Snack', 'Con la tarjeta de embarque, en el restaurante.')
        ]
      },
      {
        title: 'Nachricht vom Reisebüro',
        lines: [
          line('A', 'Herr Sutter', 'Guten Tag, Frau Ramos, hier ist Sutter vom Reisebüro. Es geht um Ihre Reise nach Schottland. Das Hotel, das Sie wollten, ist leider schon voll. Ich könnte Ihnen zwei andere Möglichkeiten anbieten: entweder ein Hotel im Zentrum, das etwas teurer ist, oder eine Pension am Stadtrand mit Frühstück. Sie sollten sich bald entscheiden, statt lange zu warten, denn die Preise steigen am Montag. Ich bin heute bis achtzehn Uhr im Büro.')
        ],
        items: [
          rf('R', 'Das Hotel, das Frau Ramos wollte, hat keinen Platz mehr.', 'ist leider schon voll', '«voll» es completo, sin habitaciones.'),
          mc('c', 'Warum soll sich Frau Ramos schnell entscheiden?', ['Weil es nur noch ein freies Hotel gibt.', 'Weil die Reise am Montag beginnt.', 'Weil es bald teurer wird.'], 'die Preise steigen am Montag', 'El lunes suben los precios.')
        ]
      },
      {
        title: 'Nachricht von Lea',
        lines: [
          line('B', 'Lea', 'Hallo David, hier ist Lea. Wegen heute Abend: Ich komme nicht nur später, sondern bringe auch noch jemanden mit. Meine Cousine ist überraschend zu Besuch gekommen. Sie isst weder Fleisch noch Fisch. Du musst aber nichts anderes kochen, sie ist mit Salat zufrieden. Den Nachtisch machen wir, du brauchst also auch nichts zu kaufen. Bis um acht!')
        ],
        items: [
          rf('F', 'Lea kommt heute allein.', 'bringe auch noch jemanden mit', 'Viene con su prima.'),
          mc('c', 'Was soll David machen?', ['Etwas anderes kochen.', 'Einen Nachtisch kaufen.', 'Alles so lassen.'], 'Du musst aber nichts anderes kochen', 'No hace falta ni cocinar otra cosa ni comprar nada.')
        ]
      }
    ],
    {
      words: [
        ['der Abflug', 'la salida del vuelo'],
        ['der Ausgang', 'la salida; la puerta de embarque'],
        ['die Bordkarte', 'la tarjeta de embarque'],
        ['steigen', 'subir'],
        ['überraschend', 'por sorpresa'],
        ['der Nachtisch', 'el postre']
      ]
    }
  ),
  hoeren(
    'u20',
    4,
    'Geschenke an Weihnachten – muss das sein?',
    [
      {
        lines: dialogue(
          { A: 'Herr Brand', B: 'Frau Vogt', C: 'Moderator' },
          `
C Willkommen zur Sendung „Mittagsrunde“! In zwei Wochen ist Weihnachten, und überall wird eingekauft. Müssen Geschenke wirklich sein? Bei mir sind Laura Vogt und Felix Brand. Frau Vogt, wie ist das bei Ihnen?
B Früher bin ich im Dezember jeden Samstag durch die Geschäfte gelaufen, und am Ende bekam mein Vater doch wieder Socken. Seit drei Jahren kochen wir an Weihnachten alle zusammen, statt Geld auszugeben.
A Das klingt vernünftig, aber mir würde etwas fehlen. Ich schenke gern! Ich überlege mir schon im Sommer, worüber sich meine Frau freuen könnte.
C Im Sommer schon? Ich kaufe meine Geschenke leider immer am letzten Tag.
B Genau diesen Stress wollten wir nicht mehr.
A Man muss ja nicht viel kaufen. In unserer Familie zieht jeder einen Namen und schenkt nur dieser einen Person etwas. Das ist sowohl billiger als auch persönlicher.
C Und die Kinder, Frau Vogt? Sind die nicht enttäuscht?
B Die Kleinen bekommen natürlich etwas. Aber es ist ein Paket, nicht zehn.
C Was halten Sie beide von Gutscheinen?
A Ehrlich gesagt, nichts. Das ist nur Geld auf schönem Papier.
B Ich finde sie praktisch. So sind weder die Größe noch die Farbe falsch.
C Ich habe zu Hause noch drei Gutscheine, die ich nie benutzt habe!`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Vogt', 'Herr Brand']);
        return [
          says('Frau Vogt', 'Wir machen an Weihnachten lieber etwas gemeinsam.', 'kochen wir an Weihnachten alle zusammen', '«gemeinsam» es «zusammen».'),
          says('Herr Brand', 'Ich denke früh über Geschenke nach.', 'Ich überlege mir schon im Sommer', 'Empieza en verano.'),
          says('Moderator', 'Ich besorge Geschenke immer sehr spät.', 'Ich kaufe meine Geschenke leider immer am letzten Tag', '«besorgen» es conseguir, comprar.'),
          says('Herr Brand', 'Bei uns bekommt jeder nur von einer Person ein Geschenk.', 'schenkt nur dieser einen Person etwas', 'Sacan nombres, como el amigo invisible.'),
          says('Frau Vogt', 'Gutscheine sind eine gute Lösung.', 'Ich finde sie praktisch', 'A Herr Brand no le gustan nada.'),
          says('Moderator', 'Einige Gutscheine liegen bei mir zu Hause.', 'Ich habe zu Hause noch drei Gutscheine', 'Nunca los ha usado.')
        ];
      })(),
      words: [
        ['die Sendung', 'el programa'],
        ['vernünftig', 'sensato'],
        ['einen Namen ziehen', 'sacar un nombre (a sorteo)'],
        ['der Gutschein', 'el vale regalo'],
        ['ehrlich gesagt', 'la verdad'],
        ['halten von', 'opinar de']
      ]
    }
  ),

  // --- U21 · laut, preguntas indirectas, participios ---
  lesen(
    'u21',
    2,
    'Wie viel Schlaf brauchen wir?',
    [
      {
        text: `Laut einer neuen Studie schlafen Erwachsene heute fast eine Stunde weniger als vor fünfzig Jahren. Die Forscher befragten 3.000 Personen zwischen 20 und 70 Jahren. Sie wollten wissen, wann die Teilnehmer ins Bett gehen, wie oft sie nachts aufwachen und ob sie sich am Morgen erholt fühlen.

Das überraschende Ergebnis: Wie lange man schläft, ist nicht das Wichtigste. Menschen, die jeden Tag zur selben Zeit aufstehen, fühlen sich besser als solche, die am Wochenende lange ausschlafen. „Der Körper liebt Regeln“, erklärt Professorin Ines Halter, die die Studie geleitet hat. „Wer am Sonntag bis elf im Bett bleibt, darf sich über einen müden Montag nicht wundern.“

Viele Menschen behaupten, dass ihnen fünf Stunden genügen. Halter glaubt das nur selten. In ihrem Labor machten diese Personen bei einfachen Aufgaben doppelt so viele Fehler wie andere. „Sie merken gar nicht mehr, wie müde sie sind.“

Was hilft beim Einschlafen? Das leuchtende Handy gehört nicht ins Schlafzimmer, das ist bekannt. Weniger bekannt ist, dass auch ein zu warmes Zimmer stört: 18 Grad sind ideal. Und der Mittagsschlaf, von dem viele träumen? Er ist erlaubt, sollte aber nicht länger als zwanzig Minuten dauern. Sonst liegt man abends wach.

Wer trotzdem wochenlang schlecht schläft, sollte nicht einfach Tabletten nehmen, sondern mit einem Arzt sprechen.`
      }
    ],
    {
      items: [
        mc('a', 'Was wollten die Forscher unter anderem wissen?', ['Wie sich die Menschen am Morgen fühlen.', 'Was die Menschen am Abend essen.', 'Wovon die Menschen träumen.'], 'ob sie sich am Morgen erholt fühlen', '«erholt» es descansado.'),
        mc('c', 'Was ist laut der Studie besonders wichtig?', ['Möglichst lange zu schlafen.', 'Am Wochenende auszuschlafen.', 'Immer zur selben Zeit aufzustehen.'], 'die jeden Tag zur selben Zeit aufstehen, fühlen sich besser', 'La duración no es lo más importante.'),
        mc('b', 'Was denkt Ines Halter über Menschen, die nur fünf Stunden schlafen?', ['Sie arbeiten schneller als andere.', 'Sie sind müder, als sie glauben.', 'Sie brauchen weniger Schlaf als andere.'], 'Sie merken gar nicht mehr, wie müde sie sind', 'Ellos dicen que les basta, pero cometen el doble de errores.'),
        mc('c', 'Was stört laut dem Text den Schlaf?', ['Ein Zimmer mit 18 Grad.', 'Ein Mittagsschlaf von zehn Minuten.', 'Ein Schlafzimmer, das zu warm ist.'], 'dass auch ein zu warmes Zimmer stört', 'La siesta solo molesta si pasa de veinte minutos.'),
        mc('a', 'Was soll man tun, wenn man wochenlang schlecht schläft?', ['Zum Arzt gehen.', 'Tabletten nehmen.', 'Früher ins Bett gehen.'], 'mit einem Arzt sprechen', '«nicht …, sondern»: pastillas no, médico sí.')
      ],
      words: [
        ['der Forscher', 'el investigador'],
        ['sich erholt fühlen', 'sentirse descansado'],
        ['das Ergebnis', 'el resultado'],
        ['ausschlafen', 'dormir hasta hartarse'],
        ['behaupten', 'afirmar'],
        ['genügen', 'bastar'],
        ['leuchten', 'brillar, dar luz']
      ]
    }
  ),
  lesen(
    'u21',
    4,
    'Sollten Museen für alle gratis sein?',
    [
      opinion('Renate, 63, Ulm', 'Kunst ist kein Luxus. In meiner Stadt kostet ein Familienticket 38 Euro, das können viele nicht bezahlen. Es gibt so vieles, wofür der Staat Geld ausgibt. Warum nicht auch dafür?', 'Ja', 'Warum nicht auch dafür?', 'Quiere que lo pague el Estado.'),
      opinion('Oskar, 37, Basel', 'Ich arbeite in einem Museum. Wissen Sie, was Licht, Heizung und Sicherheit kosten? Ohne Eintrittsgeld müssten wir Leute entlassen. Einen kostenlosen Sonntag im Monat haben wir schon, und das reicht meiner Meinung nach.', 'Nein', 'das reicht meiner Meinung nach', 'Un domingo gratis al mes, pero no más.'),
      opinion('Bianca, 22, Graz', 'In London konnte ich einfach für eine halbe Stunde in ein großes Museum gehen, ohne etwas zu bezahlen. Hier überlege ich immer, ob sich das teure Ticket lohnt, und bleibe dann zu Hause. Ich wünschte, es wäre bei uns wie in London.', 'Ja', 'Ich wünschte, es wäre bei uns wie in London', 'El Konjunktiv II expresa el deseo.'),
      opinion('Dieter, 58, Kassel', 'Ich gehe vielleicht alle zehn Jahre ins Museum. Wenn der Eintritt frei wäre, müssten wir das alle mit unseren Steuern bezahlen, auch die Leute, die nie hingehen. Das wäre doch ungerecht!', 'Nein', 'Das wäre doch ungerecht', 'No quiere que lo paguen los impuestos.'),
      opinion('Fatma, 45, Bonn', 'Laut einem Zeitungsartikel kommen bei freiem Eintritt vor allem Leute, die sowieso oft ins Museum gehen. Das mag stimmen. Für die Schüler, mit denen ich arbeite, macht der Preis aber einen großen Unterschied. Deshalb bin ich trotzdem dafür.', 'Ja', 'Deshalb bin ich trotzdem dafür', 'El artículo es un argumento en contra, pero no la convence.'),
      opinion('Luca, 30, Lugano', 'Was nichts kostet, ist vielen Menschen nichts wert. Das sehe ich bei den kostenlosen Konzerten im Park: Die Leute reden, essen und hören kaum zu. Für Jugendliche und Arbeitslose kann es gern Rabatte geben, aber die anderen sollten bezahlen.', 'Nein', 'die anderen sollten bezahlen', 'Descuentos para algunos sí, gratis para todos no.')
    ],
    {
      question: 'In einigen Ländern sind Museen kostenlos. Ist die Person für freien Eintritt für alle?',
      words: [
        ['der Staat', 'el Estado'],
        ['entlassen', 'despedir'],
        ['ungerecht', 'injusto'],
        ['sowieso', 'de todos modos'],
        ['der Unterschied', 'la diferencia'],
        ['wert sein', 'valer'],
        ['der Rabatt', 'el descuento']
      ]
    }
  ),
  hoeren(
    'u21',
    2,
    'Bienen mitten in der Stadt',
    [
      {
        lines: [
          line('A', 'Herr Imhof', 'Guten Tag und danke, dass Sie trotz des Regens gekommen sind. Ich heiße Simon Imhof und halte seit neun Jahren Bienen, und zwar mitten in der Stadt, auf dem Dach eines Hotels. Viele fragen mich, ob das überhaupt geht. Es geht sogar sehr gut!'),
          line('A', 'Herr Imhof', 'In der Stadt finden Bienen nämlich oft mehr Nahrung als auf dem Land. Auf den großen Feldern blüht oft nur eine einzige Pflanze, und das nur wenige Wochen. In den Parks und auf den Balkonen gibt es dagegen vom Frühling bis zum Herbst blühende Pflanzen.'),
          line('A', 'Herr Imhof', 'Eigentlich bin ich Informatiker. Zu den Bienen kam ich durch meinen Großvater, von dem ich alles gelernt habe. Als er starb, wollte niemand in der Familie seine Bienen haben. Da habe ich sie genommen, obwohl ich damals noch Angst vor ihnen hatte.'),
          line('A', 'Herr Imhof', 'Etwas, was mir wichtig ist: Bienen sind keine Haustiere. Wer damit anfangen will, sollte zuerst einen Kurs besuchen. Im Sommer muss man jede Woche nach ihnen sehen. Und man muss sie bei der Stadt anmelden, das wissen viele nicht.'),
          line('A', 'Herr Imhof', 'Sie möchten lieber nur helfen? Dann stellen Sie blühende Pflanzen auf Ihren Balkon, am besten Kräuter. Und stellen Sie auch eine Schale mit Wasser dazu.'),
          line('A', 'Herr Imhof', 'So, nun dürfen Sie probieren. Auf dem Tisch stehen drei Sorten Honig. Der dunkle ist der, den ich am liebsten mag. Kaufen können Sie ihn heute allerdings nicht, denn die Ernte war dieses Jahr sehr klein. Fragen Sie mich einfach im nächsten Herbst noch einmal!')
        ]
      }
    ],
    {
      items: [
        mc('b', 'Wo leben Herrn Imhofs Bienen?', ['Auf einem Feld.', 'Auf einem Hotel.', 'In einem Park.'], 'auf dem Dach eines Hotels', 'En el tejado de un hotel, en plena ciudad.'),
        mc('a', 'Warum geht es Bienen in der Stadt gut?', ['Weil es dort lange blühende Pflanzen gibt.', 'Weil es dort wärmer ist.', 'Weil es dort Wasser gibt.'], 'vom Frühling bis zum Herbst blühende Pflanzen', 'En el campo suele florecer una sola planta pocas semanas.'),
        mc('c', 'Wie kam Herr Imhof zu den Bienen?', ['Durch einen Kurs.', 'Durch seinen Beruf.', 'Durch seine Familie.'], 'Zu den Bienen kam ich durch meinen Großvater', 'El curso se lo aconseja a los demás.'),
        mc('b', 'Was muss man tun, wenn man Bienen halten will?', ['Jeden Tag nach ihnen sehen.', 'Sie bei der Stadt anmelden.', 'Ein Haus mit Garten haben.'], 'man muss sie bei der Stadt anmelden', 'Hay que mirarlas cada semana, no cada día.'),
        mc('c', 'Was sagt Herr Imhof über den dunklen Honig?', ['Er ist teurer als die anderen.', 'Er schmeckt nicht jedem.', 'Man kann ihn heute nicht kaufen.'], 'Kaufen können Sie ihn heute allerdings nicht', 'Este año la cosecha fue pequeña.')
      ],
      words: [
        ['die Biene', 'la abeja'],
        ['die Nahrung', 'el alimento'],
        ['blühen', 'florecer'],
        ['das Haustier', 'la mascota'],
        ['die Kräuter', 'las hierbas aromáticas'],
        ['die Schale', 'el cuenco'],
        ['die Ernte', 'la cosecha']
      ]
    }
  ),
  hoeren(
    'u21',
    3,
    'Nach der Besichtigung',
    [
      {
        lines: dialogue(
          { A: 'Simon', B: 'Anna' },
          `
B Und, wie fandest du die Wohnung?
A Besser, als ich gedacht hatte. Die renovierte Küche ist genau das, was wir gesucht haben.
B Stimmt. Aber hast du gehört, wie laut die Straße ist?
A Das Schlafzimmer geht doch zum Hof. Dort war es ganz still.
B Weißt du noch, ob die Nebenkosten in der Miete enthalten sind?
A Nein, die kommen noch dazu. Laut der Maklerin sind es ungefähr hundertachtzig Franken.
B Das ist mehr, als wir ausgeben wollten.
A Ja, aber wir könnten das Auto verkaufen, mit dem wir sowieso fast nie fahren. Die Tram hält direkt vor dem Haus.
B Das Auto brauche ich, wenn ich meine Eltern besuche. In dem Dorf, wo sie wohnen, gibt es keinen Bahnhof.
A Dann mieten wir für diese Besuche eben eins.
B Hm, darüber muss ich noch nachdenken. Was mir wirklich gefallen hat, ist der Balkon.
A Und die Nachbarin, die uns begrüßt hat, war auch sehr freundlich.
B Wann müssen wir uns entscheiden?
A Die Maklerin möchte bis Freitag wissen, ob wir die Wohnung wollen. Es gibt noch acht andere Interessenten.
B Weißt du was? Wir schicken das ausgefüllte Formular morgen ab. Nein sagen können wir immer noch.
A Einverstanden. Ich fülle es heute Abend aus.`
        )
      }
    ],
    {
      items: [
        rf('R', 'Simon findet die Küche gut.', 'genau das, was wir gesucht haben', 'Es justo lo que buscaban.'),
        rf('F', 'Im Schlafzimmer hört man die Straße.', 'Dort war es ganz still', 'El dormitorio da al patio.'),
        rf('F', 'In der Miete ist schon alles enthalten.', 'Nein, die kommen noch dazu', 'Los gastos se pagan aparte.'),
        rf('F', 'Anna möchte das Auto sofort verkaufen.', 'darüber muss ich noch nachdenken', 'Lo necesita para ir a ver a sus padres.'),
        rf('R', 'Auch andere Personen interessieren sich für die Wohnung.', 'Es gibt noch acht andere Interessenten', 'Hay ocho más.'),
        rf('R', 'Simon und Anna bewerben sich um die Wohnung.', 'Wir schicken das ausgefüllte Formular morgen ab', 'Deciden enviar el formulario y ya verán.')
      ],
      words: [
        ['die Nebenkosten', 'los gastos (comunidad, etc.)'],
        ['still', 'silencioso'],
        ['die Maklerin', 'la agente inmobiliaria'],
        ['dazukommen', 'sumarse'],
        ['nachdenken über', 'reflexionar sobre'],
        ['der Interessent', 'el interesado'],
        ['ausfüllen', 'rellenar']
      ]
    }
  ),

  // --- U22 · Argumentar, je … desto, contrastar ---
  lesen(
    'u22',
    4,
    'Sollte man das Trinkgeld abschaffen?',
    [
      opinion('Irene, 49, Luzern', 'In der Schweiz ist der Service im Preis enthalten. Trotzdem fühlt man sich schlecht, wenn man nichts gibt. Je höher die Rechnung ist, desto länger rechne ich. Mir wäre ein fester Preis ohne Extras lieber, dann wüsste jeder, was er bezahlt.', 'Ja', 'Mir wäre ein fester Preis ohne Extras lieber', '«Mir wäre … lieber» es «yo preferiría».'),
      opinion('Noah, 24, Jena', 'Ich arbeite als Kellner und verdiene nicht viel. Natürlich wäre ein besserer Lohn schöner. Aber glauben Sie wirklich, dass die Chefs freiwillig mehr bezahlen? Ich nicht. Also ändern Sie bitte nichts!', 'Nein', 'Also ändern Sie bitte nichts', 'Sin propina ganaría aún menos.'),
      opinion('Birgit, 57, Linz', 'Je freundlicher die Bedienung ist, desto mehr gebe ich. So kann ich Danke sagen. Diese Möglichkeit möchte ich behalten. Allerdings sollte niemand beleidigt sein, wenn er einmal weniger bekommt.', 'Nein', 'Diese Möglichkeit möchte ich behalten', 'Pone una pega, pero quiere conservar la propina.'),
      opinion('Tarek, 33, Köln', 'Ich stehe als Koch den ganzen Abend in der Küche. Das Trinkgeld bekommen jedoch nur die Kollegen, die servieren. Ist das gerecht? Da man das nie richtig teilen wird, sollte man lieber ganz darauf verzichten und alle ordentlich bezahlen.', 'Ja', 'sollte man lieber ganz darauf verzichten', '«verzichten auf» es prescindir de algo.'),
      opinion('Elke, 41, Zug', 'Als ich in Japan war, wollte eine Kellnerin mein Trinkgeld nicht annehmen. Zuerst war mir das peinlich. Inzwischen finde ich das japanische Modell besser: Guter Service ist dort normal und kostet nichts extra.', 'Ja', 'Inzwischen finde ich das japanische Modell besser', 'El modelo japonés es sin propina.'),
      opinion('Vincent, 70, Trier', 'Meine Enkelin findet Trinkgeld altmodisch und bezahlt nur noch mit dem Handy. Sie hat in vielem recht, in diesem Punkt jedoch nicht. Ein paar Münzen auf dem Tisch gehören für mich zu einem schönen Abend dazu.', 'Nein', 'in diesem Punkt jedoch nicht', 'La que está en contra de la propina es su nieta.')
    ],
    {
      question: 'Manche Restaurants möchten kein Trinkgeld mehr. Soll man es abschaffen?',
      words: [
        ['abschaffen', 'suprimir, abolir'],
        ['der Lohn', 'el sueldo'],
        ['freiwillig', 'voluntariamente'],
        ['die Bedienung', 'el servicio; el camarero'],
        ['beleidigt', 'ofendido'],
        ['verzichten auf', 'renunciar a, prescindir de'],
        ['altmodisch', 'anticuado']
      ]
    }
  ),
  lesen(
    'u22',
    2,
    'Nachbarschaft per App',
    [
      {
        text: `Eine Leiter, ein Ei oder jemand, der die Blumen gießt: Früher klingelte man dafür beim Nachbarn, während viele heute zuerst eine Nachricht schreiben. Die App „Nebenan & Co“ wurde vor sechs Jahren gegründet und hat inzwischen über eine Million Nutzer. Je größer die Stadt ist, desto beliebter ist die App.

Wer sich anmeldet, bekommt einen Brief mit einem Code nach Hause. „Das dauert zwar ein paar Tage, aber nur so wissen wir, dass die Adresse stimmt“, erklärt Gründer Timo Reich. Private Nutzer bezahlen nichts. Geld verdient die Firma mit Geschäften aus dem Viertel, die in der App ihre Angebote zeigen.

Doch werden aus Nachrichten auch Freundschaften? Die Soziologin Petra Lamm hat 500 Nutzer befragt. Die Hälfte hat durch die App mindestens eine Person kennengelernt, mit der sie sich regelmäßig trifft. Allerdings nutzen vor allem Leute zwischen 30 und 50 das Angebot. Ältere Menschen, die oft allein sind, fehlen dagegen.

In einem Viertel in Halle hat man dafür eine einfache Lösung gefunden. Dort hängen die wichtigsten Nachrichten aus der App auch auf Papier im Supermarkt. Wer kein Handy hat, kann eine Karte dazuhängen. „Seitdem spiele ich jeden Dienstag mit zwei Nachbarinnen Karten“, erzählt Kurt Böhm (81).

Streit gibt es übrigens auch, meistens über Lärm und falsch geparkte Autos. „Online wird man schneller unfreundlich als im Treppenhaus“, sagt Lamm. Ihr Rat: Je größer der Ärger ist, desto wichtiger ist ein persönliches Gespräch.`
      }
    ],
    {
      items: [
        mc('a', 'Wozu dient der Brief mit dem Code?', ['Die Firma prüft so die Adresse.', 'Der Nutzer bezahlt so die App.', 'Die Nachbarn werden so eingeladen.'], 'nur so wissen wir, dass die Adresse stimmt', 'Así saben que de verdad vives allí.'),
        mc('b', 'Wer bezahlt für die App?', ['Alle Nutzer.', 'Geschäfte aus der Umgebung.', 'Die Stadt.'], 'Geld verdient die Firma mit Geschäften aus dem Viertel', 'Para los particulares es gratis.'),
        mc('c', 'Was hat Petra Lamm herausgefunden?', ['Vor allem ältere Menschen nutzen die App.', 'Die meisten Nutzer streiten oft.', 'Viele Nutzer haben neue Kontakte gefunden.'], 'mindestens eine Person kennengelernt', 'La mitad ha conocido a alguien con quien queda.'),
        mc('a', 'Was ist in dem Viertel in Halle anders?', ['Man kann auch ohne Handy mitmachen.', 'Die App wird dort nicht mehr benutzt.', 'Der Supermarkt organisiert Kartenspiele.'], 'Wer kein Handy hat, kann eine Karte dazuhängen', 'Los mensajes se cuelgan también en papel.'),
        mc('b', 'Was soll man bei großem Ärger tun?', ['Eine freundliche Nachricht schreiben.', 'Direkt miteinander reden.', 'Ein paar Tage warten.'], 'desto wichtiger ist ein persönliches Gespräch', 'Cuanto mayor es el enfado, más importa hablar cara a cara.')
      ],
      words: [
        ['die Leiter', 'la escalera de mano'],
        ['gießen', 'regar'],
        ['der Nutzer', 'el usuario'],
        ['beliebt', 'popular'],
        ['das Viertel', 'el barrio'],
        ['der Streit', 'la discusión, la pelea'],
        ['der Lärm', 'el ruido'],
        ['der Ärger', 'el enfado, los problemas']
      ]
    }
  ),
  hoeren(
    'u22',
    3,
    'Wohin geht der Ausflug?',
    [
      {
        lines: dialogue(
          { A: 'Tobias', B: 'Miriam' },
          `
A Miriam, wir müssen endlich den Ausflug mit der Abteilung planen. Je länger wir warten, desto weniger Hotels sind frei.
B Stimmt. Wie wäre es, wenn wir dieses Jahr ans Meer fahren?
A Das wäre schön, allerdings sitzen wir dann sechs Stunden im Bus. Für zwei Tage lohnt sich das nicht.
B Da hast du recht. Und was hältst du vom Schwarzwald? Dort könnten wir wandern.
A Gute Idee. Aber denk an Herrn Fuchs, der hatte gerade eine Operation am Fuß.
B Dann bieten wir zwei Programme an: Die einen wandern, während die anderen mit der Bergbahn fahren. Oben treffen wir uns zum Essen.
A Einverstanden. Wann fahren wir? Im Juni?
B Im Juni sind zu viele im Urlaub. Ich bin eher für September, zumal es dann auch günstiger ist.
A Gut, dann nehmen wir das zweite Wochenende im September. Kümmerst du dich um das Hotel?
B Das habe ich letztes Jahr gemacht. Könntest du das dieses Mal übernehmen? Ich organisiere dafür den Bus.
A In Ordnung. Und was machen wir, wenn es regnet?
B In der Nähe gibt es ein Uhrenmuseum. Das ist auch am Sonntag geöffnet.
A Prima. Und wer bezahlt das alles?
B Die Firma bezahlt das Hotel, das hat mir der Chef schon gesagt. Das Essen müssen jedoch alle selbst bezahlen.
A Dann schreibe ich heute noch eine E-Mail an alle, damit sich jeder bis Freitag anmeldet.`
        )
      }
    ],
    {
      items: [
        rf('F', 'Die Kollegen fahren ans Meer.', 'Für zwei Tage lohnt sich das nicht', 'Seis horas de autobús son demasiadas.'),
        rf('R', 'Herr Fuchs kann zurzeit nicht gut wandern.', 'der hatte gerade eine Operation am Fuß', 'Lo acaban de operar del pie.'),
        rf('R', 'Nicht alle Kollegen müssen wandern.', 'Dann bieten wir zwei Programme an', 'Unos caminan y otros suben en teleférico.'),
        rf('F', 'Der Ausflug findet im Juni statt.', 'dann nehmen wir das zweite Wochenende im September', 'En junio hay mucha gente de vacaciones.'),
        rf('F', 'Miriam reserviert dieses Jahr das Hotel.', 'Könntest du das dieses Mal übernehmen?', 'Lo hizo el año pasado. Este año, Tobias.'),
        rf('R', 'Es gibt schon einen Plan für schlechtes Wetter.', 'In der Nähe gibt es ein Uhrenmuseum', 'Irían al museo de relojes.'),
        rf('F', 'Die Firma bezahlt auch das Essen.', 'Das Essen müssen jedoch alle selbst bezahlen', 'La empresa paga solo el hotel.')
      ],
      words: [
        ['der Schwarzwald', 'la Selva Negra'],
        ['die Bergbahn', 'el teleférico o tren de montaña'],
        ['eher', 'más bien'],
        ['zumal', 'sobre todo porque'],
        ['sich kümmern um', 'encargarse de'],
        ['übernehmen', 'asumir, hacerse cargo de'],
        ['stattfinden', 'celebrarse, tener lugar']
      ]
    }
  ),
  hoeren(
    'u22',
    4,
    'Sollte die Schule später beginnen?',
    [
      {
        lines: dialogue(
          { A: 'Herr Jost', B: 'Frau Pohl', C: 'Moderator' },
          `
C Guten Morgen! In vielen Schulen beginnt der Unterricht um halb acht. Wäre neun Uhr besser? Darüber spreche ich mit der Lehrerin Clara Pohl und mit Andreas Jost, der drei Kinder hat.
B Ich bin klar dafür. In der ersten Stunde hört mir die Hälfte der Klasse nicht zu. Je später die Stunde beginnt, desto besser arbeiten die Jugendlichen mit.
A Das glaube ich Ihnen. Aber meine Frau und ich fangen um acht Uhr an zu arbeiten. Wer kümmert sich dann am Morgen um die Kleinen?
C Ich habe einmal eine Schule in Finnland besucht. Dort konnten die Kinder schon ab sieben Uhr kommen und zusammen frühstücken. Das hat mir gefallen.
A Und wer bezahlt das? Solche Ideen klingen gut, am Ende kosten sie jedoch immer die Eltern Geld.
B Nicht unbedingt viel. An unserer Schule gibt es so ein Frühstück schon für zwei Euro.
C Herr Jost, was sagen denn Ihre eigenen Kinder?
A Meine Tochter ist sechzehn und würde natürlich gern länger schlafen. Allerdings müsste sie dann bis fünf Uhr in der Schule bleiben. Wann soll sie da noch Sport machen?
B Man könnte dafür die Mittagspause kürzen.
A Außerdem beginnt später auch die Arbeit früh. Je eher sich junge Leute daran gewöhnen, desto besser.
C Ich arbeite seit zwanzig Jahren beim Frühstücksradio und habe mich noch immer nicht daran gewöhnt!
B Sehen Sie! Ich schlage vor, dass wir es an ein paar Schulen ein Jahr lang testen. Dann hätten wir Zahlen statt Meinungen.
C Ein gutes Schlusswort. Vielen Dank Ihnen beiden!`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Pohl', 'Herr Jost']);
        return [
          says('Frau Pohl', 'Am frühen Morgen sind viele Schüler nicht aufmerksam.', 'hört mir die Hälfte der Klasse nicht zu', 'Lo ve en su propia clase.'),
          says('Herr Jost', 'Für Eltern, die arbeiten, wäre ein späterer Beginn schwierig.', 'Wer kümmert sich dann am Morgen um die Kleinen?', 'Él y su mujer empiezan a las ocho.'),
          says('Moderator', 'Ich habe im Ausland eine gute Lösung gesehen.', 'Ich habe einmal eine Schule in Finnland besucht', 'Habla de los desayunos en la escuela.'),
          says('Herr Jost', 'Am Nachmittag bliebe zu wenig Zeit für Hobbys.', 'Wann soll sie da noch Sport machen?', 'Su hija saldría a las cinco.'),
          says('Moderator', 'Das frühe Aufstehen fällt mir immer noch schwer.', 'habe mich noch immer nicht daran gewöhnt', 'Trabaja en la radio de la mañana.'),
          says('Frau Pohl', 'Man sollte es zuerst ausprobieren.', 'ein Jahr lang testen', 'Propone probarlo en unas cuantas escuelas.')
        ];
      })(),
      words: [
        ['der Unterricht', 'la clase, las clases'],
        ['zuhören', 'escuchar (con atención)'],
        ['kürzen', 'acortar'],
        ['Je eher, desto besser.', 'Cuanto antes, mejor.'],
        ['vorschlagen', 'proponer'],
        ['aufmerksam', 'atento'],
        ['ausprobieren', 'probar']
      ]
    }
  ),

  // --- U23 · Consolidación, longitud de examen ---
  lesen(
    'u23',
    3,
    'Hilfe im Alltag',
    ads([
      ['Schlüsseldienst 24', 'Tür zu, Schlüssel drinnen? Wir kommen Tag und Nacht, auch an Feiertagen. Faire Preise, kostenlose Anfahrt.'],
      ['Nachhilfe Plus', 'Mathematik und Physik für Schüler ab der 5. Klasse. Erfahrene Lehrer kommen zu Ihnen nach Hause. Kein langer Vertrag.'],
      ['Hundepension Pfote', 'Sie verreisen? Ihr Hund macht bei uns Ferien, mit großem Garten. Auch kurzfristig. Katzen können wir leider nicht aufnehmen.'],
      ['Übersetzungen Pavlova', 'Offizielle Übersetzungen von Zeugnissen und Verträgen aus dem Spanischen, Russischen und Englischen. Fertig in drei Tagen.'],
      ['Fahrradkurier Flitz', 'Eilige Briefe und kleine Pakete in einer Stunde, überall in der Stadt. Montag bis Freitag.'],
      ['Sprachstudio Ton', 'Individuelles Training für Aussprache und mündliche Prüfungen. Auch online und am Abend. Kostenlose Probestunde.'],
      ['Gartenservice Ahorn', 'Wir schneiden Bäume und mähen den Rasen. Auf Wunsch gießen wir auch während Ihres Urlaubs. Nur private Gärten.'],
      ['Sauber & Klar', 'Gründliche Reinigung von Büros und Arztpraxen, auch am frühen Morgen. Keine Privatwohnungen.'],
      ['Schneiderei Ali', 'Hosen kürzen, Kleider ändern, Reißverschlüsse erneuern. Einfache Arbeiten können sofort mitgenommen werden.']
    ]),
    {
      items: [
        match('F', 'ABCDEFGHI', 'Marisol hat in zwei Wochen die mündliche B1-Prüfung und möchte sicherer sprechen. Tagsüber arbeitet sie.', 'Aussprache und mündliche Prüfungen', 'También hay clases por la tarde.'),
        match('D', 'ABCDEFGHI', 'Herr Lindt braucht sein spanisches Arbeitszeugnis bis nächste Woche auf Deutsch.', 'Offizielle Übersetzungen von Zeugnissen', 'Traducen del español en tres días.'),
        match('0', 'ABCDEFGHI', 'Familie Kunz fliegt drei Wochen weg und sucht einen Platz für ihre beiden Katzen.', '', 'La residencia solo acepta perros.'),
        match('I', 'ABCDEFGHI', 'Vera hat ein Kleid gekauft, das ihr zu lang ist. Sie möchte es schon heute Abend tragen.', 'Einfache Arbeiten können sofort mitgenommen werden', 'Arreglan la ropa en el momento.'),
        match('H', 'ABCDEFGHI', 'Die Zahnärztin Frau Sauer sucht jemanden, der ihre Praxis vor acht Uhr putzt.', 'auch am frühen Morgen', 'Limpian consultas a primera hora.'),
        match('G', 'ABCDEFGHI', 'Das Ehepaar Roth ist im August verreist. Jemand soll sich um die Blumen im Garten kümmern.', 'Auf Wunsch gießen wir auch während Ihres Urlaubs', 'Riegan el jardín durante las vacaciones.'),
        match('B', 'ABCDEFGHI', 'Dominiks Tochter geht in die siebte Klasse und hat schlechte Noten in Mathematik.', 'für Schüler ab der 5. Klasse', 'Clases de apoyo en casa a partir de quinto.')
      ],
      words: [
        ['die Nachhilfe', 'las clases de apoyo'],
        ['kurzfristig', 'con poca antelación'],
        ['das Zeugnis', 'el certificado, las notas'],
        ['eilig', 'urgente'],
        ['die Aussprache', 'la pronunciación'],
        ['den Rasen mähen', 'cortar el césped'],
        ['der Reißverschluss', 'la cremallera'],
        ['mündlich', 'oral']
      ]
    }
  ),
  lesen(
    'u23',
    1,
    'Zwölf Monate, zwölf neue Dinge',
    [
      {
        text: `Hallo ihr Lieben,

vor genau einem Jahr saß ich an einem grauen Sonntag auf dem Sofa und merkte, dass jede Woche gleich aussah: Büro, Supermarkt, Serien. An diesem Abend beschloss ich, jeden Monat etwas zu machen, was ich noch nie gemacht hatte. Meine Freunde lachten und gaben mir höchstens acht Wochen.

Im Januar fing ich klein an und ging allein ins Restaurant. Das klingt vielleicht lächerlich, aber für mich war es schlimmer als ein Besuch beim Zahnarzt! Nachdem mir der freundliche Kellner einen Tisch am Fenster gegeben hatte, konnte ich den Abend sogar genießen.

Nicht alles hat geklappt. Im März wollte ich in einem Kurs eine Vase machen, doch daraus wurde eine schiefe Schüssel. Heute liegen darin meine Schlüssel. Und im April musste ich einen Kletterkurs nach zehn Minuten abbrechen, weil mir in der Höhe schlecht wurde.

Der beste Monat war der August. Da habe ich eine Woche lang auf einem Bauernhof in den Bergen geholfen. Ich bin jeden Morgen um fünf aufgestanden, um mich um die Kühe zu kümmern, und abends war ich so müde, dass ich beim Essen fast eingeschlafen bin. Obwohl es dort weder Internet noch warmes Wasser gab, würde ich sofort wieder hinfahren.

Billig war das Jahr nicht, aber auch nicht so teuer, wie viele denken. Je einfacher die Idee war, desto mehr Spaß hat sie mir gemacht. Der lange Nachtspaziergang im Oktober hat zum Beispiel gar nichts gekostet.

Und jetzt? Im Dezember habe ich zum ersten Mal vor fremden Menschen gesungen. Mit dem kleinen Chor, den ich dabei kennengelernt habe, treffe ich mich nun jeden Mittwoch. Eine neue Liste habe ich deshalb nicht geschrieben: Dafür fehlt mir die Zeit!

Eure Franziska`
      }
    ],
    {
      items: [
        rf('F', 'Franziskas Freunde glaubten, dass sie ein ganzes Jahr durchhält.', 'gaben mir höchstens acht Wochen', 'Le daban como mucho dos meses.'),
        rf('R', 'Der Abend im Restaurant war am Ende schön.', 'konnte ich den Abend sogar genießen', 'Empezó con miedo, pero lo disfrutó.'),
        rf('F', 'Franziska hat die Schüssel weggeworfen.', 'Heute liegen darin meine Schlüssel', 'Salió torcida, pero la usa.'),
        rf('F', 'Franziska hat den Kletterkurs bis zum Ende gemacht.', 'nach zehn Minuten abbrechen', 'Se mareó con la altura.'),
        rf('R', 'Franziska möchte noch einmal auf dem Bauernhof arbeiten.', 'würde ich sofort wieder hinfahren', 'A pesar de no tener internet ni agua caliente.'),
        rf('F', 'Franziska hat schon Pläne für zwölf neue Dinge.', 'Eine neue Liste habe ich deshalb nicht geschrieben', 'Ahora dedica el tiempo al coro.')
      ],
      words: [
        ['beschließen', 'decidir'],
        ['lächerlich', 'ridículo'],
        ['genießen', 'disfrutar'],
        ['schief', 'torcido'],
        ['die Schüssel', 'el bol, la fuente'],
        ['klettern', 'escalar'],
        ['abbrechen', 'interrumpir, dejar a medias'],
        ['der Chor', 'el coro']
      ]
    }
  ),
  hoeren(
    'u23',
    2,
    'Kochen auf hoher See',
    [
      {
        lines: [
          line('B', 'Frau Tanner', 'Guten Abend! Es freut mich, dass so viele gekommen sind, obwohl heute Fußball im Fernsehen läuft. Mein Name ist Sandra Tanner, und ich bin Köchin. Allerdings steht meine Küche nicht in einem Restaurant, sondern auf einem Schiff, mit dem Wissenschaftler das Meer erforschen.'),
          line('B', 'Frau Tanner', 'Wie kommt man zu so einer Stelle? Nach meiner Ausbildung habe ich zuerst in einem großen Hotel gearbeitet. Das Gehalt war gut, aber ich sah weder Tageslicht noch Gäste. Dann entdeckte ich in der Zeitung eine kleine Anzeige. Zwei Monate später war ich auf dem Weg nach Island.'),
          line('B', 'Frau Tanner', 'Eine Reise dauert zwischen sechs und zehn Wochen. Fünfzig Personen sind an Bord, und alle haben dreimal am Tag Hunger. Frisches Obst gibt es nur in den ersten zwei Wochen. Das Schwierigste ist jedoch nicht das Essen, sondern der Wind. Je höher die Wellen sind, desto einfacher wird das Menü. Dann gibt es Suppe, aber nur in halb vollen Tellern!'),
          line('B', 'Frau Tanner', 'Was mir besonders gefällt, ist die Stimmung. Am Tisch sitzt die berühmte Professorin neben dem jungen Matrosen. Und jeden Samstag habe ich frei. Dann kocht jemand aus dem Team ein Gericht aus seiner Heimat. So habe ich schon das Essen von zwanzig Ländern probiert, ohne hinzufahren.'),
          line('B', 'Frau Tanner', 'Natürlich fehlt mir auch etwas. Mein Sohn ist inzwischen erwachsen, trotzdem vermisse ich ihn. Telefonieren ist auf dem Meer fast unmöglich. Deshalb schreiben wir uns lange E-Mails.'),
          line('B', 'Frau Tanner', 'Im Herbst fahre ich zum letzten Mal mit. Danach möchte ich ein Kochbuch schreiben, mit einfachen Rezepten für kleine Küchen. Und nun zeige ich Ihnen ein paar Bilder.')
        ]
      }
    ],
    {
      items: [
        mc('b', 'Was gefiel Frau Tanner an der Arbeit im Hotel nicht?', ['Sie verdiente zu wenig.', 'Sie hatte keinen Kontakt zu den Gästen.', 'Sie musste nachts arbeiten.'], 'ich sah weder Tageslicht noch Gäste', 'El sueldo, en cambio, era bueno.'),
        mc('a', 'Was ist auf dem Schiff am schwierigsten?', ['Bei starkem Wind zu kochen.', 'Ohne frisches Obst zu kochen.', 'Für fünfzig Personen zu kochen.'], 'Das Schwierigste ist jedoch nicht das Essen, sondern der Wind', 'Con olas altas, solo sopa en platos medio llenos.'),
        mc('c', 'Was passiert am Samstag?', ['Es gibt nur Suppe.', 'Das Schiff hält in einem Hafen.', 'Eine andere Person kocht.'], 'Dann kocht jemand aus dem Team', 'Ella libra los sábados.'),
        mc('b', 'Wie hat Frau Tanner Kontakt zu ihrem Sohn?', ['Sie telefonieren jeden Tag.', 'Sie schreiben sich E-Mails.', 'Er arbeitet auch auf dem Schiff.'], 'Deshalb schreiben wir uns lange E-Mails', 'Por teléfono es casi imposible.'),
        mc('a', 'Was plant Frau Tanner nach der letzten Reise?', ['Sie möchte ein Buch schreiben.', 'Sie möchte ein Restaurant öffnen.', 'Sie möchte zwanzig Länder besuchen.'], 'Danach möchte ich ein Kochbuch schreiben', 'Un libro de cocina.')
      ],
      words: [
        ['der Wissenschaftler', 'el científico'],
        ['erforschen', 'investigar'],
        ['das Gehalt', 'el sueldo'],
        ['entdecken', 'descubrir'],
        ['die Welle', 'la ola'],
        ['die Stimmung', 'el ambiente'],
        ['die Heimat', 'la tierra natal'],
        ['vermissen', 'echar de menos']
      ]
    }
  ),
  hoeren(
    'u23',
    4,
    'Telefonieren im Zug verbieten?',
    [
      {
        lines: dialogue(
          { A: 'Herr Albrecht', B: 'Frau Kühn', C: 'Moderator' },
          `
C Guten Abend und willkommen zu „Pro und Contra“. Wer mit dem Zug fährt, kennt das: Links schimpft jemand über den Chef, rechts plant jemand das Abendessen. Sollte Telefonieren im Zug verboten werden? Bei mir sind Julia Kühn, die jeden Tag zur Arbeit nach Frankfurt fährt, und Thomas Albrecht von einem Fahrgastverein.
B Ich wäre sofort dafür. Ich sitze täglich zwei Stunden im Zug und möchte lesen. Stattdessen erfahre ich alles über die Scheidung eines fremden Mannes!
A Das ist ärgerlich, das gebe ich zu. Ein Verbot halte ich trotzdem für falsch. Wer soll das denn kontrollieren? Das Personal hat schon genug zu tun.
C Es gibt ja bereits Ruhewagen. Reicht das nicht aus, Frau Kühn?
B Theoretisch ja. Aber sie sind immer voll, und kaum jemand hält sich an die Regeln.
A Dann brauchen wir mehr Ruhewagen statt neuer Verbote. Das fordert unser Verein seit Jahren.
C Ich habe einmal jemanden gebeten, leiser zu sprechen. Danach redete er noch lauter, und zwar über mich!
B Genau deshalb sage ich nichts mehr. Ich habe mir teure Kopfhörer gekauft, obwohl eigentlich die anderen etwas ändern müssten.
A Vergessen wir nicht, dass viele unterwegs arbeiten. Wenn mein Zug Verspätung hat, muss ich meine Kunden anrufen können.
C Könnte man sich in der Mitte treffen? Kurze Gespräche ja, lange nein?
B Damit könnte ich leben. Fünf Minuten stören mich nicht.
A Und wer sieht auf die Uhr? Nein, am besten hilft immer noch Höflichkeit.
C Ein schönes Schlusswort. Vielen Dank für das Gespräch!`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Kühn', 'Herr Albrecht']);
        return [
          says('Frau Kühn', 'Ich möchte im Zug ein Buch lesen können.', 'möchte lesen', 'Pasa dos horas diarias en el tren.'),
          says('Herr Albrecht', 'Ein Verbot könnte man nicht kontrollieren.', 'Wer soll das denn kontrollieren?', 'Pregunta retórica: el personal no tiene tiempo.'),
          says('Frau Kühn', 'Auch im Ruhewagen ist es oft laut.', 'kaum jemand hält sich an die Regeln', 'Casi nadie respeta las normas.'),
          says('Herr Albrecht', 'Es sollte mehr ruhige Wagen geben.', 'Dann brauchen wir mehr Ruhewagen', 'Su asociación lo pide desde hace años.'),
          says('Moderator', 'Ich habe um Ruhe gebeten, aber das hat nicht geholfen.', 'Danach redete er noch lauter', 'Al pedir silencio, el otro habló más alto.'),
          says('Frau Kühn', 'Ich habe etwas gekauft, um weniger zu hören.', 'Ich habe mir teure Kopfhörer gekauft', 'Son los auriculares.'),
          says('Herr Albrecht', 'Manchmal muss ich im Zug beruflich telefonieren.', 'muss ich meine Kunden anrufen können', 'Cuando el tren va con retraso, llama a sus clientes.')
        ];
      })(),
      words: [
        ['schimpfen über', 'quejarse de, despotricar'],
        ['die Scheidung', 'el divorcio'],
        ['zugeben', 'admitir'],
        ['halten für', 'considerar'],
        ['sich halten an', 'cumplir, respetar (reglas)'],
        ['fordern', 'exigir'],
        ['der Kopfhörer', 'el auricular'],
        ['die Höflichkeit', 'la cortesía']
      ]
    }
  )
];
