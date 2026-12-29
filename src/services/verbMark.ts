/**
 * Localiza el verbo conjugado de cada oración para marcarlo en amarillo.
 * Es prudente a propósito: ante la duda no marca nada, porque una marca equivocada enseña mal.
 */

const words = (list: string) => new Set(list.trim().split(/\s+/));

// Formas que solo pueden ser verbo conjugado.
const FINITE = words(`
  bin bist ist sind seid war warst waren wäre wären hat hast habt hatte hatten hattest hätte hätten hättest
  wird wirst wurde wurden würde würden würdest kann kannst konnte konnten könnte könnten könntest
  muss musst musste mussten müsste müssten soll sollst sollte sollten solltest will willst wollte wollten
  darf darfst durfte durften dürfte mag möchte möchten möchtest lässt ließ ließen
  gibt gab gaben gilt galt geht ging gingen kommt kam kamen steht stand standen liegt lag lagen sitzt saß
  fährt fuhr fuhren fliegt flog läuft lief zieht zog zogen nimmt nimmst nahm nahmen spricht sprichst sprach sprachen
  hilft half trifft traf trafen sieht siehst sah sahen isst aß trinkt trank liest las schreibt schrieb schrieben
  findet findest fand fanden bleibt blieb blieben beginnt begann begannen gewinnt gewann verliert verlor denkt dachte
  weiß weißt wusste wussten kennt kannte nennt nannte bringt brachte schläft schlief schlägt schlägst schlug
  fällt fiel fielen hält hältst hielt heißt hieß wächst wuchs stirbt starb bittet bat bietet bot empfiehlt empfahl
  vergisst vergaß verstehst vergleicht verglich verschiebt verschob entscheidet entstand geschieht geschah
  bewirbt bewarb hängt hing braucht brauchst dauert kostet kocht regnet regnete klappt passt schmeckt schadet
  stimmt sorgt fehlt freut freust interessiert wohnt wohnst arbeitet arbeitest lebt lernt lernst übt spielt
  fragt sagt sagte macht machte tut tat lohnt streitet hofft glaubt meint ankam ankamen ankommst anhält aussieht
  kümmert funktioniert findest beträgt enthält umzieht berät stört kennst nennst spart zahlt kauft sucht reist trägt verdient
  musstest konntest wolltest meinst ausgibt abschafft
`);

// Pueden ser también participio: solo cuentan si la oración no tiene ya otro verbo conjugado.
const FINITE_OR_PARTICIPLE = words(`
  besucht bezahlt erklärt gehört überzeugt bekommt verlangt versteht unterschreibt vermietet mietet unterstützt
  befürwortet gefällt erfolgt erlaubt bereitet überlegt untersucht verändert diskutiert studiert trainiert engagiert
  telefoniert unterschrieb unterschreibst bereite bedankt beschwert erinnert verstand entschied beschrieb gewöhnt
`);

// Primera persona: exige un «ich» en la oración (evita confundirlas con adjetivos y sustantivos).
const FIRST_PERSON = words(`
  habe arbeite bedanke bekomme bereite beschwere bewerbe bezahle bleibe brauche bringe buche denke eröffne erinnere
  erkläre fahre finde fliege freue frage fühle gebe gehe gewöhne glaube heiße helfe höre hoffe informiere kaufe kenne
  komme konzentriere kümmere kreuze lade lasse laufe lebe lege lerne lese mache melde miete möchte nehme nenne
  packe prüfe rufe sage schicke schlafe schlage schreibe schwimme sehe spare spreche stehe stelle suche treibe treffe
  trinke träume übe überlege unterschreibe verstehe warte wandere wasche widerspreche wiederhole wohne ziehe halte sende stimme schaue fasse berichte
  zeige erzähle frühstücke esse
`);

