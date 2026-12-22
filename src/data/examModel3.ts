import type { ExamModel } from '../types';
import { assignExamIds } from '../services/examValidation';
import { ads, clip, line, match, mc, opinion, rf, said } from './examBuilder';

export const EXAM_MODEL_3: ExamModel = assignExamIds({
  id: 'modelltest-3',
  title: 'Modelltest 3 · Mudanza, Trabajo y Salud',
  description: 'Tercer simulacro completo en formato Goethe-Zertifikat B1 (Lesen 30, Hören 30, Schreiben 3, Sprechen 3).',
  createdAt: 1735000000002,
  lesen: {
    durationMin: 65,
    t1: {
      title: 'Blogbeitrag: Mein erster Monat in Bern',
      text: `Hallo zusammen! Seit genau vier Wochen wohne ich jetzt in Bern, und endlich habe ich Zeit, euch davon zu erzählen. Eigentlich wollte ich schon im Frühling umziehen, aber meine neue Firma brauchte mich erst ab September. So konnte ich den Sommer noch zu Hause in Valencia genießen.

Die Wohnungssuche war schwieriger als gedacht. Ich habe mir zwölf Wohnungen angesehen und immer eine Absage bekommen. Schließlich hat mir eine Kollegin geholfen: Ihre Tante vermietet ein Zimmer im Dachgeschoss, und dort wohne ich jetzt. Es ist klein, hat aber einen wunderbaren Blick auf die Berge.

Bei der Arbeit sprechen alle Hochdeutsch mit mir. In der Mittagspause wechseln sie aber ins Berndeutsche, und dann verstehe ich fast nichts. Am Anfang war mir das peinlich. Jetzt frage ich einfach nach, und die Kollegen erklären mir gern alles. Nächste Woche beginnt sogar ein Dialektkurs, für den ich mich angemeldet habe.

Was ich vermisse? Natürlich meine Familie und das späte Abendessen. Hier wird um halb sieben gegessen! Dafür liebe ich es, nach der Arbeit in der Aare zu schwimmen. Zu Hause war ich im September nie im Wasser.

Bis bald, Euer Álvaro`,
      items: [
        rf('F', 'Álvaro ist später umgezogen, weil er noch keine Wohnung hatte.', 'Fue por el trabajo: "meine neue Firma brauchte mich erst ab September".'),
        rf('R', 'Eine Arbeitskollegin hat ihm bei der Wohnungssuche geholfen.', '"Schließlich hat mir eine Kollegin geholfen".'),
        rf('F', 'Álvaro wohnt in einer großen Wohnung.', 'Es una habitación pequeña en el ático: "Es ist klein".'),
        rf('F', 'In der Pause sprechen die Kollegen Hochdeutsch.', 'En la pausa cambian al dialecto de Berna.'),
        rf('R', 'Álvaro möchte den Dialekt besser verstehen.', 'Se ha apuntado a un "Dialektkurs".'),
        rf('R', 'In Bern macht Álvaro etwas, das er zu Hause im September nicht gemacht hat.', 'Nada en el Aare: "Zu Hause war ich im September nie im Wasser".')
      ]
    },
    t2: {
      article1: {
        title: 'Artikel 1: Kürzer arbeiten, besser arbeiten?',
        text: `Seit einem Jahr arbeiten die 45 Angestellten der Softwarefirma Lindner in Freiburg nur noch von Montag bis Donnerstag, und zwar bei gleichem Lohn. „Viele Bewerber haben uns wegen des Gehalts abgesagt, weil große Firmen mehr bezahlen“, sagt Chefin Ina Lindner. „Also mussten wir etwas anderes bieten.“ Der Plan funktioniert: Auf eine freie Stelle bewerben sich heute dreimal so viele Menschen wie früher. Damit in vier Tagen alles fertig wird, hat die Firma die Besprechungen auf fünfzehn Minuten gekürzt. Nicht alle waren sofort zufrieden. Einige Kunden ärgerten sich, dass freitags niemand ans Telefon ging. Deshalb arbeitet nun jeden Freitag eine Person und bekommt dafür den Montag frei.`,
        items: [
          mc('b', 'Warum hat die Firma die Viertagewoche eingeführt?', ['Weil sie Geld sparen musste.', 'Weil sie neue Mitarbeiter finden wollte.', 'Weil es zu wenig Arbeit gab.'], 'Muchos candidatos la rechazaban: "mussten wir etwas anderes bieten".'),
          mc('c', 'Was hat sich bei der Arbeit geändert?', ['Die Angestellten verdienen weniger.', 'Die Pausen sind kürzer.', 'Die Besprechungen dauern nicht mehr so lange.'], '"hat die Firma die Besprechungen auf fünfzehn Minuten gekürzt".'),
          mc('a', 'Was macht die Firma jetzt am Freitag?', ['Ein Mitarbeiter ist für Kunden erreichbar.', 'Alle arbeiten von zu Hause.', 'Das Büro bleibt ganz geschlossen.'], '"arbeitet nun jeden Freitag eine Person".')
        ]
      },
      article2: {
        title: 'Artikel 2: Der Arzt am Bildschirm',
        text: `Halsschmerzen am Sonntag, und die Praxis ist zu? Immer mehr Menschen sprechen in solchen Fällen per Video mit einer Ärztin oder einem Arzt. Eine Umfrage der Universität Basel zeigt, dass besonders Eltern mit kleinen Kindern den Dienst nutzen, weil sie so nicht im Wartezimmer sitzen müssen. Ältere Menschen sind dagegen vorsichtiger. Viele von ihnen haben zwar ein Tablet, möchten aber lieber persönlich untersucht werden. Auch die Ärztin Dr. Sibylle Graf sieht Grenzen: „Ich kann am Bildschirm eine Haut ansehen, aber keinen Bauch abtasten.“ Bei etwa jedem dritten Gespräch schickt sie die Patienten deshalb doch noch in eine Praxis. Trotzdem findet sie das Angebot gut, denn die Notaufnahmen in den Krankenhäusern haben dadurch weniger zu tun.`,
        items: [
          mc('a', 'Wer benutzt die Videosprechstunde besonders oft?', ['Familien mit kleinen Kindern.', 'Studierende in Basel.', 'Menschen über 65.'], '"besonders Eltern mit kleinen Kindern".'),
          mc('c', 'Warum sind ältere Menschen vorsichtig?', ['Sie haben kein passendes Gerät.', 'Der Dienst ist ihnen zu teuer.', 'Sie wollen direkt vom Arzt untersucht werden.'], 'Tienen tableta, pero quieren "persönlich untersucht werden".'),
          mc('b', 'Was sagt Dr. Graf über das Angebot?', ['Es sollte nur am Sonntag geöffnet sein.', 'Es hilft den Krankenhäusern.', 'Es ersetzt den Besuch in der Praxis immer.'], 'Las urgencias "haben dadurch weniger zu tun".')
        ]
      }
    },
    t3: {
      ads: ads([
        ['Umzüge Blitz', 'Wir packen, tragen und transportieren. Auch kleine Umzüge und kurzfristige Termine. Kostenlose Besichtigung und fester Preis.'],
        ['Transporter-Verleih Sommer', 'Sie ziehen selbst um? Mieten Sie unsere Transporter ab 39 € pro halben Tag. Führerschein Klasse B genügt. Kartons im Verkauf.'],
        ['Möbelhalle „Zweite Chance“', 'Gebrauchte Möbel zu kleinen Preisen: Betten, Tische, Schränke. Geöffnet Mo–Sa. Lieferung gegen Aufpreis möglich.'],
        ['Wir holen Ihre Möbel ab', 'Der Verein Hand in Hand nimmt gut erhaltene Möbel als Spende an und holt sie gratis bei Ihnen zu Hause ab.'],
        ['Malerbetrieb Kunz', 'Frische Farbe für Ihre Wohnung! Wir streichen Wände und Türen, schnell und sauber. Angebot innerhalb von 24 Stunden.'],
        ['WG-Zimmer frei', 'Studentin sucht Mitbewohnerin für helles Zimmer (16 m²) ab Oktober. 420 € warm, Uni in 10 Minuten zu Fuß. Bitte nur Frauen.'],
        ['Zimmer auf Zeit', 'Möblierte Apartments für Berufstätige, ab einer Woche bis sechs Monate. WLAN, Küche und Reinigung inklusive.'],
        ['Putzfee Berlin', 'Zuverlässige Reinigungskraft hat noch Termine frei: Wohnung, Büro, Treppenhaus. Auch einmalige Reinigung nach dem Auszug.'],
        ['Mieterverein', 'Ärger mit dem Vermieter? Unsere Juristen beraten Mitglieder zu Kündigung, Kaution und Nebenkosten. Jahresbeitrag 80 €.'],
        ['Gartenfreunde West', 'Schrebergarten mit kleinem Haus zu verpachten, 250 m², Wasseranschluss vorhanden. Übernachten ist leider nicht erlaubt.']
      ]),
      items: [
        match('g', 'Herr Novak arbeitet für drei Monate in der Stadt und braucht eine Wohnung mit Möbeln.', 'g alquila apartamentos amueblados de una semana a seis meses.'),
        match('d', 'Frau Lutz hat einen schönen alten Schrank, den sie verschenken möchte. Sie hat kein Auto.', 'd acepta muebles donados y los recoge gratis; c los vende.'),
        match('i', 'Familie Can ist ausgezogen, aber der Vermieter zahlt die Kaution nicht zurück.', 'i asesora sobre la fianza ("Kaution").'),
        match('b', 'Zwei Freunde möchten ihren Umzug selbst machen und wenig Geld ausgeben.', 'b alquila furgonetas para quien se muda por su cuenta; a lo hace todo.'),
        match('0', 'Student Jakob sucht ein günstiges Zimmer in einer Wohngemeinschaft.', 'La habitación de f es solo para mujeres.'),
        match('h', 'Frau Adler zieht am Freitag aus und möchte, dass jemand die leere Wohnung putzt.', 'h ofrece limpieza única al dejar el piso.'),
        match('c', 'Mirjam braucht für ihr erstes Zimmer ein Bett und einen Tisch, hat aber wenig Geld.', 'c vende muebles usados baratos.')
      ]
    },
    t4: {
      question: 'Sollte man nach Feierabend für die Firma erreichbar sein?',
      items: [
        opinion('Nein', 'Kerstin', '36, Hannover', 'Früher habe ich abends noch E-Mails gelesen und danach schlecht geschlafen. Seit ich das Diensthandy um sechs ausschalte, geht es mir viel besser. Das sollte für alle normal sein.', 'Defiende apagar el móvil de trabajo a las seis.'),
        opinion('Ja', 'Oliver', '48, Bregenz', 'Ich leite ein Hotel. Wenn nachts die Heizung ausfällt, kann ich nicht bis morgen warten. Wer Verantwortung hat, muss auch am Abend ans Telefon gehen.', '"muss auch am Abend ans Telefon gehen".'),
        opinion('Nein', 'Dilara', '27, Mannheim', 'Meine Chefin schreibt manchmal am Sonntag. Sie sagt, ich müsse nicht antworten. Aber man fühlt sich trotzdem schlecht, wenn man es nicht tut. Solche Nachrichten gehören in die Arbeitszeit.', 'Los mensajes "gehören in die Arbeitszeit".'),
        opinion('Ja', 'Matthias', '39, Luzern', 'Ich hole meine Kinder um drei Uhr ab und bin am Nachmittag nicht im Büro. Dafür beantworte ich abends gern noch ein paar Fragen. Diese Freiheit möchte ich nicht verlieren.', 'Le compensa contestar por la noche a cambio de flexibilidad.'),
        opinion('Nein', 'Gudrun', '61, Weimar', 'In meinem ersten Job gab es keine Handys, und die Firma hat auch funktioniert. Die meisten Dinge sind gar nicht so dringend, wie man heute denkt. Abends gehört die Zeit der Familie.', 'Cree que casi nada es tan urgente.'),
        opinion('Ja', 'Sven', '31, Kiel', 'Ein kurzer Anruf dauert zwei Minuten und kann den Kollegen eine Stunde Arbeit sparen. Solange das nicht jeden Tag passiert, sehe ich darin kein Problem.', 'Una llamada corta no le parece un problema.'),
        opinion('Nein', 'Paula', '44, Salzburg', 'Bei uns gibt es seit Kurzem eine Regel: Nach 19 Uhr werden keine Nachrichten mehr verschickt. Am Anfang fand ich das übertrieben, heute möchte ich nicht mehr darauf verzichten.', 'Ahora no quiere renunciar a esa norma.')
      ]
    },
    t5: {
      title: 'Hausordnung – Wohnhaus Lindenstraße 14',
      text: `1. Ruhezeiten: Von 22 Uhr bis 7 Uhr sowie an Sonn- und Feiertagen vermeiden Sie bitte jeden Lärm. Musikinstrumente dürfen täglich höchstens zwei Stunden gespielt werden, jedoch nicht während der Ruhezeiten.
2. Waschküche: Die Waschmaschinen stehen allen Mietern zur Verfügung. Tragen Sie sich bitte spätestens am Vortag in die Liste ein. Nach der Benutzung ist der Raum sauber zu verlassen. In der Wohnung darf keine Wäsche getrocknet werden, da sonst Feuchtigkeitsschäden entstehen können.
3. Treppenhaus: Aus Sicherheitsgründen dürfen im Treppenhaus keine Fahrräder oder Möbel stehen. Kinderwagen können Sie unter der Treppe im Erdgeschoss abstellen. Die Haustür muss ab 21 Uhr abgeschlossen werden.
4. Haustiere: Kleine Tiere wie Hamster oder Vögel sind ohne Weiteres erlaubt. Für Hunde und Katzen brauchen Sie die schriftliche Zustimmung der Hausverwaltung.`,
      items: [
        mc('b', 'Wann darf man Klavier spielen?', ['Am Sonntag zwei Stunden.', 'An einem Werktag am Nachmittag.', 'Jeden Tag bis 23 Uhr.'], 'Máximo dos horas y fuera de las horas de silencio, que incluyen el domingo.'),
        mc('a', 'Was muss man tun, wenn man waschen möchte?', ['Sich vorher in eine Liste eintragen.', 'Den Hausmeister anrufen.', 'Die Wäsche in der Wohnung aufhängen.'], '"spätestens am Vortag in die Liste ein".'),
        mc('c', 'Was darf im Treppenhaus stehen?', ['Ein Fahrrad.', 'Ein kleiner Schrank.', 'Ein Kinderwagen.'], 'Solo los cochecitos, bajo la escalera de la planta baja.'),
        mc('b', 'Was gilt für Haustiere?', ['Alle Tiere sind verboten.', 'Für einen Hund braucht man eine Erlaubnis.', 'Katzen sind immer erlaubt.'], 'Para perros y gatos hace falta permiso por escrito.')
      ]
    }
  },
  hoeren: {
    durationMin: 40,
    t1: [
      clip(
        'Ansage 1: Nachricht der Zahnarztpraxis',
        line('B', 'Frau Dorn', 'Guten Tag, Herr Vidal, hier spricht Frau Dorn von der Zahnarztpraxis am Markt. Sie haben morgen um neun einen Termin bei uns. Leider ist Frau Doktor Seidl krank. Wir können Ihnen einen neuen Termin am Mittwoch um elf anbieten. Wenn das nicht geht, rufen Sie uns bitte heute noch zurück.'),
        rf('F', 'Herr Vidal soll morgen in die Praxis kommen.', 'La dentista está enferma y le proponen el miércoles.'),
        mc('c', 'Wann soll Herr Vidal anrufen?', ['Immer.', 'Wenn er Schmerzen hat.', 'Wenn der neue Termin nicht passt.'], '"Wenn das nicht geht, rufen Sie uns bitte heute noch zurück".')
      ),
      clip(
        'Ansage 2: Durchsage im Supermarkt',
        line('A', 'Sprecher', 'Liebe Kundinnen und Kunden, unser Markt schließt heute wegen einer Mitarbeiterversammlung schon um achtzehn Uhr. Bitte gehen Sie jetzt langsam zur Kasse. Frisches Brot vom Tag bekommen Sie in unserer Bäckerei ab sofort zum halben Preis. Morgen sind wir wie immer ab sieben Uhr für Sie da.'),
        rf('R', 'Das Geschäft schließt heute früher als sonst.', '"schließt heute ... schon um achtzehn Uhr".'),
        mc('a', 'Was ist jetzt billiger?', ['Brot.', 'Obst.', 'Alles in der Bäckerei am Morgen.'], '"Frisches Brot vom Tag ... zum halben Preis".')
      ),
      clip(
        'Ansage 3: Nachricht einer Freundin',
        line('B', 'Lena', 'Hallo Sofia, hier ist Lena. Ich stehe schon vor dem Kino, aber der Film fängt erst in einer Stunde an, ich habe mich in der Uhrzeit geirrt. Wollen wir vorher noch etwas trinken? Das Café gegenüber ist offen. Die Karten habe ich schon gekauft, du kannst mir das Geld später geben.'),
        rf('F', 'Sofia muss noch die Karten kaufen.', '"Die Karten habe ich schon gekauft".'),
        mc('b', 'Was möchte Lena jetzt machen?', ['Nach Hause gehen.', 'Mit Sofia ins Café gehen.', 'Einen anderen Film sehen.'], '"Wollen wir vorher noch etwas trinken?"')
      ),
      clip(
        'Ansage 4: Wetterbericht im Radio',
        line('A', 'Sprecher', 'Und jetzt das Wetter für morgen. Im Norden bleibt es den ganzen Tag trocken und sonnig bei zweiundzwanzig Grad. Im Süden beginnt der Tag freundlich, am Nachmittag ziehen aber Wolken auf, und am Abend gibt es kräftige Gewitter. Am Wochenende wird es im ganzen Land deutlich kühler.'),
        rf('R', 'Im Norden regnet es morgen nicht.', '"bleibt es den ganzen Tag trocken".'),
        mc('c', 'Wie wird das Wetter am Wochenende?', ['Wärmer.', 'Nur im Süden schlecht.', 'Überall kälter.'], '"im ganzen Land deutlich kühler".')
      ),
      clip(
        'Ansage 5: Nachricht vom Paketdienst',
        line('A', 'Herr Pohl', 'Guten Tag, hier ist Pohl vom Paketdienst. Ich habe eine Lieferung für Sie, aber es ist niemand zu Hause. Bei den Nachbarn hat auch keiner aufgemacht. Ich bringe das Paket jetzt in die Filiale in der Goethestraße. Dort können Sie es ab morgen zehn Uhr abholen. Vergessen Sie Ihren Ausweis nicht.'),
        rf('F', 'Das Paket liegt jetzt bei den Nachbarn.', 'Los vecinos tampoco abrieron; va a la oficina.'),
        mc('b', 'Was braucht man, um das Paket zu bekommen?', ['Die Rechnung.', 'Einen Ausweis.', 'Eine Unterschrift der Nachbarn.'], '"Vergessen Sie Ihren Ausweis nicht".')
      )
    ],
    t2: {
      title: 'Führung durch eine Schokoladenfabrik (Monolog)',
      lines: [
        line('Narrator', 'Frau Amstutz', 'Guten Morgen und herzlich willkommen in unserer Schokoladenfabrik! Mein Name ist Regula Amstutz. Die Führung dauert heute neunzig Minuten. Am Ende dürfen Sie natürlich auch probieren.'),
        line('Narrator', 'Frau Amstutz', 'Unsere Firma wurde 1908 gegründet, und zwar nicht von einem Koch, sondern von einem Apotheker. Er verkaufte Schokolade zuerst als Medizin gegen Müdigkeit. Erst sein Sohn hat daraus eine richtige Fabrik gemacht.'),
        line('Narrator', 'Frau Amstutz', 'Bevor wir hineingehen, noch ein paar Regeln. Bitte ziehen Sie alle die weißen Mäntel an, und legen Sie Ringe und Uhren ab. Fotografieren dürfen Sie gern, aber nicht in der Halle mit den neuen Maschinen.'),
        line('Narrator', 'Frau Amstutz', 'Heute arbeiten hier hundertzwanzig Menschen. Die meisten Schokoladen verkaufen wir inzwischen nicht in der Schweiz, sondern in Japan. Dort mag man vor allem unsere dunklen Sorten.'),
        line('Narrator', 'Frau Amstutz', 'Nach der Führung haben Sie Zeit für unseren Laden. Mit Ihrer Eintrittskarte bekommen Sie dort zehn Prozent Rabatt. Das Café ist heute leider geschlossen, es wird gerade renoviert. So, dann gehen wir los!')
      ],
      items: [
        mc('c', 'Was ist am Ende der Führung geplant?', ['Ein Film.', 'Ein Gespräch mit dem Chef.', 'Eine Probe der Schokolade.'], '"Am Ende dürfen Sie natürlich auch probieren".'),
        mc('a', 'Was war der Gründer von Beruf?', ['Apotheker.', 'Koch.', 'Bäcker.'], '"nicht von einem Koch, sondern von einem Apotheker".'),
        mc('b', 'Was müssen die Besucher tun?', ['Ihr Handy abgeben.', 'Ihren Schmuck ablegen.', 'Eigene Mäntel mitbringen.'], '"legen Sie Ringe und Uhren ab".'),
        mc('b', 'Wo verkauft die Firma am meisten?', ['In der Schweiz.', 'In Japan.', 'In Deutschland.'], '"nicht in der Schweiz, sondern in Japan".'),
        mc('a', 'Was bekommt man mit der Eintrittskarte?', ['Günstigere Preise im Laden.', 'Einen Kaffee gratis.', 'Eine Tafel Schokolade.'], '"zehn Prozent Rabatt" en la tienda.')
      ]
    },
    t3: {
      title: 'Gespräch im Bus (Multi-Voz: Tobias & Clara)',
      lines: [
        line('A', 'Tobias', 'Clara? Das ist ja eine Überraschung! Ich habe dich seit der Schule nicht mehr gesehen.'),
        line('B', 'Clara', 'Tobias! Stimmt, das ist bestimmt acht Jahre her. Wohnst du wieder hier?'),
        line('A', 'Tobias', 'Seit zwei Monaten. Ich habe in Hamburg studiert und jetzt hier eine Stelle als Lehrer gefunden. Und du?'),
        line('B', 'Clara', 'Ich war nie weg. Ich habe die Bäckerei von meinen Eltern übernommen. Mein Vater hilft noch ab und zu, aber die Chefin bin jetzt ich.'),
        line('A', 'Tobias', 'Wirklich? Du wolltest doch immer Ärztin werden!'),
        line('B', 'Clara', 'Ja, aber ich habe nach zwei Semestern gemerkt, dass Medizin nichts für mich ist. Bereut habe ich das nie. Nur das frühe Aufstehen ist hart. Um drei klingelt der Wecker.'),
        line('A', 'Tobias', 'Oje, das könnte ich nicht. Sag mal, hast du noch Kontakt zu den anderen aus unserer Klasse?'),
        line('B', 'Clara', 'Zu einigen. Im Juni machen wir ein Klassentreffen im Gasthaus am See. Hast du keine Einladung bekommen?'),
        line('A', 'Tobias', 'Nein, wahrscheinlich hattet ihr nur meine alte Adresse. Ich komme aber sehr gern! Soll ich etwas mitbringen?'),
        line('B', 'Clara', 'Ja, Fotos von früher! Um das Essen musst du dich nicht kümmern, das bestellen wir dort. Oh, hier muss ich aussteigen. Gib mir schnell deine Nummer!')
      ],
      items: [
        rf('F', 'Tobias und Clara sehen sich regelmäßig.', 'No se veían desde el colegio, hace unos ocho años.'),
        rf('R', 'Tobias arbeitet jetzt an einer Schule.', '"eine Stelle als Lehrer gefunden".'),
        rf('F', 'Claras Vater leitet die Bäckerei.', '"die Chefin bin jetzt ich"; el padre solo ayuda.'),
        rf('R', 'Clara hat ihr Medizinstudium abgebrochen.', 'Lo dejó tras dos semestres.'),
        rf('F', 'Clara ist mit ihrer Entscheidung unzufrieden.', '"Bereut habe ich das nie".'),
        rf('R', 'Tobias hat von dem Klassentreffen nichts gewusst.', 'No recibió invitación.'),
        rf('F', 'Tobias soll zum Treffen etwas zu essen mitbringen.', 'Solo fotos: "Um das Essen musst du dich nicht kümmern".')
      ]
    },
    t4: {
      title: 'Radiodiskussion: Sollen Innenstädte autofrei werden?',
      speakers: { a: 'Moderatorin', b: 'Herr Wolff (Stadtplaner)', c: 'Frau Jansen (Friseurin)' },
      lines: [
        line('A', 'Moderatorin', 'Guten Abend, liebe Hörerinnen und Hörer. Unsere Stadt plant, die Innenstadt für Autos zu sperren. Bei uns im Studio sind der Stadtplaner Jens Wolff und Frau Jansen, die am Marktplatz einen Friseursalon hat. Herr Wolff, warum soll das Auto weg?'),
        line('B', 'Herr Wolff', 'Weil wir den Platz besser nutzen können. Wo heute Autos parken, könnten Bäume und Bänke stehen. In anderen Städten bleiben die Menschen dann länger im Zentrum und kaufen sogar mehr ein.'),
        line('C', 'Frau Jansen', 'Das mag bei großen Geschäften so sein. Viele meiner Kundinnen sind aber über siebzig. Sie können nicht einen Kilometer zu Fuß gehen und kommen dann gar nicht mehr.'),
        line('B', 'Herr Wolff', 'Für diese Menschen planen wir einen kleinen Elektrobus, der alle zehn Minuten durch das Zentrum fährt. Er soll nichts kosten.'),
        line('C', 'Frau Jansen', 'Das klingt gut, aber solche Versprechen kenne ich. Der neue Radweg sollte auch in einem Jahr fertig sein, und wir warten immer noch.'),
        line('A', 'Moderatorin', 'Eine Hörerin schreibt uns, dass sie nachts Angst hat, ohne Auto nach Hause zu gehen. Was sagen Sie dazu?'),
        line('B', 'Herr Wolff', 'Das nehme ich ernst. Wir wollen deshalb mehr Lampen aufstellen. Und je mehr Leute zu Fuß unterwegs sind, desto sicherer fühlt man sich.'),
        line('C', 'Frau Jansen', 'Gegen weniger Lärm habe ich gar nichts. Aber warum probieren wir es nicht zuerst nur am Samstag aus? Dann sehen wir, ob es funktioniert.'),
        line('A', 'Moderatorin', 'Ein interessanter Vorschlag. Übrigens: Der Stadtrat entscheidet im März, und vorher können alle Bürger ihre Meinung online abgeben.')
      ],
      items: [
        said('b', 'Ohne Autos gibt es mehr Platz für Grün und Sitzplätze.', 'Herr Wolff: "könnten Bäume und Bänke stehen".'),
        said('c', 'Ältere Kunden kommen ohne Auto vielleicht nicht mehr.', 'Frau Jansen habla de sus clientas de más de 70 años.'),
        said('b', 'Es soll einen kostenlosen Bus geben.', 'Herr Wolff: "Er soll nichts kosten".'),
        said('c', 'Die Stadt hält ihre Termine nicht immer ein.', 'Frau Jansen: el carril bici sigue sin acabarse.'),
        said('a', 'Eine Person fühlt sich nachts zu Fuß nicht sicher.', 'La moderadora lee el mensaje de una oyente.'),
        said('b', 'Bessere Beleuchtung soll für mehr Sicherheit sorgen.', 'Herr Wolff: "mehr Lampen aufstellen".'),
        said('c', 'Man sollte die Idee zuerst an einem Tag testen.', 'Frau Jansen propone probar solo los sábados.'),
        said('a', 'Die Einwohner können sich vor der Entscheidung äußern.', 'La moderadora: "können alle Bürger ihre Meinung online abgeben".')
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
      prompt: 'Sie sind vor zwei Wochen in eine neue Wohnung gezogen. Schreiben Sie einer Freundin / einem Freund, die/der Ihnen beim Umzug nicht helfen konnte:',
      bullets: [
        'Beschreiben Sie: Wie ist die neue Wohnung?',
        'Begründen Sie: Was gefällt Ihnen besonders gut oder nicht so gut und warum?',
        'Laden Sie Ihre Freundin / Ihren Freund zu einer kleinen Einweihungsparty ein.'
      ],
      redemittel: [
        'Liebe/r …, endlich habe ich Zeit, dir zu schreiben.',
        'Die Wohnung liegt … und hat …',
        'Besonders gefällt mir, dass …',
        'Leider ist … ein bisschen …, weil …',
        'Ich möchte dich herzlich zu … einladen.',
        'Sag mir bitte Bescheid, ob du kommen kannst.'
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
      prompt: 'Sie haben im Radio eine Sendung zum Thema „Arbeiten im Homeoffice“ gehört. Im Gästebuch der Sendung lesen Sie: „Zu Hause arbeitet man viel besser als im Büro. Büros brauchen wir bald nicht mehr!“ Schreiben Sie Ihre Meinung dazu:',
      bullets: [
        'Sagen Sie, ob Sie der gleichen Meinung sind.',
        'Nennen Sie einen Vorteil und einen Nachteil vom Homeoffice.',
        'Berichten Sie von eigenen Erfahrungen oder von Personen, die Sie kennen.'
      ],
      redemittel: [
        'Ich sehe das ein bisschen anders, denn …',
        'Einerseits spart man …, andererseits …',
        'Zu Hause kann man sich besser/schlechter konzentrieren, weil …',
        'Ein Freund von mir arbeitet …',
        'Meiner Meinung nach wäre … die beste Lösung.'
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
      prompt: 'Sie haben morgen um 9 Uhr ein Vorstellungsgespräch bei Frau Steiner. Sie sind krank geworden. Schreiben Sie eine kurze E-Mail:',
      bullets: ['Entschuldigen Sie sich und erklären Sie, warum Sie nicht kommen können.', 'Bitten Sie höflich um einen neuen Termin.'],
      redemittel: [
        'Sehr geehrte Frau Steiner,',
        'leider muss ich unseren Termin morgen absagen, weil …',
        'Ich habe weiterhin großes Interesse an der Stelle.',
        'Wäre es möglich, das Gespräch auf … zu verschieben?',
        'Ich bitte um Ihr Verständnis und danke Ihnen im Voraus.',
        'Mit freundlichen Grüßen'
      ]
    }
  ],
  sprechen: {
    t1: {
      title: 'Gemeinsam planen: Einen kranken Kollegen besuchen',
      situation: 'Ein Kollege hatte einen Unfall und liegt im Krankenhaus. Sie möchten ihn zusammen mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner besuchen und ihm eine Freude machen.',
      bullets: ['Wann besuchen wir ihn?', 'Wie kommen wir zum Krankenhaus?', 'Was bringen wir mit?', 'Wer sagt den anderen Kollegen Bescheid?'],
      partnerName: 'Jonas',
      openingLine: 'Hallo! Hast du schon gehört, dass Markus im Krankenhaus liegt? Ich finde, wir sollten ihn besuchen. Wann hättest du Zeit?',
      constraints: [
        'Unter der Woche arbeite ich bis 18 Uhr, und die Besuchszeit endet um 19 Uhr.',
        'Blumen sind auf seiner Station nicht erlaubt.',
        'Mein Auto ist gerade in der Werkstatt.'
      ]
    },
    t2Topics: [
      {
        id: '',
        title: 'Sport im Verein oder allein?',
        introQuestion: 'Macht Sport in einer Gruppe mehr Spaß?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta el tema y los puntos de tu charla.', redemittel: ['Ich spreche heute über das Thema …', 'Zuerst erzähle ich …, danach …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: '¿Qué deporte haces o hacías, solo o en grupo?', redemittel: ['Ich selbst mache …', 'Früher war ich in einem Verein, in dem …'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Dónde hace deporte la gente en tu país?', redemittel: ['In Spanien gehen viele Leute …', 'Sportvereine sind bei uns …'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Motivación, horarios, coste, compañía y tu opinión.', redemittel: ['In der Gruppe ist man motivierter, weil …', 'Allein kann man dagegen selbst entscheiden, wann …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Resume, da las gracias e invita a preguntar.', redemittel: ['Das war meine Präsentation. Haben Sie noch Fragen?', 'Vielen Dank fürs Zuhören!'] }
        ]
      },
      {
        id: '',
        title: 'Für die Arbeit in ein anderes Land ziehen?',
        introQuestion: 'Soll man für einen guten Job auswandern?',
        slides: [
          { title: 'Folie 1 · Tema y estructura', prompt: 'Presenta la pregunta y el orden de la charla.', redemittel: ['In meiner Präsentation geht es um die Frage, ob …'] },
          { title: 'Folie 2 · Experiencia personal', prompt: 'Cuenta tus planes o los de alguien que conozcas.', redemittel: ['Ich plane selbst, … zu …', 'Eine Freundin von mir ist nach … gezogen.'] },
          { title: 'Folie 3 · Situación en mi país', prompt: '¿Se va mucha gente? ¿Por qué motivos?', redemittel: ['Viele junge Leute verlassen Spanien, weil …', 'Andere kommen nach einigen Jahren zurück.'] },
          { title: 'Folie 4 · Ventajas, desventajas y opinión', prompt: 'Sueldo, idioma, familia, experiencia y tu opinión.', redemittel: ['Der größte Vorteil ist, dass …', 'Schwierig ist jedoch, dass …', 'Ich würde es trotzdem machen, denn …'] },
          { title: 'Folie 5 · Cierre y gracias', prompt: 'Cierra con una frase personal y despídete.', redemittel: ['Zusammenfassend kann ich sagen, dass …', 'Danke für Ihre Aufmerksamkeit!'] }
        ]
      }
    ],
    t3ReversePresentation: {
      topic: 'Einkaufen auf dem Wochenmarkt',
      speakerName: 'Miriam',
      text: 'Ich möchte über den Wochenmarkt sprechen. Ich gehe jeden Samstag mit meiner Tochter auf den Markt in unserem Viertel. Wir kaufen Obst, Käse und manchmal Blumen. In der Türkei, wo meine Eltern leben, sind die Märkte viel größer, und man verhandelt über den Preis. Ein Vorteil vom Markt ist, dass alles frisch ist und man mit den Verkäufern sprechen kann. Ein Nachteil ist, dass vieles teurer ist als im Supermarkt. Ich finde Märkte wichtig, weil sie eine Stadt lebendig machen.',
      sampleQuestions: ['Was kaufst du lieber im Supermarkt als auf dem Markt?', 'Hast du in der Türkei auch schon mal über den Preis verhandelt?']
    }
  }
});
