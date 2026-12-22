import type { ExamModel } from '../types';
import { assignExamIds } from '../services/examValidation';
import { ads, clip, line, match, mc, opinion, rf, said } from './examBuilder';

export const EXAM_MODEL_4: ExamModel = assignExamIds({
  id: 'modelltest-4',
  title: 'Modelltest 4 · Viajes, Medio ambiente y Consumo',
  description: 'Cuarto simulacro completo en formato Goethe-Zertifikat B1 (Lesen 30, Hören 30, Schreiben 3, Sprechen 3).',
  createdAt: 1735000000003,
  lesen: {
    durationMin: 65,
    t1: {
      title: 'Blogbeitrag: Mit dem Nachtzug nach Rom',
      text: `Liebe Reisefreunde! Dieses Jahr haben mein Mann und ich beschlossen, nicht mehr zu fliegen. Trotzdem wollten wir unbedingt nach Italien. Also haben wir den Nachtzug von München nach Rom gebucht, und zwar ein Abteil mit zwei Betten. Unsere Kinder haben uns für verrückt erklärt. „Mit dem Flugzeug seid ihr in neunzig Minuten da!“, haben sie gesagt.

Um kurz nach acht ging es los. Der Zug war ziemlich voll, aber sehr sauber. Das Abteil war kleiner als auf den Fotos im Internet, und für unsere beiden Koffer gab es kaum Platz. Zum Glück hatten wir belegte Brote dabei, denn einen Speisewagen gab es nicht. Wir haben am Fenster gegessen und zugesehen, wie es draußen langsam dunkel wurde.

Geschlafen habe ich am Anfang schlecht, weil der Zug oft gebremst hat. Einmal standen wir fast eine Stunde an einem kleinen Bahnhof, und niemand wusste, warum. Mein Mann dagegen hat überhaupt nichts gehört und bis zum Frühstück durchgeschlafen.

Am Morgen brachte uns ein freundlicher Mitarbeiter Kaffee und Brötchen ans Bett. Draußen sah man schon das Meer! Mit nur zwanzig Minuten Verspätung kamen wir mitten in der Stadt an und konnten sofort losgehen. Unser Hotel war nur fünf Minuten vom Bahnhof entfernt.

War die Reise teuer? Ja, wir haben etwas mehr bezahlt als für einen Flug. Dafür haben wir eine Hotelnacht gespart, und der Bus zum Flughafen kostet ja auch Geld. Für uns ist die Rechnung also in Ordnung.

Auf dem Rückweg sind wir tagsüber gefahren, um die Alpen zu sehen. Wir mussten zweimal umsteigen und waren den ganzen Tag unterwegs, aber der Blick aus dem Fenster war fast noch schöner als Rom selbst. Neben uns saß eine Familie aus Bologna, mit der wir Karten gespielt haben.

Nächstes Jahr wollen wir nach Schweden. Hat jemand von euch Tipps?

Eure Bettina`,
      items: [
        rf('F', 'Bettina und ihr Mann wollten dieses Jahr mit dem Flugzeug reisen.', 'Decidieron "nicht mehr zu fliegen".'),
        rf('R', 'Sie haben ihr eigenes Abendessen mitgenommen.', 'Llevaban "belegte Brote" porque no había vagón restaurante.'),
        rf('F', 'Bettinas Mann hat in der Nacht kaum geschlafen.', 'Es al revés: él durmió hasta el desayuno; ella durmió mal.'),
        rf('F', 'Der Zug kam pünktlich in Rom an.', 'Llegó con "zwanzig Minuten Verspätung".'),
        rf('R', 'Die Zugfahrt hat mehr gekostet als ein Flug.', '"etwas mehr bezahlt als für einen Flug".'),
        rf('R', 'Auf der Rückreise wollten sie die Landschaft sehen.', '"tagsüber gefahren, um die Alpen zu sehen".')
      ]
    },
    t2: {
      article1: {
        title: 'Artikel 1: Zu gut für die Tonne',
        text: `Jeden Abend werfen Bäckereien und Restaurants Lebensmittel weg, die noch gut sind. Dagegen wollen Mara Vogt und Emil Sander aus Dresden etwas tun. Seit März betreiben sie den Laden „Restlos“, in dem sie Brot vom Vortag, Gemüse mit kleinen Fehlern und Joghurt kurz vor dem Ablaufdatum verkaufen. Jeden Morgen um sechs fahren sie mit einem alten Lieferwagen zu zwanzig Betrieben und holen ab, was sonst im Müll landen würde.

Feste Preise gibt es nicht: Jeder bezahlt, was er kann und möchte. „Am Anfang hatten wir Angst, dass die Leute nur ein paar Cent geben“, sagt Emil Sander. „Aber die meisten sind erstaunlich großzügig.“ Zu den Kunden gehören Studierende, die sparen müssen, genauso wie Familien, denen die Umwelt wichtig ist. Nur wer mehr als zwei Taschen füllen möchte, wird gebeten, auch an die anderen zu denken. Geöffnet ist der Laden von Dienstag bis Samstag, und zwar so lange, bis alles weg ist.

Was es zu kaufen gibt, weiß man vorher nie. An manchen Tagen liegen im Laden fünfzig Brote, an anderen nur Karotten. Viele Kunden finden genau das spannend und kochen spontan etwas Neues.

Von den Einnahmen können die beiden die Miete bezahlen, aber noch keinen Lohn. Mara arbeitet deshalb vormittags weiter in einer Apotheke. Im Herbst möchten sie zusätzlich Kochkurse anbieten, um zu zeigen, was man aus Resten machen kann.`,
        items: [
          mc('a', 'Was verkauft der Laden?', ['Lebensmittel, die andere wegwerfen würden.', 'Bio-Produkte von Bauern.', 'Fertige Gerichte aus Restaurants.'], 'Pan del día anterior, verdura con defectos, yogures a punto de caducar.'),
          mc('b', 'Was ist bei „Restlos“ besonders?', ['Man muss Mitglied sein.', 'Die Kunden entscheiden selbst über den Preis.', 'Alles kostet einen Euro.'], '"Jeder bezahlt, was er kann und möchte".'),
          mc('c', 'Warum hat Mara noch eine andere Arbeit?', ['Weil sie Apothekerin werden möchte.', 'Weil der Laden nur abends öffnet.', 'Weil sie im Laden noch nichts verdient.'], '"aber noch keinen Lohn".')
        ]
      },
      article2: {
        title: 'Artikel 2: Ferien ohne Koffer',
        text: `Wer mit der Bahn verreist, muss oft schwere Koffer tragen. Eine Region in Graubünden hat dafür jetzt eine Lösung gefunden. Seit diesem Sommer können Gäste dort Wanderschuhe, Regenjacken, Rucksäcke und sogar Kinderwagen im Hotel ausleihen. „Viele Besucher kommen aus der Stadt und benutzen ihre Wanderschuhe nur einmal im Jahr“, erklärt Tourismuschef Andri Caduff.

Die Ausrüstung wird bei der Buchung bestellt und liegt bei der Ankunft im Zimmer bereit. Passt eine Größe nicht, bringt das Hotel innerhalb einer Stunde Ersatz. Am Ende der Ferien lässt man alles einfach im Zimmer liegen. Gereinigt und repariert werden die Sachen von einer kleinen Firma im Dorf, die dafür drei neue Mitarbeiter eingestellt hat. Auch die Sportgeschäfte im Ort machen mit und verkaufen der Region ihre Sachen günstiger.

Für Gäste, die mit dem Zug anreisen, ist der Service gratis; Autofahrer bezahlen 25 Franken. Damit will die Region erreichen, dass weniger Autos ins Tal fahren. Im letzten Sommer standen sie an manchen Tagen kilometerlang im Stau, und die Einwohner beschwerten sich über Lärm und schlechte Luft.

Ob das klappt, ist noch offen: Bis jetzt haben zwar viele Gäste das Angebot genutzt, die meisten von ihnen kamen aber trotzdem mit dem Auto. Caduff bleibt optimistisch. „Gewohnheiten ändert man nicht in einem Sommer“, sagt er. Im Winter sollen auch Skischuhe und Helme dazukommen.`,
        items: [
          mc('b', 'Für wen ist das Angebot besonders praktisch?', ['Für Leute, die in den Bergen wohnen.', 'Für Leute, die selten wandern.', 'Für professionelle Sportler.'], 'Muchos usan las botas "nur einmal im Jahr".'),
          mc('a', 'Wer bezahlt nichts für den Service?', ['Gäste, die mit der Bahn kommen.', 'Familien mit Kindern.', 'Alle Hotelgäste.'], '"Für Gäste, die mit dem Zug anreisen, ist der Service gratis".'),
          mc('c', 'Was ist das Ergebnis bis jetzt?', ['Kaum jemand leiht etwas aus.', 'Es fahren viel weniger Autos ins Tal.', 'Die meisten Nutzer reisen weiter mit dem Auto an.'], '"die meisten von ihnen kamen aber trotzdem mit dem Auto".')
        ]
      }
    },
    t3: {
      ads: ads([
        ['Fahrradwerkstatt Speiche', 'Reparatur aller Marken, meist noch am selben Tag. Samstags Kurs: Reifen selbst wechseln. Leihrad während der Reparatur.'],
        ['Radtouren Donau', 'Acht Tage von Passau nach Wien, leichte Strecke, Gepäcktransport und Hotels inklusive. Leihräder gegen Aufpreis.'],
        ['Familienhotel Alpenblick', 'Ferien mit Kindern: Spielzimmer, Babybetten, Betreuung ab drei Jahren. Direkt an der Skipiste. Hunde auf Anfrage.'],
        ['Hotel Ruhepol', 'Entspannung nur für Erwachsene. Sauna, Yoga und Massagen in stiller Lage am Waldrand. Ab 16 Jahren.'],
        ['Mitfahrbörse Regio', 'Sie fahren jeden Tag zur Arbeit? Finden Sie Mitfahrer aus Ihrer Nähe und teilen Sie die Kosten. Anmeldung gratis.'],
        ['Autovermietung Star', 'Kleinwagen ab 35 € pro Tag, auch am Wochenende. Mindestalter 21 Jahre, Führerschein seit mindestens einem Jahr.'],
        ['Sprachreisen Global', 'Englisch lernen in Dublin oder Malta: zwei bis zwölf Wochen, Unterkunft bei Gastfamilien. Für Jugendliche von 14 bis 18.'],
        ['Reiseführer gesucht', 'Für Stadtführungen auf Spanisch und Französisch suchen wir kontaktfreudige Personen. Arbeit am Wochenende, freie Zeiteinteilung.'],
        ['Reisebuchhandlung Kompass', 'Landkarten, Reiseführer und Bildbände aus aller Welt. Jeden Donnerstag Vortrag über ein Reiseland, Eintritt frei.'],
        ['Hütte zu vermieten', 'Einfache Berghütte für bis zu 12 Personen, kein Strom, Holzofen. Zu Fuß in zwei Stunden erreichbar. 90 € pro Nacht.']
      ]),
      items: [
        match('d', 'Herr und Frau Weiß möchten sich erholen und dabei keine Kinder im Hotel hören.', 'd es solo para adultos; c es un hotel familiar.'),
        match('e', 'Frau Schäfer fährt täglich allein 40 Kilometer mit dem Auto ins Büro und möchte Geld sparen.', 'e pone en contacto a gente para compartir coche.'),
        match('j', 'Zehn Freunde suchen eine günstige Unterkunft in den Bergen und brauchen keinen Komfort.', 'j es una cabaña sencilla para hasta 12 personas.'),
        match('h', 'Pilar kommt aus Madrid und sucht einen Nebenjob für samstags und sonntags.', 'h busca guías en español para los fines de semana.'),
        match('0', 'Der 40-jährige Herr Lang möchte in Irland einen Englischkurs machen.', 'Los cursos de g son solo para jóvenes de 14 a 18.'),
        match('b', 'Ein Paar möchte im Urlaub viel Rad fahren, aber keine Taschen transportieren.', 'b incluye el transporte del equipaje.'),
        match('i', 'Lukas plant eine Reise nach Norwegen und möchte sich vorher über das Land informieren.', 'i vende guías y mapas y ofrece charlas sobre países.')
      ]
    },
    t4: {
      question: 'Sollten Plastikflaschen verboten werden?',
      items: [
        opinion('Ja', 'Annika', '24, Rostock', 'Ich helfe jeden Sommer, den Strand sauber zu machen. Wir finden Hunderte Plastikflaschen. Freiwillig ändert sich nichts, das habe ich gelernt. Die Politik muss endlich handeln.', 'Pide que actúe la política, porque voluntariamente no cambia nada.'),
        opinion('Nein', 'Walter', '72, Graz', 'Glasflaschen sind mir zu schwer. Ich wohne im vierten Stock ohne Aufzug und trage alles selbst nach oben. Wer so etwas fordert, denkt nicht an alte Menschen.', 'Las de vidrio pesan demasiado para él.'),
        opinion('Nein', 'Mehmet', '35, Dortmund', 'Bei uns bringt man die Flaschen zurück und bekommt sein Geld wieder. Fast alle werden recycelt. Das System funktioniert doch, warum sollte man es kaputt machen?', 'Cree que el sistema de devolución ya funciona.'),
        opinion('Ja', 'Franziska', '41, Chur', 'Seit Jahren trinken wir zu Hause nur Wasser aus der Leitung, und niemand vermisst etwas. Diese Flaschen sind einfach überflüssig. Von mir aus könnten sie morgen verschwinden.', '"könnten sie morgen verschwinden".'),
        opinion('Nein', 'Robert', '53, Fulda', 'Natürlich ist Plastik ein Problem. Aber wenn man Flaschen verbietet, kaufen die Leute eben Dosen, und das ist noch schlechter. Besser wäre ein höherer Preis.', 'Prefiere subir el precio a prohibir.'),
        opinion('Ja', 'Selina', '18, Bern', 'In unserer Schule gibt es keine Getränkeautomaten mehr, sondern Trinkbrunnen. Zuerst haben alle geschimpft, inzwischen hat jeder seine eigene Flasche. Das könnte überall so sein.', 'Quiere extender a todas partes la solución de su escuela.'),
        opinion('Ja', 'Joachim', '60, Trier', 'Viele sagen, ein Verbot sei zu streng. Das hat man bei den Plastiktüten auch behauptet, und heute spricht niemand mehr darüber. Manchmal geht es nur so.', 'Compara con las bolsas: "Manchmal geht es nur so".')
      ]
    },
    t5: {
      title: 'Allgemeine Informationen – Freibad Seewiese',
      text: `1. Eintritt: Tageskarten bekommen Sie an der Kasse oder am Automaten. Wer das Bad verlässt, kann mit derselben Karte nicht noch einmal hinein. Ab 17 Uhr gilt der günstigere Abendtarif. Saisonkarten sind nur mit Foto gültig und dürfen nicht an andere Personen weitergegeben werden.
2. Kinder: Kinder unter acht Jahren dürfen das Bad nur zusammen mit einer erwachsenen Person besuchen. Im großen Becken müssen alle, die nicht sicher schwimmen können, Schwimmhilfen tragen.
3. Wertsachen: Für Geld und Handys stehen am Eingang Schließfächer bereit. Sie benötigen dafür eine Ein-Euro-Münze, die Sie später zurückbekommen. Für verlorene Gegenstände übernehmen wir keine Verantwortung. Gefundenes geben Sie bitte beim Bademeister ab.
4. Wetter: Bei Gewitter müssen Sie das Wasser sofort verlassen. Das Bad kann bei schlechtem Wetter früher geschlossen werden. Das Eintrittsgeld wird in diesem Fall nicht zurückgezahlt.`,
      items: [
        mc('c', 'Was gilt für die Tageskarte?', ['Man braucht dafür ein Foto.', 'Man kann sie einer anderen Person geben.', 'Man kann damit nur einmal hineingehen.'], 'Si sales, no puedes volver a entrar con la misma entrada.'),
        mc('a', 'Ein siebenjähriges Kind darf das Bad besuchen, wenn …', ['ein Erwachsener dabei ist.', 'es gut schwimmen kann.', 'es Schwimmhilfen trägt.'], 'Los menores de ocho años, solo acompañados de un adulto.'),
        mc('b', 'Was kostet ein Schließfach?', ['Einen Euro pro Stunde.', 'Am Ende nichts.', 'Zwei Euro am Tag.'], 'La moneda de un euro se recupera.'),
        mc('b', 'Was passiert, wenn das Bad wegen Regen früher schließt?', ['Man darf am nächsten Tag kostenlos kommen.', 'Man bekommt kein Geld zurück.', 'Man bezahlt nur den Abendtarif.'], '"wird in diesem Fall nicht zurückgezahlt".')
      ]
    }
  },
  hoeren: {
    durationMin: 40,
    t1: [
      clip(
        'Ansage 1: Durchsage am Flughafen',
        line('B', 'Sprecherin', 'Achtung, eine Information für alle Passagiere des Fluges nach Lissabon. Ihr Flug startet heute nicht von Ausgang B zwölf, sondern von Ausgang C drei. Das Einsteigen beginnt wie geplant um vierzehn Uhr zehn. Bitte halten Sie Ihre Bordkarte und Ihren Pass bereit.'),
        rf('F', 'Das Flugzeug nach Lissabon hat Verspätung.', 'El embarque empieza "wie geplant"; solo cambia la puerta.'),
        mc('b', 'Was hat sich geändert?', ['Die Abflugzeit.', 'Der Ausgang.', 'Das Reiseziel.'], '"nicht von Ausgang B zwölf, sondern von Ausgang C drei".')
      ),
      clip(
        'Ansage 2: Nachricht vom Bruder',
        line('A', 'Ben', 'Hallo Schwesterchen, hier ist Ben. Ich komme heute doch nicht mit dem Zug, ein Kollege nimmt mich im Auto mit. Wir sind so gegen sieben bei dir. Du musst mich also nicht am Bahnhof abholen. Könntest du mir aber einen Schlafplatz auf dem Sofa machen? Mein Kollege fährt gleich weiter.'),
        rf('R', 'Ben kommt mit dem Auto.', '"ein Kollege nimmt mich im Auto mit".'),
        mc('c', 'Worum bittet Ben seine Schwester?', ['Ihn vom Bahnhof abzuholen.', 'Für den Kollegen zu kochen.', 'Das Sofa zum Schlafen vorzubereiten.'], '"einen Schlafplatz auf dem Sofa".')
      ),
      clip(
        'Ansage 3: Ansage der Stadtwerke',
        line('B', 'Sprecherin', 'Guten Tag, Sie sprechen mit dem automatischen Telefondienst der Stadtwerke. Zurzeit sind alle Leitungen besetzt. In der Ringstraße gibt es heute wegen Bauarbeiten bis sechzehn Uhr kein Wasser. Für Fragen zu Ihrer Rechnung drücken Sie bitte die Eins. Wenn Sie umziehen, drücken Sie die Zwei.'),
        rf('R', 'In einer Straße gibt es im Moment kein Wasser.', 'En la Ringstraße, por obras, hasta las 16 h.'),
        mc('a', 'Wann soll man die Eins drücken?', ['Wenn man Fragen zur Rechnung hat.', 'Wenn man umzieht.', 'Wenn man kein Wasser hat.'], '"Für Fragen zu Ihrer Rechnung ... die Eins".')
      ),
      clip(
        'Ansage 4: Radiowerbung',
        line('A', 'Sprecher', 'Suchen Sie etwas Besonderes? Am Samstag findet im Stadtpark wieder der große Flohmarkt statt. Von neun bis sechzehn Uhr finden Sie dort Bücher, Lampen, Spielzeug und vieles mehr. Der Eintritt ist frei. Möchten Sie selbst etwas verkaufen? Dann melden Sie sich bis Donnerstag auf unserer Webseite an. Neue Waren und Lebensmittel sind nicht erlaubt.'),
        rf('F', 'Die Besucher müssen Eintritt bezahlen.', '"Der Eintritt ist frei".'),
        mc('b', 'Was darf man auf dem Flohmarkt nicht verkaufen?', ['Alte Bücher.', 'Selbst gebackenen Kuchen.', 'Gebrauchtes Spielzeug.'], '"Neue Waren und Lebensmittel sind nicht erlaubt".')
      ),
      clip(
        'Ansage 5: Nachricht vom Reisebüro',
        line('B', 'Frau Lohmann', 'Guten Tag, Frau Peters, hier ist Lohmann vom Reisebüro Sonnenschein. Ihr Wunschhotel auf Kreta ist im Juli leider ausgebucht. Ich habe aber ein ähnliches Hotel gefunden, das sogar näher am Strand liegt und genauso viel kostet. Ich kann es bis morgen Abend für Sie reservieren. Geben Sie mir bitte kurz Bescheid.'),
        rf('F', 'Das neue Hotel ist teurer.', '"genauso viel kostet".'),
        mc('c', 'Was ist beim neuen Hotel besser?', ['Der Preis.', 'Das Essen.', 'Die Lage.'], '"sogar näher am Strand".')
      )
    ],
    t2: {
      title: 'Einführung in einen Kletterkurs (Monolog)',
      lines: [
        line('Narrator', 'Kursleiter Beat', 'Hallo zusammen und willkommen im Kletterzentrum! Ich heiße Beat und begleite euch die nächsten sechs Wochen. Hier sagen übrigens alle Du, ich hoffe, das ist für euch in Ordnung. Wir treffen uns immer mittwochs um halb sieben. Nur der letzte Kurstag ist ein Samstag, denn da klettern wir draußen am Felsen. Wenn es regnet, verschieben wir das um eine Woche.'),
        line('Narrator', 'Kursleiter Beat', 'Zuerst zur Ausrüstung: Seile und Helme bekommt ihr von uns. Kletterschuhe könnt ihr an der Kasse für vier Franken leihen. Kauft bitte noch keine eigenen. Viele merken nach dem Kurs, dass sie eine andere Größe brauchen, und dann stehen die teuren Schuhe im Schrank. Zieht am besten eine bequeme Hose an und lasst Ketten und Ringe zu Hause.'),
        line('Narrator', 'Kursleiter Beat', 'Das Wichtigste ist die Sicherheit. Bevor jemand losklettert, kontrolliert ihr euch immer gegenseitig: Ist der Knoten richtig? Ist alles geschlossen? Das gilt auch für mich. Die meisten Unfälle passieren nämlich nicht den Anfängern, sondern den Erfahrenen, weil sie nicht mehr aufpassen. Telefonieren und Sichern geht gar nicht zusammen. Das Handy bleibt also in der Garderobe.'),
        line('Narrator', 'Kursleiter Beat', 'Vielleicht hat jemand von euch ein bisschen Angst vor der Höhe. Das ist völlig normal und kein Grund, sich zu schämen. Niemand muss am ersten Tag bis ganz nach oben. Klettert so weit, wie ihr euch wohlfühlt, und sagt mir, wenn ihr eine Pause braucht. Ihr werdet sehen: Beim dritten Mal ist es schon viel leichter. Eine Frau aus dem letzten Kurs wollte zuerst nicht höher als zwei Meter klettern. Heute ist sie öfter hier als ich!'),
        line('Narrator', 'Kursleiter Beat', 'Bitte esst direkt vor dem Training nichts Schweres. Eine Banane ist in Ordnung. Wasser könnt ihr jederzeit am Brunnen neben der Garderobe holen. Morgen werdet ihr wahrscheinlich eure Arme spüren. Dagegen hilft ein warmes Bad, und nach zwei Tagen ist alles wieder gut.'),
        line('Narrator', 'Kursleiter Beat', 'Mit eurer Kurskarte dürft ihr auch an den anderen Tagen in die Halle, aber nur in den unteren Bereich ohne Seil. Dort gibt es dicke Matten und viele leichte Routen. Am ruhigsten ist es am Vormittag. Am Wochenende wird es dagegen oft sehr voll. Wer möchte, kann nach dem Kurs noch mit uns etwas trinken gehen. Gleich nebenan ist ein nettes kleines Lokal.'),
        line('Narrator', 'Kursleiter Beat', 'Wenn ihr einmal nicht kommen könnt, schreibt mir eine Nachricht. Ihr könnt die Stunde dann im nächsten Kurs nachholen, das Geld gibt es aber nicht zurück. Meine Nummer steht auf dem Blatt, das ihr am Eingang bekommen habt. Alles klar? Dann wärmen wir uns jetzt auf!')
      ],
      items: [
        mc('b', 'Was ist am letzten Kurstag anders?', ['Es gibt eine Prüfung.', 'Der Kurs findet im Freien statt.', 'Ein anderer Lehrer kommt.'], '"da klettern wir draußen am Felsen".'),
        mc('a', 'Was rät der Kursleiter zu den Schuhen?', ['Mit dem Kauf zu warten.', 'Sie sofort online zu bestellen.', 'Normale Turnschuhe zu tragen.'], '"Kauft bitte noch keine eigenen".'),
        mc('c', 'Wem passieren die meisten Unfälle?', ['Anfängern.', 'Kindern.', 'Erfahrenen Kletterern.'], '"nicht den Anfängern, sondern den Erfahrenen".'),
        mc('a', 'Was soll man vor dem Training beachten?', ['Nur etwas Leichtes essen.', 'Viel Kaffee trinken.', 'Eine Stunde früher kommen.'], '"nichts Schweres. Eine Banane ist in Ordnung".'),
        mc('b', 'Was passiert, wenn man eine Stunde verpasst?', ['Man bekommt das Geld zurück.', 'Man kann sie später nachholen.', 'Man darf nicht weitermachen.'], 'Se recupera en el siguiente curso; no devuelven el dinero.')
      ]
    },
    t3: {
      title: 'Gespräch unter Nachbarn (Multi-Voz: Herr Krüger & Sandra)',
      lines: [
        line('A', 'Herr Krüger', 'Guten Morgen, Sandra! Na, schon wieder mit dem Fahrrad unterwegs? Wo ist denn Ihr Auto?'),
        line('B', 'Sandra', 'Guten Morgen, Herr Krüger! Das haben wir letzten Monat verkauft. Wir haben es nur noch am Wochenende gebraucht, und die Versicherung war so teuer.'),
        line('A', 'Herr Krüger', 'Aber wie machen Sie denn das mit den Kindern?'),
        line('B', 'Sandra', 'Die Große fährt selbst mit dem Rad zur Schule, und den Kleinen bringe ich im Anhänger in den Kindergarten. Wenn wir wirklich ein Auto brauchen, leihen wir uns eins beim Carsharing.'),
        line('A', 'Herr Krüger', 'Das wäre nichts für mich. Mit diesen Apps komme ich nicht zurecht.'),
        line('B', 'Sandra', 'Ach, das ist einfacher, als man denkt. Ich kann es Ihnen gern einmal zeigen.'),
        line('A', 'Herr Krüger', 'Das ist nett. Vielleicht komme ich darauf zurück, denn meine Augen werden leider nicht besser. Im Dunkeln fahre ich schon seit einem Jahr nicht mehr.'),
        line('B', 'Sandra', 'Dann ist es doch gut, wenn Sie eine Alternative haben. Übrigens, am Samstag kaufen wir groß ein, mit einem Leihauto. Sollen wir Ihnen etwas mitbringen?'),
        line('A', 'Herr Krüger', 'Das wäre wunderbar! Zwei Kisten Wasser, die sind mir zu schwer. Dafür backe ich Ihnen einen Apfelkuchen.'),
        line('B', 'Sandra', 'Da sagen wir nicht Nein! Die Kinder reden heute noch von Ihrem letzten Kuchen.')
      ],
      items: [
        rf('R', 'Sandras Familie hat kein eigenes Auto mehr.', '"Das haben wir letzten Monat verkauft".'),
        rf('F', 'Beide Kinder fahren allein zur Schule.', 'El pequeño va en el remolque a la guardería.'),
        rf('F', 'Herr Krüger benutzt oft Carsharing.', '"Das wäre nichts für mich".'),
        rf('R', 'Sandra bietet Herrn Krüger Hilfe mit der App an.', '"Ich kann es Ihnen gern einmal zeigen".'),
        rf('R', 'Herr Krüger fährt nachts nicht mehr Auto.', '"Im Dunkeln fahre ich schon seit einem Jahr nicht mehr".'),
        rf('F', 'Herr Krüger geht am Samstag mit einkaufen.', 'Se lo traen ellos.'),
        rf('R', 'Die Kinder mögen den Kuchen von Herrn Krüger.', '"reden heute noch von Ihrem letzten Kuchen".')
      ]
    },
    t4: {
      title: 'Radiodiskussion: Sollte Fliegen teurer werden?',
      speakers: { a: 'Moderator', b: 'Frau Berger (Umweltgruppe)', c: 'Herr Alonso (Reisebüro)' },
      lines: [
        line('A', 'Moderator', 'Herzlich willkommen! Ein Flug nach Mallorca kostet manchmal weniger als ein Abendessen. Ist das richtig? Darüber sprechen wir mit Frau Berger von der Gruppe „Klima jetzt“ und mit Herrn Alonso, der ein Reisebüro leitet.'),
        line('B', 'Frau Berger', 'Für mich ist das völlig falsch. Der Preis zeigt nicht, welchen Schaden so ein Flug verursacht. Für das Benzin im Auto bezahlen wir Steuern, für das Kerosin im Flugzeug meistens nicht.'),
        line('C', 'Herr Alonso', 'Trotzdem muss man vorsichtig sein. Wenn die Preise steigen, fliegen die Reichen weiter, und die Familie mit normalem Einkommen bleibt zu Hause.'),
        line('B', 'Frau Berger', 'Das stimmt so nicht. Die meisten Flüge machen Leute, die gut verdienen. Mit dem Geld könnte man außerdem Zugtickets billiger machen.'),
        line('C', 'Herr Alonso', 'Meine Kunden würden ja gern mit dem Zug fahren! Aber nach Sevilla sind sie dann zwei Tage unterwegs und müssen viermal umsteigen.'),
        line('A', 'Moderator', 'Ich selbst habe letzten Sommer versucht, eine Bahnreise durch drei Länder zu buchen. Nach zwei Stunden am Computer habe ich aufgegeben.'),
        line('B', 'Frau Berger', 'Genau da muss Europa zusammenarbeiten. Ein Ticket für alle Länder, das wäre ein echter Fortschritt.'),
        line('C', 'Herr Alonso', 'Da bin ich ganz bei Ihnen. Ich empfehle meinen Kunden übrigens, seltener zu fliegen, aber dafür länger zu bleiben. Lieber einmal drei Wochen als dreimal eine.'),
        line('A', 'Moderator', 'Das ist doch ein schönes Schlusswort. Nächste Woche geht es bei uns um das Thema Wohnen.')
      ],
      items: [
        said('a', 'Flugtickets sind oft erstaunlich billig.', 'El moderador: a veces cuestan menos que una cena.'),
        said('b', 'Treibstoff für Autos und Flugzeuge wird nicht gleich behandelt.', 'Frau Berger habla de los impuestos.'),
        said('c', 'Höhere Preise treffen vor allem Menschen mit weniger Geld.', 'Herr Alonso: la familia con ingresos normales se queda en casa.'),
        said('b', 'Mit den Einnahmen könnte man Bahnfahren günstiger machen.', 'Frau Berger: "Zugtickets billiger machen".'),
        said('c', 'Bahnreisen in weit entfernte Städte sind unpraktisch.', 'Herr Alonso: dos días y cuatro transbordos hasta Sevilla.'),
        said('a', 'Es war zu kompliziert, eine Reise mit der Bahn zu buchen.', 'El moderador se rindió tras dos horas.'),
        said('b', 'In Europa sollte es eine gemeinsame Fahrkarte geben.', 'Frau Berger: "Ein Ticket für alle Länder".'),
        said('c', 'Man sollte weniger oft, aber länger verreisen.', 'Herr Alonso: "seltener zu fliegen, aber dafür länger zu bleiben".')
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
      prompt: 'Sie waren im Urlaub und haben dort eine interessante Person kennengelernt. Schreiben Sie einer Freundin / einem Freund davon:',
      bullets: [
        'Beschreiben Sie: Wo und wie haben Sie die Person kennengelernt?',
        'Begründen Sie: Warum finden Sie diese Person interessant?',
        'Schlagen Sie Ihrer Freundin / Ihrem Freund ein Treffen vor, um mehr zu erzählen.'
      ],
      redemittel: [
        'Liebe/r …, ich muss dir unbedingt etwas erzählen!',
        'Ich habe … kennengelernt, als ich …',
        'Sie/Er arbeitet als … und hat schon …',
        'Ich finde sie/ihn interessant, weil …',
        'Hast du am … Zeit? Dann könnten wir …',
        'Viele Grüße und bis bald'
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
      prompt: 'Sie haben im Internet einen Artikel zum Thema „Kleidung aus zweiter Hand“ gelesen. Dazu gibt es diesen Kommentar: „Gebrauchte Kleidung würde ich nie tragen. Neue Sachen kosten doch fast nichts!“ Schreiben Sie Ihre Meinung dazu:',
      bullets: [
        'Sagen Sie, was Sie von dieser Meinung halten.',
        'Nennen Sie Gründe, gebrauchte Kleidung zu kaufen oder nicht zu kaufen.',
        'Erzählen Sie, wo und wie Sie selbst Kleidung kaufen.'
      ],
      redemittel: [
        'Diese Meinung kann ich nicht teilen, weil …',
        'Es stimmt zwar, dass …, aber …',
        'Billige Kleidung wird oft unter schlechten Bedingungen hergestellt.',
        'Ich selbst kaufe meistens …',
        'Es wäre besser, wenn man weniger … würde.'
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
      prompt: 'Sie haben im Hotel Seeblick übernachtet und dort Ihre Jacke vergessen. Schreiben Sie eine kurze E-Mail an die Rezeptionsleiterin, Frau Hofer:',
      bullets: ['Erklären Sie, was passiert ist, und beschreiben Sie die Jacke.', 'Bitten Sie höflich darum, Ihnen die Jacke zu schicken.'],
      redemittel: [
        'Sehr geehrte Frau Hofer,',
        'vom … bis zum … war ich Gast in Ihrem Hotel.',
        'Leider habe ich in Zimmer … meine … vergessen.',
        'Könnten Sie bitte nachsehen, ob …?',
        'Die Kosten für den Versand übernehme ich gern.',
        'Mit freundlichen Grüßen'
      ]
    }
  ],
  sprechen: {
    t1: {
      title: 'Gemeinsam planen: Ein Straßenfest organisieren',
      situation: 'In Ihrer Straße soll es im Sommer ein Fest für alle Nachbarn geben. Sie und Ihre Gesprächspartnerin / Ihr Gesprächspartner übernehmen die Planung.',
      bullets: ['An welchem Tag und um wie viel Uhr?', 'Was gibt es zu essen und zu trinken?', 'Welche Aktivitäten gibt es für Kinder und Erwachsene?', 'Wie informieren wir die Nachbarn?'],
      partnerName: 'Laura',
      openingLine: 'Hallo! Toll, dass wir das Straßenfest zusammen organisieren. Wann sollen wir es deiner Meinung nach machen?',
      constraints: [
        'Im August sind viele Nachbarn im Urlaub, da kommen zu wenige.',
        'Nach 22 Uhr darf keine laute Musik mehr laufen.',
        'Wir haben kein Budget, jeder muss also etwas mitbringen.'
      ]
    },
    t2Topics: [
      {
        id: '',
        title: 'Leben ohne eigenes Auto',
        introQuestion: 'Braucht man heute noch ein eigenes Auto?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta el tema y la estructura.', redemittel: ['Mein Thema heute ist …', 'Ich möchte über drei Punkte sprechen: …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: '¿Cómo te mueves tú en el día a día?', redemittel: ['Ich fahre meistens mit …, weil …', 'Ein Auto brauche ich nur, wenn …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: 'Compara ciudades y pueblos de tu país.', redemittel: ['In den Städten gibt es …, aber auf dem Land …', 'Im Vergleich zur Schweiz …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Dinero, tiempo, medio ambiente, libertad y tu opinión.', redemittel: ['Ohne Auto spart man …', 'Man ist aber weniger flexibel.', 'Ich könnte mir gut vorstellen, …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Cierra e invita a preguntar.', redemittel: ['Ich komme jetzt zum Schluss.', 'Ich freue mich auf Ihre Fragen.'] }
        ]
      },
      {
        id: '',
        title: 'Urlaub am Meer oder in den Bergen?',
        introQuestion: 'Wo kann man sich besser erholen?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta la pregunta y el orden.', redemittel: ['Ich habe das Thema „…“ gewählt.'] },
          { title: 'Folie 2 · Experiencia personal', prompt: 'Cuenta unas vacaciones que te gustaran.', redemittel: ['Mein schönster Urlaub war …', 'Dort haben wir jeden Tag …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Dónde pasa las vacaciones la gente en tu país?', redemittel: ['Im Sommer fahren die meisten Familien …', 'Die Berge sind vor allem … beliebt.'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Actividades, precio, clima, gente y tu opinión.', redemittel: ['Am Meer kann man …, in den Bergen dagegen …', 'Mir persönlich ist wichtig, dass …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Resume en una frase y despídete.', redemittel: ['Kurz gesagt: …', 'Vielen Dank, dass Sie zugehört haben.'] }
        ]
      }
    ],
    t3ReversePresentation: {
      topic: 'Weniger Müll im Alltag',
      speakerName: 'Simon',
      text: 'Mein Thema ist Müll im Alltag. Vor einem Jahr habe ich gemerkt, wie viel ich jede Woche wegwerfe. Seitdem nehme ich zum Einkaufen immer eigene Taschen und Dosen mit. In meiner Heimat, in Portugal, gibt es viele kleine Läden, in denen man ohne Verpackung einkaufen kann. Ein Vorteil ist, dass man der Umwelt hilft und bewusster einkauft. Ein Nachteil ist, dass man mehr planen muss. Meiner Meinung nach kann nicht jeder perfekt sein, aber jeder kann etwas tun.',
      sampleQuestions: ['Was war für dich am Anfang am schwierigsten?', 'Kosten Produkte ohne Verpackung mehr Geld?']
    }
  }
});
