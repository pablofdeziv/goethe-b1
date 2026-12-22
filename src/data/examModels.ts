import type { ExamModel } from '../types';
import { EXAM_MODEL_2 } from './examModel2';
import { EXAM_MODEL_3 } from './examModel3';
import { EXAM_MODEL_4 } from './examModel4';
import { EXAM_MODEL_5 } from './examModel5';

export const DEFAULT_EXAM_MODEL: ExamModel = {
  id: 'modelltest-1',
  title: 'Modelltest 1 · Vida, Trabajo y Suiza',
  description: 'Simulacro completo en formato oficial Goethe-Zertifikat B1 (Lesen 30, Hören 30, Schreiben 3, Sprechen 3).',
  createdAt: 1735000000000,
  lesen: {
    durationMin: 65,
    t1: {
      title: 'Blogbeitrag: Mein erster Monat in Winterthur',
      text: `Hallo zusammen! Vor genau vier Wochen bin ich aus Spanien in die Schweiz gezogen, um hier als Elektrotechniker zu arbeiten. Viele von euch haben mir geschrieben und wollten wissen, wie es mir geht. Heute ist Sonntag, es regnet, und ich habe endlich Zeit für eine lange Antwort.

Ehrlich gesagt war die erste Woche ziemlich stressig. Ich musste mich innerhalb von 14 Tagen bei der Einwohnerkontrolle anmelden, ein Bankkonto eröffnen und eine Krankenkasse auswählen. Überall brauchte ich andere Papiere, und einmal stand ich vor dem Schalter und hatte meinen Arbeitsvertrag zu Hause vergessen. Die Frau dort war aber sehr freundlich und hat mir einfach eine Liste geschrieben.

Weil die Wohnungen hier sehr schnell vermietet werden, habe ich zuerst in einer kleinen Wohngemeinschaft gelebt. Wir waren zu viert und hatten nur ein Bad. Morgens gab es oft eine Schlange vor der Tür, aber abends haben wir zusammen gekocht und viel gelacht. Allein in einem Hotelzimmer hätte ich mich bestimmt einsam gefühlt.

Zum Glück haben mir auch meine neuen Kollegen sofort geholfen. Einer von ihnen hat mir ein gebrauchtes Velo geliehen, sodass ich nicht jeden Tag den Bus nehmen muss. Am Wochenende haben wir sogar zusammen eine Wanderung am Rheinfall gemacht. Danach konnte ich zwei Tage lang kaum Treppen steigen!

Und die Sprache? Das Deutsch in den Nachrichten verstehe ich inzwischen ganz gut. Wenn die Leute im Alltag aber Schweizerdeutsch sprechen, muss ich noch oft nachfragen. In der Firma ist das kein Problem, denn dort sprechen alle Hochdeutsch mit mir.

Natürlich vermisse ich meine Familie und das Meer. Trotzdem bereue ich den Umzug keine Sekunde: Die Arbeit macht Spaß, die Züge sind extrem pünktlich, und ab nächstem Monat ziehe ich endlich in meine eigene Zweizimmerwohnung. Wer mich besuchen möchte, ist herzlich eingeladen!

Euer Mateo`,
      items: [
        { id: 'lt1-1', statement: 'Der Autor arbeitet seit einem Jahr in der Schweiz.', answer: 'F', explanation: 'Dice "Vor genau vier Wochen bin ich ... gezogen".' },
        { id: 'lt1-2', statement: 'Die Anmeldung bei der Gemeinde muss innerhalb einer bestimmten Frist gemacht werden.', answer: 'R', explanation: 'Dice "innerhalb von 14 Tagen bei der Einwohnerkontrolle anmelden".' },
        { id: 'lt1-3', statement: 'Er hat vom ersten Tag an in einer eigenen Wohnung gewohnt.', answer: 'F', explanation: 'Primero vivió en una Wohngemeinschaft (piso compartido).' },
        { id: 'lt1-4', statement: 'Ein Arbeitskollege hat ihm ein Fahrrad zur Verfügung gestellt.', answer: 'R', explanation: '"ein gebrauchtes Velo geliehen" (Velo = Fahrrad en Suiza).' },
        { id: 'lt1-5', statement: 'Der Autor versteht Schweizerdeutsch bereits ohne Probleme.', answer: 'F', explanation: 'Todavía tiene que preguntar a menudo ("muss ich noch oft nachfragen").' },
        { id: 'lt1-6', statement: 'Insgesamt ist er mit seiner Entscheidung sehr zufrieden.', answer: 'R', explanation: '"Trotzdem bereue ich den Umzug keine Sekunde".' }
      ]
    },
    t2: {
      article1: {
        title: 'Artikel 1: Vier-Tage-Woche im Praxistest',
        text: `Immer mehr mittelständische Unternehmen im deutschsprachigen Raum testen die Vier-Tage-Woche bei vollem Gehalt. Das Ziel ist klar: Mitarbeitende sollen erholter und produktiver arbeiten. Eine aktuelle Umfrage unter 45 Firmen zeigt nun, was sich nach einem Jahr verändert hat. Die Krankheitstage sind um fast 20 Prozent gesunken. Außerdem bewerben sich deutlich mehr Fachkräfte auf offene Stellen, obwohl die Firmen nicht mehr Lohn zahlen als früher.

Einfach war die Umstellung aber nicht. Viele Betriebe mussten zuerst ihre Arbeit neu organisieren. „Wir haben gemerkt, dass wir jede Woche sechs Stunden in Besprechungen saßen“, erzählt Katja Moser, die in Linz eine Werbeagentur leitet. „Heute sind es noch zwei, und niemand vermisst etwas.“ Auch unwichtige E-Mails werden dort nur noch zweimal am Tag beantwortet. Der freie Tag ist bei ihr nicht für alle gleich: Die eine Hälfte des Teams hat am Montag frei, die andere am Freitag. So erreichen die Kunden immer jemanden.

Kritik gibt es vor allem im Handwerk und in der Gastronomie, weil die Betriebe dort oft zu wenig Personal haben, um einen freien Tag auszugleichen. Ein Restaurant kann eben nicht einfach schneller kochen. Einige Wirte versuchen deshalb eine andere Lösung und schließen an zwei Tagen pro Woche ganz. Drei der 45 Firmen haben das Experiment inzwischen beendet. Alle anderen wollen weitermachen.`,
        items: [
          {
            id: 'lt2-1',
            question: 'Was haben die 45 Firmen bei der Umfrage festgestellt?',
            options: { a: 'Die Gehälter mussten gesenkt werden.', b: 'Die Mitarbeitenden sind seltener krank.', c: 'Die Kunden sind weniger zufrieden.' },
            answer: 'b',
            explanation: '"die Krankheitstage sind um fast 20 Prozent gesunken".'
          },
          {
            id: 'lt2-2',
            question: 'Welcher Vorteil entsteht für die Firmen bei der Personalsuche?',
            options: { a: 'Sie erhalten mehr Bewerbungen von qualifizierten Leuten.', b: 'Sie brauchen gar keine Fachkräfte mehr.', c: 'Die Einarbeitung dauert nur noch einen Tag.' },
            answer: 'a',
            explanation: '"bewerben sich deutlich mehr Fachkräfte auf offene Stellen".'
          },
          {
            id: 'lt2-3',
            question: 'Wo ist die Vier-Tage-Woche laut Text schwierig umzusetzen?',
            options: { a: 'In modernen IT-Büros.', b: 'In großen Banken.', c: 'In der Gastronomie und im Handwerk.' },
            answer: 'c',
            explanation: '"Kritik gibt es vor allem im Handwerk und in der Gastronomie".'
          }
        ]
      },
      article2: {
        title: 'Artikel 2: Reparieren statt wegwerfen',
        text: `Der Toaster wird nicht mehr warm, das Radio schweigt: Früher landeten solche Geräte schnell im Müll. Heute eröffnen in vielen Städten sogenannte Repair-Cafés. Dort treffen sich einmal im Monat ehrenamtliche Experten und Besucher, um defekte Kaffeemaschinen, Laptops oder Fahrräder gemeinsam zu reparieren. Der Besuch ist kostenlos, nur Ersatzteile müssen bezahlt werden.

In Luzern gibt es das Angebot seit acht Jahren. An einem normalen Samstag kommen etwa vierzig Personen mit ihren kaputten Sachen. Wer früh da ist, muss nicht lange warten. „Wir sind aber keine Werkstatt, bei der man etwas abgibt und später wieder abholt“, sagt Mitgründer Beat Frey. „Die Leute sollen selbst mitmachen und dabei etwas lernen.“ Der pensionierte Elektriker freut sich besonders, wenn jemand nach zwei Stunden sein Gerät zum ersten Mal selbst geöffnet hat. Die meisten kommen später wieder, auch wenn gar nichts kaputt ist.

Etwa zwei von drei Dingen funktionieren danach wieder. Manchmal lohnt sich die Mühe allerdings nicht, weil ein Gerät so gebaut ist, dass man es gar nicht öffnen kann. Darüber ärgern sich die Organisatoren. Sie möchten nicht nur Müll vermeiden, sondern auch zeigen, dass man ältere Geräte oft noch jahrelang nutzen kann.

Gerade junge Leute nutzen das Angebot immer häufiger, um bei Kaffee und Kuchen praktische Fähigkeiten zu lernen. Für den Herbst plant das Team deshalb zusätzlich einen Nähkurs.`,
        items: [
          {
            id: 'lt2-4',
            question: 'Wer arbeitet in den Repair-Cafés mit?',
            options: { a: 'Ausschließlich teure Spezialfirmen.', b: 'Freiwillige Fachleute, die ohne Bezahlung helfen.', c: 'Nur Schüler im Rahmen eines Kurses.' },
            answer: 'b',
            explanation: '"ehrenamtliche Experten" = voluntarios expertos.'
          },
          {
            id: 'lt2-5',
            question: 'Wofür müssen die Besucher im Repair-Café bezahlen?',
            options: { a: 'Für den Eintritt.', b: 'Für jede angefangene Stunde.', c: 'Nur für neue Teile, die eingebaut werden.' },
            answer: 'c',
            explanation: '"Der Besuch ist kostenlos, nur Ersatzteile müssen bezahlt werden".'
          },
          {
            id: 'lt2-6',
            question: 'Welches Ziel verfolgen die Repair-Cafés?',
            options: { a: 'Weniger Abfall zu produzieren und Geräte länger zu verwenden.', b: 'Möglichst viele neue Produkte zu verkaufen.', c: 'Das Internet schneller zu machen.' },
            answer: 'a',
            explanation: '"nicht nur Müll vermeiden", sino también usar los aparatos "noch jahrelang".'
          }
        ]
      }
    },
    t3: {
      ads: [
        { letter: 'a', title: 'Deutsch-Intensivkurs B1 (Vormittag)', body: 'Mo–Fr 09:00–12:15 Uhr, kleine Gruppe (max. 8 Personen), gezielte Prüfungsvorbereitung Goethe B1. Ab nächstem Montag, 650 CHF/Monat.' },
        { letter: 'b', title: 'Abendkurs Deutsch für Berufstätige', body: 'Di & Do 18:30–20:30 Uhr, Fokus auf Bürokommunikation, E-Mails und Telefongespräche. Niveau A2–B1. Kostenlose Probestunde!' },
        { letter: 'c', title: 'Velowerkstatt Stadtmitte', body: 'Gebrauchte Fahrräder geprüft mit Garantie ab 180 CHF. Schnelle Reparaturen meist innerhalb eines Tages. Keine Terminbuchung nötig.' },
        { letter: 'd', title: 'Umzugshilfe Blitz', body: 'Günstiger Transport in der ganzen Deutschschweiz. Transporter + 2 Helfer ab 120 CHF/Std. Auch am Samstag verfügbar.' },
        { letter: 'e', title: 'Fitnesscenter Aktiv Plus', body: '24 Stunden geöffnet, moderne Geräte, Sauna inklusive. Jahresabo 69 CHF/Monat. Erste Woche gratis testen!' },
        { letter: 'f', title: 'Kochkurs Mediterrane Küche', body: 'Jeden Freitagabend von 19–22 Uhr. Gesunde Rezepte aus Spanien, Italien und Griechenland. Für Anfänger geeignet.' },
        { letter: 'g', title: 'Mietrechtsberatung für Neuzugezogene', body: 'Kostenlose Kurzberatung jeden Mittwoch 14–17 Uhr zu Mietvertrag, Nebenkosten und Kaution. Anmeldung per E-Mail erforderlich.' },
        { letter: 'h', title: 'Sprachcafé International', body: 'Jeden Samstag 15–17 Uhr in der Stadtbibliothek. Locker Deutsch sprechen bei Tee und Gebäck. Eintritt frei, keine Anmeldung.' },
        { letter: 'i', title: 'Kinderbetreuung Sonnenschein', body: 'Flexible Nachmittagsbetreuung für Kinder von 3 bis 8 Jahren. Direkt neben dem Hauptbahnhof.' },
        { letter: 'j', title: 'Wochenend-Wandergruppe Alpenblick', body: 'Geführte Tagestouren für Einsteiger und Fortgeschrittene. Treffpunkt jeweils Sonntag 08:30 Uhr am Gleis 4. Mitbringen: gute Schuhe.' }
      ],
      items: [
        { id: 'lt3-1', situation: 'David arbeitet tagsüber und sucht abends einen Kurs, um im Beruf besser Deutsch zu schreiben.', answer: 'b', explanation: 'b es un curso nocturno (Di & Do) enfocado en comunicación laboral.' },
        { id: 'lt3-2', situation: 'Sofía möchte am Wochenende kostenlos mit anderen Leuten Deutsch sprechen, ohne sich anzumelden.', answer: 'h', explanation: 'h es Sprachcafé gratuito los sábados sin inscripción.' },
        { id: 'lt3-3', situation: 'Tomás hat seinen Mietvertrag nicht ganz verstanden und braucht gratis Hilfe bei Fragen zur Kaution.', answer: 'g', explanation: 'g ofrece asesoría gratuita sobre contratos y fianza (Kaution).' },
        { id: 'lt3-4', situation: 'Laura sucht ein preiswertes gebrauchtes Fahrrad mit Garantie.', answer: 'c', explanation: 'c vende Velos de segunda mano con garantía.' },
        { id: 'lt3-5', situation: 'Markus möchte am Samstag umziehen und braucht einen Wagen mit Helfern.', answer: 'd', explanation: 'd ofrece furgoneta y 2 ayudantes incluso sábados.' },
        { id: 'lt3-6', situation: 'Elena hat einen Hund und sucht eine Tierpension für den Urlaub.', answer: '0', explanation: 'Ningún anuncio ofrece cuidado de perros / mascotas (opción 0).' },
        { id: 'lt3-7', situation: 'Carlos möchte am Sonntag in den Bergen wandern gehen und sucht eine Gruppe.', answer: 'j', explanation: 'j organiza rutas guiadas los domingos.' }
      ]
    },
    t4: {
      question: 'Soll man für den öffentlichen Nahverkehr ein günstiges Jahresabo für alle einführen?',
      items: [
        { id: 'lt4-1', name: 'Katrin', ageCity: '34, Bern', text: 'Ich fahre jeden Tag mit dem Zug zur Arbeit. Wenn das Abo billiger wäre, würden bestimmt viele Menschen ihr Auto stehen lassen. Das wäre ein großer Gewinn für die Umwelt.', answer: 'Ja', explanation: 'Está claramente a favor ("großer Gewinn für die Umwelt").' },
        { id: 'lt4-2', name: 'Stefan', ageCity: '52, Luzern', text: 'Auf dem Land fährt der Bus nur jede Stunde. Ein billiges Abo bringt mir gar nichts, wenn ich trotzdem das Auto brauche. Lieber zuerst die Verbindungen verbessern.', answer: 'Nein', explanation: 'Prefiere mejorar frecuencias antes que abaratar el abono.' },
        { id: 'lt4-3', name: 'Miriam', ageCity: '27, Basel', text: 'Für Studierende und Familien sind die Tickets heute oft zu teuer. Ein faires Abo wäre eine echte Entlastung und würde die Innenstädte ruhiger machen.', answer: 'Ja', explanation: 'Ve alivio económico y ciudades más tranquilas.' },
        { id: 'lt4-4', name: 'Jörg', ageCity: '45, St. Gallen', text: 'Wer soll das am Ende bezahlen? Am Schluss steigen doch nur die Steuern für alle, auch für Leute, die fast nie reisen. Ich bin dagegen.', answer: 'Nein', explanation: 'Dice explícitamente "Ich bin dagegen".' },
        { id: 'lt4-5', name: 'Aylin', ageCity: '29, Zürich', text: 'Dank des günstigen Tickets konnte ich mein Auto verkaufen. Seitdem spare ich jeden Monat viel Geld und habe im Zug Zeit zum Lesen.', answer: 'Ja', explanation: 'Cuenta su experiencia positiva y apoyo.' },
        { id: 'lt4-6', name: 'Peter', ageCity: '61, Chur', text: 'Wenn die Tickets zu billig werden, sind die Züge im Berufsverkehr völlig überfüllt. Mir ist wichtig, dass man zuverlässig einen Sitzplatz findet.', answer: 'Nein', explanation: 'Teme trenes abarrotados si baja demasiado el precio.' },
        { id: 'lt4-7', name: 'Nadia', ageCity: '38, Winterthur', text: 'Ein einfaches Abo ohne komplizierte Tarifzonen wäre wunderbar! Dann müsste niemand mehr minutenlang am Automaten nach dem richtigen Ticket suchen.', answer: 'Ja', explanation: 'Apoya totalmente la simplificación y el abono único.' }
      ]
    },
    t5: {
      title: 'Hausordnung – Wohnanlage Lindenhof',
      text: `1. Ruhezeiten: Von 22:00 bis 06:00 Uhr sowie sonntags ganztägig gilt Ruhezeit. Musik und laute Haushaltsgeräte (z. B. Staubsauger, Waschmaschine) sind in diesen Zeiten nicht gestattet.
2. Waschküche: Die Nutzung der gemeinsamen Waschmaschine ist nur nach Eintragung in den Waschplan möglich. Bitte reinigen Sie das Flusensieb nach jedem Waschgang.
3. Fahrräder und Kinderwagen: Fahrräder müssen im Fahrradkeller abgestellt werden. Das Abstellen im Treppenhaus oder auf dem Trottoir direkt vor dem Eingang ist aus Sicherheitsgründen verboten.
4. Abfall: Papier, Glas und PET-Flaschen sind getrennt zu entsorgen. Hausmüll darf ausschließlich in den offiziellen Gebührensäcken der Gemeinde in den Container geworfen werden.`,
      items: [
        {
          id: 'lt5-1',
          question: 'Wann darf man die Waschmaschine benutzen?',
          options: { a: 'Am Sonntagnachmittag ohne Anmeldung.', b: 'Wenn man sich vorher im Waschplan eingetragen hat (außer in den Ruhezeiten).', c: 'Jederzeit, auch nachts um 23 Uhr.' },
          answer: 'b',
          explanation: 'Regla 1 y 2: prohibido en Ruhezeiten y requiere apuntarse en el Waschplan.'
        },
        {
          id: 'lt5-2',
          question: 'Wo müssen Fahrräder stehen?',
          options: { a: 'Im Fahrradkeller.', b: 'Im Treppenhaus.', c: 'Auf dem Trottoir vor der Tür.' },
          answer: 'a',
          explanation: 'Regla 3: "im Fahrradkeller abgestellt werden".'
        },
        {
          id: 'lt5-3',
          question: 'Warum dürfen im Treppenhaus keine Fahrräder stehen?',
          options: { a: 'Wegen der Reinigung am Freitag.', b: 'Aus Sicherheitsgründen.', c: 'Weil die Nachbarn es sonst mitnehmen.' },
          answer: 'b',
          explanation: 'Regla 3: "aus Sicherheitsgründen verboten".'
        },
        {
          id: 'lt5-4',
          question: 'Was gilt für den normalen Hausmüll?',
          options: { a: 'Er kann in jeder Plastiktüte entsorgt werden.', b: 'Er muss zusammen mit Glas weggeworfen werden.', c: 'Er darf nur in den offiziellen Gemeindesäcken entsorgt werden.' },
          answer: 'c',
          explanation: 'Regla 4: "ausschließlich in den offiziellen Gebührensäcken der Gemeinde".'
        }
      ]
    }
  },
  hoeren: {
    durationMin: 40,
    t1: [
      {
        id: 'ht1-1',
        title: 'Ansage 1: Arztpraxis',
        lines: [
          { speaker: 'A', speakerName: 'Praxis Dr. Weber', text: 'Guten Tag, hier spricht die Praxis Dr. Weber. Herr Keller, Ihr Termin am Dienstag um halb zehn muss leider verschoben werden, weil der Arzt kurzfristig zu einer Konferenz fährt. Wir können Ihnen stattdessen Mittwoch um 14 Uhr anbieten. Bitte rufen Sie uns bis Montagmittag zurück.' }
        ],
        rfItem: { statement: 'Der Termin am Dienstag findet nicht statt.', answer: 'R', explanation: 'La cita se aplaza ("verschoben") al miércoles.' },
        mcItem: { question: 'Wann war der ursprüngliche Termin?', options: { a: 'Um 09:30 Uhr.', b: 'Um 10:30 Uhr.', c: 'Um 14:00 Uhr.' }, answer: 'a', explanation: '¡Trampa clásica! halb zehn = 09:30 Uhr.' }
      },
      {
        id: 'ht1-2',
        title: 'Ansage 2: Bahnhofsdurchsage',
        lines: [
          { speaker: 'A', speakerName: 'SBB Durchsage', text: 'Achtung auf Gleis vier. Der InterCity nach Bern, planmäßige Abfahrt elf Uhr zwölf, hat wegen einer Baustelle ungefähr fünfzehn Minuten Verspätung. Bitte weichen Sie nicht auf den Regionalzug aus, dieser hält an allen Stationen und kommt später an.' }
        ],
        rfItem: { statement: 'Der Zug nach Bern fällt heute komplett aus.', answer: 'F', explanation: 'Solo tiene 15 min de retraso, no se cancela.' },
        mcItem: { question: 'Was empfiehlt die Durchsage?', options: { a: 'Den Regionalzug zu nehmen.', b: 'Auf den InterCity zu warten.', c: 'Mit dem Bus zu fahren.' }, answer: 'b', explanation: '"weichen Sie nicht auf den Regionalzug aus".' }
      },
      {
        id: 'ht1-3',
        title: 'Ansage 3: Sprachschule',
        lines: [
          { speaker: 'B', speakerName: 'Frau Meyer', text: 'Hallo Maria, hier ist Frau Meyer vom Sprachinstitut. Der B1-Konversationskurs am Donnerstag findet diesmal erst um neunzehn Uhr statt, nicht um achtzehn Uhr. Die Kursgebühr beinhaltet das Buch, du musst also nichts extra kaufen.' }
        ],
        rfItem: { statement: 'Der Kurs beginnt diesen Donnerstag früher als sonst.', answer: 'F', explanation: '"erst um neunzehn Uhr" = más tarde (no a las 18).' },
        mcItem: { question: 'Was gilt für das Lehrbuch?', options: { a: 'Man muss es selbst in der Buchhandlung kaufen.', b: 'Es ist im Preis schon enthalten.', c: 'Es gibt kein Buch für den Kurs.' }, answer: 'b', explanation: '"beinhaltet das Buch, du musst also nichts extra kaufen".' }
      },
      {
        id: 'ht1-4',
        title: 'Ansage 4: Wetterbericht',
        lines: [
          { speaker: 'C', speakerName: 'Radio Wetter', text: 'Am Vormittag scheint im Mittelland noch die Sonne bei milden sechzehn Grad. Ab dem späten Nachmittag ziehen jedoch dichte Wolken auf, und am Abend regnet es kräftig. Nehmen Sie also auf jeden Fall einen Regenschirm mit!' }
        ],
        rfItem: { statement: 'Es regnet bereits ab dem frühen Morgen.', answer: 'F', explanation: 'Por la mañana hace sol; llueve por la tarde/noche.' },
        mcItem: { question: 'Wann wird Regen erwartet?', options: { a: 'Am Vormittag.', b: 'Am Mittag.', c: 'Am Abend.' }, answer: 'c', explanation: '"am Abend regnet es kräftig".' }
      },
      {
        id: 'ht1-5',
        title: 'Ansage 5: Kaufhaus-Durchsage',
        lines: [
          { speaker: 'B', speakerName: 'Information', text: 'Liebe Kundinnen und Kunden, unsere Sportabteilung im dritten Stock schließt heute wegen Umbauarbeiten bereits um siebzehn Uhr. Alle anderen Abteilungen bleiben wie gewohnt bis zwanzig Uhr geöffnet. Vielen Dank für Ihr Verständnis.' }
        ],
        rfItem: { statement: 'Das ganze Kaufhaus schließt heute um 17 Uhr.', answer: 'F', explanation: 'Solo la sección de deportes cierra a las 17 h.' },
        mcItem: { question: 'Wo befindet sich die Sportabteilung?', options: { a: 'Im Erdgeschoss.', b: 'Im zweiten Stock.', c: 'Im dritten Stock.' }, answer: 'c', explanation: '"im dritten Stock".' }
      }
    ],
    t2: {
      title: 'Führung im Technikmuseum (Monolog)',
      lines: [
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Guten Tag und herzlich willkommen im Technikmuseum! Schön, dass Sie trotz des Regens gekommen sind. Mein Name ist Peter Imhof, ich habe früher selbst als Ingenieur gearbeitet und führe seit meiner Pensionierung Gruppen durch das Haus. Bevor wir starten, möchte ich Ihnen kurz ein paar Informationen geben.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Unsere Führung dauert insgesamt rund fünfundvierzig Minuten. Wir besuchen drei Hallen: zuerst Energie, dann Mobilität und zum Schluss Kommunikation. Die Halle Mobilität ist die größte, dort stehen alte Lokomotiven und das erste Elektroauto der Schweiz. Es ist über hundert Jahre alt und fährt immer noch! Einmal im Jahr, am Tag der offenen Tür, dreht ein Kollege damit eine kleine Runde auf dem Parkplatz. Wenn Sie danach noch Lust haben, können Sie allein weitergehen. Das Museum ist heute bis achtzehn Uhr geöffnet.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Viele fragen mich, ob man hier fotografieren darf. Ja, das ist überall erlaubt, aber bitte schalten Sie den Blitz aus, damit die historischen Geräte und die alten Papiere nicht beschädigt werden. Auch Filme für private Zwecke sind in Ordnung.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Taschen und Rucksäcke dürfen leider nicht mit in die Ausstellung, denn an einigen Stellen ist es sehr eng. Dafür gibt es kostenlose Schließfächer direkt links neben dem Eingang. Jacken können Sie anbehalten. In der ersten Halle ist es sogar ziemlich kühl, weil die Maschinen das brauchen.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Und noch etwas: Bitte berühren Sie die Geräte nur dort, wo Sie eine grüne Hand sehen. An diesen Stationen dürfen Sie alles ausprobieren. Bei der Fahrradstation können Sie zum Beispiel selbst Strom produzieren. Das macht nicht nur Kindern Spaß! Die roten Schilder dagegen bedeuten: Nur schauen! Fragen dürfen Sie mich natürlich jederzeit stellen, auch mitten in der Führung. Wenn ich etwas nicht weiß, schreibe ich es mir auf und schicke Ihnen die Antwort per E-Mail.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Um halb vier zeigen wir außerdem im Kino im zweiten Stock einen Film über den Bau der Gotthardbahn. Er dauert zwanzig Minuten und kostet nichts extra. Die Plätze sind aber schnell besetzt, gehen Sie also am besten ein bisschen früher hin.' },
        { speaker: 'Narrator', speakerName: 'Museumsführer', text: 'Nach der Führung können Sie gern unser Café im Erdgeschoss besuchen. Mit Ihrem Eintrittsticket erhalten Sie dort heute ein kleines Getränk gratis. Werfen Sie das Ticket also nicht weg! Den Kuchen müssen Sie leider selbst bezahlen, aber er ist wirklich gut. Neben dem Café liegt auch unser kleiner Laden mit Büchern und Modellen zum Selberbauen. Haben Sie noch Fragen? Nein? Dann folgen Sie mir bitte in die erste Halle.' }
      ],
      items: [
        { id: 'ht2-1', question: 'Wie lange dauert die Führung?', options: { a: 'Ungefähr 30 Minuten.', b: 'Rund 45 Minuten.', c: 'Über eine Stunde.' }, answer: 'b', explanation: '"insgesamt rund fünfundvierzig Minuten".' },
        { id: 'ht2-2', question: 'Was gilt beim Fotografieren?', options: { a: 'Fotografieren ist verboten.', b: 'Nur ohne Blitz erlaubt.', c: 'Nur in der Halle Energie erlaubt.' }, answer: 'b', explanation: '"schalten Sie den Blitz aus".' },
        { id: 'ht2-3', question: 'Wohin soll man Rucksäcke tun?', options: { a: 'In die Garderobe im 2. Stock.', b: 'In kostenlose Schließfächer links vom Eingang.', c: 'Mit in die Hallen nehmen.' }, answer: 'b', explanation: 'Taquillas gratuitas junto a la entrada.' },
        { id: 'ht2-4', question: 'Wo liegt das Museumscafé?', options: { a: 'Im Erdgeschoss.', b: 'Im Keller.', c: 'Auf der Dachterrasse.' }, answer: 'a', explanation: '"Café im Erdgeschoss".' },
        { id: 'ht2-5', question: 'Welchen Vorteil hat das Eintrittsticket im Café?', options: { a: '50 % Rabatt auf Essen.', b: 'Ein kleines Getränk umsonst.', c: 'Ein Buch gratis.' }, answer: 'b', explanation: '"ein kleines Getränk gratis".' }
      ]
    },
    t3: {
      title: 'Gespräch an der Haltestelle (Multi-Voz: Anna & Lukas)',
      lines: [
        { speaker: 'A', speakerName: 'Lukas', text: 'Hi Anna! Wie läuft deine neue Arbeit in der Klinik?' },
        { speaker: 'B', speakerName: 'Anna', text: 'Hallo Lukas! Sehr gut, danke. Die Kollegen sind total nett und ich lerne jeden Tag etwas Neues. Nur der Arbeitsweg ist morgens etwas anstrengend.' },
        { speaker: 'A', speakerName: 'Lukas', text: 'Fährst du nicht mehr mit dem Auto?' },
        { speaker: 'B', speakerName: 'Anna', text: 'Nein, ich habe es verkauft. Die Parkplatzgebühren waren einfach zu hoch. Jetzt nehme ich den Zug und manchmal das Velo, wenn die Sonne scheint.' },
        { speaker: 'A', speakerName: 'Lukas', text: 'Clever! Ich überlege auch gerade, umzuziehen, damit ich näher am Büro bin. Hast du deine Wohnung über das Internet gefunden?' },
        { speaker: 'B', speakerName: 'Anna', text: 'Eigentlich nicht. Eine Kollegin hat mir Bescheid gesagt, bevor die Anzeige überhaupt online war. Man braucht hier wirklich Geduld und gute Kontakte.' },
        { speaker: 'A', speakerName: 'Lukas', text: 'Oh ja, das merke ich auch. Wollen wir am Samstag zusammen einen Kaffee trinken gehen? Dann kannst du mir noch ein paar Tipps geben.' },
        { speaker: 'B', speakerName: 'Anna', text: 'Am Samstag habe ich leider schon Dienst. Aber Sonntag um elf Uhr wäre super!' },
        { speaker: 'A', speakerName: 'Lukas', text: 'Perfekt, Sonntag um elf passt mir prima. Bis dann!' }
      ],
      items: [
        { id: 'ht3-1', statement: 'Anna ist mit ihren neuen Kollegen unzufrieden.', answer: 'F', explanation: 'Dice "Die Kollegen sind total nett".' },
        { id: 'ht3-2', statement: 'Anna fährt zurzeit mit dem eigenen Auto zur Klinik.', answer: 'F', explanation: 'Vendió el coche por el coste del aparcamiento.' },
        { id: 'ht3-3', statement: 'Bei gutem Wetter benutzt sie manchmal das Fahrrad.', answer: 'R', explanation: '"manchmal das Velo, wenn die Sonne scheint".' },
        { id: 'ht3-4', statement: 'Lukas sucht eine Wohnung, die näher an seinem Arbeitsplatz liegt.', answer: 'R', explanation: '"näher am Büro".' },
        { id: 'ht3-5', statement: 'Anna hat ihre Wohnung über eine Internetanzeige gefunden.', answer: 'F', explanation: 'Se la avisó una compañera antes de publicarse online.' },
        { id: 'ht3-6', statement: 'Anna muss am Samstag arbeiten.', answer: 'R', explanation: '"Am Samstag habe ich leider schon Dienst".' },
        { id: 'ht3-7', statement: 'Die beiden treffen sich am Sonntag um 11 Uhr.', answer: 'R', explanation: 'Acuerdan el domingo a las 11.' }
      ]
    },
    t4: {
      title: 'Radiodiskussion: Homeoffice – Zukunft oder Risiko?',
      speakers: { a: 'Moderatorin', b: 'Herr Keller (Unternehmer)', c: 'Frau Novak (Psychologin)' },
      lines: [
        { speaker: 'A', speakerName: 'Moderatorin', text: 'Willkommen zur Sendung „Arbeitswelt heute“. Unser Thema: Wie sinnvoll ist dauerhaftes Homeoffice? Herr Keller, was sagen Sie als Firmenchef?' },
        { speaker: 'B', speakerName: 'Herr Keller', text: 'Wir haben gemischte Erfahrungen gemacht. Einerseits sparen die Mitarbeitenden viel Zeit beim Pendeln und sind konzentrierter. Andererseits fehlt im Team der spontane Austausch an der Kaffeemaschine, den man für kreative Ideen braucht.' },
        { speaker: 'C', speakerName: 'Frau Novak', text: 'Genau das ist psychologisch wichtig! Viele Menschen fühlen sich zu Hause irgendwann isoliert und können Arbeit und Freizeit kaum noch trennen. Deshalb sollte niemand gezwungen werden, fünf Tage allein am Küchentisch zu sitzen.' },
        { speaker: 'A', speakerName: 'Moderatorin', text: 'Das heißt, Sie sind beide für ein hybrides Modell, also teils Büro, teils zu Hause?' },
        { speaker: 'B', speakerName: 'Herr Keller', text: 'Absolut. Bei uns gibt es zwei feste Bürotage pro Woche. An diesen Tagen planen wir alle Besprechungen und gemeinsamen Projekte.' },
        { speaker: 'C', speakerName: 'Frau Novak', text: 'Wichtig ist auch eine gute Ausstattung zu Hause. Wer den ganzen Tag auf dem Sofa mit einem kleinen Laptop arbeitet, bekommt schnell Rückenschmerzen.' },
        { speaker: 'A', speakerName: 'Moderatorin', text: 'Trotzdem wünschen sich laut Studien besonders junge Eltern mehr Flexibilität im Alltag, um Kinderbetreuung und Job zu vereinbaren.' },
        { speaker: 'B', speakerName: 'Herr Keller', text: 'Das kann ich gut verstehen. Deshalb dürfen Eltern bei uns ihre Arbeitszeiten flexibel einteilen, solange die Ergebnisse stimmen.' }
      ],
      items: [
        { id: 'ht4-1', statement: 'Das Thema der Sendung ist dauerhaftes Homeoffice.', answer: 'a', explanation: 'La moderadora presenta el tema al inicio.' },
        { id: 'ht4-2', statement: 'Im Team fehlt manchmal der spontane Austausch für kreative Ideen.', answer: 'b', explanation: 'Lo afirma Herr Keller.' },
        { id: 'ht4-3', statement: 'Manche Menschen fühlen sich zu Hause allein und trennen Arbeit und Freizeit schlecht.', answer: 'c', explanation: 'Lo explica Frau Novak como psicóloga.' },
        { id: 'ht4-4', statement: 'Niemand sollte zu fünf Tagen Homeoffice gezwungen werden.', answer: 'c', explanation: 'Lo dice Frau Novak.' },
        { id: 'ht4-5', statement: 'Die Firma hat zwei feste Bürotage pro Woche eingeführt.', answer: 'b', explanation: 'Lo explica Herr Keller.' },
        { id: 'ht4-6', statement: 'Arbeiten auf dem Sofa kann zu Rückenschmerzen führen.', answer: 'c', explanation: 'Advertencia de Frau Novak sobre ergonomía.' },
        { id: 'ht4-7', statement: 'Besonders junge Eltern wünschen sich laut Studien mehr Flexibilität.', answer: 'a', explanation: 'La moderadora introduce ese dato.' },
        { id: 'ht4-8', statement: 'Eltern können ihre Arbeitszeiten flexibel gestalten.', answer: 'b', explanation: 'Herr Keller describe la política de su empresa.' }
      ]
    }
  },
  schreiben: [
    {
      id: 'sch-1',
      number: 1,
      title: 'Aufgabe 1 · E-Mail personal (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'personal',
      prompt: 'Sie sind vor Kurzem in eine neue Wohnung umgezogen und möchten eine Freundin / einen Freund einladen. Schreiben Sie eine E-Mail:',
      bullets: [
        'Beschreiben Sie Ihre neue Wohnung (Lage, Zimmer, Besonderheiten).',
        'Begründen Sie, warum Ihnen die neue Wohnung gefällt.',
        'Machen Sie einen Vorschlag für einen gemeinsamen Besuch.'
      ],
      redemittel: [
        'Liebe/r …, vielen Dank für deine Nachricht!',
        'Tut mir leid, dass ich mich erst jetzt melde.',
        'Besonders gut gefällt mir, dass …',
        'Deshalb fühle ich mich hier schon sehr wohl.',
        'Hast du am Samstag Zeit? Wir könnten …',
        'Liebe Grüße'
      ]
    },
    {
      id: 'sch-2',
      number: 2,
      title: 'Aufgabe 2 · Opinión en foro (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'opinion',
      prompt: 'Sie haben im Internet einen Artikel zum Thema „Einkaufen am Sonntag“ gelesen. Dazu gibt es diesen Kommentar: „Alle Geschäfte sollten auch am Sonntag offen sein. Wer arbeitet, hat sonst keine Zeit zum Einkaufen!“ Schreiben Sie Ihre Meinung dazu:',
      bullets: [
        'Sagen Sie, was Sie von dieser Meinung halten.',
        'Nennen Sie Vorteile und Nachteile.',
        'Berichten Sie, wie es in Ihrem Heimatland ist.'
      ],
      redemittel: [
        'Ich finde dieses Thema sehr interessant.',
        'Meiner Meinung nach sollte man am Sonntag …',
        'Einerseits ist es praktisch, andererseits …',
        'Man darf nicht vergessen, dass die Verkäufer …',
        'In meinem Heimatland sind die Geschäfte …'
      ]
    },
    {
      id: 'sch-3',
      number: 3,
      title: 'Aufgabe 3 · Mensaje formal corto (~40 palabras)',
      maxPoints: 20,
      targetWords: 40,
      minWordsWarning: 20,
      register: 'formal',
      prompt: 'Sie haben nächste Woche einen Termin bei Frau Keller (Sprachberatung), aber Sie sind geschäftlich unterwegs und können nicht kommen. Schreiben Sie eine kurze E-Mail:',
      bullets: [
        'Entschuldigen Sie sich höflich und erklären Sie den Grund.',
        'Bitten Sie um einen neuen Termin.'
      ],
      redemittel: [
        'Sehr geehrte Frau Keller,',
        'leider muss ich meinen Termin am … absagen.',
        'Wäre es möglich, den Termin auf … zu verschieben?',
        'Ich bitte um Ihr Verständnis.',
        'Vielen Dank im Voraus.',
        'Mit freundlichen Grüßen'
      ]
    }
  ],
  sprechen: {
    t1: {
      title: 'Gemeinsam planen: Ein Abschiedsfest für einen Kollegen organisieren',
      situation: 'Ein netter Kollege zieht in eine andere Stadt. Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten ein kleines Abschiedsfest organisieren.',
      bullets: [
        'Wann und wo findet das Fest statt?',
        'Was essen und trinken wir?',
        'Welches Geschenk kaufen wir?',
        'Wer informiert die anderen Kollegen?'
      ],
      partnerName: 'Lukas',
      openingLine: 'Hallo! Super, dass wir kurz zusammen das Abschiedsfest für Martin planen können. Wann hättest du denn Zeit?',
      constraints: [
        'Am Freitagabend kann ich leider nicht, weil ich einen familiären Termin habe.',
        'Unser Budget für das Geschenk sollte nicht höher als 10 CHF pro Person sein.',
        'Einige Kollegen sind Vegetarier, also brauchen wir auch fleischloses Essen.'
      ]
    },
    t2Topics: [
      {
        id: 't2-haustiere',
        title: 'Haustiere in der Stadt',
        introQuestion: 'Sollte man in einer Stadtwohnung einen Hund oder eine Katze haben?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Saluda, nombra el tema y explica tus 4 puntos.', redemittel: ['Heute möchte ich über das Thema „…“ sprechen.', 'Zuerst berichte ich von …, dann …, und am Ende …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: 'Cuenta si has tenido un animal o si te gustaría tenerlo.', redemittel: ['Aus eigener Erfahrung kann ich sagen, dass …', 'Als ich ein Kind war, hatten wir …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: 'Describe cómo es en España (y/o Suiza).', redemittel: ['In meinem Heimatland haben viele Leute …', 'In den letzten Jahren hat sich das verändert, weil …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Da 1 ventaja, 1 desventaja y tu postura clara.', redemittel: ['Einerseits gibt es den Vorteil, dass …', 'Andererseits darf man nicht vergessen, dass …', 'Alles in allem bin ich der Meinung, dass …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Agradece la atención e invita a preguntar.', redemittel: ['Das war meine Präsentation.', 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?'] }
        ]
      },
      {
        id: 't2-online-einkaufen',
        title: 'Im Internet einkaufen oder im Geschäft?',
        introQuestion: 'Kaufen Sie lieber online oder im Geschäft ein?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta el tema y el orden de tu charla.', redemittel: ['Heute spreche ich über die Frage, ob …', 'Meine Präsentation hat vier Teile: …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: '¿Qué compras en internet y qué en la tienda?', redemittel: ['Ich persönlich bestelle …', 'Kleidung kaufe ich lieber …, weil …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Han cerrado tiendas pequeñas en tu país? ¿Cómo compra la gente?', redemittel: ['In Spanien kaufen immer mehr Menschen …', 'In kleinen Städten haben viele Geschäfte …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Precio, tiempo, consejo, medio ambiente y tu opinión.', redemittel: ['Der größte Vorteil ist, dass …', 'Ein Nachteil ist jedoch, dass …', 'Ich bin der Meinung, dass …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Resume en una frase e invita a preguntar.', redemittel: ['Zusammenfassend kann ich sagen, dass …', 'Vielen Dank fürs Zuhören! Gibt es Fragen?'] }
        ]
      }
    ],
    t3ReversePresentation: {
      topic: 'Gebrauchte Kleidung kaufen (Second-Hand)',
      speakerName: 'Sofia',
      text: 'Heute spreche ich über Second-Hand-Kleidung. Ich selbst kaufe oft Jacken oder Pullover gebraucht, weil sie günstiger sind und oft eine sehr gute Qualität haben. In meinem Heimatland gab es früher nur wenige solcher Läden, aber heute werden sie bei jungen Leuten immer beliebter. Ein Vorteil ist der Umweltschutz, ein Nachteil ist, dass man manchmal nicht die richtige Größe findet. Insgesamt finde ich Second-Hand-Mode eine tolle Idee.',
      sampleQuestions: [
        'Kaufst du Second-Hand-Kleidung lieber im Geschäft oder online?',
        'Welche Art von Kleidung würdest du nie gebraucht kaufen?'
      ]
    }
  }
};

export const STATIC_EXAMS: ExamModel[] = [
  DEFAULT_EXAM_MODEL,
  EXAM_MODEL_2,
  EXAM_MODEL_3,
  EXAM_MODEL_4,
  EXAM_MODEL_5
];
