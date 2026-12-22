export interface PlacementQuestion {
  id: string;
  unitId: string;
  /** Pregunta en español, cuando la frase alemana no basta. */
  ask?: string;
  /** Frase alemana, con «___» en el hueco. */
  de?: string;
  answer: string;
  wrong: [string, string, string];
  why: string;
}

type Row = [ask: string, de: string, answer: string, wrong: [string, string, string], why: string];

/** Tres preguntas por unidad. La tercera solo sale si se acierta una de las dos primeras. */
const ROWS: Record<string, [Row, Row, Row]> = {
  'a1-u0': [
    ['¿Cómo se escribe 27?', '', 'siebenundzwanzig', ['zweiundsiebzig', 'zwanzigundsieben', 'siebenzwanzig'], 'Primero las unidades y luego las decenas: sieben-und-zwanzig.'],
    ['¿Cómo suena «ie» en «Wien»?', '', 'Como una i larga', ['Como «ai»', 'Como «ie» en «bien»', 'Como una e larga'], '«ie» es una i larga. La que suena «ai» es «ei», como en «mein».'],
    ['¿Qué número de teléfono dice?', 'Null sechs, dreiundvierzig, achtzehn.', '06 43 18', ['06 34 18', '06 43 80', '60 43 18'], 'dreiundvierzig es 43 y achtzehn es 18; 80 sería achtzig.']
  ],
  'a1-u1': [
    ['', 'Ich ___ 34 Jahre alt.', 'bin', ['habe', 'ist', 'hat'], 'La edad se dice con sein: ich bin 34 Jahre alt.'],
    ['', '___ kommen Sie? – Aus Spanien.', 'Woher', ['Wo', 'Wohin', 'Wer'], 'Woher pregunta por el origen; wo, por el lugar; wohin, por el destino.'],
    ['', 'Frau Keller, ___ heute Zeit?', 'haben Sie', ['hast du', 'habt ihr', 'hat sie'], 'Con Frau y el apellido se trata de usted: haben Sie.']
  ],
  'a1-u2': [
    ['¿Qué final es correcto?', 'Morgen …', 'fahre ich nach Bern.', ['ich fahre nach Bern.', 'ich nach Bern fahre.', 'nach Bern ich fahre.'], 'El verbo va en segunda posición, así que el sujeto pasa detrás.'],
    ['', 'Ich habe ___ Auto.', 'kein', ['nicht', 'keinen', 'keine'], 'Un sustantivo sin artículo se niega con kein. Auto es neutro: kein Auto.'],
    ['¿Qué final es correcto?', 'Ich lerne Deutsch, weil …', 'ich in Zürich wohne.', ['ich wohne in Zürich.', 'wohne ich in Zürich.', 'in Zürich ich wohne.'], 'Con weil el verbo conjugado va al final.']
  ],
  'a1-u3': [
    ['María está casada. ¿Cómo dices «su marido»?', 'Maria und ___ Mann kommen aus Bilbao.', 'ihr', ['sein', 'ihre', 'seine'], 'El marido de ella: ihr Mann. Sein sería el de él.'],
    ['', 'Paul ___ sehr gut Englisch.', 'spricht', ['sprecht', 'spreche', 'sprechen'], 'sprechen cambia la vocal con du y er/sie: er spricht.'],
    ['', 'Im Sommer fahren wir ___ Schweiz.', 'in die', ['nach', 'nach der', 'zu'], 'Los países con artículo llevan in + acusativo: in die Schweiz.']
  ],
  'a1-u4': [
    ['¿Qué hora es?', 'Es ist halb acht.', '7:30', ['8:30', '7:08', '8:15'], 'halb acht es media hora antes de las ocho.'],
    ['¿Qué final es correcto?', 'Der Zug …', 'fährt um neun Uhr ab.', ['abfährt um neun Uhr.', 'um neun Uhr abfährt.', 'ab um neun Uhr fährt.'], 'En los verbos separables el prefijo va al final de la frase.'],
    ['¿Qué final es correcto?', 'Ich möchte heute …', 'früher nach Hause gehen.', ['gehen früher nach Hause.', 'früher nach Hause gehe.', 'früher nach Hause zu gehen.'], 'Con un modal, el otro verbo va al final en infinitivo y sin zu.']
  ],
  'a1-u5': [
    ['', 'Ich brauche ___ neuen Schlüssel.', 'einen', ['ein', 'eine', 'einem'], 'Schlüssel es masculino y aquí es objeto directo: einen.'],
    ['¿Cómo se dice «Me gusta cocinar»?', '', 'Ich koche gern.', ['Ich gern koche.', 'Ich schmecke kochen.', 'Mir kocht gern.'], 'Una actividad que gusta se dice con el verbo + gern.'],
    ['', 'Siehst du ___ Mann dort?', 'den', ['der', 'dem', 'das'], 'sehen lleva acusativo: der Mann pasa a den Mann.']
  ],
  'a1-u6': [
    ['', 'Gibt es hier ___ Supermarkt?', 'einen', ['ein', 'einem', 'eine'], 'es gibt siempre lleva acusativo.'],
    ['', 'Ich fahre ___ Bus zur Arbeit.', 'mit dem', ['mit der', 'mit den', 'auf dem'], 'El medio de transporte va con mit + dativo: mit dem Bus.'],
    ['Le indicas el camino a una persona desconocida.', '___ hier links, bitte!', 'Gehen Sie', ['Gehst du', 'Geht Sie', 'Geh Sie'], 'El imperativo formal es infinitivo + Sie.']
  ],
  'a1-u7': [
    ['', 'Gestern ___ ich nach Luzern gefahren.', 'bin', ['habe', 'ist', 'hat'], 'Los verbos de movimiento forman el Perfekt con sein: ich bin gefahren.'],
    ['¿Qué final es correcto?', 'Ich kann nicht kommen, weil ich …', 'arbeiten muss.', ['muss arbeiten.', 'arbeiten müssen.', 'zu arbeiten muss.'], 'Con weil el modal conjugado va al final, detrás del infinitivo.'],
    ['', '___ du Lust, ins Kino zu gehen?', 'Hast', ['Bist', 'Machst', 'Gibst'], 'La expresión es Lust haben.']
  ],
  'a2-u8': [
    ['', 'Wir haben zwei Stunden ___.', 'telefoniert', ['getelefoniert', 'telefonieren', 'getelefonieren'], 'Los verbos en -ieren forman el participio sin ge-.'],
    ['', 'Letztes Jahr ___ ich keine Zeit.', 'hatte', ['war', 'gehabt', 'habt'], 'El pasado de haben es ich hatte.'],
    ['', 'Ich habe deinen Brief gestern ___.', 'bekommen', ['gebekommen', 'bekam', 'gebekommt'], 'Con los prefijos be-, ver- y er- el participio no lleva ge-.']
  ],
  'a2-u9': [
    ['', 'Das Bild hängt ___ Wand.', 'an der', ['an die', 'an dem', 'auf die'], 'Está en un sitio, sin movimiento: an + dativo, an der Wand.'],
    ['', 'Stell die Flasche bitte ___ Tisch.', 'auf den', ['auf dem', 'auf der', 'auf das'], 'stellen indica movimiento hacia un sitio: auf + acusativo.'],
    ['', 'Ich schenke ___ Kindern ein Spiel.', 'den', ['die', 'der', 'dem'], 'La persona que recibe va en dativo. En plural: den Kindern.']
  ],
  'a2-u10': [
    ['¿Qué final es correcto?', 'Ich glaube, dass …', 'er morgen kommt.', ['er kommt morgen.', 'kommt er morgen.', 'morgen kommt er.'], 'Con dass el verbo va al final.'],
    ['¿Qué final es correcto?', 'Ich habe keine Zeit, denn …', 'ich muss arbeiten.', ['ich arbeiten muss.', 'muss ich arbeiten.', 'arbeiten ich muss.'], 'denn no cambia el orden: sujeto y después verbo.'],
    ['', 'Ich nehme ___ einem Deutschkurs teil.', 'an', ['in', 'bei', 'für'], 'teilnehmen va con an + dativo.']
  ],
  'a2-u11': [
    ['', 'Ich wasche ___ die Hände.', 'mir', ['mich', 'sich', 'mein'], 'Si hay otro objeto (die Hände), el reflexivo va en dativo: mir.'],
    ['', 'Die Schuhe gefallen ___ nicht.', 'mir', ['mich', 'ich', 'meine'], 'gefallen lleva dativo: gefallen mir.'],
    ['Das un consejo.', 'Du ___ mehr Wasser trinken.', 'solltest', ['sollten', 'solltet', 'sollte'], 'Para aconsejar a alguien de tú: du solltest.']
  ],
  'a2-u12': [
    ['¿Qué final es correcto?', 'Können Sie mir sagen, …', 'wann der Zug abfährt?', ['wann fährt der Zug ab?', 'wann der Zug fährt ab?', 'wann abfährt der Zug?'], 'En la pregunta indirecta el verbo va al final y no se separa.'],
    ['¿Qué final es correcto?', 'Gibst du mir das Buch? – Ja, ich gebe …', 'es dir.', ['dir es.', 'es dich.', 'dich es.'], 'Con dos pronombres, primero el acusativo (es) y después el dativo (dir).'],
    ['', 'Ich wohne ___ drei Jahren in Sevilla.', 'seit', ['vor', 'für', 'aus'], 'Algo que empezó antes y sigue ahora: seit + dativo y el verbo en presente.']
  ],
  'a2-u13': [
    ['', 'Zürich ist teurer ___ Bern.', 'als', ['wie', 'dass', 'so'], 'El comparativo en -er va con als.'],
    ['', 'Als Kind ___ ich nicht allein ausgehen.', 'durfte', ['darf', 'gedurft', 'durftest'], 'El permiso en pasado es ich durfte.'],
    ['', 'Wenn ich Geld hätte, ___ ich in der Schweiz leben.', 'würde', ['werde', 'wurde', 'wird'], 'Lo que harías se dice con würde + infinitivo.']
  ],
  'a2-u14': [
    ['', 'Es regnet. ___ gehen wir spazieren.', 'Trotzdem', ['Obwohl', 'Weil', 'Aber'], 'Trotzdem ocupa la primera posición y el verbo va detrás.'],
    ['', 'Ich warte ___, dass der Chef anruft.', 'darauf', ['auf das', 'worauf', 'dafür'], 'warten auf + una frase con dass: darauf, dass …'],
    ['¿Qué orden es el más natural?', 'Ich fahre …', 'morgen mit dem Zug nach Genf.', ['nach Genf mit dem Zug morgen.', 'mit dem Zug nach Genf morgen.', 'nach Genf morgen mit dem Zug.'], 'Primero cuándo, luego cómo y al final adónde.']
  ],
  'a2-u15': [
    ['', 'Ich suche eine ___ Wohnung.', 'kleine', ['kleinen', 'kleiner', 'klein'], 'Detrás de eine, el adjetivo acaba en -e: eine kleine Wohnung.'],
    ['', 'Ich habe vergessen, dich ___.', 'anzurufen', ['zu anrufen', 'anrufen', 'zu angerufen'], 'En los verbos separables, zu va dentro: anzurufen.'],
    ['', 'Ich rufe dich an, ___ ich zu Hause bin.', 'sobald', ['deshalb', 'trotzdem', 'sonst'], 'sobald significa «en cuanto» y manda el verbo al final.']
  ]
};

export const PLACEMENT_UNIT_IDS = Object.keys(ROWS);

export const PLACEMENT_QUESTIONS: Record<string, PlacementQuestion[]> = Object.fromEntries(
  Object.entries(ROWS).map(([unitId, rows]) => [
    unitId,
    rows.map(([ask, de, answer, wrong, why], i) => ({
      id: `${unitId}-q${i + 1}`,
      unitId,
      ask: ask || undefined,
      de: de || undefined,
      answer,
      wrong,
      why
    }))
  ])
);
