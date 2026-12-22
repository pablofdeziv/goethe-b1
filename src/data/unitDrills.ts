import type { DrillItem, ErrorCategory } from '../types';

/**
 * Ejercicios propios de cada unidad. El id sale de la posición y guarda el
 * progreso del alumno: añade siempre al final y no cambies el orden.
 */

type Row = Omit<DrillItem, 'id' | 'level' | 'unitId'>;

const split = (sentence: string) => {
  const [before, after] = sentence.split('___');
  return [before, after];
};
/** Frase completa para escucharla, sin las pistas entre paréntesis. */
const fill = (sentence: string, word: string) => sentence.replace('___', word).replace(/\s*\([^)]*\)/g, '');

/** Elegir la palabra del hueco. */
const pick = (
  errorCategory: ErrorCategory,
  prompt: string,
  sentence: string,
  answer: string,
  wrong: string[],
  explanation: string
): Row => ({
  mode: 'cloze',
  errorCategory,
  prompt,
  clozeParts: split(sentence),
  clozeAnswers: [answer],
  options: [answer, ...wrong],
  correctAnswer: answer,
  audioText: fill(sentence, answer),
  explanation
});

/** Escribir la palabra del hueco, sin opciones. */
const write = (
  errorCategory: ErrorCategory,
  prompt: string,
  sentence: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = []
): Row => ({
  mode: 'type',
  errorCategory,
  prompt,
  clozeParts: split(sentence),
  correctAnswer: answer,
  acceptedAnswers,
  audioText: fill(sentence, answer),
  explanation
});

/** Escribir la frase entera a partir de otra. */
const rewrite = (
  errorCategory: ErrorCategory,
  prompt: string,
  sourceSentence: string,
  answer: string,
  explanation: string,
  acceptedAnswers: string[] = []
): Row => ({
  mode: 'type',
  errorCategory,
  prompt,
  sourceSentence,
  correctAnswer: answer,
  acceptedAnswers,
  audioText: answer,
  explanation
});

/** Ordenar los bloques, separados por «|». */
const order = (prompt: string, sentence: string, explanation: string, ...alternatives: string[]): Row => {
  const tokens = sentence.split('|');
  return {
    mode: 'order',
    errorCategory: 'E',
    prompt,
    tokens,
    answerTokens: tokens,
    ...(alternatives.length ? { altAnswers: alternatives.map((a) => a.split('|')) } : {}),
    audioText: tokens.join(' '),
    explanation
  };
};

/** Tocar la palabra equivocada, marcada con «*». */
const hunt = (
  errorCategory: ErrorCategory,
  sentence: string,
  correctedWord: string,
  right: string,
  explanation: string
): Row => {
  const words = sentence.split(' ');
  return {
    mode: 'error_hunt',
    errorCategory,
    prompt: 'Toca la palabra que está mal',
    sentenceWords: words.map((w) => w.replace('*', '')),
    wrongIndex: words.findIndex((w) => w.startsWith('*')),
    correctedWord,
    audioText: right,
    explanation
  };
};