// Plural idéntico al infinitivo: solo cuentan si no hay otro verbo conjugado ni un «zu» delante.
const PLURAL_AUX = words('haben werden müssen können sollen wollen dürfen');
const PLURAL = words(`
  arbeiten behaupten besuchen bieten bekommen bestellen bleiben brauchen bringen denken
  diskutieren engagieren erhalten produzieren reduzieren kritisieren testen übernachten überwiegen verreisen empfehlen erwarten essen fahren feiern finden fliegen fragen freuen geben gehen gewinnen glauben helfen
  hoffen kaufen kennen klagen kommen kümmern lassen laufen leben lernen lesen liegen machen mieten nehmen nennen
  organisieren planen prüfen sagen schicken schlafen schreiben schützen sehen sorgen sparen spielen sprechen stehen
  steigen stellen suchen teilen treffen trinken verbringen vergleichen verkaufen verschieben verstehen warten wissen
  wohnen wünschen zahlen ziehen brachten
`);
const ALWAYS_PLURAL_FINITE = words('sind waren');

export interface MarkedPiece {
  text: string;
  verb: boolean;
}

// Oraciones sin verbo conjugado propio: infinitivos con zu e instrucciones.
const NON_FINITE_START = words('um ohne statt bitte lass');

const TOKEN = /[A-Za-zÄÖÜäöüß]+/g;
const CLAUSE = /[^,.;:?!→\n()–—"„“»«]+/g;

function verbIndexes(clause: string): [number, number][] {
  const tokens = Array.from(clause.matchAll(TOKEN), (m) => ({ raw: m[0], low: m[0].toLowerCase(), at: m.index }));
  const has = (word: string) => tokens.some((t) => t.low === word);
  // Dentro de la oración, una mayúscula es un sustantivo.
  const usable = tokens.filter((t, i) => i === 0 || t.raw === t.low);
  const span = (t: { raw: string; at: number }): [number, number] => [t.at, t.at + t.raw.length];

  const sure = usable.filter(
    (t) => ALWAYS_PLURAL_FINITE.has(t.low) || FINITE.has(t.low) || (FIRST_PERSON.has(t.low) && has('ich'))
  );
  if (sure.length > 0) return sure.map(span);

  const request = tokens.findIndex((t) => t.raw === 'bitte');
  if (request > 0 && tokens[request - 1].low === 'ich') return [span(tokens[request])];

  if (tokens.length < 3 || NON_FINITE_START.has(tokens[0].low)) return [];
  const notInfinitive = usable.filter((t) => tokens[tokens.indexOf(t) - 1]?.low !== 'zu');
  const auxiliary = notInfinitive.find((t) => PLURAL_AUX.has(t.low));
  if (auxiliary) return [span(auxiliary)];

  const maybe = usable.filter((t) => FINITE_OR_PARTICIPLE.has(t.low));
  if (maybe.length === 1) return [span(maybe[0])];

  const plural = notInfinitive.filter((t) => PLURAL.has(t.low));
  return plural.length === 1 ? [span(plural[0])] : [];
}

// «mieten = alquilar», «warten auf + Akk» y «gehen – ging – ist gegangen» son entradas de glosario.
const GLOSSARY_LINE = / = | \+ |^[^\s]+( \(sich\))? – /;

function markLine(line: string): MarkedPiece[] {
  // «obwohl → Obwohl es regnet…»: la oración empieza tras la flecha.
  const arrow = line.indexOf('→');
  const start = arrow > 0 && !line.slice(0, arrow).includes('. ') ? arrow + 1 : 0;
  if (GLOSSARY_LINE.test(line.slice(start))) return [{ text: line, verb: false }];

  const pieces: MarkedPiece[] = [];
  let from = 0;
  for (const match of line.slice(start).matchAll(CLAUSE)) {
    const offset = start + match.index;
    for (const [begin, end] of verbIndexes(match[0])) {
      if (offset + begin > from) pieces.push({ text: line.slice(from, offset + begin), verb: false });
      pieces.push({ text: line.slice(offset + begin, offset + end), verb: true });
      from = offset + end;
    }
  }
  if (from < line.length) pieces.push({ text: line.slice(from), verb: false });
  return pieces;
}

export function markVerbs(text: string): MarkedPiece[] {
  return text
    .split('\n')
    .flatMap((line, i) => (i === 0 ? markLine(line) : [{ text: '\n', verb: false }, ...markLine(line)]));
}
