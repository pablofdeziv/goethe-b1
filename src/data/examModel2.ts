import type { ExamModel } from '../types';

export const EXAM_MODEL_2: ExamModel = {
  id: 'modelltest-2',
  title: 'Modelltest 2 · Tiempo libre, Escuela y Servicios',
  description: 'Segundo simulacro completo en formato oficial Goethe-Zertifikat B1 (Lesen 30, Hören 30, Schreiben 3, Sprechen 3).',
  createdAt: 1735000000001,
  lesen: {
    durationMin: 65,
    t1: {
      title: 'Blogbeitrag: Eine Woche auf dem Bauernhof',
      text: `Liebe Leserinnen und Leser! Normalerweise sitze ich acht Stunden am Tag in einem Büro in Hamburg. In diesem Sommer wollte ich etwas ganz anderes machen. Meine Schwester hatte mir von einem Bauernhof im Allgäu erzählt, auf dem man gegen Mithilfe kostenlos wohnen kann. Ich war zuerst nicht überzeugt, denn ich hatte noch nie mit Tieren gearbeitet. Dann habe ich mich aber doch für eine Woche angemeldet.

Der erste Tag war ein Schock: Um halb sechs klingelte der Wecker! Zusammen mit der Bäuerin habe ich die Kühe in den Stall gebracht und danach gefrühstückt. Vormittags haben wir im Gemüsegarten gearbeitet, nachmittags hatte ich frei. Am Anfang bin ich dann meistens gleich eingeschlafen, später bin ich zum Baden an den kleinen See gefahren.

Am dritten Tag taten mir Arme und Rücken so weh, dass ich fast nach Hause gefahren wäre. Ich hatte sogar schon nach einem Zug gesucht. Gott sei Dank bin ich geblieben, denn danach wurde es jeden Tag leichter. Die Bäuerin hat mir gezeigt, wie man richtig hebt, und plötzlich war die Arbeit nur noch halb so schwer.

Handyempfang gab es nur auf dem Hügel hinter dem Haus. Am Anfang hat mich das nervös gemacht, und ich bin dreimal am Tag hinaufgelaufen. Später habe ich mein Telefon kaum noch vermisst. Abends saßen wir lieber zusammen vor dem Haus, und der Großvater erzählte Geschichten von früher.

Am letzten Abend haben alle zusammen gekocht, und die Familie hat mir ein großes Stück Käse geschenkt. Der Abschied ist mir wirklich schwergefallen. Jetzt sitze ich wieder im Büro, schaue aus dem Fenster und denke an die Kühe.

Nächstes Jahr möchte ich wiederkommen, dann aber für zwei Wochen und mit meiner Schwester. Sie war nämlich selbst noch nie dort, sie hatte nur einen Bericht im Fernsehen gesehen!

Eure Jana`,
      items: [
        { id: 'm2-lt1-1', statement: 'Jana hat durch ihre Schwester von dem Bauernhof erfahren.', answer: 'R', explanation: '"Meine Schwester hatte mir von einem Bauernhof ... erzählt".' },
        { id: 'm2-lt1-2', statement: 'Jana musste für das Zimmer auf dem Bauernhof bezahlen.', answer: 'F', explanation: 'Se vive gratis a cambio de ayudar: "gegen Mithilfe kostenlos wohnen".' },
        { id: 'm2-lt1-3', statement: 'Jana hat jeden Tag bis zum Abend gearbeitet.', answer: 'F', explanation: 'Por la tarde estaba libre: "nachmittags hatte ich frei".' },
        { id: 'm2-lt1-4', statement: 'Jana ist nach dem dritten Tag nach Hause gefahren.', answer: 'F', explanation: '"fast nach Hause gefahren wäre" = casi se va, pero se quedó ("bin ich geblieben").' },
        { id: 'm2-lt1-5', statement: 'Mit der Zeit war das Handy für Jana nicht mehr so wichtig.', answer: 'R', explanation: '"später habe ich mein Telefon kaum noch vermisst" (kaum = apenas).' },
        { id: 'm2-lt1-6', statement: 'Jana plant für das nächste Jahr einen längeren Aufenthalt.', answer: 'R', explanation: 'Quiere volver "für zwei Wochen"; esta vez fue una semana.' }
      ]
    },
    t2: {
      article1: {
        title: 'Artikel 1: Gemüse aus der Nachbarschaft',
        text: `Zwischen Hochhäusern und Parkplätzen wachsen in Leipzig seit einigen Jahren Tomaten, Bohnen und Kräuter. Rund 60 Personen pflegen den Gemeinschaftsgarten „Grüne Ecke“. Einen eigenen Teil des Gartens besitzt niemand: Alle arbeiten zusammen, und die Ernte wird geteilt. Wer wann gießt, steht in einer Liste, die am Gartentor hängt.

Am Anfang glaubte kaum jemand an die Idee. Auf dem Grundstück lagen alte Reifen und Glas, und die Nachbarn befürchteten Lärm. Die ersten Helfer brauchten drei Monate, um alles wegzuräumen. Heute bringen manche von ihnen selbst Pflanzen vorbei. „Viele kommen am Anfang wegen des frischen Gemüses“, erzählt die Gründerin Petra Lang, „aber sie bleiben wegen der Menschen.“ Tatsächlich treffen sich hier Studierende, Rentner und Familien aus zwölf Ländern. Einmal im Monat wird an einem langen Tisch gemeinsam gegessen, und jeder bringt ein Gericht aus seiner Heimat mit.

Auch die Grundschule nebenan nutzt den Garten. Jeden Mittwoch kommt eine Klasse, um zu sehen, dass Kartoffeln nicht im Supermarkt wachsen. Für die Kinder ist der Besuch wichtiger als jede Stunde im Klassenzimmer, sagt ihre Lehrerin.

Das Grundstück gehört der Stadt, die dafür bis jetzt keine Miete verlangt. Ob das so bleibt, ist aber unsicher, denn die Stadt überlegt, auf der Fläche eine neue Schule zu bauen. Die Gruppe sucht deshalb schon nach einem anderen Platz.`,
        items: [
          {
            id: 'm2-lt2-1',
            question: 'Wie ist die Arbeit im Garten organisiert?',
            options: { a: 'Jede Familie hat ein eigenes Beet.', b: 'Die Stadt bezahlt einen Gärtner.', c: 'Alle kümmern sich gemeinsam um den Garten.' },
            answer: 'c',
            explanation: '"Einen eigenen Teil ... besitzt niemand: Alle arbeiten zusammen".'
          },
          {
            id: 'm2-lt2-2',
            question: 'Warum bleiben laut Petra Lang viele Leute dabei?',
            options: { a: 'Weil sie dort andere Menschen treffen.', b: 'Weil das Gemüse im Supermarkt teuer ist.', c: 'Weil sie eine Ausbildung machen möchten.' },
            answer: 'a',
            explanation: '"sie bleiben wegen der Menschen". Las verduras son solo el motivo inicial.'
          },
          {
            id: 'm2-lt2-3',
            question: 'Welches Problem hat das Projekt?',
            options: { a: 'Die Miete ist gestiegen.', b: 'Es muss vielleicht umziehen.', c: 'Es gibt zu wenige Mitglieder.' },
            answer: 'b',
            explanation: 'La ciudad quizá construya una escuela y el grupo ya busca "einem anderen Platz".'
          }
        ]
      },
      article2: {
        title: 'Artikel 2: Bohrmaschine zum Ausleihen',
        text: `Eine Bohrmaschine wird in ihrem ganzen Leben durchschnittlich nur wenige Minuten benutzt. Muss sie also jeder kaufen? In der „Bibliothek der Dinge“ in Graz kann man Werkzeug, Zelte, Nähmaschinen und sogar Musikinstrumente ausleihen. Wer mitmachen will, bezahlt 30 Euro im Jahr und darf dann bis zu drei Gegenstände gleichzeitig für eine Woche mitnehmen.

Die Idee entstand, als zwei Freundinnen umzogen und für einen einzigen Nachmittag eine Leiter brauchten. Heute stehen in dem ehemaligen Blumenladen über 600 Dinge in den Regalen. Alle sind Geschenke von Privatpersonen. Ein kleines Team aus Freiwilligen prüft, ob sie funktionieren und sicher sind. Was zu alt oder zu gefährlich ist, wird nicht angenommen.

Am häufigsten werden überraschenderweise nicht Werkzeuge ausgeliehen, sondern Spiele für Kindergeburtstage. Im Sommer sind auch die Zelte beliebt, und wer eines möchte, sollte es früh reservieren. Vor Weihnachten möchten dagegen alle dasselbe: das Gerät, mit dem man Käse schmilzt. Dass etwas kaputt zurückkommt, passiert selten. „Die Leute gehen mit unseren Sachen vorsichtiger um als mit ihren eigenen“, sagt Mitarbeiterin Elke Brunner.

Geöffnet ist zurzeit nur am Donnerstagabend und am Samstagvormittag. An diesen Tagen ist die Schlange manchmal so lang, dass sie bis auf die Straße reicht. Das Team würde gern öfter öffnen, findet dafür aber nicht genug Helfer.`,
        items: [
          {
            id: 'm2-lt2-4',
            question: 'Was gilt für Mitglieder?',
            options: { a: 'Sie bezahlen für jeden Gegenstand extra.', b: 'Sie können mehrere Dinge zur gleichen Zeit ausleihen.', c: 'Sie dürfen die Dinge einen Monat behalten.' },
            answer: 'b',
            explanation: '"bis zu drei Gegenstände gleichzeitig für eine Woche".'
          },
          {
            id: 'm2-lt2-5',
            question: 'Woher kommen die Gegenstände?',
            options: { a: 'Privatleute haben sie geschenkt.', b: 'Die Stadt hat sie gekauft.', c: 'Geschäfte haben sie repariert.' },
            answer: 'a',
            explanation: '"Alle sind Geschenke von Privatpersonen".'
          },
          {
            id: 'm2-lt2-6',
            question: 'Warum ist die Bibliothek nur zweimal pro Woche geöffnet?',
            options: { a: 'Weil nur wenige Kunden kommen.', b: 'Weil die Räume zu teuer sind.', c: 'Weil Helfer fehlen.' },
            answer: 'c',
            explanation: '"findet dafür aber nicht genug Helfer".'
          }
        ]
      }
    },
    t3: {
      ads: [
        { letter: 'a', title: 'Schwimmschule Delfin', body: 'Schwimmen lernen ist keine Frage des Alters! Kurse für Erwachsene ohne Vorkenntnisse, mittwochs 20 Uhr im Hallenbad Nord. 10 Termine, 140 €.' },
        { letter: 'b', title: 'Wasserratten', body: 'Spielerisch schwimmen lernen: Kurse für Kinder von 5 bis 9 Jahren, dienstags und freitags 15 Uhr. Eltern warten im Café.' },
        { letter: 'c', title: 'Computerhilfe Meier', body: 'Laptop kaputt? Virus? Wir kommen zu Ihnen nach Hause, auch am Wochenende. Anfahrt 25 €, Reparatur nach Aufwand.' },
        { letter: 'd', title: 'Volkshochschule: Digital im Alter', body: 'Smartphone und Internet verständlich erklärt. Für Personen ab 60, kleine Gruppen, eigenes Gerät mitbringen. Beginn: 4. März, vormittags.' },
        { letter: 'e', title: 'Gasthof zur Linde', body: 'Feiern Sie bei uns! Saal für 40 bis 100 Personen, Menü nach Wunsch, großer Garten und Parkplätze. Montag Ruhetag.' },
        { letter: 'f', title: 'Partyservice Köstlich', body: 'Wir liefern kalte und warme Buffets zu Ihnen nach Hause, ab 15 Personen. Auch vegetarisch und vegan. Geschirr inklusive.' },
        { letter: 'g', title: 'Musikhaus Klang', body: 'Gitarren, Geigen und Klaviere: neu, gebraucht oder zur Miete ab 20 € im Monat. Bei späterem Kauf rechnen wir die Miete an.' },
        { letter: 'h', title: 'Gitarrenunterricht mit Paolo', body: 'Erfahrener Musiker gibt Einzelunterricht für Anfänger und Fortgeschrittene, auch online. Instrument muss vorhanden sein.' },
        { letter: 'i', title: 'Tierheim Sonnenhof', body: 'Unsere Hunde brauchen Bewegung! Wir suchen Freiwillige ab 18 Jahren, die nachmittags mit ihnen spazieren gehen. Erfahrung nicht nötig.' },
        { letter: 'j', title: 'Hundeschule Bello', body: 'Ihr Hund hört nicht auf Sie? Gruppen- und Einzeltraining auf unserem großen Platz. Erste Stunde zum halben Preis.' }
      ],
      items: [
        { id: 'm2-lt3-1', situation: 'Frau Berger ist 45 und hat nie schwimmen gelernt. Das möchte sie jetzt ändern.', answer: 'a', explanation: 'a es para adultos sin conocimientos; b es solo para niños.' },
        { id: 'm2-lt3-2', situation: 'Herr Yilmaz ist 70 und möchte lernen, wie man mit dem Handy Nachrichten und Fotos verschickt.', answer: 'd', explanation: 'd enseña smartphone e internet a mayores de 60; c solo repara.' },
        { id: 'm2-lt3-3', situation: 'Clara möchte ihren Geburtstag in ihrer Wohnung mit 20 Gästen feiern, aber nicht selbst kochen.', answer: 'f', explanation: 'f lleva el bufé a casa a partir de 15 personas; e es un local.' },
        { id: 'm2-lt3-4', situation: 'Tim möchte Gitarre lernen, aber nicht sofort ein teures Instrument kaufen.', answer: 'g', explanation: 'g alquila instrumentos desde 20 € al mes; en h hay que tener ya uno.' },
        { id: 'm2-lt3-5', situation: 'Lena liebt Hunde, darf in ihrer Wohnung aber keinen haben. Sie hat nachmittags Zeit.', answer: 'i', explanation: 'i busca voluntarios para pasear perros por la tarde.' },
        { id: 'm2-lt3-6', situation: 'Familie Roth sucht jemanden, der im Urlaub ihre Katze füttert.', answer: '0', explanation: 'Los anuncios de animales (i, j) son solo para perros.' },
        { id: 'm2-lt3-7', situation: 'Der Laptop von Herrn Jung funktioniert nicht mehr. Er braucht am Sonntag Hilfe.', answer: 'c', explanation: 'c va a domicilio "auch am Wochenende".' }
      ]
    },
    t4: {
      question: 'Sollen Handys in der Schule komplett verboten werden?',
      items: [
        { id: 'm2-lt4-1', name: 'Sabine', ageCity: '41, Kassel', text: 'Meine Tochter hat sich früher in der Pause mit ihren Freundinnen unterhalten. Heute schauen alle nur noch auf den Bildschirm. Von mir aus könnten die Geräte bis zum Schulschluss im Schrank bleiben.', answer: 'Ja', explanation: 'Quiere que los móviles queden guardados hasta el final de las clases.' },
        { id: 'm2-lt4-2', name: 'Emre', ageCity: '17, Köln', text: 'Wir benutzen das Handy im Unterricht, um Wörter nachzuschlagen oder kurze Videos zu drehen. Wer es ganz aus der Schule verbannt, nimmt uns ein praktisches Werkzeug weg.', answer: 'Nein', explanation: 'Lo ve como herramienta útil para la clase.' },
        { id: 'm2-lt4-3', name: 'Herbert', ageCity: '66, Linz', text: 'Ich war 35 Jahre Lehrer. Regeln wie „nur in der Pause“ haben bei uns nie funktioniert, weil sie niemand kontrollieren konnte. Am Ende hilft nur eine klare Lösung: gar keine Handys.', answer: 'Ja', explanation: '"nur eine klare Lösung: gar keine Handys".' },
        { id: 'm2-lt4-4', name: 'Monika', ageCity: '38, Aarau', text: 'Mein Sohn fährt allein mit dem Bus nach Hause. Wenn etwas passiert, muss er mich anrufen können. Während des Unterrichts soll das Gerät aus sein, aber mitnehmen muss er es dürfen.', answer: 'Nein', explanation: 'Acepta que esté apagado, pero no la prohibición total.' },
        { id: 'm2-lt4-5', name: 'Jonas', ageCity: '19, Ulm', text: 'An meiner alten Schule wurden Handys vor zwei Jahren verboten. Zuerst waren wir alle wütend. Dann haben wir in der Pause wieder Fußball gespielt, und die Noten wurden besser. Das kann ich nur empfehlen.', answer: 'Ja', explanation: 'Al principio se enfadaron, pero ahora lo recomienda.' },
        { id: 'm2-lt4-6', name: 'Carla', ageCity: '29, Bremen', text: 'Kinder müssen lernen, vernünftig mit digitalen Medien umzugehen. Wo sollen sie das tun, wenn nicht in der Schule? Mit Verboten macht man das Thema nur interessanter.', answer: 'Nein', explanation: 'Prefiere educar en el uso antes que prohibir.' },
        { id: 'm2-lt4-7', name: 'Dieter', ageCity: '50, Graz', text: 'Ich höre oft, dass ein Verbot zu streng wäre. Aber in der Schule werden mit dem Handy heimlich Fotos gemacht und Mitschüler beleidigt. Solange das so ist, haben die Geräte dort nichts verloren.', answer: 'Ja', explanation: '"haben die Geräte dort nichts verloren" = no pintan nada allí.' }
      ]
    },
    t5: {
      title: 'Benutzungsordnung – Stadtbibliothek Rosenheim',
      text: `1. Bibliotheksausweis: Für die Ausleihe brauchen Sie einen Bibliotheksausweis. Er kostet 20 Euro im Jahr; für Personen unter 18 Jahren ist er kostenlos. Bei Verlust stellen wir gegen eine Gebühr von 5 Euro einen neuen Ausweis aus.
2. Leihfristen: Bücher können Sie vier Wochen ausleihen, Filme und Spiele zwei Wochen. Bücher können zweimal verlängert werden, wenn sie nicht von einer anderen Person reserviert sind. Für Filme und Spiele ist keine Verlängerung möglich.
3. Rückgabe: Bei verspäteter Rückgabe berechnen wir 50 Cent pro Tag und Medium. Außerhalb der Öffnungszeiten können Sie Bücher in den Kasten neben dem Haupteingang werfen. Beschädigte Medien geben Sie bitte immer persönlich am Schalter ab.
4. Verhalten im Haus: Im Lesesaal dürfen Sie nicht telefonieren. Getränke sind nur in verschließbaren Flaschen erlaubt. Essen können Sie im Café im Erdgeschoss.`,
      items: [
        {
          id: 'm2-lt5-1',
          question: 'Wer bekommt den Bibliotheksausweis gratis?',
          options: { a: 'Kinder und Jugendliche.', b: 'Alle Einwohner der Stadt.', c: 'Personen, die ihren Ausweis verloren haben.' },
          answer: 'a',
          explanation: 'Regla 1: "für Personen unter 18 Jahren ist er kostenlos".'
        },
        {
          id: 'm2-lt5-2',
          question: 'Wann kann man die Ausleihe verlängern?',
          options: { a: 'Bei allen Medien zweimal.', b: 'Nur bei Filmen und Spielen.', c: 'Bei Büchern, die niemand reserviert hat.' },
          answer: 'c',
          explanation: 'Regla 2: solo libros, y si no están reservados por otra persona.'
        },
        {
          id: 'm2-lt5-3',
          question: 'Was soll man mit einem kaputten Buch machen?',
          options: { a: 'In den Kasten am Eingang werfen.', b: 'Einem Mitarbeiter am Schalter geben.', c: 'Selbst reparieren und zurückbringen.' },
          answer: 'b',
          explanation: 'Regla 3: "Beschädigte Medien ... immer persönlich am Schalter".'
        },
        {
          id: 'm2-lt5-4',
          question: 'Was ist im Lesesaal erlaubt?',
          options: { a: 'Leise telefonieren.', b: 'Ein Brötchen essen.', c: 'Wasser aus einer geschlossenen Flasche trinken.' },
          answer: 'c',
          explanation: 'Regla 4: bebidas solo en "verschließbaren Flaschen".'
        }
      ]
    }
  },
  hoeren: {
    durationMin: 40,
    t1: [
      {
        id: 'm2-ht1-1',
        title: 'Ansage 1: Autowerkstatt',
        lines: [
          { speaker: 'A', speakerName: 'Werkstatt Huber', text: 'Guten Tag, Frau Sommer, hier ist die Werkstatt Huber. Ihr Auto ist leider heute noch nicht fertig. Die Bremsen haben wir schon repariert, aber wir warten noch auf einen neuen Reifen. Der kommt morgen früh. Sie können den Wagen also morgen ab fünfzehn Uhr abholen. Wir schließen um achtzehn Uhr.' }
        ],
        rfItem: { statement: 'Frau Sommer kann ihr Auto heute abholen.', answer: 'F', explanation: 'Hoy no está listo: "morgen ab fünfzehn Uhr".' },
        mcItem: { question: 'Was fehlt noch?', options: { a: 'Die Bremsen.', b: 'Die Rechnung.', c: 'Ein Reifen.' }, answer: 'c', explanation: '"wir warten noch auf einen neuen Reifen". Los frenos ya están.' }
      },
      {
        id: 'm2-ht1-2',
        title: 'Ansage 2: Durchsage im Zug',
        lines: [
          { speaker: 'B', speakerName: 'Zugbegleiterin', text: 'Meine Damen und Herren, in wenigen Minuten erreichen wir Nürnberg Hauptbahnhof. Der Anschlusszug nach Regensburg wartet heute auf uns. Er steht direkt gegenüber auf Gleis acht. Reisende nach Leipzig nehmen bitte den Zug um siebzehn Uhr zwei von Gleis fünf. Achtung, das Bordrestaurant ist ab Nürnberg geschlossen.' }
        ],
        rfItem: { statement: 'Wer nach Regensburg fährt, bekommt seinen Anschluss.', answer: 'R', explanation: '"Der Anschlusszug nach Regensburg wartet heute auf uns".' },
        mcItem: { question: 'Von welchem Gleis fährt der Zug nach Leipzig?', options: { a: 'Von Gleis zwei.', b: 'Von Gleis fünf.', c: 'Von Gleis acht.' }, answer: 'b', explanation: 'Gleis acht es para Regensburg; a Leipzig se sale de "Gleis fünf".' }
      },
      {
        id: 'm2-ht1-3',
        title: 'Ansage 3: Nachricht von einem Freund',
        lines: [
          { speaker: 'A', speakerName: 'Jan', text: 'Hi Mira, hier ist Jan. Du, wegen heute Abend: Das Konzert fällt leider aus, weil die Sängerin krank ist. Das Geld für die Karten bekommen wir aber zurück. Hast du Lust, stattdessen bei mir etwas zu kochen? Du musst nichts mitbringen, ich gehe gleich einkaufen. Ruf mich kurz an, wenn du nicht kannst.' }
        ],
        rfItem: { statement: 'Mira und Jan verlieren das Geld für die Karten.', answer: 'F', explanation: '"Das Geld für die Karten bekommen wir aber zurück".' },
        mcItem: { question: 'Was schlägt Jan vor?', options: { a: 'Bei ihm zu Hause zu essen.', b: 'Ein anderes Konzert zu besuchen.', c: 'Zusammen einkaufen zu gehen.' }, answer: 'a', explanation: 'Propone cocinar en su casa; a comprar va él solo.' }
      },
      {
        id: 'm2-ht1-4',
        title: 'Ansage 4: Verkehrsnachrichten',
        lines: [
          { speaker: 'C', speakerName: 'Radio Süd', text: 'Und nun der Verkehr. Auf der A8 zwischen Ulm und Augsburg liegen Gegenstände auf der Fahrbahn, fahren Sie bitte besonders vorsichtig. In der Münchner Innenstadt ist die Ludwigstraße wegen des Stadtlaufs bis zwanzig Uhr gesperrt. Benutzen Sie am besten die U-Bahn, sie fährt heute alle fünf Minuten.' }
        ],
        rfItem: { statement: 'In München ist heute eine Straße wegen eines Unfalls gesperrt.', answer: 'F', explanation: 'Está cortada por la carrera popular ("wegen des Stadtlaufs").' },
        mcItem: { question: 'Was sollen die Leute in München tun?', options: { a: 'Zu Hause bleiben.', b: 'Mit der U-Bahn fahren.', c: 'Erst nach 22 Uhr fahren.' }, answer: 'b', explanation: '"Benutzen Sie am besten die U-Bahn".' }
      },
      {
        id: 'm2-ht1-5',
        title: 'Ansage 5: Volkshochschule',
        lines: [
          { speaker: 'B', speakerName: 'Volkshochschule', text: 'Guten Tag, Herr Costa, hier ist die Volkshochschule. In dem Fotokurs am Montag, für den Sie auf der Warteliste stehen, ist ein Platz frei geworden. Wenn Sie ihn möchten, melden Sie sich bitte bis Freitag. Sie können uns eine E-Mail schreiben. Telefonisch sind wir diese Woche leider nicht erreichbar.' }
        ],
        rfItem: { statement: 'Herr Costa kann jetzt an dem Fotokurs teilnehmen.', answer: 'R', explanation: 'Ha quedado una plaza libre ("ist ein Platz frei geworden").' },
        mcItem: { question: 'Wie soll Herr Costa antworten?', options: { a: 'Per Telefon.', b: 'Persönlich am Montag.', c: 'Per E-Mail.' }, answer: 'c', explanation: 'Esta semana no atienden por teléfono: "Sie können uns eine E-Mail schreiben".' }
      }
    ],
    t2: {
      title: 'Begrüßung im Feriendorf (Monolog)',
      lines: [
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Herzlich willkommen im Feriendorf am Bodensee! Ich hoffe, Sie hatten alle eine gute Reise. Ich bin Claudia und leite das Dorf seit sechs Jahren. Bevor Sie Ihre Ferienhäuser beziehen, habe ich ein paar wichtige Hinweise für Sie. Es dauert nicht lange, versprochen!' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Das Frühstück gibt es im Haupthaus von sieben bis zehn Uhr, am Sonntag sogar bis elf. Dort finden Sie auch frisches Brot, das Sie in Ihr Haus mitnehmen können. Abends können Sie selbst kochen oder in unser Restaurant gehen. Dort sollten Sie aber unbedingt bis mittags einen Tisch reservieren, denn die Plätze sind schnell weg. Das geht am einfachsten über das Telefon in Ihrem Haus.' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Wenn Sie sich bewegen möchten, haben wir viele Möglichkeiten. Fahrräder stehen hinter dem Haupthaus. Sie sind für alle Gäste gratis, nur für die Elektroräder bezahlen Sie zwölf Euro am Tag. Den Schlüssel bekommen Sie an der Rezeption. Helme haben wir auch, und für Kinder sind sie Pflicht. Der Weg um den See ist flach und auch für kleine Kinder geeignet.' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Unser Schwimmbad ist von acht bis zwanzig Uhr offen. Bitte lassen Sie Kinder unter zehn Jahren dort nicht allein. Einen Bademeister haben wir nämlich nur am Nachmittag. Handtücher bekommen Sie direkt am Becken. Und wenn Sie lieber im See baden möchten: Der Strand ist nur fünf Minuten entfernt. Gehen Sie einfach durch den kleinen Wald hinter den Tennisplätzen. Das Wasser hat im Moment einundzwanzig Grad.' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Nun zum Programm: Morgen war eigentlich eine Schifffahrt auf die Insel Mainau geplant. Weil es aber stürmisch werden soll, machen wir den Ausflug erst am Donnerstag. Wer sich schon angemeldet hat, muss nichts tun, die Anmeldung gilt weiter. Morgen bieten wir dafür einen Kochkurs an. Unser Koch zeigt Ihnen, wie man Fisch aus dem See zubereitet. Wer Lust hat, kommt um fünf in die große Küche. Eine Anmeldung brauchen Sie dafür nicht.' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Eine Sache liegt uns noch am Herzen: Trennen Sie bitte Ihren Müll. Die Container stehen beim Parkplatz. Und nach zweiundzwanzig Uhr möchten viele Gäste schlafen, also reden Sie auf der Terrasse dann bitte leise. Hunde sind bei uns herzlich willkommen, sie müssen aber auf den Wegen an der Leine gehen.' },
        { speaker: 'Narrator', speakerName: 'Leiterin', text: 'Und noch eine Bitte: Lassen Sie am Tag der Abreise den Schlüssel nicht im Haus, sondern werfen Sie ihn in den Briefkasten an der Rezeption. Bis elf Uhr sollte das Haus frei sein. So, jetzt wünsche ich Ihnen einen wunderschönen Urlaub! Wenn Sie etwas brauchen, finden Sie mich fast immer im Haupthaus.' }
      ],
      items: [
        { id: 'm2-ht2-1', question: 'Wie lange gibt es am Sonntag Frühstück?', options: { a: 'Bis 10 Uhr.', b: 'Bis 11 Uhr.', c: 'Bis 12 Uhr.' }, answer: 'b', explanation: '"am Sonntag sogar bis elf"; las 10 es la hora normal.' },
        { id: 'm2-ht2-2', question: 'Was soll man tun, wenn man im Restaurant essen möchte?', options: { a: 'Rechtzeitig einen Tisch bestellen.', b: 'Vor 18 Uhr kommen.', c: 'An der Rezeption bezahlen.' }, answer: 'a', explanation: '"unbedingt bis mittags einen Tisch reservieren".' },
        { id: 'm2-ht2-3', question: 'Was kosten die normalen Fahrräder?', options: { a: '12 Euro am Tag.', b: '6 Euro am Tag.', c: 'Nichts.' }, answer: 'c', explanation: '"für alle Gäste gratis"; los 12 € son solo para las eléctricas.' },
        { id: 'm2-ht2-4', question: 'Warum findet der Ausflug nicht morgen statt?', options: { a: 'Wegen des Wetters.', b: 'Weil das Schiff kaputt ist.', c: 'Weil sich zu wenige Gäste angemeldet haben.' }, answer: 'a', explanation: '"Weil es aber stürmisch werden soll".' },
        { id: 'm2-ht2-5', question: 'Wohin kommt der Schlüssel bei der Abreise?', options: { a: 'Auf den Tisch im Ferienhaus.', b: 'In die Haustür.', c: 'In den Briefkasten an der Rezeption.' }, answer: 'c', explanation: '"nicht im Haus, sondern ... in den Briefkasten an der Rezeption".' }
      ]
    },
    t3: {
      title: 'Gespräch in der Mittagspause (Multi-Voz: Felix & Nina)',
      lines: [
        { speaker: 'A', speakerName: 'Felix', text: 'Hallo Nina, du siehst müde aus. Hast du schlecht geschlafen?' },
        { speaker: 'B', speakerName: 'Nina', text: 'Geschlafen habe ich gut, aber viel zu kurz. Ich lerne abends für meine Prüfung. Ich mache doch neben der Arbeit eine Weiterbildung zur Buchhalterin.' },
        { speaker: 'A', speakerName: 'Felix', text: 'Ach, stimmt! Bezahlt das eigentlich die Firma?' },
        { speaker: 'B', speakerName: 'Nina', text: 'Die Hälfte. Den Rest zahle ich selbst. Dafür bekomme ich für die Prüfung zwei Tage frei.' },
        { speaker: 'A', speakerName: 'Felix', text: 'Das klingt fair. Ich habe letztes Jahr einen Englischkurs angefangen, aber nach drei Wochen wieder aufgehört. Mir hat einfach die Zeit gefehlt.' },
        { speaker: 'B', speakerName: 'Nina', text: 'Das kenne ich. Mir hilft, dass wir in einer kleinen Gruppe lernen. Wir treffen uns jeden Mittwoch bei einer Kollegin zu Hause.' },
        { speaker: 'A', speakerName: 'Felix', text: 'Gute Idee. Sag mal, kommst du nächste Woche mit zum Betriebsausflug?' },
        { speaker: 'B', speakerName: 'Nina', text: 'Leider nicht, genau an dem Tag ist die Prüfung. Schade, ich wäre so gern mit euch in den Kletterpark gegangen.' },
        { speaker: 'A', speakerName: 'Felix', text: 'Ehrlich gesagt habe ich ein bisschen Angst davor. Ich fühle mich nicht wohl, wenn es so hoch ist. Vielleicht bleibe ich unten und mache Fotos.' },
        { speaker: 'B', speakerName: 'Nina', text: 'Dann schick mir unbedingt ein paar! Und wenn ich die Prüfung bestehe, lade ich dich zum Essen ein.' }
      ],
      items: [
        { id: 'm2-ht3-1', statement: 'Nina konnte in der Nacht nicht einschlafen.', answer: 'F', explanation: 'Durmió bien, pero poco: "Geschlafen habe ich gut, aber viel zu kurz".' },
        { id: 'm2-ht3-2', statement: 'Die Firma übernimmt alle Kosten für die Weiterbildung.', answer: 'F', explanation: 'Solo paga la mitad ("Die Hälfte").' },
        { id: 'm2-ht3-3', statement: 'Felix hat seinen Englischkurs nicht zu Ende gemacht.', answer: 'R', explanation: '"nach drei Wochen wieder aufgehört".' },
        { id: 'm2-ht3-4', statement: 'Nina lernt einmal pro Woche mit anderen zusammen.', answer: 'R', explanation: '"Wir treffen uns jeden Mittwoch".' },
        { id: 'm2-ht3-5', statement: 'Nina hat keine Lust auf den Betriebsausflug.', answer: 'F', explanation: 'Le gustaría ir ("ich wäre so gern ..."), pero ese día tiene el examen.' },
        { id: 'm2-ht3-6', statement: 'Felix hat Probleme mit der Höhe.', answer: 'R', explanation: '"Ich fühle mich nicht wohl, wenn es so hoch ist".' },
        { id: 'm2-ht3-7', statement: 'Nina und Felix gehen heute Abend zusammen essen.', answer: 'F', explanation: 'Solo lo invitará si aprueba el examen ("wenn ich die Prüfung bestehe").' }
      ]
    },
    t4: {
      title: 'Radiodiskussion: Sollen Geschäfte am Sonntag öffnen?',
      speakers: { a: 'Moderator', b: 'Frau Brandt (Ladenbesitzerin)', c: 'Herr Seidel (Verkäufer)' },
      lines: [
        { speaker: 'A', speakerName: 'Moderator', text: 'Guten Abend und willkommen bei „Pro und Contra“. In vielen Ländern kann man sonntags einkaufen, bei uns bleiben die meisten Läden zu. Frau Brandt, Sie haben ein Modegeschäft in der Innenstadt. Möchten Sie sonntags öffnen?' },
        { speaker: 'B', speakerName: 'Frau Brandt', text: 'Ja, sehr gern. Meine Kunden arbeiten unter der Woche und haben erst am Wochenende Zeit. Wenn mein Laden zu ist, bestellen sie im Internet. Dieses Geld fehlt uns dann.' },
        { speaker: 'C', speakerName: 'Herr Seidel', text: 'Das verstehe ich, aber denken Sie auch an uns Angestellte! Ich arbeite schon jeden Samstag. Der Sonntag ist der einzige Tag, an dem meine ganze Familie zusammen ist.' },
        { speaker: 'B', speakerName: 'Frau Brandt', text: 'Bei mir müsste niemand sonntags arbeiten, der das nicht will. Viele Studierende suchen genau solche Jobs, und am Sonntag gibt es mehr Lohn.' },
        { speaker: 'C', speakerName: 'Herr Seidel', text: 'Freiwillig klingt schön. In der Praxis traut man sich aber nicht, zum Chef Nein zu sagen. Das habe ich bei meiner früheren Firma selbst erlebt.' },
        { speaker: 'A', speakerName: 'Moderator', text: 'In einigen Städten gibt es ja schon vier verkaufsoffene Sonntage im Jahr. Wäre das nicht ein guter Kompromiss?' },
        { speaker: 'B', speakerName: 'Frau Brandt', text: 'Vier sind mir zu wenig. An diesen Tagen ist die Stadt voll, und auch die Cafés und Museen haben etwas davon. Einmal im Monat wäre ideal.' },
        { speaker: 'C', speakerName: 'Herr Seidel', text: 'Mit vier Sonntagen könnte ich leben, mit mehr nicht. Außerdem geben die Leute nicht mehr Geld aus, sie kaufen nur an einem anderen Tag ein.' },
        { speaker: 'A', speakerName: 'Moderator', text: 'Interessant ist auch: In unserer Umfrage waren die Hörer genau geteilter Meinung, fünfzig zu fünfzig. Das Thema bleibt also spannend.' }
      ],
      items: [
        { id: 'm2-ht4-1', statement: 'In anderen Ländern sind Geschäfte sonntags oft geöffnet.', answer: 'a', explanation: 'Lo dice el moderador al presentar el tema.' },
        { id: 'm2-ht4-2', statement: 'Wegen der geschlossenen Läden kaufen Kunden online ein.', answer: 'b', explanation: 'Frau Brandt: "bestellen sie im Internet".' },
        { id: 'm2-ht4-3', statement: 'Der Sonntag ist wichtig für das Familienleben.', answer: 'c', explanation: 'Herr Seidel: es el único día con toda la familia.' },
        { id: 'm2-ht4-4', statement: 'Angestellte können ihrem Chef nur schwer widersprechen.', answer: 'c', explanation: 'Herr Seidel: "traut man sich aber nicht, zum Chef Nein zu sagen".' },
        { id: 'm2-ht4-5', statement: 'Sonntagsarbeit ist für Studierende interessant.', answer: 'b', explanation: 'Frau Brandt: "Viele Studierende suchen genau solche Jobs".' },
        { id: 'm2-ht4-6', statement: 'Auch Cafés und Museen profitieren von offenen Sonntagen.', answer: 'b', explanation: 'Frau Brandt: "haben etwas davon" = se benefician.' },
        { id: 'm2-ht4-7', statement: 'Durch offene Sonntage wird insgesamt nicht mehr verkauft.', answer: 'c', explanation: 'Herr Seidel: solo se compra en otro día.' },
        { id: 'm2-ht4-8', statement: 'Die Hörer sind sich bei diesem Thema nicht einig.', answer: 'a', explanation: 'El moderador cita la encuesta: "fünfzig zu fünfzig".' }
      ]
    }
  },
  schreiben: [
    {
      id: 'm2-sch-1',
      number: 1,
      title: 'Aufgabe 1 · E-Mail personal (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'personal',
      prompt: 'Sie haben am letzten Wochenende einen Ausflug gemacht. Ihre Freundin / Ihr Freund konnte nicht mitkommen, weil sie/er krank war. Schreiben Sie eine E-Mail:',
      bullets: [
        'Beschreiben Sie: Wie war der Ausflug?',
        'Begründen Sie: Was hat Ihnen am besten gefallen und warum?',
        'Machen Sie einen Vorschlag für ein Treffen.'
      ],
      redemittel: [
        'Liebe/r …, wie geht es dir? Ich hoffe, du bist wieder gesund.',
        'Schade, dass du nicht dabei sein konntest!',
        'Am besten hat mir … gefallen, weil …',
        'Zuerst sind wir …, danach haben wir …',
        'Wollen wir uns nächste Woche treffen? Ich könnte am …',
        'Viele Grüße und gute Besserung'
      ]
    },
    {
      id: 'm2-sch-2',
      number: 2,
      title: 'Aufgabe 2 · Opinión en foro (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'opinion',
      prompt: 'Sie haben im Fernsehen eine Sendung zum Thema „Soziale Medien: Fluch oder Segen?“ gesehen. Im Online-Gästebuch der Sendung finden Sie diesen Kommentar: „Ohne soziale Medien hätten wir wieder Zeit für echte Freunde. Ich habe alles gelöscht!“ Schreiben Sie Ihre Meinung dazu:',
      bullets: [
        'Sagen Sie, ob Sie diese Meinung teilen, und begründen Sie das.',
        'Nennen Sie einen Vorteil und einen Nachteil sozialer Medien.',
        'Berichten Sie kurz, wie Sie selbst soziale Medien nutzen.'
      ],
      redemittel: [
        'Ich kann diese Meinung gut verstehen, aber …',
        'Ich bin nicht ganz einverstanden, weil …',
        'Ein großer Vorteil ist, dass man …',
        'Auf der anderen Seite verliert man …',
        'Ich selbst benutze … nur, um … zu …',
        'Man sollte also darauf achten, dass …'
      ]
    },
    {
      id: 'm2-sch-3',
      number: 3,
      title: 'Aufgabe 3 · Mensaje formal corto (~40 palabras)',
      maxPoints: 20,
      targetWords: 40,
      minWordsWarning: 20,
      register: 'formal',
      prompt: 'Ihr Vermieter, Herr Baumann, möchte am Donnerstagvormittag die Heizung in Ihrer Wohnung kontrollieren lassen. Sie arbeiten zu dieser Zeit. Schreiben Sie eine kurze E-Mail:',
      bullets: [
        'Entschuldigen Sie sich höflich und erklären Sie, warum Sie nicht da sind.',
        'Schlagen Sie eine andere Lösung vor.'
      ],
      redemittel: [
        'Sehr geehrter Herr Baumann,',
        'vielen Dank für Ihre Nachricht.',
        'Leider bin ich am Donnerstagvormittag nicht zu Hause, weil …',
        'Könnte der Techniker vielleicht am … kommen?',
        'Meine Nachbarin hat einen Schlüssel und könnte …',
        'Mit freundlichen Grüßen'
      ]
    }
  ],
  sprechen: {
    t1: {
      title: 'Gemeinsam planen: Einen Ausflug mit dem Deutschkurs organisieren',
      situation: 'Ihr Deutschkurs ist bald zu Ende. Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner möchten für die ganze Gruppe einen Tagesausflug organisieren.',
      bullets: [
        'Wohin fahren wir und an welchem Tag?',
        'Wie kommen wir dorthin?',
        'Was machen wir, wenn es regnet?',
        'Was nehmen wir zum Essen mit?'
      ],
      partnerName: 'Miriam',
      openingLine: 'Hallo! Schön, dass wir zusammen den Ausflug für unseren Kurs planen. Hast du schon eine Idee, wohin wir fahren könnten?',
      constraints: [
        'Am Sonntag kann ich nicht, weil ich meine Eltern besuche.',
        'Einige aus dem Kurs haben nicht viel Geld. Der Ausflug sollte höchstens 20 Euro pro Person kosten.',
        'Eine Teilnehmerin kann nicht lange zu Fuß gehen, eine große Wanderung ist also nicht möglich.'
      ]
    },
    t2Topics: [
      {
        id: 'm2-t2-haustiere',
        title: 'Haustiere in der Stadtwohnung',
        introQuestion: 'Soll man in einer kleinen Stadtwohnung ein Tier halten?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta el tema y explica en qué orden vas a hablar.', redemittel: ['Das Thema meiner Präsentation ist „…“.', 'Meine Präsentation hat folgende Teile: …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: 'Cuenta si has tenido animales o si te gustaría tener uno.', redemittel: ['Als Kind hatte ich …', 'Ich hätte gern …, aber …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Es habitual tener animales en los pisos de tu país? ¿Qué normas hay?', redemittel: ['In Spanien haben viele Familien …', 'In der Schweiz muss man oft den Vermieter fragen, ob …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Una ventaja, una desventaja y tu opinión, con ejemplos.', redemittel: ['Dafür spricht, dass …', 'Dagegen spricht, dass …', 'Ich bin davon überzeugt, dass …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Termina la charla, da las gracias e invita a preguntar.', redemittel: ['Damit bin ich am Ende meiner Präsentation.', 'Ich danke Ihnen fürs Zuhören und beantworte gern Ihre Fragen.'] }
        ]
      },
      {
        id: 'm2-t2-kochen',
        title: 'Selbst kochen oder Essen bestellen?',
        introQuestion: 'Ist Kochen heute nur noch ein Hobby?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta la pregunta y los puntos de tu charla.', redemittel: ['Ich möchte heute über die Frage sprechen, ob …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: '¿Cuándo cocinas tú y cuándo pides comida?', redemittel: ['Unter der Woche koche ich …, weil …', 'Wenn ich keine Zeit habe, bestelle ich …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Cómo han cambiado las costumbres de comida en tu país?', redemittel: ['Früher hat man in meinem Land …, heute …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Salud, precio, tiempo y residuos, más tu opinión.', redemittel: ['Wer selbst kocht, weiß, was …', 'Der Nachteil ist, dass man mehr Zeit braucht.'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Resume tu idea en una frase y despídete.', redemittel: ['Zum Schluss möchte ich sagen, dass …', 'Vielen Dank für Ihre Aufmerksamkeit!'] }
        ]
      }
    ],
    t3ReversePresentation: {
      topic: 'Im Urlaub zu Hause bleiben',
      speakerName: 'Daniel',
      text: 'Mein Thema ist Urlaub zu Hause. Letzten Sommer bin ich zum ersten Mal nicht weggefahren, weil ich Geld sparen wollte. Ich habe jeden Tag etwas Neues in meiner Stadt entdeckt: ein kleines Museum, einen See zum Baden und ein tolles Restaurant. In meiner Heimat, in Polen, fahren die meisten Familien im August ans Meer. Ein Vorteil von Ferien zu Hause ist, dass man keinen Reisestress hat. Ein Nachteil ist, dass man schnell an die Arbeit im Haushalt denkt. Ich finde, man sollte es einmal ausprobieren.',
      sampleQuestions: [
        'Hast du auch mal an deine Arbeit gedacht, als du zu Hause Urlaub gemacht hast?',
        'Welchen Ort in deiner Stadt kannst du besonders empfehlen?'
      ]
    }
  }
};