const BY_UNIT: Record<string, Row[]> = {
  'a1-u0': [
    pick('V', 'Elige el número: 67', 'Ich wohne in der Nummer ___.', 'siebenundsechzig', ['sechsundsiebzig', 'siebzehn'], 'Primero la unidad: sieben-und-sechzig. Al revés sería 76.'),
    write('V', 'Escribe el número en letras: 16', 'Ich bin ___ Jahre alt.', 'sechzehn', 'sechs pierde la -s delante de -zehn: sechzehn.'),
    write('V', 'Escribe el número en letras: 45', 'Das macht ___ Franken.', 'fünfundvierzig', 'Unidad + und + decena, todo junto: fünf-und-vierzig.'),
    write('V', 'Escribe el número en letras: 70', 'Die Jacke kostet ___ Euro.', 'siebzig', 'sieben pierde -en: siebzig. Lo mismo en siebzehn.'),
    order('¿Podría hablar un poco más despacio?', 'Könnten|Sie|bitte|etwas|langsamer|sprechen?', 'El verbo conjugado abre la pregunta y el infinitivo la cierra.'),
    pick('V', 'Alguien pide que deletrees tu apellido. ¿Qué dice?', 'Können Sie das bitte ___?', 'buchstabieren', ['sprechen', 'telefonieren'], 'buchstabieren viene de Buchstabe, letra.')
  ],
  'a1-u1': [
    pick('G', 'Completa con sein', '___ ihr aus Portugal?', 'Seid', ['Sind', 'Seit'], 'ihr seid (vosotros sois). «seit», con t, es «desde».'),
    write('G', 'Escribe la forma correcta de «arbeiten»', '___ du heute im Büro?', 'Arbeitest', 'La raíz acaba en -t, así que se añade una -e-: du arbeitest.'),
    write('G', 'Escribe la forma correcta de «haben»', 'Meine Frau ___ zwei Brüder.', 'hat', 'haben es irregular: du hast, er/sie hat.'),
    write('V', 'Escribe la palabra interrogativa', '___ wohnen Sie? — In Genf.', 'Wo', 'Wo pregunta dónde. Woher es de dónde y wohin, adónde.'),
    order('¿Qué haces hoy?', 'Was|machst|du|heute?', 'Palabra interrogativa, verbo en segundo lugar y luego el sujeto.'),
    hunt('G', 'Mein Sohn *hat acht Jahre alt.', 'ist', 'Mein Sohn ist acht Jahre alt.', 'La edad va con sein: er ist acht Jahre alt.')
  ],
  'a1-u2': [
    order('El lunes vamos a Berna.', 'Am Montag|fahren|wir|nach Bern.', '«Am Montag» ocupa la posición 1; el verbo va segundo y el sujeto detrás.'),
    write('G', 'Niega con kein', 'Wir haben ___ Kinder.', 'keine', 'Kinder es plural, y en plural es siempre keine.'),
    write('G', 'Niega la frase', 'Das Zimmer ist ___ groß.', 'nicht', 'Un adjetivo se niega con nicht, justo delante.'),
    pick('E', 'Elige el final correcto', 'Ich lerne Deutsch, weil ich in Basel ___.', 'arbeite', ['arbeiten', 'arbeitest'], 'Después de weil el verbo conjugado cierra la frase: weil ich … arbeite.'),
    rewrite('E', 'Escribe la frase empezando por «Heute»', 'Ich koche heute Fisch.', 'Heute koche ich Fisch.', '«Heute» en posición 1 empuja el sujeto detrás del verbo.'),
    hunt('G', 'Das ist doch *nicht Problem.', 'kein', 'Das ist doch kein Problem.', 'Un sustantivo sin artículo se niega con kein: kein Problem.')
  ],
  'a1-u3': [
    pick('G', 'Elige el artículo', '___ Rechnung ist teuer.', 'Die', ['Der', 'Das'], 'Todo lo que acaba en -ung es femenino.'),
    write('V', 'Escribe el plural de «die Wohnung»', 'Die ___ in Genf sind teuer.', 'Wohnungen', 'Las palabras en -ung hacen el plural en -en.'),
    write('G', 'Escribe la forma correcta de «lesen»', 'Er ___ jeden Tag die Zeitung.', 'liest', 'lesen cambia e por ie con du y er: du liest, er liest.'),
    write('G', 'Escribe el posesivo: la hermana de él', '___ Schwester wohnt in Rom.', 'Seine', 'De él es sein-, y con un femenino lleva -e: seine Schwester.'),
    pick('G', 'Completa', 'Meine Freundin kommt aus ___.', 'der Türkei', ['die Türkei', 'Türkei'], 'aus pide dativo, y Türkei lleva artículo: aus der Türkei.'),
    hunt('G', 'Du *sprechst sehr gut Englisch.', 'sprichst', 'Du sprichst sehr gut Englisch.', 'sprechen cambia e por i con du y er: du sprichst, er spricht.')
  ],
  'a1-u4': [
    write('T', 'Son las 8:30, dicho de forma coloquial', 'Es ist halb ___.', 'neun', 'Media hora antes de las nueve: halb neun.'),
    write('G', 'Escribe la forma correcta de «dürfen»', '___ ich hier parken?', 'Darf', 'ich darf, du darfst, er darf: sin diéresis y sin -e.'),
    write('G', 'Escribe la forma correcta de «sollen»', 'Der Chef sagt, du ___ ihn anrufen.', 'sollst', 'Un encargo de otra persona: du sollst.'),
    order('Mi mujer compra el sábado en el mercado.', 'Meine Frau|kauft|am Samstag|auf dem Markt|ein.', 'einkaufen se separa: kauft … ein, con el prefijo al final.'),
    pick('G', 'Elige la preposición', 'Der Kurs beginnt ___ Mai.', 'im', ['am', 'um'], 'Meses y estaciones: im. Días: am. Horas: um.'),
    hunt('E', 'Ich muss heute lange *arbeite.', 'arbeiten', 'Ich muss heute lange arbeiten.', 'Con un modal, el otro verbo va en infinitivo y al final.')
  ],
  'a1-u5': [
    write('G', 'Completa con «ein» en la forma correcta', 'Ich nehme ___ Salat, bitte. (der Salat)', 'einen', 'Objeto directo masculino: einen Salat.'),
    write('G', 'Escribe el pronombre (der Käse)', 'Der Käse ist gut. Ich kaufe ___.', 'ihn', 'Käse es masculino: como objeto directo, ihn.'),
    write('G', 'Escribe el pronombre: para mí', 'Ist der Brief für ___?', 'mich', 'für pide siempre acusativo: für mich, für dich.'),
    pick('V', '¿Qué prefieres?', 'Ich trinke gern Tee, aber noch ___ Kaffee.', 'lieber', ['gern', 'mehr gern'], 'gern, lieber, am liebsten: preferir es lieber.'),
    order('Mañana compro un regalo para ti.', 'Morgen|kaufe|ich|ein Geschenk|für dich.', '«Morgen» abre la frase; für lleva acusativo: für dich.'),
    hunt('G', 'Hast du *ein Stift für mich?', 'einen', 'Hast du einen Stift für mich?', 'der Stift es masculino y aquí es objeto directo: einen.')
  ],
  'a1-u6': [
    write('G', 'Completa con el artículo: der Bus', 'Wir fahren mit ___ Bus.', 'dem', 'mit pide dativo: der pasa a dem.'),
    write('G', 'Escribe la contracción de zu + dem', 'Wie komme ich ___ Flughafen?', 'zum', 'zu + dem = zum, para masculino y neutro.'),
    write('V', 'Escribe la expresión para «hay»', 'In meiner Straße ___ es zwei Cafés.', 'gibt', 'es gibt no cambia en plural: siempre gibt.'),
    order('Tome la segunda calle a la izquierda.', 'Nehmen|Sie|die zweite Straße|links.', 'Imperativo formal: el verbo abre la frase y Sie va detrás.'),
    pick('V', 'Vas andando', 'Ich gehe heute ___ zur Arbeit.', 'zu Fuß', ['mit Fuß', 'am Fuß'], 'A pie es una expresión fija: zu Fuß.'),
    hunt('G', 'Gibt es hier *ein Parkplatz?', 'einen', 'Gibt es hier einen Parkplatz?', 'es gibt pide acusativo, y Parkplatz es masculino.')
  ],
  'a1-u7': [
    write('G', 'Escribe el participio de «kaufen»', 'Wir haben ein Sofa ___.', 'gekauft', 'Regular: ge- + kauf + -t.'),
    write('G', 'Escribe el participio de «trinken»', 'Ich habe zu viel Kaffee ___.', 'getrunken', 'Irregular, con cambio de vocal: getrunken. En inglés pasa igual: drink, drunk.'),
    write('G', 'Escribe el auxiliar correcto', 'Meine Eltern ___ gestern gekommen.', 'sind', 'kommen es movimiento, así que va con sein.'),
    order('¿Te apetece ir al cine esta noche?', 'Hast|du|Lust,|heute Abend|ins Kino|zu gehen?', 'Lust haben + zu + infinitivo al final.'),
    pick('E', 'Elige el final correcto', 'Sie kommt nicht, weil sie ihr Kind ___.', 'abholen muss', ['muss abholen', 'abholt muss'], 'Con weil, primero el infinitivo y al final el modal conjugado.'),
    hunt('G', 'Er *hat heute früh aufgestanden.', 'ist', 'Er ist heute früh aufgestanden.', 'aufstehen es un cambio de estado: ist aufgestanden.')
  ],
  'a2-u8': [
    write('T', 'Escribe «sein» en pasado', 'Gestern ___ wir am See.', 'waren', 'sein en pasado: ich war, wir waren.'),
    write('T', 'Escribe «haben» en pasado', 'Als Kind ___ ich eine Katze.', 'hatte', 'haben en pasado: ich hatte, sin -t final.'),
    write('G', 'Escribe el participio de «verkaufen»', 'Sie hat ihr Auto ___.', 'verkauft', 'ver- es inseparable: sin ge-.'),
    write('G', 'Escribe el participio de «reparieren»', 'Der Techniker hat die Heizung ___.', 'repariert', 'Los verbos en -ieren no llevan ge-.'),
    order('Después fuimos a comer.', 'Danach|sind|wir|essen|gegangen.', '«Danach» en posición 1, el auxiliar en la 2 y el participio al final.'),
    hunt('G', 'Ich habe die Rechnung schon *gebezahlt.', 'bezahlt', 'Ich habe die Rechnung schon bezahlt.', 'be- es inseparable y no admite ge-.')
  ],
  'a2-u9': [
    write('G', 'Escribe el pronombre: a él', 'Das Buch gehört ___.', 'ihm', 'gehören pide dativo: er pasa a ihm.'),
    write('G', 'Escribe la contracción de in + das', 'Wir gehen heute ___ Museum.', 'ins', 'Adónde: acusativo, in das = ins.'),
    write('G', 'Escribe la contracción de an + dem', 'Er sitzt ___ Fenster.', 'am', 'Dónde: dativo, an dem = am.'),
    pick('G', 'Elige el verbo', 'Ich ___ den Teller auf den Tisch.', 'stelle', ['stehe', 'liege'], 'Haces la acción de poner: stellen, y después acusativo.'),
    order('El abrigo está colgado detrás de la puerta.', 'Der Mantel|hängt|hinter|der Tür.', 'Posición fija: hinter + dativo, die Tür pasa a der Tür.'),
    hunt('G', 'Kannst du *mich bitte helfen?', 'mir', 'Kannst du mir bitte helfen?', 'helfen pide dativo: mir. En español dices «me», pero no es objeto directo.')
  ],
  'a2-u10': [
    write('E', 'Una vez, en el pasado', '___ ich zehn war, sind wir umgezogen.', 'Als', 'Una época pasada que no se repite: als.'),
    write('E', 'Cada vez, en general', '___ ich Kopfschmerzen habe, trinke ich Wasser.', 'Wenn', 'Algo que se repite en presente: wenn.', ['Immer wenn']),
    write('G', 'Escribe la preposición', 'Wir nehmen ___ einem Kochkurs teil.', 'an', 'teilnehmen an + dativo.'),
    rewrite('E', 'Une las frases con «weil»', 'Ich gehe zum Arzt. Ich bin krank.', 'Ich gehe zum Arzt, weil ich krank bin.', 'Con weil el verbo conjugado va al final: … krank bin.', ['Weil ich krank bin, gehe ich zum Arzt.']),
    order('Creo que él llega hoy.', 'Ich glaube,|dass|er|heute|kommt.', 'dass manda el verbo al final.'),
    hunt('E', '*Wenn ich gestern nach Hause kam, war niemand da.', 'Als', 'Als ich gestern nach Hause kam, war niemand da.', 'Ayer, una sola vez: als.')
  ],
  'a2-u11': [
    write('G', 'Escribe el imperativo con «du»: nehmen', '___ den Bus um acht!', 'Nimm', 'nehmen cambia e por i también en el imperativo: Nimm!'),
    write('G', 'Escribe el pronombre reflexivo', 'Wir freuen ___ auf den Sommer.', 'uns', 'sich freuen: ich freue mich, wir freuen uns.'),
    write('G', 'Da un consejo con «sollen»', 'Du ___ mehr Obst essen.', 'solltest', 'Consejo amable: du solltest, como you should.'),
    pick('G', 'Elige el pronombre', 'Mein Kopf tut ___ weh.', 'mir', ['mich', 'ich'], 'wehtun lleva la persona en dativo.'),
    order('¿Te has resfriado?', 'Hast|du|dich|erkältet?', 'El reflexivo va justo después del sujeto.'),
    hunt('G', '*Gefällst dir die neue Wohnung?', 'Gefällt', 'Gefällt dir die neue Wohnung?', 'El sujeto es die Wohnung, no tú: por eso gefällt.')
  ],
  'a2-u12': [
    write('E', 'Pregunta de sí o no', 'Wissen Sie, ___ der Laden offen ist?', 'ob', '«Si» en una pregunta indirecta es ob, como whether.'),
    write('G', 'Escribe la preposición: hace dos días', 'Ich habe ihn ___ zwei Tagen getroffen.', 'vor', 'Algo terminado, «hace»: vor + dativo.'),
    write('G', 'Escribe la preposición: desde hace un mes', 'Sie arbeitet ___ einem Monat hier.', 'seit', 'Sigue pasando ahora: seit + presente.'),
    rewrite('E', 'Cambia los dos sustantivos por pronombres', 'Ich gebe der Nachbarin den Schlüssel.', 'Ich gebe ihn ihr.', 'Dos pronombres: primero el acusativo (ihn) y luego el dativo (ihr).'),
    order('¿Podría decirme cuándo empieza el curso?', 'Könnten Sie mir sagen,|wann|der Kurs|beginnt?', 'Pregunta indirecta: el verbo al final.'),
    hunt('G', 'Ich komme gerade von *die Arbeit.', 'der', 'Ich komme gerade von der Arbeit.', 'von pide siempre dativo: die Arbeit pasa a von der Arbeit.')
  ],
  'a2-u13': [
    write('G', 'Escribe el comparativo de «groß»', 'Berlin ist ___ als Wien.', 'größer', 'groß añade diéresis: größer, am größten.'),
    write('G', 'Escribe el comparativo de «gut»', 'Dein Deutsch ist ___ als meins.', 'besser', 'gut, besser, am besten: igual que good, better, best.'),
    write('T', 'Escribe «wollen» en pasado', 'Ich ___ dich gestern anrufen.', 'wollte', 'Los modales en pasado: raíz + -te, sin diéresis.'),
    write('T', 'Escribe «dürfen» en pasado', 'Als Kind ___ ich nicht allein in die Stadt.', 'durfte', 'dürfen pierde la diéresis: ich durfte.'),
    pick('G', 'El río más largo', 'Der Rhein ist der ___ Fluss der Schweiz.', 'längste', ['am längsten', 'länger'], 'Delante de un sustantivo, con artículo: der längste Fluss.'),
    hunt('G', 'Mein Zimmer ist kleiner *wie deins.', 'als', 'Mein Zimmer ist kleiner als deins.', 'Desigualdad: als. «wie» es solo para la igualdad: so klein wie.')
  ],
  'a2-u14': [
    write('E', 'Completa: aunque', '___ es spät ist, arbeitet sie noch.', 'Obwohl', 'Verbo al final (ist) y contraste: obwohl.', ['Auch wenn']),
    write('E', 'Completa: sin embargo, aun así', 'Es ist teuer. ___ kaufe ich es.', 'Trotzdem', 'Va en posición 1 y el verbo detrás: trotzdem.', ['Dennoch']),
    write('E', 'Completa: hasta que', 'Ich warte hier, ___ du zurückkommst.', 'bis', 'bis es «hasta que» y manda el verbo al final.'),
    write('G', 'Escribe la palabra: de qué', '___ sprecht ihr gerade? (sprechen über)', 'Worüber', 'Para cosas, wo(r) + preposición: worüber.'),
    order('Mañana voy a Ginebra en tren.', 'Ich|fahre|morgen|mit dem Zug|nach Genf.', 'Cuándo, cómo y dónde: el lugar al final.'),
    hunt('E', '*Trotzdem ich müde bin, gehe ich aus.', 'Obwohl', 'Obwohl ich müde bin, gehe ich aus.', 'Si el verbo va al final (müde bin), hace falta un subordinante: obwohl.')
  ],
  'a2-u15': [
    write('G', 'Escribe el adjetivo: neu', 'Ich habe einen ___ Computer.', 'neuen', 'Acusativo masculino: einen neuen.'),
    write('G', 'Escribe el adjetivo: klein', 'Das ist ein ___ Problem.', 'kleines', '«ein» no muestra que es neutro, así que lo hace el adjetivo: kleines.'),
    write('G', 'Escribe «werden» en presente', 'Mein Bruder ___ Lehrer.', 'wird', 'Profesión futura, «va a ser»: er wird.'),
    write('E', 'Escribe el infinitivo con zu: anrufen', 'Vergiss nicht, mich ___!', 'anzurufen', 'En los separables, zu va en medio y todo junto: anzurufen.'),
    order('En cuanto llegue, te escribo.', 'Sobald|ich|ankomme,|schreibe|ich|dir.', 'La subordinada ocupa la posición 1, así que después de la coma va el verbo.'),
    hunt('G', 'Ich habe keine Zeit, das heute *machen.', 'zu machen', 'Ich habe keine Zeit, das heute zu machen.', '«Zeit haben» pide zu + infinitivo. Solo los modales van sin zu.')
  ],
  u16: [
    write('T', 'Escribe «machen» en Präteritum', 'Er ___ das Licht aus und schlief ein.', 'machte', 'Regular: raíz + -te.'),
    write('T', 'Escribe «kommen» en Präteritum', 'Der Brief ___ erst nach zwei Wochen an.', 'kam', 'Irregular: kam, sin terminación con er.'),
    write('T', 'Escribe el auxiliar', 'Nachdem wir gegessen ___, gingen wir spazieren.', 'hatten', 'Lo primero que pasó va en Plusquamperfekt: gegessen hatten.'),
    write('T', 'Escribe «arbeiten» en Präteritum', 'Früher ___ meine Mutter in einer Bank.', 'arbeitete', 'Raíz en -t: se añade -e- antes de -te.'),
    rewrite('E', 'Une las frases con «sodass»', 'Der Film war langweilig. Ich bin eingeschlafen.', 'Der Film war langweilig, sodass ich eingeschlafen bin.', 'sodass es subordinante: el auxiliar cierra la frase.', ['Der Film war langweilig, so dass ich eingeschlafen bin.'])
  ],
  u17: [
    write('G', 'Escribe el relativo', 'Der Kurs, ___ ich besuche, ist kostenlos.', 'den', 'ich besuche den Kurs: acusativo masculino.', ['welchen']),
    write('G', 'Escribe el relativo', 'Die Kinder, ___ wir helfen, sind sechs Jahre alt.', 'denen', 'helfen pide dativo, y en plural el relativo es denen.', ['welchen']),
    write('T', 'Pasiva en pasado', 'Die Schule ___ 1990 gebaut.', 'wurde', 'Pasiva en Präteritum: wurde + participio, sin diéresis.'),
    rewrite('G', 'Escribe la frase en pasiva, sin decir quién lo hace', 'Man repariert den Lift.', 'Der Lift wird repariert.', 'El acusativo (den Lift) pasa a sujeto: der Lift wird repariert.'),
    pick('G', 'Elige', 'Das ist der Freund, mit ___ ich verreise.', 'dem', ['den', 'der'], 'mit pide dativo: masculino, dem.')
  ],
  u18: [
    write('G', 'Escribe la forma de «können» más educada', '___ Sie mir bitte das Formular schicken?', 'Könnten', 'Con diéresis y -t-: könnten, como could.'),
    write('G', 'Genitivo: der Kurs', 'Während des ___ darf man nicht telefonieren.', 'Kurses', 'Masculino y neutro añaden -(e)s: des Kurses.'),
    write('V', 'Encargas el trabajo a un taller', 'Ich ___ mein Velo reparieren.', 'lasse', 'lassen + infinitivo sin zu: mandar hacer algo.'),
    pick('G', 'Está prohibido', 'Hier ___ Sie nicht rauchen.', 'dürfen', ['müssen', 'brauchen'], '«nicht dürfen» es prohibición; «nicht müssen», no hace falta.')
  ],
  u19: [
    write('G', 'Escribe «haben» en Konjunktiv II', 'Wenn ich mehr Geld ___, würde ich mehr reisen.', 'hätte', 'haben tiene forma propia: ich hätte.'),
    write('G', 'Escribe «sein» en Konjunktiv II', 'Es ___ schön, wenn du mitkommst.', 'wäre', 'sein tiene forma propia: es wäre.'),
    rewrite('E', 'Une las frases con «um … zu»', 'Ich spare Geld. Ich will ein Auto kaufen.', 'Ich spare Geld, um ein Auto zu kaufen.', 'Mismo sujeto: um … zu + infinitivo, y el modal «will» desaparece.', ['Um ein Auto zu kaufen, spare ich Geld.', 'Ich spare Geld, um ein Auto kaufen zu können.', 'Ich spare Geld, um mir ein Auto zu kaufen.']),
    pick('G', 'Elige el auxiliar', 'Mit dem Taxi ___ wir pünktlich gekommen.', 'wären', ['hätten', 'würden'], 'kommen va con sein: wären … gekommen.')
  ],
  u20: [
    write('E', 'Completa: ni … ni', 'Er hat weder Zeit ___ Geld.', 'noch', 'weder … noch.'),
    write('E', 'Completa: tanto … como', 'Sie spielt sowohl Klavier ___ Gitarre.', 'als auch', 'sowohl … als auch.', ['wie auch', 'wie']),
    write('E', 'Escribe el infinitivo con zu: fragen', 'Er nahm mein Handy, ohne ___.', 'zu fragen', 'ohne … zu + infinitivo.'),
    rewrite('G', 'Escribe la frase en pasiva, sin decir quién lo hace', 'Man muss das Zimmer putzen.', 'Das Zimmer muss geputzt werden.', 'Modal + participio + werden al final.')
  ],
  u21: [
    write('G', 'Completa la relativa', 'Das ist alles, ___ ich brauche.', 'was', 'Después de alles, etwas y nichts va was.'),
    write('G', 'Escribe la preposición y el relativo: warten auf', 'Der Zug, ___ wir warten, hat Verspätung.', 'auf den', 'warten auf + acusativo: der Zug, auf den.'),
    rewrite('E', 'Hazla indirecta. Empieza por «Weißt du, …»', 'Wo ist der Schlüssel?', 'Weißt du, wo der Schlüssel ist?', 'Pregunta indirecta: el verbo pasa al final.'),
    pick('G', 'El agua que está hirviendo', 'Vorsicht mit dem ___ Wasser!', 'kochenden', ['gekochten', 'kochen'], 'Acción en curso: infinitivo + -d, y la terminación del adjetivo.')
  ],
  u22: [
    write('E', 'Completa: cuanto más, mejor', 'Je mehr du liest, ___ mehr Wörter kennst du.', 'desto', 'je … desto (o umso).', ['umso']),
    write('E', 'Completa con «da» o «weil» al principio: puesto que', '___ der Laden zu ist, gehen wir morgen.', 'Da', 'da presenta una causa ya conocida y suele abrir la frase.', ['Weil']),
    write('V', 'Aceptas la propuesta', 'Gut, ich bin ___.', 'einverstanden', 'einverstanden sein (mit): estar de acuerdo.'),
    order('El curso es bueno. Eso sí, empieza muy pronto.', 'Der Kurs ist gut.|Allerdings|beginnt|er|sehr früh.', '«Allerdings» ocupa la posición 1: verbo y luego sujeto.')
  ],
  u23: [
    write('G', 'Escribe el adjetivo: freundlich', 'Ich habe mit einer ___ Frau gesprochen.', 'freundlichen', 'mit pide dativo: einer freundlichen Frau.'),
    write('G', 'Escribe el adjetivo: groß', 'Wir suchen ein ___ Haus.', 'großes', 'das Haus: con «ein» el adjetivo muestra el neutro, -es.'),
    write('G', 'Escribe el adjetivo: alt', 'Er repariert seine ___ Möbel.', 'alten', 'Plural con posesivo: siempre -en.'),
    rewrite('E', 'Une las frases. Empieza por «Obwohl»', 'Ich bin müde. Ich lerne noch.', 'Obwohl ich müde bin, lerne ich noch.', 'Verbo al final en la subordinada y, tras la coma, verbo antes del sujeto.')
  ]
};

const levelOf = (unitId: string): DrillItem['level'] => (/^a[12]-/.test(unitId) ? 'A1-A2' : 'B1');

export const UNIT_DRILLS: DrillItem[] = Object.entries(BY_UNIT).flatMap(([unitId, rows]) =>
  rows.map((row, i) => ({ ...row, id: `${unitId}-x${i + 1}`, unitId, level: levelOf(unitId) }))
);
