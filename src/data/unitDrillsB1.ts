import { hunt, order, pick, rewrite, write, type Row } from './drillBuilders';

/** Más frases de B1 para los repasos. El id sale de la posición: añade siempre al final. */
export const MORE_B1: Record<string, Row[]> = {
  u16: [
    write('T', 'Escribe «gehen» en Präteritum', 'Sie stand auf und ___ aus dem Zimmer.', 'ging', 'Irregular: ging, sin terminación con er y sie.'),
    write('T', 'Escribe el auxiliar', 'Als ich ankam, ___ der Bus schon abgefahren.', 'war', 'abfahren va con sein, y lo anterior al pasado, en Plusquamperfekt: war abgefahren.'),
    write('T', 'Escribe «geben» en Präteritum', 'Früher ___ es hier einen Bäcker.', 'gab', 'es gibt, es gab.'),
    write('E', 'Completa: antes de', '___ ich schlafen gehe, lese ich eine Stunde.', 'Bevor', 'bevor manda el verbo al final y no cambia el tiempo verbal.', ['Ehe']),
    write('E', 'Completa: por eso', 'Die Heizung war kaputt, ___ haben wir den Vermieter angerufen.', 'deshalb', 'Verbo justo detrás: deshalb, darum o deswegen.', ['darum', 'deswegen', 'daher']),
    write('T', 'Escribe «wissen» en Präteritum', 'Niemand ___ die Antwort.', 'wusste', 'wissen: wusste, con cambio de vocal y -te.'),
    rewrite('T', 'Escribe la frase en Präteritum', 'Er findet eine neue Stelle.', 'Er fand eine neue Stelle.', 'finden, fand, gefunden.'),
    rewrite('E', 'Une las frases. Empieza por «Nachdem»', 'Ich hatte gefrühstückt. Ich ging zur Arbeit.', 'Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.', 'El auxiliar cierra la subordinada y, tras la coma, va el verbo.'),
    rewrite('E', 'Une las frases con «sodass»', 'Es schneite stark. Die Züge fuhren nicht.', 'Es schneite stark, sodass die Züge nicht fuhren.', 'sodass manda el verbo al final.', ['Es schneite stark, so dass die Züge nicht fuhren.', 'Es schneite so stark, dass die Züge nicht fuhren.']),
    order('Practico a diario. Así aprendo más rápido.', 'Ich übe täglich.|Dadurch|lerne|ich|schneller.', 'dadurch ocupa la posición 1: verbo y luego sujeto.'),
    hunt('T', 'Gestern ging ich spazieren, nachdem ich gegessen *habe.', 'hatte', 'Gestern ging ich spazieren, nachdem ich gegessen hatte.', 'La principal está en pasado (ging), así que nachdem pide Plusquamperfekt.')
  ],
  u17: [
    write('G', 'Escribe el relativo', 'Die Frau, ___ neben mir wohnt, ist Ärztin.', 'die', 'Sujeto femenino: die.', ['welche']),
    write('G', 'Escribe el relativo: cuyo', 'Der Mann, ___ Auto hier steht, ist mein Chef.', 'dessen', 'Cuyo, con un poseedor masculino: dessen.'),
    write('G', 'Escribe el relativo: cuya', 'Die Nachbarin, ___ Tochter in Bern studiert, ist sehr nett.', 'deren', 'Cuyo, con un poseedor femenino: deren.'),
    write('G', 'Escribe el relativo', 'Das Kind, ___ ich geholfen habe, heißt Leo.', 'dem', 'helfen pide dativo: neutro, dem.', ['welchem']),
    write('T', 'Pasiva en Perfekt', 'Die Wohnung ist schon renoviert ___.', 'worden', 'En la pasiva, el participio de werden es worden, sin ge-.'),
    write('G', 'Pasiva en presente', 'Hier ___ zwei neue Häuser gebaut.', 'werden', 'El sujeto es plural: werden gebaut.'),
    write('G', 'Escribe la preposición: por (una persona)', 'Der Brief wurde ___ meiner Chefin geschrieben.', 'von', 'Quién lo hace: von + dativo. La causa va con durch.'),
    rewrite('G', 'Escribe la frase en pasiva, sin decir quién lo hace', 'Man schließt das Büro um sechs.', 'Das Büro wird um sechs geschlossen.', 'das Büro pasa a sujeto: wird … geschlossen.', ['Um sechs wird das Büro geschlossen.']),
    rewrite('T', 'Pasa la frase a Präteritum', 'Der Vertrag wird unterschrieben.', 'Der Vertrag wurde unterschrieben.', 'Solo cambia el auxiliar: wird pasa a wurde.'),
    rewrite('E', 'Une las frases con un relativo. Empieza por «Das ist der Kollege»', 'Das ist der Kollege. Er hat mir geholfen.', 'Das ist der Kollege, der mir geholfen hat.', 'Sujeto masculino: der, y el verbo al final.'),
    order('Aquí no se pueden dejar bicicletas.', 'Hier|dürfen|keine Velos|abgestellt|werden.', 'Modal en posición 2 y, al final, participio + werden.'),
    hunt('G', 'Das Haus *würde 1950 gebaut.', 'wurde', 'Das Haus wurde 1950 gebaut.', 'Pasiva en pasado: wurde, sin diéresis. würde es condicional.')
  ],
  u18: [
    write('G', 'Escribe «haben» de forma cortés', 'Ich ___ gern einen Termin am Montag.', 'hätte', 'Pedir con educación: ich hätte gern.'),
    write('G', 'Genitivo: der Regen', 'Trotz des ___ gehen wir wandern.', 'Regens', 'Masculino en genitivo: des Regens.'),
    write('G', 'Completa con el artículo: die Pause', 'Während ___ Pause trinken wir Kaffee.', 'der', 'während pide genitivo: die pasa a der.'),
    write('G', 'Escribe «lassen» en presente', 'Er ___ sich die Haare schneiden.', 'lässt', 'lassen cambia a por ä: er lässt.'),
    write('E', 'Completa: no hace falta que', 'Du ___ nicht zu kommen, wir schaffen das allein.', 'brauchst', 'nicht brauchen zu: no hace falta.'),
    rewrite('G', 'Escríbela con «Könnten Sie», sin «bitte»', 'Schicken Sie mir das Formular!', 'Könnten Sie mir das Formular schicken?', 'Konjunktiv II en primera posición e infinitivo al final.'),
    rewrite('G', 'Cambia «weil» por «wegen». Empieza por «Wegen»', 'Weil es einen Stau gibt, komme ich später.', 'Wegen des Staus komme ich später.', 'wegen + genitivo: des Staus. Después va el verbo.', ['Wegen eines Staus komme ich später.', 'Wegen Stau komme ich später.'])
  ],
  u19: [
    write('E', 'Completa: para que', 'Ich schreibe es auf, ___ ich es nicht vergesse.', 'damit', 'Con sujeto y verbo conjugado al final: damit.'),
    write('E', 'Completa: para', 'Sie fährt nach Bern, ___ ihre Schwester zu besuchen.', 'um', 'Mismo sujeto e infinitivo: um … zu.'),
    write('G', 'Escribe «können» en Konjunktiv II', 'Wenn ich Zeit hätte, ___ ich dir helfen.', 'könnte', 'können en Konjunktiv II: ich könnte, con diéresis.'),
    write('G', 'Escribe la forma de «werden»', 'An deiner Stelle ___ ich den Chef fragen.', 'würde', 'Consejo: an deiner Stelle würde ich + infinitivo.'),
    write('G', 'Completa con «Herr»', 'Kennen Sie ___ Meier?', 'Herrn', 'Herr sigue la n-Deklination: en acusativo, Herrn.'),
    write('G', 'Completa con «der Student»', 'Ich habe mit dem ___ gesprochen.', 'Studenten', 'n-Deklination: todo menos el nominativo lleva -en.'),
    write('G', 'Escribe el auxiliar', 'Wenn ich das gewusst ___, wäre ich gekommen.', 'hätte', 'wissen va con haben: gewusst hätte.'),
    rewrite('E', 'Une las frases con «damit»', 'Ich spreche laut. Alle verstehen mich.', 'Ich spreche laut, damit alle mich verstehen.', 'Sujetos distintos: damit, con el verbo al final.', ['Ich spreche laut, damit mich alle verstehen.', 'Ich spreche laut, damit alle mich verstehen können.', 'Ich spreche laut, damit mich alle verstehen können.']),
    rewrite('G', 'Escribe la condición irreal. Empieza por «Wenn ich»', 'Ich habe kein Auto. Ich fahre nicht nach Italien.', 'Wenn ich ein Auto hätte, würde ich nach Italien fahren.', 'hätte al final de la condición y würde + infinitivo en la principal.', ['Wenn ich ein Auto hätte, führe ich nach Italien.', 'Wenn ich ein Auto hätte, könnte ich nach Italien fahren.']),
    order('Si fuera rico, trabajaría menos.', 'Wenn|ich|reich wäre,|würde|ich|weniger arbeiten.', 'wäre cierra la condición y, tras la coma, va würde.'),
    hunt('G', 'Ich muss noch meinen *Kollege anrufen.', 'Kollegen', 'Ich muss noch meinen Kollegen anrufen.', 'n-Deklination: en acusativo, den Kollegen.')
  ],
  u20: [
    write('E', 'Completa: o … o', 'Wir fahren ___ ans Meer oder in die Berge.', 'entweder', 'entweder … oder.'),
    write('E', 'Completa: no solo … sino también', 'Er ist nicht nur nett, ___ auch sehr lustig.', 'sondern', 'nicht nur … sondern auch.'),
    write('E', 'Completa: es verdad que …, pero', 'Die Wohnung ist ___ klein, aber sehr gemütlich.', 'zwar', 'zwar … aber concede algo y después matiza.'),
    write('E', 'Completa: ni … ni', 'Ich trinke ___ Kaffee noch Tee.', 'weder', 'weder … noch, sin otra negación.'),
    write('E', 'Escribe el infinitivo con zu: anrufen', 'Sie kam vorbei, ohne vorher ___.', 'anzurufen', 'En los separables, zu va en medio: anzurufen.'),
    write('G', 'Escribe el participio de «ausfüllen»', 'Das Formular muss heute noch ___ werden.', 'ausgefüllt', 'Pasiva con modal: participio + werden al final.'),
    rewrite('G', 'Escribe la frase en pasiva, sin decir quién lo hace', 'Man kann den Termin verschieben.', 'Der Termin kann verschoben werden.', 'Modal en posición 2 y, al final, participio + werden.'),
    rewrite('E', 'Une las frases con «ohne … zu»', 'Er ging weg. Er sagte nichts.', 'Er ging weg, ohne etwas zu sagen.', 'ohne ya niega, así que nichts pasa a etwas.', ['Er ging weg, ohne ein Wort zu sagen.']),
    order('En vez de cocinar, pedimos una pizza.', 'Statt|zu kochen,|bestellen|wir|eine Pizza.', 'statt … zu ocupa la posición 1: después va el verbo.'),
    hunt('E', 'Sie kann zwei Sprachen: sowohl Deutsch *oder Französisch.', 'als auch', 'Sie kann zwei Sprachen: sowohl Deutsch als auch Französisch.', 'La pareja es sowohl … als auch.')
  ],
  u21: [
    write('E', 'Escribe la palabra: si', 'Ich frage mich, ___ das stimmt.', 'ob', 'Pregunta indirecta sin palabra interrogativa: ob.'),
    write('V', 'Completa: según', '___ einem Bericht steigen die Mieten.', 'Laut', 'laut cita una fuente; suele ir con dativo.', ['Gemäß', 'Nach']),
    write('G', 'Completa la relativa: un lugar', 'Das ist das Dorf, ___ ich geboren bin.', 'wo', 'Para lugares se puede usar wo o in dem.', ['in dem', 'in welchem']),
    write('G', 'Completa la relativa', 'Es gibt nichts, ___ mich stört.', 'was', 'Después de nichts, etwas y alles va was.'),
    write('G', 'Escribe la preposición y el relativo: sprechen mit', 'Der Mann, ___ du gesprochen hast, ist mein Onkel.', 'mit dem', 'mit pide dativo: masculino, mit dem.', ['mit welchem']),
    write('G', 'Escribe la preposición y el relativo: sich interessieren für', 'Die Stelle, ___ ich mich interessiere, ist in Basel.', 'für die', 'für pide acusativo: femenino, für die.', ['für welche']),
    write('G', 'Las llaves perdidas (verlieren)', 'Ich suche die ___ Schlüssel.', 'verlorenen', 'Participio como adjetivo: verloren + -en, plural con artículo.'),
    write('G', 'El niño que duerme (schlafen)', 'Leise! Weck das ___ Kind nicht!', 'schlafende', 'Acción en curso: infinitivo + -d + terminación del adjetivo.'),
    rewrite('E', 'Hazla indirecta. Empieza por «Können Sie mir sagen, …»', 'Wie viel kostet das Ticket?', 'Können Sie mir sagen, wie viel das Ticket kostet?', 'wie viel une las frases y el verbo va al final.'),
    rewrite('E', 'Une las frases con un relativo. Empieza por «Das ist die Freundin»', 'Das ist die Freundin. Ich fahre mit ihr in Urlaub.', 'Das ist die Freundin, mit der ich in Urlaub fahre.', 'La preposición va delante del relativo: mit der.', ['Das ist die Freundin, mit der ich in den Urlaub fahre.']),
    hunt('G', 'Das ist alles, *das ich weiß.', 'was', 'Das ist alles, was ich weiß.', 'Después de alles, etwas y nichts el relativo es was.')
  ],
  u22: [
    write('G', 'Escribe el comparativo de «alt»', 'Je ___ man wird, desto ruhiger lebt man.', 'älter', 'je y desto van siempre con comparativo.'),
    write('G', 'Escribe el comparativo de «schnell»', 'Je früher wir anfangen, desto ___ sind wir fertig.', 'schneller', 'desto + comparativo, y después el verbo.'),
    write('E', 'Completa: mientras que', 'Ich arbeite im Büro, ___ mein Mann von zu Hause arbeitet.', 'während', 'während también contrasta dos ideas, con el verbo al final.'),
    write('E', 'Propón algo: ¿qué te parecería si…?', 'Wie ___ es, wenn wir zusammen kochen?', 'wäre', 'Fórmula fija para proponer: Wie wäre es, wenn …'),
    write('G', 'Escribe la preposición', 'Ich bin ___ dem Plan einverstanden.', 'mit', 'einverstanden sein mit + dativo.'),
    write('V', 'Completa: desde mi punto de vista', 'Meiner ___ nach ist das zu teuer.', 'Meinung', 'Opinión: meiner Meinung nach, y después el verbo.', ['Ansicht']),
    write('V', 'Completa: con otras palabras', 'Mit anderen ___: Wir brauchen mehr Zeit.', 'Worten', 'Palabras de un discurso: Worte. En dativo, Worten.'),
    rewrite('E', 'Une las frases con «da». Empieza por «Da»', 'Ich habe kein Auto. Ich nehme den Zug.', 'Da ich kein Auto habe, nehme ich den Zug.', 'da manda el verbo al final y, tras la coma, va el verbo principal.'),
    rewrite('E', 'Une las ideas con «je … desto»', 'Ich schlafe viel. Ich fühle mich gut. (mehr, besser)', 'Je mehr ich schlafe, desto besser fühle ich mich.', 'Verbo al final con je; con desto, el verbo va detrás del comparativo.', ['Je mehr ich schlafe, umso besser fühle ich mich.']),
    order('Yo lo veo de otra manera.', 'Das|sehe|ich|anders.', '«Das» en posición 1, el verbo en la 2 y el sujeto detrás.'),
    hunt('E', 'Je *viel ich lese, desto mehr lerne ich.', 'mehr', 'Je mehr ich lese, desto mehr lerne ich.', 'je y desto van siempre con comparativo: je mehr, desto mehr.')
  ],
  u23: [
    write('G', 'Escribe el adjetivo: gut', 'Der ___ Wein ist leider teuer.', 'gute', 'Nominativo con der: -e.'),
    write('G', 'Escribe el adjetivo: neu', 'Er hilft dem ___ Kollegen.', 'neuen', 'En dativo con artículo, siempre -en.'),
    write('G', 'Escribe el adjetivo: ruhig', 'Wir suchen eine ___ Wohnung.', 'ruhige', 'Femenino en acusativo: -e.'),
    write('G', 'Escribe el adjetivo: kalt', 'Bei ___ Wetter bleibe ich zu Hause.', 'kaltem', 'Sin artículo, el adjetivo toma la terminación del dativo neutro: -em.'),
    write('G', 'Escribe el adjetivo: schwer', 'Das war ein ___ Fehler.', 'schwerer', 'der Fehler: con «ein» el adjetivo muestra el masculino, -er.'),
    write('G', 'Escribe el adjetivo: klein', 'Trotz des ___ Zimmers gefällt es mir hier.', 'kleinen', 'En genitivo con artículo, siempre -en.'),
    write('G', 'Escribe el adjetivo: frisch', 'Ich trinke gern ___ Milch.', 'frische', 'die Milch, sin artículo: -e.'),
    rewrite('E', 'Escribe la frase empezando por «Leider»', 'Ich kann am Samstag leider nicht kommen.', 'Leider kann ich am Samstag nicht kommen.', '«Leider» en posición 1: verbo y luego sujeto.'),
    rewrite('E', 'Une las frases con «dass»', 'Ich finde: Der Kurs ist zu kurz.', 'Ich finde, dass der Kurs zu kurz ist.', 'dass manda el verbo al final.'),
    order('Antes de firmar, debería leer el contrato.', 'Bevor|Sie|unterschreiben,|sollten|Sie|den Vertrag lesen.', 'La subordinada ocupa la posición 1: tras la coma va el verbo.'),
    pick('G', 'Elige la forma correcta', 'Sie wohnt in einem ___ Haus.', 'schönen', ['schönes', 'schönem'], 'in + dativo con artículo: einem schönen Haus.')
  ]
};
