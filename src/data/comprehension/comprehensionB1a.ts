import type { ComprehensionExercise } from '../../types';
import { dialogue, hoeren, lesen, line, mc, opinion, rf, who } from './build';

/** Dos lecturas y dos audios por unidad: U16 a U19. */
export const COMPREHENSION_B1A: ComprehensionExercise[] = [
  // --- U16 · Präteritum, Plusquamperfekt, consecuencia ---
  lesen(
    'u16',
    1,
    'Die verlorene Geldbörse',
    [
      {
        text: `Letzten Freitag erlebte ich etwas Unglaubliches. Ich hatte bis sieben Uhr gearbeitet und war sehr müde. Bevor ich nach Hause fuhr, kaufte ich am Bahnhof noch schnell ein Brot. Dann rannte ich zum Zug, denn er stand schon auf dem Gleis.

Erst als der Kontrolleur kam und mein Ticket sehen wollte, bemerkte ich es: Meine Geldbörse war weg! Meine Karten, mein Ausweis und 150 Franken waren darin. Der Kontrolleur war zum Glück freundlich. Er schrieb meinen Namen auf, und ich musste an diesem Abend nichts bezahlen.

Zu Hause rief ich sofort die Bank an und ließ meine Karten sperren. Danach suchte ich noch einmal in allen Taschen, sodass am Ende alles auf dem Boden lag. Nichts! Nachdem ich eine Stunde gesucht hatte, gab ich auf und ging ins Bett.

Am nächsten Morgen klingelte es um halb acht. Vor der Tür stand ein Mädchen, vielleicht zwölf Jahre alt, mit seinem Vater. Die beiden hatten meine Geldbörse vor der Bäckerei gefunden und meine Adresse auf einer Rechnung gelesen. Sie waren extra vierzig Minuten mit dem Zug gefahren! Alles war noch da, auch das Geld.

Ich wollte dem Mädchen fünfzig Franken geben, aber es nahm nur zwanzig. „Das reicht für viel Eis“, sagte es. Danach frühstückten wir zusammen, und seitdem schreiben wir uns manchmal.

Es gibt also noch ehrliche Menschen! Habt ihr auch schon einmal so viel Glück gehabt?

Euer Florian`
      }
    ],
    {
      items: [
        rf('F', 'Florian verlor die Geldbörse im Zug.', 'meine Geldbörse vor der Bäckerei gefunden', 'En el tren solo se dio cuenta. La perdió al comprar el pan.'),
        rf('F', 'Florian musste im Zug eine Strafe bezahlen.', 'ich musste an diesem Abend nichts bezahlen', 'El revisor solo apuntó su nombre.'),
        rf('R', 'Florian telefonierte noch am selben Abend mit seiner Bank.', 'Zu Hause rief ich sofort die Bank an', 'Llamó para bloquear las tarjetas.'),
        rf('F', 'Das Mädchen wohnte in Florians Nähe.', 'vierzig Minuten mit dem Zug gefahren', 'Vivía a cuarenta minutos en tren.'),
        rf('R', 'In der Geldbörse fehlte nichts.', 'Alles war noch da', 'Estaba todo, también el dinero.'),
        rf('R', 'Florian hat noch Kontakt zu der Familie.', 'seitdem schreiben wir uns manchmal', '«seitdem» es «desde entonces».')
      ],
      words: [
        ['die Geldbörse', 'la cartera'],
        ['bemerken', 'darse cuenta'],
        ['eine Karte sperren lassen', 'bloquear una tarjeta'],
        ['aufgeben', 'rendirse'],
        ['klingeln', 'llamar al timbre'],
        ['ehrlich', 'honrado, sincero']
      ]
    }
  ),
  lesen(
    'u16',
    2,
    'Zwei Wanderer nach kalter Nacht gerettet',
    [
      {
        text: `Zwei Studenten aus Freiburg verbrachten die Nacht zum Sonntag in 2.300 Metern Höhe im Freien. Sie waren am Samstagmittag im Tal gestartet, obwohl der Wetterdienst vor Nebel gewarnt hatte. Am Abend wollten sie in einer Berghütte schlafen.

Gegen fünf Uhr kam der Nebel, und die beiden verloren den Weg. Zuerst versuchten sie, auf dem Handy die Karte zu lesen. Weil sie den ganzen Tag gefilmt hatten, war der Akku aber bald leer. Das zweite Handy hatten sie im Auto gelassen.

„Zum Glück hatten wir warme Kleidung dabei“, erzählte Moritz K. (22) später. Die Studenten setzten sich hinter einen großen Felsen, aßen ihre letzte Schokolade und redeten die ganze Nacht miteinander, denn sie wollten auf keinen Fall einschlafen.

In der Hütte machte sich inzwischen die Wirtin Sorgen. Nachdem sie bis neun Uhr auf die Gäste gewartet hatte, rief sie die Bergrettung an. Der Nebel war aber so dicht, dass der Hubschrauber erst am Morgen fliegen konnte. Um halb sieben fanden die Retter die beiden, nur 400 Meter von der Hütte entfernt.

Verletzt war niemand. Nach einem heißen Tee wollten die Studenten sogar weiterwandern. Die Retter waren jedoch dagegen und brachten sie ins Tal zurück.`
      }
    ],
    {
      items: [
        mc('b', 'Die Studenten starteten, …', ['nachdem der Nebel verschwunden war.', 'obwohl schlechtes Wetter angekündigt war.', 'weil das Wetter gut bleiben sollte.'], 'obwohl der Wetterdienst vor Nebel gewarnt hatte', 'Había aviso de niebla antes de salir.'),
        mc('c', 'Warum konnten sie die Karte nicht mehr lesen?', ['Sie hatten sie im Auto vergessen.', 'Es war zu dunkel.', 'Das Handy hatte keinen Strom mehr.'], 'war der Akku aber bald leer', 'En el coche estaba el segundo móvil.'),
        mc('a', 'Was machten die beiden in der Nacht?', ['Sie blieben wach.', 'Sie suchten die Hütte.', 'Sie riefen die Rettung an.'], 'sie wollten auf keinen Fall einschlafen', 'Hablaron toda la noche para no dormirse.'),
        mc('b', 'Wer informierte die Bergrettung?', ['Die Eltern.', 'Die Wirtin.', 'Andere Wanderer.'], 'rief sie die Bergrettung an', '«sie» es la dueña de la cabaña, que los esperaba.'),
        mc('a', 'Wie endete der Ausflug?', ['Die Studenten kamen mit den Rettern ins Tal.', 'Die Studenten wanderten allein weiter.', 'Die Studenten mussten ins Krankenhaus.'], 'brachten sie ins Tal zurück', 'Querían seguir, pero no les dejaron.')
      ],
      words: [
        ['im Freien', 'al aire libre'],
        ['der Nebel', 'la niebla'],
        ['warnen vor', 'avisar de (un peligro)'],
        ['der Felsen', 'la roca'],
        ['die Wirtin', 'la dueña (de un local)'],
        ['dicht', 'espeso, denso'],
        ['der Retter', 'el rescatador']
      ]
    }
  ),
  hoeren(
    'u16',
    2,
    'Im Eisenbahnmuseum',
    [
      {
        lines: [
          line('A', 'Herr Moser', 'Guten Morgen! Mein Name ist Urs Moser, und ich freue mich, dass Sie heute unser Eisenbahnmuseum besuchen. Bevor wir hineingehen, erzähle ich Ihnen etwas über dieses Haus. Bis neunzehnhundertachtundsiebzig war es ein ganz normaler Bahnhof. Dann baute man eine neue Strecke, und hier hielt kein Zug mehr.'),
          line('A', 'Herr Moser', 'Zwanzig Jahre lang stand das Gebäude leer. Die Stadt wollte es schon abreißen. Da gründeten ein paar Freunde einen Verein und sammelten Geld. Ich war damals auch dabei, obwohl ich eigentlich Lehrer bin und nichts von Technik verstand. Nachdem wir drei Jahre gearbeitet hatten, konnten wir das Museum endlich öffnen.'),
          line('A', 'Herr Moser', 'Im ersten Raum sehen Sie den alten Wartesaal. Die Bänke sind noch original. Die große Uhr hatten wir lange gesucht. Schließlich fanden wir sie bei einem Bauern. Er hatte sie in seinem Stall aufgehängt!'),
          line('A', 'Herr Moser', 'Draußen steht unser Lieblingsstück, eine Lokomotive von neunzehnhundertvierundzwanzig. Sie fährt noch, aber nur am ersten Sonntag im Monat. Heute ist Samstag, deshalb können Sie leider nicht mitfahren. Aber Sie dürfen einsteigen und fotografieren.'),
          line('A', 'Herr Moser', 'Nach dem Rundgang gibt es im alten Speisewagen Kaffee und Kuchen. Den Kuchen backen unsere Mitglieder selbst. Das Geld brauchen wir für ein neues Dach. Haben Sie noch Fragen? Dann los!')
        ]
      }
    ],
    {
      items: [
        mc('b', 'Warum brauchte man den Bahnhof nicht mehr?', ['Weil er zu klein war.', 'Weil die Züge auf einer anderen Strecke fuhren.', 'Weil es dort gebrannt hatte.'], 'Dann baute man eine neue Strecke', 'Desde entonces ningún tren paraba allí.'),
        mc('c', 'Was erfahren wir über Herrn Moser?', ['Er hat bei der Bahn gearbeitet.', 'Er ist Techniker von Beruf.', 'Er hat das Museum mit aufgebaut.'], 'Ich war damals auch dabei', 'Es profesor y no entendía de técnica, pero estuvo desde el principio.'),
        mc('a', 'Wo war die große Uhr?', ['In einem Stall.', 'In einem anderen Bahnhof.', 'In einem Geschäft.'], 'Er hatte sie in seinem Stall aufgehängt', 'La tenía un campesino.'),
        mc('b', 'Was können die Besucher heute machen?', ['Mit der Lokomotive fahren.', 'In die Lokomotive einsteigen.', 'Einen Film sehen.'], 'Sie dürfen einsteigen und fotografieren', 'Solo circula el primer domingo del mes.'),
        mc('c', 'Wofür braucht das Museum Geld?', ['Für eine zweite Lokomotive.', 'Für neue Bänke.', 'Für das Dach.'], 'Das Geld brauchen wir für ein neues Dach', 'Lo ganan con el café y los pasteles.')
      ],
      words: [
        ['die Eisenbahn', 'el ferrocarril'],
        ['die Strecke', 'el trayecto, la línea'],
        ['abreißen', 'derribar'],
        ['gründen', 'fundar'],
        ['der Stall', 'el establo'],
        ['das Mitglied', 'el miembro, el socio'],
        ['das Dach', 'el tejado']
      ]
    }
  ),
  hoeren(
    'u16',
    3,
    'Die Hochzeit und der Anzug',
    [
      {
        lines: dialogue(
          { A: 'Stefan', B: 'Petra' },
          `
B Stefan, erzähl mal! Wie war die Hochzeit deines Bruders?
A Schön, aber der Tag begann schrecklich.
B Warum? Was ist passiert?
A Ich hatte am Abend vorher meinen Anzug gebügelt und an die Tür gehängt. Und dann bin ich ohne Anzug losgefahren!
B Nein! Wann hast du das gemerkt?
A Erst als wir schon zwei Stunden gefahren waren. Zurückfahren konnten wir nicht mehr.
B Und was hast du gemacht?
A Meine Frau hat im nächsten Ort ein Geschäft gefunden. Nachdem ich fünf Anzüge anprobiert hatte, habe ich einen blauen gekauft. Er war teuer, aber er passte.
B Seid ihr dann zu spät gekommen?
A Ja, eine Viertelstunde. Aber die Braut war auch noch nicht da! Ihr Auto war unterwegs kaputtgegangen, deshalb kam sie mit dem Taxi.
B Das ist ja wie im Film! Und deine Rede?
A Die hatte ich wochenlang geübt. Aber bevor ich anfing, sprach mein Vater, zwanzig Minuten lang! Danach habe ich nur noch zwei Sätze gesagt.
B Und, haben die Leute geklatscht?
A Ja, lauter als bei meinem Vater! Wir haben bis drei Uhr getanzt, sodass mir am Sonntag alles wehgetan hat.
B Und der alte Anzug?
A Der hängt immer noch an der Tür. Den neuen trage ich jetzt im Büro.`
        )
      }
    ],
    {
      items: [
        rf('F', 'Stefan bemerkte das Problem, bevor er losfuhr.', 'Erst als wir schon zwei Stunden gefahren waren', 'Llevaban ya dos horas de viaje.'),
        rf('R', 'Stefan kaufte sich unterwegs einen Anzug.', 'habe ich einen blauen gekauft', '«einen blauen» es «einen blauen Anzug».'),
        rf('F', 'Stefan kam später als die Braut.', 'die Braut war auch noch nicht da', 'Él llegó tarde, pero la novia aún más.'),
        rf('R', 'Die Braut hatte Probleme mit dem Auto.', 'Ihr Auto war unterwegs kaputtgegangen', 'Tuvo que coger un taxi.'),
        rf('F', 'Stefan hielt eine lange Rede.', 'Danach habe ich nur noch zwei Sätze gesagt', 'La larga fue la de su padre.'),
        rf('R', 'Stefan benutzt den neuen Anzug bei der Arbeit.', 'Den neuen trage ich jetzt im Büro', 'El viejo sigue en la puerta.')
      ],
      words: [
        ['die Hochzeit', 'la boda'],
        ['der Anzug', 'el traje'],
        ['bügeln', 'planchar'],
        ['anprobieren', 'probarse (ropa)'],
        ['passen', 'quedar bien (de talla)'],
        ['die Braut', 'la novia (el día de la boda)'],
        ['die Rede', 'el discurso']
      ]
    }
  ),

  // --- U17 · Pasiva y relativas ---
  lesen(
    'u17',
    5,
    'Regeln für die Waschküche',
    [
      {
        text: `Waschküche – Rosenweg 12

1. Waschtage: Jede Wohnung hat alle zwei Wochen einen festen Waschtag. Der Plan hängt an der Tür. Wer seinen Tag tauschen möchte, spricht direkt mit den Nachbarn. Die Verwaltung muss nicht informiert werden.

2. Zeiten: Es darf von Montag bis Samstag zwischen 7 und 21 Uhr gewaschen werden. An Sonntagen und Feiertagen bleibt die Waschküche geschlossen.

3. Bezahlen: Die Maschinen funktionieren mit einer Karte, die beim Hauswart gekauft werden kann. Dort wird sie auch wieder aufgeladen. Bargeld wird nicht angenommen.

4. Nach dem Waschen: Der Boden wird trocken gewischt und der Filter gereinigt. Wäsche, die am nächsten Morgen noch im Trockenraum hängt, wird vom Hauswart abgenommen und in einen Korb gelegt.

5. Probleme: Wenn eine Maschine kaputt ist, rufen Sie bitte sofort den Hauswart an. Versuchen Sie nicht, sie selbst zu reparieren. Für Kleidung, die in der Maschine beschädigt wird, bezahlt die Verwaltung nicht.

6. Ordnung: Fahrräder, Schuhe und Möbel dürfen hier nicht abgestellt werden.`
      }
    ],
    {
      items: [
        mc('a', 'Wer an einem anderen Tag waschen möchte, …', ['fragt die Nachbarn.', 'schreibt der Verwaltung.', 'ruft den Hauswart an.'], 'spricht direkt mit den Nachbarn', 'No hace falta avisar a la administración.'),
        mc('b', 'Am Sonntag …', ['darf man nur bis 21 Uhr waschen.', 'darf niemand waschen.', 'darf man mit Bargeld bezahlen.'], 'An Sonntagen und Feiertagen bleibt die Waschküche geschlossen', 'El horario hasta las 21 es de lunes a sábado.'),
        mc('c', 'Die Karte für die Maschinen …', ['ist für alle Mieter gratis.', 'liegt neben der Maschine.', 'bekommt man beim Hauswart.'], 'die beim Hauswart gekauft werden kann', 'Se la compras al conserje y él la recarga.'),
        mc('a', 'Wenn die Wäsche zu lange hängt, …', ['nimmt der Hauswart sie ab.', 'muss man eine Strafe bezahlen.', 'verliert man seinen Waschtag.'], 'wird vom Hauswart abgenommen', 'La pone en una cesta.'),
        mc('b', 'Wenn eine Maschine nicht funktioniert, soll man …', ['sie selbst reparieren.', 'den Hauswart informieren.', 'einen neuen Termin machen.'], 'rufen Sie bitte sofort den Hauswart an', 'Repararla uno mismo está expresamente desaconsejado.')
      ],
      words: [
        ['die Waschküche', 'el cuarto de lavadoras (común)'],
        ['tauschen', 'cambiar, intercambiar'],
        ['der Hauswart', 'el conserje (en Alemania, Hausmeister)'],
        ['aufladen', 'recargar'],
        ['wischen', 'fregar, pasar el trapo'],
        ['die Wäsche', 'la colada'],
        ['der Korb', 'la cesta'],
        ['beschädigen', 'dañar']
      ]
    }
  ),
  lesen(
    'u17',
    2,
    'Aus alten Segeln werden Taschen',
    [
      {
        text: `In einer kleinen Werkstatt in Kiel riecht es nach Meer. Hier werden aus alten Segeln Taschen genäht, die inzwischen in ganz Europa verkauft werden. Die Idee hatte Wiebke Hansen, deren Vater dreißig Jahre lang Fischer war. „Im Hafen wurden jedes Jahr Hunderte Segel weggeworfen“, erzählt sie. „Dabei war der Stoff noch gut. Das hat mich gestört.“

Angefangen hat sie am Küchentisch mit der Nähmaschine ihrer Großmutter. Die ersten zwanzig Taschen wurden auf einem Weihnachtsmarkt verkauft, alle an einem einzigen Nachmittag. Heute arbeiten elf Personen in der Werkstatt. Einige von ihnen hatten vorher lange keine Stelle gefunden, weil sie über fünfzig oder krank waren. „Das sind die Kollegen, denen ich am meisten vertraue“, sagt die Chefin.

Bevor ein Segel zerschnitten wird, muss es gründlich gewaschen werden. Das ist die schwerste Arbeit. Weil kein Segel wie das andere ist, gibt es keine Tasche zweimal. Billig sind sie nicht: Die kleinste kostet 75 Euro. Dafür wird jede Tasche kostenlos repariert, wenn einmal etwas kaputtgeht.

Vor zwei Jahren wollte eine große Modefirma die Idee kaufen. Wiebke Hansen sagte Nein. „Die Taschen sollten dann in Asien produziert werden. Das wären nicht mehr meine Taschen gewesen.“ Stattdessen plant sie jetzt etwas Neues: Jacken aus alten Zelten, die nach Musikfestivals liegen bleiben.`
      }
    ],
    {
      items: [
        mc('b', 'Warum hat Wiebke Hansen mit den Taschen angefangen?', ['Weil sie keine Arbeit hatte.', 'Weil gutes Material im Müll landete.', 'Weil ihr Vater das wollte.'], 'wurden jedes Jahr Hunderte Segel weggeworfen', 'Le molestaba que se tirara tela todavía buena.'),
        mc('a', 'Was erfahren wir über die Mitarbeiter?', ['Einige hatten lange nach Arbeit gesucht.', 'Die meisten waren früher Fischer.', 'Alle arbeiten zu Hause.'], 'hatten vorher lange keine Stelle gefunden', 'El pescador era el padre de Wiebke.'),
        mc('c', 'Was ist an den Taschen besonders?', ['Sie sind sehr günstig.', 'Sie sind alle gleich groß.', 'Jede sieht anders aus.'], 'gibt es keine Tasche zweimal', 'Cada vela es distinta. Baratas no son.'),
        mc('b', 'Was passiert, wenn eine Tasche kaputtgeht?', ['Man bekommt eine neue.', 'Sie wird gratis repariert.', 'Die Reparatur kostet 75 Euro.'], 'wird jede Tasche kostenlos repariert', '75 euros es el precio de la más pequeña.'),
        mc('a', 'Warum hat Wiebke Hansen die Idee nicht verkauft?', ['Die Taschen sollten im Ausland gemacht werden.', 'Die Firma wollte zu wenig bezahlen.', 'Die Firma wollte Jacken produzieren.'], 'Die Taschen sollten dann in Asien produziert werden', 'Del dinero no se dice nada; las chaquetas son idea de ella.')
      ],
      words: [
        ['die Werkstatt', 'el taller'],
        ['das Segel', 'la vela (de barco)'],
        ['der Hafen', 'el puerto'],
        ['stören', 'molestar'],
        ['vertrauen + Dativ', 'confiar en'],
        ['zerschneiden', 'cortar en trozos'],
        ['gründlich', 'a fondo']
      ]
    }
  ),
  hoeren(
    'u17',
    1,
    'Drei Ansagen',
    [
      {
        title: 'Durchsage im Zug',
        lines: [
          line('A', 'Sprecher', 'Sehr geehrte Fahrgäste, zwischen Olten und Aarau wird heute gebaut. Unser Zug wird deshalb über eine andere Strecke geleitet und kommt etwa fünfundzwanzig Minuten später in Zürich an. Fahrgäste, die nach Aarau möchten, steigen bitte in Olten aus. Dort wartet vor dem Bahnhof ein Bus. Ihre Fahrkarte ist auch im Bus gültig.')
        ],
        items: [
          rf('F', 'Der Zug hält heute auch in Aarau.', 'steigen bitte in Olten aus', 'El tren va por otra vía.'),
          mc('b', 'Was gilt für Fahrgäste nach Aarau?', ['Sie brauchen eine neue Fahrkarte.', 'Sie fahren mit dem Bus weiter.', 'Sie warten auf den nächsten Zug.'], 'Dort wartet vor dem Bahnhof ein Bus', 'El billete de tren vale también en el autobús.')
        ]
      },
      {
        title: 'Nachricht vom Fahrradgeschäft',
        lines: [
          line('B', 'Frau Amrein', 'Guten Tag, Herr Pérez, hier ist Amrein vom Fahrradgeschäft. Es geht um das Fahrrad, das Sie am Montag gebracht haben. Die Bremsen wurden repariert, und das Licht funktioniert wieder. Dabei haben wir gesehen, dass auch der hintere Reifen bald ersetzt werden muss. Das haben wir noch nicht gemacht, weil wir Sie zuerst fragen wollten. Rufen Sie uns bitte an, bevor Sie vorbeikommen.')
        ],
        items: [
          rf('F', 'Der hintere Reifen wurde schon gewechselt.', 'Das haben wir noch nicht gemacht', 'Reparados están los frenos y la luz.'),
          mc('c', 'Warum soll Herr Pérez anrufen?', ['Weil das Licht noch nicht funktioniert.', 'Weil er die Rechnung nicht bezahlt hat.', 'Weil er etwas entscheiden muss.'], 'weil wir Sie zuerst fragen wollten', 'Tiene que decir si cambian la rueda.')
        ]
      },
      {
        title: 'Tipp im Radio',
        lines: [
          line('B', 'Sprecherin', 'Und hier noch ein Tipp für das Wochenende: Am Samstag wird im Stadtpark das Sommerkino eröffnet. Gezeigt wird ein Film, den viele von Ihnen kennen: „Das Boot im Nebel“. Der Eintritt ist frei, aber Stühle gibt es nicht. Bringen Sie also eine Decke mit. Wenn es regnet, wird der Film in der Stadthalle gezeigt. Der Film beginnt, sobald es dunkel ist, ungefähr um halb zehn.')
        ],
        items: [
          rf('R', 'Das Sommerkino kostet nichts.', 'Der Eintritt ist frei', '«frei» aquí es gratis.'),
          mc('b', 'Was sollen die Besucher mitbringen?', ['Einen Stuhl.', 'Eine Decke.', 'Einen Regenschirm.'], 'Bringen Sie also eine Decke mit', 'Si llueve, la película se pone bajo techo.')
        ]
      }
    ],
    {
      words: [
        ['gültig', 'válido'],
        ['die Bremse', 'el freno'],
        ['der Reifen', 'el neumático'],
        ['ersetzen', 'sustituir'],
        ['eröffnen', 'inaugurar'],
        ['die Decke', 'la manta']
      ]
    }
  ),
  hoeren(
    'u17',
    3,
    'Die Bäder werden renoviert',
    [
      {
        lines: dialogue(
          { A: 'Herr Kaiser', B: 'Frau Lorenz' },
          `
B Guten Morgen, Herr Kaiser. Haben Sie den Brief von der Verwaltung gelesen?
A Den, der gestern im Briefkasten lag? Nein, noch nicht. Was steht denn drin?
B Dass im März alle Bäder renoviert werden.
A Alle? Mein Bad wurde doch erst vor drei Jahren gemacht!
B Dann haben Sie Glück. Im Brief steht, dass Wohnungen mit einem neuen Bad nur kontrolliert werden.
A Gott sei Dank! Und bei Ihnen?
B Bei mir dauert es drei Wochen. In dieser Zeit kann ich nicht duschen. Für die Mieter wird im Hof ein Container mit Duschen aufgestellt.
A Im Hof? Im März? Das ist ja furchtbar kalt. Sie können gern bei mir duschen.
B Das ist wirklich nett von Ihnen! Aber meine Schwester, die gleich um die Ecke wohnt, hat mich schon eingeladen. Ich wohne in der Zeit bei ihr.
A Und was ist mit der Miete? Müssen wir dann mehr bezahlen?
B Ja, vierzig Franken im Monat. Aber erst ab Oktober.
A Das geht ja noch. Ich hatte Angst, dass es mehr ist.
B Ich auch. Ach, und am Donnerstag gibt es eine Versammlung, bei der Fragen beantwortet werden. Kommen Sie?
A Am Donnerstag bin ich bei meinem Sohn. Können Sie mir danach erzählen, was gesagt wurde?
B Natürlich. Kommen Sie doch am Freitag auf einen Kaffee vorbei.
A Das mache ich gern!`
        )
      }
    ],
    {
      items: [
        rf('R', 'Herr Kaiser weiß noch nicht, was im Brief steht.', 'Nein, noch nicht', 'No lo ha leído: se lo cuenta su vecina.'),
        rf('R', 'Das Bad von Herrn Kaiser wird nicht renoviert.', 'dass Wohnungen mit einem neuen Bad nur kontrolliert werden', 'El suyo tiene solo tres años.'),
        rf('F', 'Frau Lorenz duscht in dieser Zeit bei Herrn Kaiser.', 'Ich wohne in der Zeit bei ihr', 'Se va a casa de su hermana.'),
        rf('R', 'Die Miete wird im Herbst höher.', 'Aber erst ab Oktober', 'Octubre es otoño: sube 40 francos.'),
        rf('F', 'Herr Kaiser geht am Donnerstag zur Versammlung.', 'Am Donnerstag bin ich bei meinem Sohn', 'Ese día no puede.'),
        rf('R', 'Herr Kaiser besucht Frau Lorenz am Freitag.', 'Kommen Sie doch am Freitag auf einen Kaffee vorbei', 'Él acepta: «Das mache ich gern!»')
      ],
      words: [
        ['der Briefkasten', 'el buzón'],
        ['der Mieter', 'el inquilino'],
        ['um die Ecke', 'a la vuelta de la esquina'],
        ['Das geht ja noch.', 'Bueno, no está tan mal.'],
        ['die Versammlung', 'la reunión'],
        ['vorbeikommen', 'pasarse (por un sitio)']
      ]
    }
  ),

  // --- U18 · Modales, cortesía, genitivo, trámites ---
  lesen(
    'u18',
    5,
    'Neu in der Gemeinde Seewil',
    [
      {
        text: `Anmeldung: Wer nach Seewil zieht, muss sich innerhalb von 14 Tagen nach dem Umzug persönlich bei der Einwohnerkontrolle anmelden. Eine Anmeldung per Telefon oder E-Mail ist nicht möglich. Familien müssen nicht alle zusammen kommen: Ein Elternteil kann die Kinder anmelden.

Dokumente: Bringen Sie bitte Pass oder Identitätskarte, den Mietvertrag und ein Foto für jede Person ab 16 Jahren mit. Wer verheiratet ist, braucht auch den Eheschein. Fehlt ein Dokument, können Sie es innerhalb eines Monats per Post schicken.

Krankenkasse: Innerhalb von drei Monaten müssen Sie eine Krankenversicherung haben. Welche Kasse Sie wählen, entscheiden Sie selbst. Die Gemeinde darf Ihnen keine empfehlen.

Öffnungszeiten: Montag bis Freitag von 8 bis 12 Uhr, am Mittwoch auch von 14 bis 18 Uhr. Während der Schulferien bleibt das Büro am Nachmittag geschlossen.

Kosten: Die Anmeldung kostet 20 Franken pro Person. Für Kinder unter 16 Jahren ist sie gratis.

Sprachkurse: Trotz der großen Nachfrage gibt es im Abendkurs noch freie Plätze. Fragen Sie bei der Anmeldung danach.`
      }
    ],
    {
      items: [
        mc('b', 'Die Anmeldung muss man …', ['telefonisch machen.', 'persönlich machen.', 'vor dem Umzug machen.'], 'persönlich bei der Einwohnerkontrolle anmelden', 'Ni por teléfono ni por correo, y después de mudarse.'),
        mc('a', 'Wenn ein Dokument fehlt, …', ['kann man es später schicken.', 'muss man noch einmal kommen.', 'bezahlt man 20 Franken mehr.'], 'können Sie es innerhalb eines Monats per Post schicken', 'Hay un mes de plazo.'),
        mc('c', 'Die Krankenkasse …', ['wird von der Gemeinde empfohlen.', 'braucht man schon bei der Anmeldung.', 'kann man frei wählen.'], 'Welche Kasse Sie wählen, entscheiden Sie selbst', 'El ayuntamiento no puede recomendar ninguna y hay tres meses.'),
        mc('a', 'In den Schulferien kann man …', ['sich nur am Vormittag anmelden.', 'sich nur am Mittwoch anmelden.', 'sich nicht anmelden.'], 'Während der Schulferien bleibt das Büro am Nachmittag geschlossen', 'Por la mañana sigue abierto.'),
        mc('c', 'Für ein zehnjähriges Kind …', ['braucht man ein Foto.', 'kostet die Anmeldung 20 Franken.', 'muss man nichts bezahlen.'], 'Für Kinder unter 16 Jahren ist sie gratis', 'La foto también se pide solo a partir de 16 años.')
      ],
      words: [
        ['die Gemeinde', 'el municipio, el ayuntamiento'],
        ['der Elternteil', 'uno de los padres'],
        ['der Eheschein', 'el certificado de matrimonio'],
        ['wählen', 'elegir'],
        ['die Nachfrage', 'la demanda'],
        ['innerhalb', 'dentro de (un plazo)']
      ]
    }
  ),
  lesen(
    'u18',
    1,
    'Meine ersten Wochen in Bern',
    [
      {
        text: `Hallo zusammen!

Seit sechs Wochen lebe ich in Bern, und heute möchte ich euch von meinen ersten Tagen erzählen.

Das größte Problem war die Wohnung. Wegen der hohen Mieten suchte ich ein Zimmer in einer Wohngemeinschaft. Auf meine ersten zwanzig Nachrichten antwortete fast niemand. Dann riet mir eine Kollegin, einen persönlichen Brief mit Foto zu schreiben. Innerhalb einer Woche hatte ich drei Besichtigungen! Jetzt wohne ich mit zwei Krankenpflegern zusammen, die oft nachts arbeiten.

Vor dem Termin bei der Gemeinde hatte ich große Angst. Zu Hause hatte ich Sätze wie „Könnten Sie das bitte wiederholen?“ geübt. Ich brauchte sie nicht: Die Beamtin sprach langsam und lächelte sogar. Nur mein Mietvertrag fehlte, aber den durfte ich später schicken.

Schwieriger ist der Alltag. Während der Mittagspause sprechen meine Kollegen Dialekt, und ich verstehe trotz meines Deutschkurses höchstens die Hälfte. Ich könnte sie bitten, Hochdeutsch zu sprechen. Aber das möchte ich nicht, denn ich will mich an den Dialekt gewöhnen. Deshalb höre ich jeden Abend Berner Radio.

Einen Fehler habe ich auch gemacht: An einem Sonntag brachte ich alte Flaschen zum Container. Das darf man hier nicht, weil es zu laut ist! Eine Nachbarin erklärte es mir freundlich, und zum Glück musste ich keine Strafe bezahlen.

Was würdet ihr mir noch empfehlen?

Euer Adrián`
      }
    ],
    {
      items: [
        rf('F', 'Adrián bekam am Anfang viele Antworten auf seine Nachrichten.', 'antwortete fast niemand', 'Con los primeros veinte mensajes no tuvo suerte.'),
        rf('R', 'Der Rat einer Kollegin war für Adrián nützlich.', 'Innerhalb einer Woche hatte ich drei Besichtigungen', 'Funcionó escribir una carta personal con foto.'),
        rf('F', 'Das Gespräch bei der Gemeinde war schwieriger als erwartet.', 'Die Beamtin sprach langsam und lächelte sogar', 'Tenía miedo, pero fue fácil.'),
        rf('F', 'Adrián hat seine Kollegen gebeten, Hochdeutsch zu sprechen.', 'Aber das möchte ich nicht', 'Podría hacerlo («könnte»), pero no quiere.'),
        rf('R', 'Adrián versucht, den Dialekt besser zu verstehen.', 'Deshalb höre ich jeden Abend Berner Radio', 'Escucha la radio de Berna para acostumbrarse.'),
        rf('F', 'Adrián musste wegen der Flaschen eine Strafe bezahlen.', 'zum Glück musste ich keine Strafe bezahlen', 'Una vecina se lo explicó con amabilidad.')
      ],
      words: [
        ['die Wohngemeinschaft (WG)', 'el piso compartido'],
        ['raten', 'aconsejar'],
        ['der Krankenpfleger', 'el enfermero'],
        ['die Beamtin', 'la funcionaria'],
        ['lächeln', 'sonreír'],
        ['sich gewöhnen an', 'acostumbrarse a'],
        ['höchstens', 'como mucho']
      ]
    }
  ),
  hoeren(
    'u18',
    1,
    'Drei wichtige Nachrichten',
    [
      {
        title: 'Nachricht von der Bank',
        lines: [
          line('B', 'Frau Steiner', 'Guten Tag, Herr Navarro, hier spricht Steiner von der Kantonalbank. Vielen Dank für Ihre Anfrage. Sie möchten bei uns ein Konto eröffnen. Dafür brauchen wir noch eine Kopie Ihres Passes. Den Arbeitsvertrag haben wir schon bekommen. Sie müssen nicht zu uns kommen, Sie können uns die Kopie auch per E-Mail schicken. Ihre Karte erhalten Sie dann innerhalb einer Woche per Post.')
        ],
        items: [
          rf('F', 'Herr Navarro muss in die Bank kommen.', 'Sie müssen nicht zu uns kommen', '«nicht müssen» es «no hace falta».'),
          mc('b', 'Was braucht die Bank noch?', ['Den Arbeitsvertrag.', 'Eine Kopie des Passes.', 'Eine Unterschrift.'], 'Dafür brauchen wir noch eine Kopie Ihres Passes', 'El contrato de trabajo ya lo tienen.')
        ]
      },
      {
        title: 'Nachricht von einer Firma',
        lines: [
          line('A', 'Herr Odermatt', 'Guten Tag, Frau Conti, hier ist Odermatt von der Firma Velotech. Ihre Bewerbung hat uns sehr gut gefallen, und wir würden Sie gern kennenlernen. Hätten Sie am Dienstag um vierzehn Uhr Zeit? Das Gespräch würde etwa eine Stunde dauern. Wegen des Umbaus ist unser Haupteingang geschlossen. Nehmen Sie bitte die Tür neben der Post. Könnten Sie mir den Termin bis morgen bestätigen?')
        ],
        items: [
          rf('R', 'Die Firma lädt Frau Conti zu einem Gespräch ein.', 'wir würden Sie gern kennenlernen', 'Les ha gustado su solicitud.'),
          mc('c', 'Was soll Frau Conti bis morgen tun?', ['Ihre Bewerbung schicken.', 'In die Firma kommen.', 'Sagen, ob sie kommt.'], 'Könnten Sie mir den Termin bis morgen bestätigen?', '«bestätigen» es confirmar. La entrevista es el martes.')
        ]
      },
      {
        title: 'Meldung im Radio',
        lines: [
          line('A', 'Sprecher', 'Eine Meldung der Polizei: Wegen des starken Schneefalls sind mehrere Straßen im Berner Oberland gesperrt. Autofahrer sollten heute auf den Zug umsteigen. Die Züge fahren trotz des Wetters pünktlich. Wer unbedingt mit dem Auto fahren muss, braucht Winterreifen. Die Straßen bleiben wahrscheinlich bis morgen Mittag geschlossen.')
        ],
        items: [
          rf('F', 'Auch die Züge haben Verspätung.', 'Die Züge fahren trotz des Wetters pünktlich', '«trotz» es «a pesar de»: van puntuales.'),
          mc('a', 'Was empfiehlt die Polizei?', ['Mit dem Zug zu fahren.', 'Zu Hause zu bleiben.', 'Bis morgen Mittag zu warten.'], 'Autofahrer sollten heute auf den Zug umsteigen', 'El mediodía de mañana es cuando se abrirán las carreteras.')
        ]
      }
    ],
    {
      words: [
        ['ein Konto eröffnen', 'abrir una cuenta'],
        ['erhalten', 'recibir'],
        ['der Umbau', 'la reforma, las obras'],
        ['bestätigen', 'confirmar'],
        ['gesperrt', 'cortado, cerrado'],
        ['umsteigen auf', 'pasarse a']
      ]
    }
  ),
  hoeren(
    'u18',
    2,
    'Informationsabend für neue Einwohner',
    [
      {
        lines: [
          line('B', 'Frau Gerber', 'Guten Abend, meine Damen und Herren. Im Namen der Gemeinde begrüße ich Sie herzlich. Ich heiße Regula Gerber und bin für die neuen Einwohner zuständig. Eigentlich sollte heute der Gemeindepräsident sprechen. Wegen einer Grippe liegt er aber im Bett. Deshalb müssen Sie heute mit mir zufrieden sein.'),
          line('B', 'Frau Gerber', 'Beginnen wir mit dem Abfall, dazu gibt es immer die meisten Fragen. In unserer Gemeinde brauchen Sie spezielle blaue Säcke. Sie sind teuer, aber die Gebühr ist darin schon enthalten. Sie bekommen die Säcke in jedem Supermarkt, nicht bei uns im Büro. Stellen Sie sie bitte erst am Dienstagmorgen auf die Straße und nicht schon am Abend vorher, sonst kommen die Füchse.'),
          line('B', 'Frau Gerber', 'Nun zum Verkehr. Während der Woche fährt der Bus alle fünfzehn Minuten, am Wochenende nur jede Stunde. Innerhalb des ersten Monats dürfen Sie den Bus kostenlos benutzen. Die Karte dafür liegt in der Mappe, die Sie am Eingang bekommen haben.'),
          line('B', 'Frau Gerber', 'Viele möchten wissen, wie man hier Leute kennenlernt. Mein Rat: Gehen Sie in einen Verein! Es gibt bei uns über vierzig. Sie müssen nicht singen oder Fußball spielen können. Der Kochclub sucht zum Beispiel dringend Leute, die gern essen.'),
          line('B', 'Frau Gerber', 'Zum Schluss noch ein Termin: Am ersten September findet unser Dorffest statt. Und nun lade ich Sie zu einem Glas Wein ein. Ihre Fragen beantworte ich gern dabei.')
        ]
      }
    ],
    {
      items: [
        mc('a', 'Warum spricht heute Frau Gerber?', ['Weil der Präsident krank ist.', 'Weil der Präsident Ferien hat.', 'Weil sie die neue Präsidentin ist.'], 'Wegen einer Grippe liegt er aber im Bett', 'El alcalde tiene la gripe.'),
        mc('b', 'Wo kauft man die blauen Säcke?', ['Bei der Gemeinde.', 'Im Supermarkt.', 'Im Internet.'], 'Sie bekommen die Säcke in jedem Supermarkt', 'En la oficina municipal no los venden.'),
        mc('c', 'Wann soll man den Abfall auf die Straße stellen?', ['Am Montagabend.', 'Am Dienstagabend.', 'Am Dienstagmorgen.'], 'erst am Dienstagmorgen auf die Straße', 'La noche anterior no, por los zorros.'),
        mc('b', 'Was ist im ersten Monat gratis?', ['Der Sprachkurs.', 'Der Bus.', 'Der Kochclub.'], 'dürfen Sie den Bus kostenlos benutzen', 'La tarjeta está en la carpeta de la entrada.'),
        mc('a', 'Was empfiehlt Frau Gerber, um Leute kennenzulernen?', ['In einen Verein zu gehen.', 'Eine Sprache zu lernen.', 'Für die Nachbarn zu kochen.'], 'Gehen Sie in einen Verein!', 'Hay más de cuarenta y no hace falta saber nada especial.')
      ],
      words: [
        ['zuständig für', 'encargado de'],
        ['die Grippe', 'la gripe'],
        ['der Abfall', 'la basura'],
        ['die Gebühr', 'la tasa'],
        ['der Fuchs', 'el zorro'],
        ['die Mappe', 'la carpeta'],
        ['der Verein', 'la asociación, el club']
      ]
    }
  ),

  // --- U19 · Finalidad, Konjunktiv II, n-Deklination ---
  lesen(
    'u19',
    4,
    'Ein freies Jahr nach der Schule?',
    [
      opinion('Meret, 20, Aarau', 'Nach der Schule wusste ich überhaupt nicht, was ich studieren wollte. Deshalb habe ich acht Monate auf einem Bauernhof in Kanada gearbeitet. Wenn ich sofort an die Uni gegangen wäre, hätte ich bestimmt das falsche Fach gewählt.', 'Ja', 'hätte ich bestimmt das falsche Fach gewählt', 'Condición irreal: gracias al año libre no se equivocó.'),
      opinion('Holger, 54, Bremen', 'Mein Sohn liegt seit Juni auf dem Sofa, um „sich selbst zu finden“. Gefunden hat er bis jetzt nur den Kühlschrank. An seiner Stelle würde ich sofort eine Ausbildung beginnen. Reisen kann man auch in den Ferien.', 'Nein', 'würde ich sofort eine Ausbildung beginnen', 'Habla con ironía de su hijo.'),
      opinion('Tamara, 31, Wien', 'Ich arbeite in der Personalabteilung. Viele Bewerber haben Angst, dass ein Jahr Pause im Lebenslauf schlecht aussieht. Bei uns ist das kein Nachteil, im Gegenteil: Solche Leute sind oft selbstständiger. Ich würde jedem dazu raten.', 'Ja', 'Ich würde jedem dazu raten', 'El miedo es de los candidatos, no suyo.'),
      opinion('Emil, 19, Erfurt', 'Alle meine Freunde machen eine Weltreise. Das klingt toll, aber wer bezahlt das? Ich müsste fast das ganze Jahr arbeiten, um zwei Monate wegzufahren. Das lohnt sich nicht. Ich fange lieber gleich mit dem Studium an, damit ich früher Geld verdiene.', 'Nein', 'Das lohnt sich nicht', 'Suena bien, pero no le compensa.'),
      opinion('Ursula, 68, Chur', 'Zu meiner Zeit gab es so etwas nicht, und ich hätte auch nicht den Mut gehabt. Heute denke ich: schade! Die jungen Leute müssen später noch über vierzig Jahre arbeiten. Da schadet es nicht, vorher etwas anderes zu sehen.', 'Ja', 'Da schadet es nicht, vorher etwas anderes zu sehen', 'Lamenta no haberlo hecho.'),
      opinion('Karim, 26, Essen', 'Ich habe nach dem Abitur ein Jahr Pause gemacht, um Geld zu verdienen und dann zu reisen. Das Reisen war super. Aber danach war es für mich furchtbar schwer, wieder zu lernen. Noch einmal würde ich das nicht machen.', 'Nein', 'Noch einmal würde ich das nicht machen', 'Lo disfrutó, pero su conclusión es negativa.')
    ],
    {
      question: 'Viele junge Leute machen nach der Schule ein Jahr Pause. Ist die Person dafür?',
      words: [
        ['das Fach', 'la asignatura, la carrera'],
        ['die Ausbildung', 'la formación profesional'],
        ['der Lebenslauf', 'el currículum'],
        ['im Gegenteil', 'al contrario'],
        ['sich lohnen', 'merecer la pena'],
        ['der Mut', 'el valor'],
        ['schaden', 'perjudicar, venir mal']
      ]
    }
  ),
  lesen(
    'u19',
    2,
    'Zwei Sprachen, ein Kaffee',
    [
      {
        text: `Jeden Donnerstag um sechs sitzen Elena aus Valencia und Martin aus Winterthur im selben Café. Die ersten dreißig Minuten sprechen sie nur Deutsch, danach nur Spanisch. Auf dem Tisch steht ein kleiner Wecker, damit beide Sprachen gleich viel Zeit bekommen. „Ohne Wecker würden wir immer Deutsch sprechen“, sagt Martin und lacht. „Elena ist viel fleißiger als ich.“

Gefunden haben sich die beiden über eine Internetseite der Universität. Dort sind zurzeit 900 Personen angemeldet. Man schreibt, welche Sprache man spricht und welche man lernen möchte, und bekommt innerhalb weniger Tage einen Vorschlag. Das Angebot kostet nichts und ist nicht nur für Studenten da.

Die Sprachlehrerin Ruth Egli findet solche Tandems sinnvoll, sieht aber auch Grenzen. „Ein Tandempartner ist kein Lehrer. Er hört, dass etwas falsch ist, aber er kann oft nicht erklären, warum.“ Sie empfiehlt deshalb, zusätzlich einen Kurs zu besuchen. Außerdem sollte man sich vor jedem Treffen ein Thema überlegen. Sonst redet man jedes Mal über das Wetter.

Und wenn es mit dem Partner nicht klappt? Das passiert ungefähr bei jedem dritten Paar, meistens weil einer keine Zeit mehr hat. Elena hatte vor Martin schon zwei andere Partner. „Wenn ich nach dem ersten aufgehört hätte, hätte ich nie so viel gelernt“, sagt sie. Im Sommer fahren die beiden nach Valencia, um dort eine Woche lang nur Spanisch zu sprechen.`
      }
    ],
    {
      items: [
        mc('b', 'Wozu steht der Wecker auf dem Tisch?', ['Damit sie pünktlich nach Hause gehen.', 'Damit sie nicht nur eine Sprache sprechen.', 'Damit sie schneller sprechen.'], 'damit beide Sprachen gleich viel Zeit bekommen', 'Sin él hablarían siempre alemán.'),
        mc('c', 'Wer darf das Angebot der Universität nutzen?', ['Nur Studenten.', 'Nur Personen, die einen Kurs besuchen.', 'Alle, die eine Sprache lernen möchten.'], 'ist nicht nur für Studenten da', 'Es gratis y está abierto a todos.'),
        mc('a', 'Was ist für Ruth Egli ein Problem?', ['Tandempartner können Fehler oft nicht erklären.', 'Tandempartner sprechen zu schnell.', 'Tandempartner sind schwer zu finden.'], 'er kann oft nicht erklären, warum', 'Por eso aconseja hacer además un curso.'),
        mc('b', 'Was soll man vor einem Treffen tun?', ['Neue Wörter lernen.', 'Ein Thema aussuchen.', 'Einen Text lesen.'], 'vor jedem Treffen ein Thema überlegen', 'Si no, se acaba hablando del tiempo.'),
        mc('c', 'Was erfahren wir über Elena?', ['Martin ist ihr erster Tandempartner.', 'Sie wohnt jetzt in Valencia.', 'Sie hat nicht sofort den richtigen Partner gefunden.'], 'Elena hatte vor Martin schon zwei andere Partner', 'Martin es el tercero.')
      ],
      words: [
        ['der Wecker', 'el despertador'],
        ['fleißig', 'trabajador, aplicado'],
        ['der Vorschlag', 'la propuesta'],
        ['die Grenze', 'el límite, la frontera'],
        ['zusätzlich', 'además'],
        ['sich etwas überlegen', 'pensar algo'],
        ['klappen', 'funcionar, salir bien']
      ]
    }
  ),
  hoeren(
    'u19',
    3,
    'Soll ich die Stelle wechseln?',
    [
      {
        lines: dialogue(
          { A: 'Markus', B: 'Julia' },
          `
B Markus, du siehst aber nachdenklich aus. Ist alles in Ordnung?
A Ja, ja. Ich habe ein Angebot von einem alten Kollegen bekommen. Er hat in Basel eine Firma gegründet und möchte, dass ich mitarbeite.
B Das ist doch toll! Würdest du dort mehr verdienen?
A Nein, am Anfang sogar etwas weniger. Aber ich könnte ein eigenes Team leiten.
B Und warum zögerst du?
A Meine Frau hat hier eine Stelle, die ihr sehr gefällt. Wenn ich allein wäre, hätte ich sofort Ja gesagt.
B Müsstet ihr denn umziehen?
A Nicht unbedingt. Mit dem Zug wäre ich in einer Stunde dort. Aber das zweimal am Tag, fünf Tage pro Woche?
B An deiner Stelle würde ich fragen, ob du zwei Tage zu Hause arbeiten kannst.
A Daran habe ich noch gar nicht gedacht. Das wäre wirklich eine Lösung.
B Bis wann musst du dich entscheiden?
A Bis Ende des Monats. Ich treffe meinen Kollegen am Mittwoch, um alles zu besprechen.
B Schreib dir vorher eine Liste, damit du nichts vergisst. Wenn ich damals mehr gefragt hätte, wäre ich nicht in dieser Abteilung!
A Bist du hier denn nicht zufrieden?
B Doch, inzwischen schon. Aber wenn du gehst, wird es langweilig!`
        )
      }
    ],
    {
      items: [
        rf('F', 'Markus würde in der neuen Firma sofort mehr Geld bekommen.', 'am Anfang sogar etwas weniger', 'Al principio ganaría menos.'),
        rf('R', 'In der neuen Firma hätte Markus mehr Verantwortung.', 'ich könnte ein eigenes Team leiten', 'Dirigiría un equipo propio.'),
        rf('R', 'Markus’ Frau ist mit ihrer Arbeit zufrieden.', 'eine Stelle, die ihr sehr gefällt', 'Por eso duda él.'),
        rf('F', 'Markus hatte selbst die Idee, teilweise zu Hause zu arbeiten.', 'Daran habe ich noch gar nicht gedacht', 'Se lo propone Julia.'),
        rf('R', 'Am Mittwoch spricht Markus mit dem Kollegen über das Angebot.', 'Ich treffe meinen Kollegen am Mittwoch', '«besprechen» es hablar de los detalles.'),
        rf('F', 'Julia ist mit ihrer Stelle heute unzufrieden.', 'Doch, inzwischen schon', '«Doch» responde que sí a una pregunta con «nicht».')
      ],
      words: [
        ['nachdenklich', 'pensativo'],
        ['leiten', 'dirigir'],
        ['zögern', 'dudar, vacilar'],
        ['nicht unbedingt', 'no necesariamente'],
        ['besprechen', 'hablar de, tratar'],
        ['die Abteilung', 'el departamento'],
        ['inzwischen', 'mientras tanto; ya']
      ]
    }
  ),
  hoeren(
    'u19',
    4,
    'Das Hobby zum Beruf machen?',
    [
      {
        lines: dialogue(
          { A: 'Herr Thoma', B: 'Frau Arnold', C: 'Moderator' },
          `
C Guten Abend, liebe Hörerinnen und Hörer. Viele träumen davon, mit ihrem Hobby Geld zu verdienen. Ist das wirklich eine gute Idee? Das frage ich heute Sandra Arnold, die früher Juristin war und heute Torten verkauft, und den Berufsberater Paul Thoma. Frau Arnold, sind Sie heute glücklicher?
B Ja, viel glücklicher. Im Büro habe ich immer auf das Wochenende gewartet. Jetzt stehe ich um fünf Uhr auf und freue mich auf die Arbeit.
A Das höre ich gern. Aber man braucht mehr als Talent. Man muss Rechnungen schreiben, Kunden finden und Steuern bezahlen.
B Da hat mir mein alter Beruf sehr geholfen. Verträge machen mir keine Angst.
C Ich fotografiere gern. Aber wenn ich das jeden Tag machen müsste, hätte ich bald keine Lust mehr. Wie ist das bei Ihnen, Frau Arnold?
B Na ja, für meine Familie backe ich fast nie mehr. Meine Kinder bekommen am Geburtstag einen Kuchen aus dem Supermarkt!
C Herr Thoma, was würden Sie jemandem raten, der so etwas plant?
A Klein anfangen. Zuerst nur am Wochenende, und die feste Stelle behalten, um kein Risiko einzugehen.
B Ich hätte das nicht gekonnt. Ich habe gekündigt und am nächsten Tag angefangen.
C Mutig! Und verdienen Sie heute so viel wie früher?
B Nein, ungefähr die Hälfte. Aber ich brauche auch weniger.
A Das ist ein wichtiger Punkt. Viele rechnen vorher nicht genau und sind dann enttäuscht.`
        )
      }
    ],
    {
      items: (() => {
        const says = who(['Moderator', 'Frau Arnold', 'Herr Thoma']);
        return [
          says('Frau Arnold', 'Heute gehe ich gern zur Arbeit.', 'freue mich auf die Arbeit', 'Antes solo esperaba el fin de semana.'),
          says('Herr Thoma', 'Talent allein ist nicht genug.', 'man braucht mehr als Talent', 'También hay que hacer facturas y buscar clientes.'),
          says('Frau Arnold', 'Meine frühere Arbeit ist mir heute nützlich.', 'Da hat mir mein alter Beruf sehr geholfen', 'Era jurista y entiende de contratos.'),
          says('Moderator', 'Ich möchte mein Hobby nicht jeden Tag machen müssen.', 'hätte ich bald keine Lust mehr', 'Lo dice de la fotografía.'),
          says('Herr Thoma', 'Man sollte die feste Stelle nicht sofort aufgeben.', 'die feste Stelle behalten', 'Frau Arnold hizo justo lo contrario.'),
          says('Herr Thoma', 'Viele planen ihre Finanzen nicht gut genug.', 'Viele rechnen vorher nicht genau', 'Y luego se decepcionan.')
        ];
      })(),
      words: [
        ['träumen von', 'soñar con'],
        ['der Berufsberater', 'el orientador laboral'],
        ['die Steuern', 'los impuestos'],
        ['ein Risiko eingehen', 'correr un riesgo'],
        ['kündigen', 'dejar el trabajo; despedir'],
        ['mutig', 'valiente'],
        ['enttäuscht', 'decepcionado']
      ]
    }
  )
];
