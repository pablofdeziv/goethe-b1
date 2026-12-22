import type { ExamModel } from '../types';
import { assignExamIds } from '../services/examValidation';
import { ads, clip, line, match, mc, opinion, rf, said } from './examBuilder';

export const EXAM_MODEL_5: ExamModel = assignExamIds({
  id: 'modelltest-5',
  title: 'Modelltest 5 · Familia, Formación y Medios',
  description: 'Quinto simulacro completo en formato Goethe-Zertifikat B1 (Lesen 30, Hören 30, Schreiben 3, Sprechen 3).',
  createdAt: 1735000000004,
  lesen: {
    durationMin: 65,
    t1: {
      title: 'Blogbeitrag: Mit fünfzig noch einmal in die Schule',
      text: `Liebe Leute, ich habe es getan! Seit August sitze ich zweimal pro Woche wieder in einem Klassenzimmer. Mit fünfzig Jahren hole ich mein Abitur nach.

Warum ich das mache? Nein, für meinen Beruf brauche ich es nicht. Ich bin seit fast dreißig Jahren Gärtner und liebe meine Arbeit. Aber es hat mich immer geärgert, dass ich mit sechzehn von der Schule gegangen bin. Damals wollte ich schnell Geld verdienen und ein Motorrad kaufen. Als meine Tochter letztes Jahr ihr Abitur gefeiert hat, habe ich gedacht: Das will ich auch!

Am ersten Abend hatte ich richtig Angst. Ich hatte ein neues Heft gekauft und saß zwanzig Minuten zu früh auf meinem Platz. Meine Sorge war, dass alle anderen meine Kinder sein könnten. In meiner Klasse bin ich aber nicht der Älteste. Neben mir sitzt Hannelore, sie ist achtundsechzig und die Beste in Mathematik.

Für mich ist Mathe leider eine Katastrophe. Bei der ersten Prüfung hatte ich nur drei von zwanzig Aufgaben richtig. In Geschichte dagegen bekomme ich gute Noten, weil ich mein Leben lang viel gelesen habe. Hannelore und ich haben deshalb eine Abmachung: Sie erklärt mir die Zahlen, und ich erkläre ihr die Könige.

Das Schwierigste ist die Müdigkeit. Nach acht Stunden im Garten möchte ich abends eigentlich nur aufs Sofa. Meine Frau fragt mich dann die englischen Wörter ab, und das hilft sehr. Sie kann inzwischen fast alle selbst! Freunde treffe ich im Moment nur selten, aber die meisten haben Verständnis.

Meine Kunden finden die Idee übrigens toll. Eine alte Dame gibt mir jede Woche ein Buch mit, wenn ich ihre Rosen geschnitten habe.

In zwei Jahren ist die Prüfung. Und danach? Vielleicht studiere ich noch Geschichte, vielleicht auch nicht. Einen Plan habe ich noch nicht. Zuerst muss ich verstehen, was x bedeutet.

Euer Rainer`,
      items: [
        rf('F', 'Rainer braucht das Abitur für eine neue Stelle.', '"für meinen Beruf brauche ich es nicht".'),
        rf('R', 'Die Feier seiner Tochter hat ihn auf die Idee gebracht.', 'Al ver a su hija celebrarlo pensó: "Das will ich auch!".'),
        rf('F', 'Rainer ist der älteste Schüler in seiner Klasse.', 'Hannelore tiene 68 años.'),
        rf('F', 'Mathematik fällt ihm leicht.', '"Für mich ist Mathe leider eine Katastrophe".'),
        rf('R', 'Seine Frau unterstützt ihn beim Lernen.', 'Le pregunta las palabras de inglés.'),
        rf('F', 'Rainer will nach der Prüfung sicher studieren.', '"vielleicht auch nicht. Einen Plan habe ich noch nicht".')
      ]
    },
    t2: {
      article1: {
        title: 'Artikel 1: Großeltern zum Ausleihen',
        text: `Viele Familien leben heute weit weg von den Großeltern. In Winterthur hilft seit drei Jahren das Projekt „Leihgrosi“: Ältere Menschen verbringen jede Woche einen Nachmittag mit Kindern, deren eigene Großeltern nicht in der Nähe wohnen. Sie gehen zusammen auf den Spielplatz, backen einen Kuchen oder lesen Geschichten vor. Geld bekommen sie dafür nicht, nur die Fahrkarten werden bezahlt.

Bevor es losgeht, lernen sich beide Seiten bei drei Treffen kennen. „Es muss menschlich passen, sonst hat es keinen Sinn“, sagt Projektleiterin Doris Hug. Danach entscheiden Familie und Leihgroßeltern gemeinsam, ob sie weitermachen. In den meisten Fällen klappt es, und manche feiern inzwischen sogar Weihnachten zusammen.

Zurzeit gibt es 40 solche „Leihgroßeltern“, aber über 100 Familien stehen auf der Warteliste. Besonders Männer fehlen. Viele glauben offenbar, dass sie mit kleinen Kindern nichts anfangen können. Doris Hug besucht deshalb regelmäßig Vereine und erzählt dort von dem Projekt.

Dabei profitieren auch die Älteren. Der 71-jährige Kurt Frei erzählt, dass er nach dem Tod seiner Frau oft allein war. Eine Nachbarin zeigte ihm dann einen Zeitungsartikel über das Projekt. Heute holt er jeden Dienstag die sechsjährige Lina von der Schule ab. „Jetzt habe ich wieder einen festen Termin, auf den ich mich freue“, sagt er. „Und ich weiß endlich, wie man einen Drachen baut.“`,
        items: [
          mc('b', 'Was bekommen die älteren Menschen für ihre Hilfe?', ['Einen kleinen Lohn.', 'Nur die Fahrtkosten.', 'Kostenloses Essen.'], '"nur die Fahrkarten werden bezahlt".'),
          mc('c', 'Welches Problem hat das Projekt?', ['Die Familien wohnen zu weit weg.', 'Es fehlt Geld für die Treffen.', 'Es gibt nicht genug ältere Menschen, die mitmachen.'], '40 abuelos y más de 100 familias esperando.'),
          mc('a', 'Warum macht Kurt Frei mit?', ['Weil er sich einsam gefühlt hat.', 'Weil er früher Lehrer war.', 'Weil seine Enkel weit weg wohnen.'], 'Tras la muerte de su mujer estaba "oft allein".')
        ]
      },
      article2: {
        title: 'Artikel 2: Eine Woche ohne Bildschirm',
        text: `Sieben Tage ohne Handy, Computer und Fernsehen: Das hat eine Klasse an einem Gymnasium in Lübeck ausprobiert. Die Idee kam nicht von den Lehrern, sondern von den Jugendlichen selbst. „Wir wollten wissen, ob wir das überhaupt schaffen“, sagt die 15-jährige Nele. Am Montagmorgen legten alle ihre Geräte in eine Kiste, die der Hausmeister in seinem Büro einschloss. Nur für Notfälle gab es im Sekretariat ein Telefon.

Von 26 Schülerinnen und Schülern haben 19 bis zum Ende durchgehalten. Schwer war für viele weniger die Langeweile als das Gefühl, etwas zu verpassen. Einige kamen zu spät zu Verabredungen, weil sie keine Nachricht schicken konnten. Ein Junge musste zum ersten Mal in seinem Leben einen Stadtplan aus Papier lesen. Andere entdeckten alte Hobbys wieder oder schliefen besser.

Ihre Erfahrungen haben die Jugendlichen in einem Tagebuch notiert, das jetzt in der Schulbibliothek liegt. Auch ein paar Lehrer haben mitgemacht. Zwei von ihnen gaben allerdings schon am zweiten Tag auf, und darüber lacht die Klasse bis heute.

Und was ist geblieben? Die meisten benutzen ihr Handy wieder wie früher. Neles Familie hat aber eine neue Regel eingeführt: Beim Essen liegen alle Handys in einer Schublade, auch die der Eltern. „Am Anfang war es ganz still am Tisch“, erzählt Nele. „Jetzt reden wir wieder miteinander, und manchmal streiten wir auch.“`,
        items: [
          mc('a', 'Wer hatte die Idee zu dem Experiment?', ['Die Schülerinnen und Schüler.', 'Eine Lehrerin.', 'Die Eltern.'], '"nicht von den Lehrern, sondern von den Jugendlichen selbst".'),
          mc('b', 'Was war für viele am schwierigsten?', ['Dass ihnen langweilig war.', 'Dass sie glaubten, etwas nicht mitzubekommen.', 'Dass sie schlecht schliefen.'], '"das Gefühl, etwas zu verpassen".'),
          mc('c', 'Was hat sich bei Nele zu Hause geändert?', ['Sie hat kein Handy mehr.', 'Nur die Kinder müssen ihr Handy abgeben.', 'Am Tisch benutzt niemand mehr das Handy.'], 'En las comidas, todos los móviles van a un cajón, también los de los padres.')
        ]
      }
    },
    t3: {
      ads: ads([
        ['Nachhilfe Plus', 'Mathe, Physik, Chemie für Klasse 5 bis 12. Einzelunterricht bei Ihnen zu Hause, erste Stunde gratis.'],
        ['Babysitter-Zentrale', 'Geprüfte Babysitter für Abende und Wochenenden, auch kurzfristig. Wir finden in zwei Stunden jemanden für Sie.'],
        ['Kita Regenbogen', 'Neue Gruppe ab Januar! Plätze für Kinder von 1 bis 3 Jahren, Montag bis Freitag 7 bis 17 Uhr. Anmeldung bis 30. November.'],
        ['Tanzschule Takt', 'Walzer, Salsa, Tango für Paare. Neuer Anfängerkurs ab 5. Februar, dienstags 19.30 Uhr. Bitte zu zweit anmelden.'],
        ['Salsa für alle', 'Offener Tanzabend jeden Freitag im Café Havanna. Kein Partner nötig, kurze Einführung um 20 Uhr. Eintritt 6 €.'],
        ['Abendschule Mitte', 'Holen Sie Ihren Schulabschluss nach! Unterricht abends, für Berufstätige. Infoabend am 12. Januar.'],
        ['Fotostudio Augenblick', 'Bewerbungsfotos, Familienbilder, Passfotos zum Mitnehmen. Ohne Termin, auch samstags.'],
        ['Schreibbüro Klartext', 'Wir verbessern Ihre Bewerbung und Ihren Lebenslauf und üben mit Ihnen das Vorstellungsgespräch. Auch online.'],
        ['Hochzeitssaal Rosenhof', 'Feiern mit bis zu 150 Gästen, eigene Küche, Übernachtung im Haus möglich. Besichtigung sonntags.'],
        ['DJ Marlon', 'Musik für Hochzeiten, Geburtstage und Firmenfeste. Eigene Anlage, Wünsche der Gäste willkommen. Noch freie Termine im Mai.']
      ]),
      items: [
        match('e', 'Teresa möchte tanzen lernen, hat aber keinen Partner.', 'e no exige pareja; en d hay que apuntarse a dúo.'),
        match('h', 'Herr Aydin hat bald ein Vorstellungsgespräch und möchte sich darauf vorbereiten.', 'h ensaya la entrevista contigo.'),
        match('b', 'Familie Kern möchte heute Abend spontan ins Theater. Die Kinder sind vier und sechs.', 'b encuentra canguro en dos horas; c es una guardería de día.'),
        match('a', 'Der 14-jährige Noah hat Probleme in Mathematik.', 'a da clases particulares para los cursos 5 a 12.'),
        match('j', 'Ein Paar hat schon einen Raum für die Hochzeit und braucht noch Musik.', 'j es un DJ; i ofrece la sala, que ya tienen.'),
        match('0', 'Frau Hartmann sucht für nachmittags jemanden, der ihrer 80-jährigen Mutter hilft.', 'Ningún anuncio ofrece ayuda a personas mayores.'),
        match('f', 'Murat arbeitet tagsüber und möchte seinen Schulabschluss machen.', 'f da clase por la tarde-noche a quien trabaja.')
      ]
    },
    t4: {
      question: 'Sollten Kinder schon in der Grundschule ein eigenes Handy haben?',
      items: [
        opinion('Nein', 'Birgit', '45, Erfurt', 'Mein Sohn war der Einzige in der dritten Klasse ohne Handy, und das war nicht immer leicht. Trotzdem war es richtig. Kinder in diesem Alter sollen draußen spielen und nicht auf einen Bildschirm schauen.', '"Trotzdem war es richtig".'),
        opinion('Ja', 'Nadine', '33, Essen', 'Ich arbeite bis vier und meine Tochter kommt um eins nach Hause. Sie schickt mir eine kurze Nachricht, wenn sie da ist. Ohne diese Möglichkeit wäre ich den ganzen Nachmittag nervös.', 'Le da tranquilidad.'),
        opinion('Nein', 'Prof. Lehmann', '58, Heidelberg', 'In meiner Praxis sehe ich immer mehr Kinder, die schlecht schlafen und sich nicht konzentrieren können. Fast alle haben ein Gerät im Zimmer. Eltern sollten damit warten, so lange es geht.', 'Recomienda esperar todo lo posible.'),
        opinion('Ja', 'Cem', '29, Wien', 'Ich bin Lehrer. Natürlich braucht es klare Regeln. Aber wer mit neun unter Anleitung lernt, wie das Internet funktioniert, macht mit dreizehn weniger Fehler.', 'A favor, con normas y supervisión.'),
        opinion('Ja', 'Ursula', '67, St. Gallen', 'Meine Enkelin wohnt in Portugal. Seit sie ein Handy hat, ruft sie mich jeden Sonntag selbst an. Manche finden sie dafür zu jung, ich finde es wunderbar.', 'Le parece maravilloso para seguir en contacto.'),
        opinion('Nein', 'Patrick', '40, Münster', 'Viele Eltern sagen, das Kind müsse erreichbar sein. Aber wofür gibt es das Sekretariat? Dort kann man in der Schule immer anrufen. Ein Handy ist in diesem Alter nur ein teures Spielzeug.', '"nur ein teures Spielzeug".'),
        opinion('Nein', 'Lara', '16, Zug', 'Ich habe mein erstes Handy mit acht bekommen und war oft stundenlang im Internet. Heute denke ich, dass das zu früh war. Meinem kleinen Bruder würde ich noch keins geben.', '"dass das zu früh war".')
      ]
    },
    t5: {
      title: 'Teilnahmebedingungen – Sprachschule Lingua',
      text: `1. Anmeldung: Sie können sich online oder persönlich im Sekretariat anmelden. Ihr Platz ist erst sicher, wenn wir die Kursgebühr erhalten haben. Neue Teilnehmer machen vor der Anmeldung einen kostenlosen Einstufungstest.
2. Abmeldung: Bis zwei Wochen vor Kursbeginn können Sie sich ohne Kosten abmelden. Danach berechnen wir 50 Prozent der Gebühr. Nach Beginn des Kurses ist keine Rückzahlung mehr möglich, auch nicht bei Krankheit.
3. Gruppengröße: Unsere Kurse finden mit mindestens sechs und höchstens zwölf Personen statt. Melden sich weniger Personen an, können wir den Kurs absagen. In diesem Fall bekommen Sie den ganzen Betrag zurück.
4. Teilnahme: Wer mindestens 80 Prozent des Unterrichts besucht hat, erhält am Ende eine Teilnahmebestätigung. Die Prüfung am Kursende ist freiwillig und kostet extra. Kursbücher sind nicht im Preis enthalten, können aber im Sekretariat gekauft werden.`,
      items: [
        mc('c', 'Wann hat man sicher einen Platz im Kurs?', ['Nach dem Einstufungstest.', 'Nach der Online-Anmeldung.', 'Nach der Bezahlung.'], '"erst sicher, wenn wir die Kursgebühr erhalten haben".'),
        mc('b', 'Sie melden sich eine Woche vor Kursbeginn ab. Was passiert?', ['Sie bezahlen nichts.', 'Sie bezahlen die Hälfte.', 'Sie bezahlen alles.'], 'Con menos de dos semanas cobran el 50 %.'),
        mc('a', 'Was passiert, wenn sich nur vier Personen anmelden?', ['Der Kurs findet vielleicht nicht statt.', 'Der Kurs wird teurer.', 'Der Kurs wird kürzer.'], 'Con menos de seis pueden cancelarlo.'),
        mc('b', 'Was gilt für die Prüfung am Ende?', ['Alle müssen sie machen.', 'Man muss dafür zusätzlich bezahlen.', 'Man braucht sie für die Teilnahmebestätigung.'], '"freiwillig und kostet extra".')
      ]
    }
  },
  hoeren: {
    durationMin: 40,
    t1: [
      clip(
        'Ansage 1: Nachricht vom Kindergarten',
        line('B', 'Frau Winter', 'Guten Tag, Herr Romero, hier ist Frau Winter vom Kindergarten Sonnenblume. Ihr Sohn Leo hat seit einer Stunde Bauchschmerzen. Fieber hat er nicht, aber er möchte nichts essen. Könnten Sie ihn bitte schon um zwölf statt um drei abholen? Seine Jacke und seinen Rucksack legen wir schon bereit.'),
        rf('F', 'Leo hat Fieber.', '"Fieber hat er nicht".'),
        mc('a', 'Was soll Herr Romero tun?', ['Seinen Sohn früher abholen.', 'Medikamente bringen.', 'Den Arzt anrufen.'], '"schon um zwölf statt um drei".')
      ),
      clip(
        'Ansage 2: Durchsage im Museum',
        line('A', 'Sprecher', 'Sehr geehrte Besucherinnen und Besucher, in zehn Minuten beginnt im ersten Stock die Führung durch die Ausstellung „Kindheit früher“. Sie dauert eine Stunde und ist im Eintrittspreis enthalten. Bitte lassen Sie große Taschen an der Garderobe. Unser Café im Erdgeschoss hat heute bis zwanzig Uhr geöffnet.'),
        rf('F', 'Für die Führung muss man extra bezahlen.', '"im Eintrittspreis enthalten".'),
        mc('c', 'Wo treffen sich die Teilnehmer?', ['An der Garderobe.', 'Im Erdgeschoss.', 'Im ersten Stock.'], '"beginnt im ersten Stock die Führung".')
      ),
      clip(
        'Ansage 3: Nachricht einer Kollegin',
        line('B', 'Sandra', 'Hallo Thomas, hier ist Sandra. Es geht um die Präsentation am Donnerstag. Der Chef möchte sie jetzt schon morgen Nachmittag sehen. Mein Teil ist fertig, nur deine Zahlen fehlen noch. Kannst du sie mir heute bis sechs schicken? Dann baue ich heute Abend alles zusammen. Danke dir!'),
        rf('R', 'Der Termin für die Präsentation ist früher als geplant.', 'De jueves a mañana por la tarde.'),
        mc('b', 'Was braucht Sandra von Thomas?', ['Einen neuen Termin.', 'Informationen für die Präsentation.', 'Hilfe mit dem Computer.'], '"nur deine Zahlen fehlen noch".')
      ),
      clip(
        'Ansage 4: Veranstaltungstipp im Radio',
        line('A', 'Sprecher', 'Und hier unser Tipp für Familien: Am Sonntag findet im Stadtpark das große Lesefest statt. Bekannte Autorinnen lesen aus ihren Kinderbüchern vor. Bei Regen ziehen wir in die Stadtbibliothek um. Der Eintritt ist frei, aber für das Basteln am Nachmittag müssen Sie Ihre Kinder vorher im Internet anmelden.'),
        rf('F', 'Bei schlechtem Wetter fällt das Fest aus.', 'Se traslada a la biblioteca.'),
        mc('b', 'Wofür muss man sich anmelden?', ['Für das ganze Fest.', 'Für das Basteln.', 'Für die Lesungen.'], '"für das Basteln ... vorher im Internet anmelden".')
      ),
      clip(
        'Ansage 5: Nachricht der Sprachschule',
        line('B', 'Frau Keller', 'Guten Tag, Frau Silva, hier ist Keller von der Sprachschule Lingua. Ihr Prüfungsergebnis ist da, herzlichen Glückwunsch, Sie haben bestanden! Das Zertifikat können Sie ab Montag im Sekretariat abholen. Wir schicken es Ihnen auch gern nach Hause, das kostet fünf Euro. Wir sind täglich von neun bis dreizehn Uhr da.'),
        rf('R', 'Frau Silva hat die Prüfung geschafft.', '"Sie haben bestanden".'),
        mc('a', 'Was kostet fünf Euro?', ['Der Versand des Zertifikats.', 'Die Prüfung.', 'Eine Kopie des Zertifikats.'], 'Enviarlo a casa cuesta cinco euros.')
      )
    ],
    t2: {
      title: 'Elternabend in der Schule (Monolog)',
      lines: [
        line('Narrator', 'Frau Haas', 'Guten Abend, liebe Eltern! Schön, dass so viele gekommen sind. Ich bin Katrin Haas, die neue Klassenlehrerin der 4b. Vorher war ich zehn Jahre an einer kleinen Schule auf dem Land. Ich unterrichte Deutsch und Musik. Sport übernimmt weiterhin Herr Pfister, den kennen Sie ja schon vom letzten Jahr.'),
        line('Narrator', 'Frau Haas', 'Zuerst zur Klassenfahrt: Wir fahren im Mai für fünf Tage auf einen Reiterhof. Die Kinder schlafen dort in Vierbettzimmern und dürfen jeden Tag reiten. Zwei erfahrene Betreuerinnen sind die ganze Zeit dabei. Am Mittwochabend machen wir ein großes Feuer und grillen zusammen. Wer Angst vor Pferden hat, kann stattdessen im Garten oder in der Küche helfen. Die Reise kostet hundertachtzig Euro. Wenn das für Sie schwierig ist, sprechen Sie mich bitte an. Unser Förderverein kann einen Teil übernehmen, und niemand erfährt davon.'),
        line('Narrator', 'Frau Haas', 'Zu den Hausaufgaben: Mehr als vierzig Minuten am Tag sollten sie nicht dauern. Wenn Ihr Kind länger braucht, dann machen Sie bitte Schluss und schreiben mir einen kurzen Satz ins Heft. Helfen Sie nicht zu viel, sonst weiß ich nicht, was die Kinder noch nicht verstanden haben. Am Wochenende gebe ich gar keine Hausaufgaben. Da sollen die Kinder spielen und sich ausruhen.'),
        line('Narrator', 'Frau Haas', 'Eine Sache macht mir ein bisschen Sorgen: Viele Kinder kommen morgens müde in die Schule. Bitte achten Sie darauf, dass sie genug schlafen, und lassen Sie Handys nachts nicht im Kinderzimmer. In der Schule bleiben die Geräte wie bisher ausgeschaltet in der Tasche.'),
        line('Narrator', 'Frau Haas', 'Viele von Ihnen haben nach dem Mittagessen gefragt. Bis jetzt wird das Essen ja geliefert, und oft ist es schon kalt, wenn es ankommt. Ab dem nächsten Halbjahr gibt es eine neue Küche. Dann wird direkt in der Schule gekocht, und die Kinder können jeden Tag zwischen zwei Gerichten wählen. Eines davon ist immer ohne Fleisch. Der Preis bleibt gleich.'),
        line('Narrator', 'Frau Haas', 'Wenn Sie mit mir sprechen möchten, bin ich jeden Dienstag von vierzehn bis fünfzehn Uhr im Lehrerzimmer. Schreiben Sie mir vorher am besten eine kurze E-Mail. In dringenden Fällen können Sie auch im Sekretariat anrufen. Wenn Ihr Kind krank ist, melden Sie es bitte vor acht Uhr ab, damit wir uns keine Sorgen machen.'),
        line('Narrator', 'Frau Haas', 'Zum Schluss suche ich noch zwei Personen für das Sommerfest. Sie müssen nichts backen, es geht nur um den Aufbau am Freitagnachmittag. Das Aufräumen am Samstag übernimmt die 3a. Tragen Sie sich einfach in die Liste an der Tür ein. Haben Sie noch Fragen? Sonst wünsche ich Ihnen einen schönen Abend. Vielen Dank!')
      ],
      items: [
        mc('b', 'Was unterrichtet Frau Haas?', ['Deutsch und Sport.', 'Deutsch und Musik.', 'Musik und Sport.'], 'Deporte lo sigue dando Herr Pfister.'),
        mc('a', 'Was können Eltern tun, wenn die Klassenfahrt zu teuer ist?', ['Mit der Lehrerin sprechen.', 'Später bezahlen.', 'Ihr Kind zu Hause lassen.'], '"sprechen Sie mich bitte an".'),
        mc('c', 'Was sollen die Eltern machen, wenn die Hausaufgaben zu lange dauern?', ['Dem Kind mehr helfen.', 'Am Wochenende weitermachen.', 'Aufhören und die Lehrerin informieren.'], '"machen Sie bitte Schluss und schreiben mir einen kurzen Satz".'),
        mc('b', 'Was ändert sich beim Mittagessen?', ['Es wird billiger.', 'Es wird in der Schule zubereitet.', 'Die Kinder bringen es selbst mit.'], '"direkt in der Schule gekocht".'),
        mc('c', 'Wofür sucht Frau Haas Hilfe?', ['Zum Kuchenbacken.', 'Zum Aufräumen am Samstag.', 'Zum Aufbauen am Freitag.'], '"nur um den Aufbau am Freitagnachmittag".')
      ]
    },
    t3: {
      title: 'Gespräch beim Abendessen (Multi-Voz: Marco & Julia)',
      lines: [
        line('B', 'Julia', 'Marco, ich muss dir etwas erzählen. Meine Chefin hat mir heute eine Stelle in Wien angeboten!'),
        line('A', 'Marco', 'In Wien? Das ist ja toll! Oder freust du dich nicht?'),
        line('B', 'Julia', 'Doch, schon. Ich hätte ein eigenes Team und würde mehr verdienen. Aber ich müsste schon im Januar anfangen.'),
        line('A', 'Marco', 'So bald? Und wie lange kannst du es dir überlegen?'),
        line('B', 'Julia', 'Bis Ende nächster Woche. Was mir Sorgen macht, ist meine Mutter. Seit ihrer Operation kaufe ich zweimal pro Woche für sie ein.'),
        line('A', 'Marco', 'Dein Bruder wohnt doch auch hier. Hast du schon mit ihm gesprochen?'),
        line('B', 'Julia', 'Noch nicht. Er hat drei kleine Kinder und wenig Zeit. Aber du hast recht, ich rufe ihn morgen an.'),
        line('A', 'Marco', 'Also, ich an deiner Stelle würde hinfahren und mir die Stadt ansehen, bevor du dich entscheidest.'),
        line('B', 'Julia', 'Das habe ich auch gedacht. Hättest du Lust, am Wochenende mitzukommen? Die Firma bezahlt mir das Hotel.'),
        line('A', 'Marco', 'Sehr gern! Ich war erst einmal dort, mit der Schule, und erinnere mich nur noch an den Kuchen.')
      ],
      items: [
        rf('R', 'Julia könnte in Wien ein Team leiten.', '"Ich hätte ein eigenes Team".'),
        rf('F', 'Julia hat schon Ja gesagt.', 'Tiene hasta el final de la semana que viene para pensarlo.'),
        rf('R', 'Julia hilft ihrer Mutter regelmäßig.', 'Le hace la compra dos veces por semana.'),
        rf('F', 'Julias Bruder kümmert sich um die Mutter.', 'Tiene tres hijos y poco tiempo; aún no han hablado.'),
        rf('R', 'Marco rät Julia, Wien zuerst zu besuchen.', '"würde hinfahren und mir die Stadt ansehen".'),
        rf('F', 'Julia muss das Hotel selbst bezahlen.', '"Die Firma bezahlt mir das Hotel".'),
        rf('F', 'Marco kennt Wien sehr gut.', 'Solo estuvo una vez, con el colegio.')
      ]
    },
    t4: {
      title: 'Radiodiskussion: Brauchen wir noch gedruckte Bücher?',
      speakers: { a: 'Moderatorin', b: 'Herr Fuchs (Buchhändler)', c: 'Frau Demir (Studentin)' },
      lines: [
        line('A', 'Moderatorin', 'Willkommen zu unserer Sendung! Jeder Dritte liest heute elektronische Bücher. Hat das Buch aus Papier noch eine Zukunft? Ich begrüße den Buchhändler Herrn Fuchs und die Studentin Aylin Demir. Frau Demir, wann haben Sie zuletzt ein Buch aus Papier gekauft?'),
        line('C', 'Frau Demir', 'Das ist lange her. Für mein Studium brauche ich zwanzig Bücher pro Semester. Die habe ich alle auf einem Gerät, das weniger wiegt als eine Tafel Schokolade.'),
        line('B', 'Herr Fuchs', 'Praktisch ist das, keine Frage. Aber wer auf Papier liest, erinnert sich später besser an den Inhalt. Das merke ich auch bei mir selbst.'),
        line('C', 'Frau Demir', 'Bei mir ist es umgekehrt. Ich kann Sätze markieren und in einer Sekunde wiederfinden. So lerne ich viel schneller.'),
        line('B', 'Herr Fuchs', 'Vergessen Sie aber nicht die Kinder. Meine Enkel wollen ein Buch anfassen und die Seiten selbst umblättern. Das kann kein Bildschirm ersetzen.'),
        line('A', 'Moderatorin', 'Eine Zahl dazu: Kinderbücher werden heute tatsächlich noch zu über neunzig Prozent gedruckt verkauft.'),
        line('C', 'Frau Demir', 'Für kleine Kinder verstehe ich das. Und ich gebe zu: Zum Geburtstag schenke ich auch lieber ein richtiges Buch als eine Datei.'),
        line('B', 'Herr Fuchs', 'Sehen Sie! Wir organisieren in unserem Laden inzwischen auch Leseabende. Die Leute kommen nicht nur zum Kaufen, sondern um andere zu treffen.'),
        line('A', 'Moderatorin', 'Vielleicht brauchen wir also einfach beides. Schreiben Sie uns, liebe Hörer, wie Sie am liebsten lesen!')
      ],
      items: [
        said('a', 'Ein Teil der Menschen liest digitale Bücher.', 'La moderadora: "Jeder Dritte".'),
        said('c', 'Elektronische Bücher sind leicht zu transportieren.', 'Frau Demir: el aparato pesa menos que una tableta de chocolate.'),
        said('b', 'Was man auf Papier liest, vergisst man nicht so schnell.', 'Herr Fuchs: "erinnert sich später besser an den Inhalt".'),
        said('c', 'Mit digitalen Texten kann man schneller lernen.', 'Frau Demir marca y encuentra las frases al momento.'),
        said('b', 'Kinder möchten Bücher in der Hand halten.', 'Herr Fuchs habla de sus nietos.'),
        said('a', 'Bücher für Kinder werden fast nur auf Papier verkauft.', 'La moderadora da la cifra: más del 90 %.'),
        said('c', 'Ein gedrucktes Buch ist das bessere Geschenk.', 'Frau Demir: "schenke ich auch lieber ein richtiges Buch".'),
        said('b', 'Eine Buchhandlung ist auch ein Treffpunkt.', 'Herr Fuchs: la gente va "um andere zu treffen".')
      ]
    }
  },
  schreiben: [
    {
      id: '',
      number: 1,
      title: 'Aufgabe 1 · E-Mail personal (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'personal',
      prompt: 'Sie haben vor einem Monat einen neuen Kurs angefangen (Sprache, Sport, Musik …). Schreiben Sie einer Freundin / einem Freund davon:',
      bullets: [
        'Beschreiben Sie: Was machen Sie in dem Kurs?',
        'Begründen Sie: Warum haben Sie diesen Kurs gewählt?',
        'Fragen Sie Ihre Freundin / Ihren Freund, ob sie/er einmal mitkommen möchte.'
      ],
      redemittel: [
        'Hallo …, wie geht es dir? Bei mir gibt es etwas Neues!',
        'Seit einem Monat mache ich einen …kurs.',
        'Ich habe mich dafür entschieden, weil …',
        'In jeder Stunde … wir …',
        'Hättest du nicht Lust, einmal mitzukommen?',
        'Schreib mir bald! Liebe Grüße'
      ]
    },
    {
      id: '',
      number: 2,
      title: 'Aufgabe 2 · Opinión en foro (~80 palabras)',
      maxPoints: 40,
      targetWords: 80,
      minWordsWarning: 40,
      register: 'opinion',
      prompt: 'Sie haben im Fernsehen eine Diskussion zum Thema „Sollen junge Leute lange bei den Eltern wohnen?“ gesehen. Im Online-Gästebuch lesen Sie: „Wer mit 25 noch zu Hause wohnt, wird nie selbstständig.“ Schreiben Sie Ihre Meinung dazu:',
      bullets: [
        'Sagen Sie, ob Sie zustimmen, und begründen Sie es.',
        'Vergleichen Sie mit der Situation in Ihrem Heimatland.',
        'Erzählen Sie von Ihrer eigenen Erfahrung.'
      ],
      redemittel: [
        'Ich finde diese Aussage zu streng, denn …',
        'In Spanien ziehen junge Leute meistens erst mit … aus.',
        'Das liegt daran, dass die Mieten …',
        'Als ich ausgezogen bin, …',
        'Wichtiger als das Alter ist, dass …'
      ]
    },
    {
      id: '',
      number: 3,
      title: 'Aufgabe 3 · Mensaje formal corto (~40 palabras)',
      maxPoints: 20,
      targetWords: 40,
      minWordsWarning: 20,
      register: 'formal',
      prompt: 'Ihre Deutschlehrerin, Frau Brandl, hat Sie zu einem Gespräch über die Prüfung eingeladen. Sie können zu dem Termin nicht kommen. Schreiben Sie eine kurze E-Mail:',
      bullets: ['Bedanken Sie sich und erklären Sie, warum Sie nicht kommen können.', 'Schlagen Sie einen anderen Termin vor.'],
      redemittel: [
        'Sehr geehrte Frau Brandl,',
        'vielen Dank für Ihre Einladung zum Gespräch.',
        'Leider kann ich am … nicht kommen, da ich …',
        'Hätten Sie vielleicht am … nach dem Unterricht Zeit?',
        'Ich freue mich auf Ihre Antwort.',
        'Mit freundlichen Grüßen'
      ]
    }
  ],
  sprechen: {
    t1: {
      title: 'Gemeinsam planen: Ein Geschenk für die Kursleiterin',
      situation: 'Ihre Deutschlehrerin geht in Rente. Der Kurs möchte ihr zum Abschied etwas schenken und eine kleine Feier machen. Planen Sie das zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner.',
      bullets: ['Was schenken wir ihr?', 'Wie viel soll jeder bezahlen?', 'Wann und wo feiern wir?', 'Wer hält eine kurze Rede?'],
      partnerName: 'David',
      openingLine: 'Hallo! Weißt du schon, dass Frau Engel in zwei Wochen in Rente geht? Wir sollten uns etwas Schönes überlegen. Was meinst du?',
      constraints: [
        'Im Kursraum darf man nur bis 20 Uhr bleiben.',
        'Einige können höchstens fünf Euro bezahlen.',
        'Ich spreche nicht gern vor vielen Leuten.'
      ]
    },
    t2Topics: [
      {
        id: '',
        title: 'Fernsehen oder Streaming?',
        introQuestion: 'Schaut in ein paar Jahren noch jemand normales Fernsehen?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta el tema y tus puntos.', redemittel: ['Ich möchte Ihnen heute etwas über … erzählen.', 'Am Ende sage ich Ihnen meine Meinung.'] },
          { title: 'Folie 2 · Experiencia personal', prompt: '¿Qué ves, cuándo y cómo?', redemittel: ['Ich schaue am liebsten …', 'Früher saß die ganze Familie …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Cómo ha cambiado en tu país?', redemittel: ['Bei uns schauen vor allem ältere Menschen …', 'Die meisten jungen Leute …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Libertad, precio, tiempo perdido y tu opinión.', redemittel: ['Man kann selbst bestimmen, wann …', 'Das Problem ist, dass man oft nicht aufhören kann.'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Cierra e invita a preguntar.', redemittel: ['So viel zu meinem Thema.', 'Gibt es noch Fragen?'] }
        ]
      },
      {
        id: '',
        title: 'Eine Fremdsprache lernen: im Kurs oder allein?',
        introQuestion: 'Wie lernt man am besten eine neue Sprache?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta la pregunta y el orden.', redemittel: ['Heute geht es um die Frage, wie …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: 'Cuenta cómo has aprendido alemán e inglés.', redemittel: ['Ich lerne Deutsch seit …', 'Am meisten hat mir … geholfen.'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Cómo se aprenden idiomas en tu país?', redemittel: ['In der Schule lernen Kinder …', 'Viele besuchen außerdem …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Compara curso, app y vivir en el país.', redemittel: ['Im Kurs kann man …, mit einer App dagegen …', 'Am wichtigsten finde ich, dass man regelmäßig …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Da un consejo final y despídete.', redemittel: ['Mein Tipp zum Schluss: …', 'Ich bedanke mich für Ihre Aufmerksamkeit.'] }
        ]
      }
    ],
    t3ReversePresentation: {
      topic: 'Ein Musikinstrument lernen',
      speakerName: 'Eva',
      text: 'Ich spreche über das Thema Musikinstrumente. Ich habe mit vierzig angefangen, Klavier zu spielen. Am Anfang war das schwer, aber heute spiele ich fast jeden Abend, um mich zu entspannen. In Ungarn, wo ich herkomme, lernen viele Kinder in der Schule ein Instrument, und das kostet die Eltern nur wenig. Ein Vorteil ist, dass Musik glücklich macht und gut für das Gedächtnis ist. Ein Nachteil ist, dass man viel Geduld braucht und die Nachbarn sich vielleicht beschweren. Ich denke, es ist nie zu spät, damit anzufangen.',
      sampleQuestions: ['Haben sich deine Nachbarn schon einmal beschwert?', 'Hattest du einen Lehrer oder hast du allein gelernt?']
    }
  }
});
