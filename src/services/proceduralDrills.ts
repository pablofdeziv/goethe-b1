import type { DrillItem, DrillMode, LevelFilter } from '../types';
import { shuffle } from './drillUtils';

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], count: number): T[] {
  return shuffle(arr).slice(0, count);
}

let seq = 1;
const uid = (prefix: string) => `${prefix}-${Date.now()}-${seq++}`;

type EsForms = Record<'yo' | 'tú' | 'él' | 'ella' | 'nosotros', string>;

/** Formas en español: yo, tú, él/ella, nosotros. */
function esForms(yo: string, tu: string, el: string, nosotros: string): EsForms {
  return { yo, 'tú': tu, 'él': el, ella: el, nosotros };
}

type SubjectKey = 'ich' | 'du' | 'er' | 'sie' | 'wir' | 'ihr';

interface SubjectSpec {
  key: SubjectKey;
  de: string;
  es: keyof EsForms;
  possAkkM: string;
  possDatN: string;
  refl: string;
  sein: string;
  haben: string;
  muss: string;
  will: string;
  kann: string;
}

const SUBJECTS: SubjectSpec[] = [
  { key: 'ich', de: 'ich', es: 'yo', possAkkM: 'meinen', possDatN: 'meinem', refl: 'mich', sein: 'bin', haben: 'habe', muss: 'muss', will: 'will', kann: 'kann' },
  { key: 'du', de: 'du', es: 'tú', possAkkM: 'deinen', possDatN: 'deinem', refl: 'dich', sein: 'bist', haben: 'hast', muss: 'musst', will: 'willst', kann: 'kannst' },
  { key: 'er', de: 'er', es: 'él', possAkkM: 'seinen', possDatN: 'seinem', refl: 'sich', sein: 'ist', haben: 'hat', muss: 'muss', will: 'will', kann: 'kann' },
  { key: 'sie', de: 'sie', es: 'ella', possAkkM: 'ihren', possDatN: 'ihrem', refl: 'sich', sein: 'ist', haben: 'hat', muss: 'muss', will: 'will', kann: 'kann' },
  { key: 'wir', de: 'wir', es: 'nosotros', possAkkM: 'unseren', possDatN: 'unserem', refl: 'uns', sein: 'sind', haben: 'haben', muss: 'müssen', will: 'wollen', kann: 'können' }
];

const TIME_ADVERBS = [
  { de: 'Heute', es: 'Hoy' },
  { de: 'Morgen', es: 'Mañana' },
  { de: 'Am Montag', es: 'El lunes' },
  { de: 'Am Wochenende', es: 'El fin de semana' },
  { de: 'Nach dem Kurs', es: 'Después del curso' },
  { de: 'Jeden Abend', es: 'Todas las noches' },
  { de: 'Nächste Woche', es: 'La semana que viene' }
];

const V2_ACTIONS = [
  {
    es: esForms('estudio', 'estudias', 'estudia', 'estudiamos'),
    conj: { ich: 'lerne', du: 'lernst', er: 'lernt', sie: 'lernt', wir: 'lernen', ihr: 'lernt' },
    obj: 'intensiv Deutsch',
    objEs: 'alemán de forma intensiva',
    places: [{ de: 'zu Hause.', es: 'en casa' }, { de: 'in der Bibliothek.', es: 'en la biblioteca' }, { de: 'im Sprachcafé.', es: 'en el café de idiomas' }, { de: 'online.', es: 'online' }]
  },
  {
    es: esForms('trabajo', 'trabajas', 'trabaja', 'trabajamos'),
    conj: { ich: 'arbeite', du: 'arbeitest', er: 'arbeitet', sie: 'arbeitet', wir: 'arbeiten', ihr: 'arbeitet' },
    obj: '',
    objEs: '',
    places: [{ de: 'im Büro.', es: 'en la oficina' }, { de: 'im Homeoffice.', es: 'en teletrabajo' }, { de: 'in Zürich.', es: 'en Zúrich' }, { de: 'am Projekt.', es: 'en el proyecto' }]
  },
  {
    es: esForms('voy', 'vas', 'va', 'vamos'),
    conj: { ich: 'gehe', du: 'gehst', er: 'geht', sie: 'geht', wir: 'gehen', ihr: 'geht' },
    obj: '',
    objEs: '',
    places: [{ de: 'zur Einwohnerkontrolle.', es: 'a la oficina de empadronamiento' }, { de: 'zur Gemeinde.', es: 'al ayuntamiento' }, { de: 'ins Fitnessstudio.', es: 'al gimnasio' }, { de: 'zum Arzt.', es: 'al médico' }]
  },
  {
    es: esForms('viajo', 'viajas', 'viaja', 'viajamos'),
    conj: { ich: 'fahre', du: 'fährst', er: 'fährt', sie: 'fährt', wir: 'fahren', ihr: 'fahrt' },
    obj: 'mit dem Zug',
    objEs: 'en tren',
    places: [{ de: 'nach Bern.', es: 'a Berna' }, { de: 'nach Basel.', es: 'a Basilea' }, { de: 'nach Zürich.', es: 'a Zúrich' }, { de: 'zur Arbeit.', es: 'al trabajo' }]
  },
  {
    es: esForms('voy', 'vas', 'va', 'vamos'),
    conj: { ich: 'fahre', du: 'fährst', er: 'fährt', sie: 'fährt', wir: 'fahren', ihr: 'fahrt' },
    obj: 'mit dem Velo',
    objEs: 'en bici',
    places: [{ de: 'in die Stadt.', es: 'a la ciudad' }, { de: 'zum Bahnhof.', es: 'a la estación' }, { de: 'an den See.', es: 'al lago' }, { de: 'ins Büro.', es: 'a la oficina' }]
  }
];

const SUB_CONNECTORS = [
  { conn: 'weil', es: 'porque' },
  { conn: 'obwohl', es: 'aunque' },
  { conn: 'dass', es: 'que' },
  { conn: 'da', es: 'ya que' },
  { conn: 'sodass', es: 'de modo que' }
];

const MAIN_FRAMES: Record<string, { de: string; es: string }[]> = {
  weil: [
    { de: 'Ich bleibe heute zu Hause,', es: 'Me quedo hoy en casa' },
    { de: 'Wir verschieben das Treffen,', es: 'Aplazamos la reunión' },
    { de: 'Er sucht eine neue Wohnung,', es: 'Él busca un piso nuevo' }
  ],
  obwohl: [
    { de: 'Ich fahre mit dem Velo,', es: 'Voy en bici' },
    { de: 'Wir gehen spazieren,', es: 'Salimos a pasear' },
    { de: 'Sie nimmt den Kurs,', es: 'Ella hace el curso' }
  ],
  dass: [
    { de: 'Ich bin sicher,', es: 'Tengo claro' },
    { de: 'Der Lehrer sagt,', es: 'El profesor dice' },
    { de: 'Alle hoffen,', es: 'Todos esperan' }
  ],
  da: [
    { de: 'Wir nehmen das Taxi,', es: 'Cogemos un taxi' },
    { de: 'Ich rufe dort an,', es: 'Llamo allí' }
  ],
  sodass: [
    { de: 'Sie spricht sehr deutlich,', es: 'Habla muy claro' },
    { de: 'Der Plan ist sehr einfach,', es: 'El plan es muy sencillo' }
  ]
};

const SUB_EVENTS = [
  {
    es: esForms('tengo que trabajar mañana temprano', 'tienes que trabajar mañana temprano', 'tiene que trabajar mañana temprano', 'tenemos que trabajar mañana temprano'),
    build: (s: SubjectSpec) => [s.de, 'morgen früh', 'arbeiten', s.muss + '.']
  },
  {
    es: esForms('quiero aprobar el examen B1', 'quieres aprobar el examen B1', 'quiere aprobar el examen B1', 'queremos aprobar el examen B1'),
    build: (s: SubjectSpec) => [s.de, 'die', 'B1-Prüfung', 'bestehen', s.will + '.']
  },
  {
    es: esForms('puedo pagar hoy la factura', 'puedes pagar hoy la factura', 'puede pagar hoy la factura', 'podemos pagar hoy la factura'),
    build: (s: SubjectSpec) => [s.de, 'heute die Rechnung', 'bezahlen', s.kann + '.']
  },
  {
    es: esForms('ya he firmado el contrato', 'ya has firmado el contrato', 'ya ha firmado el contrato', 'ya hemos firmado el contrato'),
    build: (s: SubjectSpec) => [s.de, 'den Vertrag schon', 'unterschrieben', s.haben + '.']
  },
  {
    es: esForms('he llegado puntual en tren', 'has llegado puntual en tren', 'ha llegado puntual en tren', 'hemos llegado puntuales en tren'),
    build: (s: SubjectSpec) => [s.de, 'pünktlich mit dem Zug', 'gekommen', s.sein + '.']
  },
  {
    es: esForms('por desgracia no tengo tiempo', 'por desgracia no tienes tiempo', 'por desgracia no tiene tiempo', 'por desgracia no tenemos tiempo'),
    build: (s: SubjectSpec) => [s.de, 'leider', 'keine', 'Zeit', s.haben + '.']
  }
];

const ADVERB_CONNECTORS = [
  { conn: 'Deshalb', es: 'por eso' },
  { conn: 'Trotzdem', es: 'a pesar de ello' },
  { conn: 'Außerdem', es: 'además' },
  { conn: 'Dadurch', es: 'gracias a ello / así' },
  { conn: 'Darum', es: 'por ese motivo' }
];

const ADVERB_CONTEXTS: Record<string, string[]> = {
  Deshalb: ['Der Zug hatte Verspätung.', 'Die Miete war sehr hoch.', 'Das Formular war unklar.'],
  Trotzdem: ['Es regnet heute stark.', 'Der Weg ist ziemlich weit.', 'Die Prüfung war schwer.'],
  Außerdem: ['Die Wohnung liegt zentral.', 'Der Kurs ist sehr günstig.', 'Der Job ist flexibel.'],
  Dadurch: ['Ich übe jeden Tag 20 Minuten.', 'Wir planen alles im Voraus.', 'Sie spricht mit Kollegen.'],
  Darum: ['Der Termin ist sehr wichtig.', 'Die Frist läuft morgen ab.']
};

const ADVERB_CONSEQUENCES = [
  { es: esForms('vengo un poco antes', 'vienes un poco antes', 'viene un poco antes', 'venimos un poco antes'), build: (s: SubjectSpec) => [s.key === 'ich' ? 'komme' : s.key === 'du' ? 'kommst' : s.key === 'wir' ? 'kommen' : 'kommt', s.de, 'etwas früher.'] },
  { es: esForms('estudio más hoy', 'estudias más hoy', 'estudia más hoy', 'estudiamos más hoy'), build: (s: SubjectSpec) => [s.key === 'ich' ? 'lerne' : s.key === 'du' ? 'lernst' : s.key === 'wir' ? 'lernen' : 'lernt', s.de, 'heute mehr.'] },
  { es: esForms('prefiero coger el autobús', 'prefieres coger el autobús', 'prefiere coger el autobús', 'preferimos coger el autobús'), build: (s: SubjectSpec) => [s.key === 'ich' ? 'nehme' : s.key === 'du' ? 'nimmst' : s.key === 'wir' ? 'nehmen' : 'nimmt', s.de, 'lieber den Bus.'] },
  { es: esForms('tengo que llamar enseguida', 'tienes que llamar enseguida', 'tiene que llamar enseguida', 'tenemos que llamar enseguida'), build: (s: SubjectSpec) => [s.muss, s.de, 'sofort anrufen.'] },
  { es: esForms('he concertado una cita', 'has concertado una cita', 'ha concertado una cita', 'hemos concertado una cita'), build: (s: SubjectSpec) => [s.haben, s.de, 'einen Termin vereinbart.'] }
];

// --- Combinatorial Passive Data (with singular/plural agreement) ---
const PASSIV_OBJECTS = [
  { nom: 'der Brief', Nom: 'Der Brief', plural: false, gender: 'm' as const, es: 'la carta' },
  { nom: 'der Vertrag', Nom: 'Der Vertrag', plural: false, gender: 'm' as const, es: 'el contrato' },
  { nom: 'die Rechnung', Nom: 'Die Rechnung', plural: false, gender: 'f' as const, es: 'la factura' },
  { nom: 'die Bewerbung', Nom: 'Die Bewerbung', plural: false, gender: 'f' as const, es: 'la candidatura' },
  { nom: 'das Formular', Nom: 'Das Formular', plural: false, gender: 'n' as const, es: 'el formulario' },
  { nom: 'die Unterlagen', Nom: 'Die Unterlagen', plural: true, gender: 'p' as const, es: 'los documentos' },
  { nom: 'die Termine', Nom: 'Die Termine', plural: true, gender: 'p' as const, es: 'las citas' },
  { nom: 'der Termin', Nom: 'Der Termin', plural: false, gender: 'm' as const, es: 'la cita' }
];

const PASSIV_ACTIONS = [
  { pp: 'geschickt', objects: ['der Brief', 'der Vertrag', 'die Rechnung', 'die Bewerbung', 'das Formular', 'die Unterlagen'], es: 'enviado/s', agents: ['von der Gemeinde', 'vom Büro', 'per Post'] },
  { pp: 'geprüft', objects: ['der Vertrag', 'die Rechnung', 'die Bewerbung', 'das Formular', 'die Unterlagen'], es: 'revisado/s', agents: ['von der Firma', 'vom Chef', 'von den Kollegen'] },
  { pp: 'bezahlt', objects: ['die Rechnung'], es: 'pagado/s', agents: ['vom Kunden', 'von der Krankenkasse', 'online'] },
  { pp: 'unterschrieben', objects: ['der Brief', 'der Vertrag', 'das Formular', 'die Unterlagen'], es: 'firmado/s', agents: ['von beiden Seiten', 'vom Mieter', 'im Termin'] },
  { pp: 'verschoben', objects: ['der Termin', 'die Termine'], es: 'aplazado/s', agents: ['vom Arzt', 'von der Schule', 'wegen des Wetters'] }
];

// --- Combinatorial Declension (Akk / Dat / Gen / Wechselpräpositionen) ---
const DECL_NOUNS = [
  { noun: 'Tisch', gender: 'm' as const, genS: 'Tisches', es: 'mesa', dat: 'dem Tisch', akk: 'den Tisch', gen: 'des Tisches' },
  { noun: 'Stuhl', gender: 'm' as const, genS: 'Stuhls', es: 'silla', dat: 'dem Stuhl', akk: 'den Stuhl', gen: 'des Stuhls' },
  { noun: 'Schrank', gender: 'm' as const, genS: 'Schranks', es: 'armario', dat: 'dem Schrank', akk: 'den Schrank', gen: 'des Schranks' },
  { noun: 'Tasche', gender: 'f' as const, genS: 'Tasche', es: 'bolsa', dat: 'der Tasche', akk: 'die Tasche', gen: 'der Tasche' },
  { noun: 'Zeitung', gender: 'f' as const, genS: 'Zeitung', es: 'periódico', dat: 'der Zeitung', akk: 'die Zeitung', gen: 'der Zeitung' },
  { noun: 'Regal', gender: 'n' as const, genS: 'Regals', es: 'estantería', dat: 'dem Regal', akk: 'das Regal', gen: 'des Regals' },
  { noun: 'Büro', gender: 'n' as const, genS: 'Büros', es: 'oficina', dat: 'dem Büro', akk: 'das Büro', gen: 'des Büros' }
];

const WECHSEL_ITEMS = [
  { obj: 'der Vertrag', objAkk: 'den Vertrag', es: 'el contrato' },
  { obj: 'das Buch', objAkk: 'das Buch', es: 'el libro' },
  { obj: 'die Quittung', objAkk: 'die Quittung', es: 'el recibo' },
  { obj: 'der Schlüssel', objAkk: 'den Schlüssel', es: 'la llave' }
];

const GENITIV_PREPS = [
  { prep: 'Wegen', es: 'A causa de', nouns: [
    { de: 'des Regens', bad: ['dem Regen', 'den Regen', 'der Regen'], es: 'la lluvia' },
    { de: 'des Staus', bad: ['dem Stau', 'den Stau', 'der Stau'], es: 'el atasco' },
    { de: 'der Verspätung', bad: ['die Verspätung', 'den Verspätung', 'dem Verspätung'], es: 'el retraso' },
    { de: 'des Umzugs', bad: ['dem Umzug', 'den Umzug', 'der Umzug'], es: 'la mudanza' }
  ]},
  { prep: 'Trotz', es: 'A pesar de', nouns: [
    { de: 'des schlechten Wetters', bad: ['dem schlechten Wetter', 'das schlechte Wetter', 'der schlechte Wetter'], es: 'el mal tiempo' },
    { de: 'der hohen Kosten', bad: ['den hohen Kosten', 'die hohen Kosten', 'dem hohen Kosten'], es: 'los altos costes' },
    { de: 'des langen Weges', bad: ['dem langen Weg', 'den langen Weg', 'der lange Weg'], es: 'el largo camino' }
  ]},
  { prep: 'Während', es: 'Durante', nouns: [
    { de: 'des Kurses', bad: ['dem Kurs', 'den Kurs', 'der Kurs'], es: 'el curso' },
    { de: 'der Pause', bad: ['die Pause', 'dem Pause', 'den Pause'], es: 'la pausa' },
    { de: 'des Gesprächs', bad: ['dem Gespräch', 'das Gespräch', 'der Gespräch'], es: 'la conversación' }
  ]}
];

// --- Combinatorial Verb + Preposition + Case ---
interface VerbPrepSpec {
  verb: string;
  conj: Record<SubjectKey, string>;
  sepEnd?: string;
  refl?: boolean;
  prep: string;
  caseName: 'Akk' | 'Dat';
  wo: string;
  da: string;
  es: string;
  objects: { akk: string; dat: string; es: string }[];
  distractors: string[];
  level: 'A1-A2' | 'B1';
  /** El verbo solo suena natural con "das" como sujeto. */
  impersonal?: boolean;
}

const VERB_PREP_SPECS: VerbPrepSpec[] = [
  {
    verb: 'sich bewerben',
    conj: { ich: 'bewerbe', du: 'bewirbst', er: 'bewirbt', sie: 'bewirbt', wir: 'bewerben', ihr: 'bewerbt' },
    refl: true, prep: 'um', caseName: 'Akk', wo: 'Worum?', da: 'Darum', es: 'postularse a',
    objects: [{ akk: 'die Stelle', dat: 'der Stelle', es: 'el puesto' }, { akk: 'das Praktikum', dat: 'dem Praktikum', es: 'las prácticas' }, { akk: 'den Job in Zürich', dat: 'dem Job in Zürich', es: 'el trabajo en Zúrich' }],
    distractors: ['für (+ Akk)', 'an (+ Dat)', 'auf (+ Akk)', 'über (+ Akk)'], level: 'B1'
  },
  {
    verb: 'teilnehmen',
    conj: { ich: 'nehme', du: 'nimmst', er: 'nimmt', sie: 'nimmt', wir: 'nehmen', ihr: 'nehmt' },
    sepEnd: ' teil', prep: 'an', caseName: 'Dat', wo: 'Woran?', da: 'Daran', es: 'participar en',
    objects: [{ akk: 'den B1-Kurs', dat: 'dem B1-Kurs', es: 'el curso B1' }, { akk: 'das Seminar', dat: 'dem Seminar', es: 'el seminario' }, { akk: 'die Prüfung', dat: 'der Prüfung', es: 'el examen' }],
    distractors: ['in (+ Dat)', 'auf (+ Akk)', 'für (+ Akk)', 'um (+ Akk)'], level: 'B1'
  },
  {
    verb: 'warten',
    conj: { ich: 'warte', du: 'wartest', er: 'wartet', sie: 'wartet', wir: 'warten', ihr: 'wartet' },
    prep: 'auf', caseName: 'Akk', wo: 'Worauf?', da: 'Darauf', es: 'esperar a',
    objects: [{ akk: 'den Zug', dat: 'dem Zug', es: 'el tren' }, { akk: 'die Antwort', dat: 'der Antwort', es: 'la respuesta' }, { akk: 'das Ergebnis', dat: 'dem Ergebnis', es: 'el resultado' }],
    distractors: ['für (+ Akk)', 'nach (+ Dat)', 'um (+ Akk)', 'über (+ Akk)'], level: 'A1-A2'
  },
  {
    verb: 'sich beschweren',
    conj: { ich: 'beschwere', du: 'beschwerst', er: 'beschwert', sie: 'beschwert', wir: 'beschweren', ihr: 'beschwert' },
    refl: true, prep: 'über', caseName: 'Akk', wo: 'Worüber?', da: 'Darüber', es: 'quejarse de',
    objects: [{ akk: 'den Lärm', dat: 'dem Lärm', es: 'el ruido' }, { akk: 'die Heizung', dat: 'der Heizung', es: 'la calefacción' }, { akk: 'die Verspätung', dat: 'der Verspätung', es: 'el retraso' }],
    distractors: ['von (+ Dat)', 'um (+ Akk)', 'auf (+ Akk)', 'an (+ Dat)'], level: 'B1'
  },
  {
    verb: 'sich interessieren',
    conj: { ich: 'interessiere', du: 'interessierst', er: 'interessiert', sie: 'interessiert', wir: 'interessieren', ihr: 'interessiert' },
    refl: true, prep: 'für', caseName: 'Akk', wo: 'Wofür?', da: 'Dafür', es: 'interesarse por',
    objects: [{ akk: 'die Wohnung', dat: 'der Wohnung', es: 'el piso' }, { akk: 'das Angebot', dat: 'dem Angebot', es: 'la oferta' }, { akk: 'Schweizer Geschichte', dat: 'Schweizer Geschichte', es: 'la historia suiza' }],
    distractors: ['über (+ Akk)', 'an (+ Dat)', 'um (+ Akk)', 'von (+ Dat)'], level: 'A1-A2'
  },
  {
    verb: 'sich freuen (futuro)',
    conj: { ich: 'freue', du: 'freust', er: 'freut', sie: 'freut', wir: 'freuen', ihr: 'freut' },
    refl: true, prep: 'auf', caseName: 'Akk', wo: 'Worauf?', da: 'Darauf', es: 'alegrarse por (futuro)',
    objects: [{ akk: 'den Urlaub', dat: 'dem Urlaub', es: 'las vacaciones' }, { akk: 'das Wochenende', dat: 'dem Wochenende', es: 'el fin de semana' }, { akk: 'den neuen Job', dat: 'dem neuen Job', es: 'el nuevo trabajo' }],
    distractors: ['über (+ Akk)', 'für (+ Akk)', 'an (+ Dat)', 'von (+ Dat)'], level: 'A1-A2'
  },
  {
    verb: 'sich erinnern',
    conj: { ich: 'erinnere', du: 'erinnerst', er: 'erinnert', sie: 'erinnert', wir: 'erinnern', ihr: 'erinnert' },
    refl: true, prep: 'an', caseName: 'Akk', wo: 'Woran?', da: 'Daran', es: 'acordarse de',
    objects: [{ akk: 'den Termin', dat: 'dem Termin', es: 'la cita' }, { akk: 'unseren Ausflug', dat: 'unserem Ausflug', es: 'nuestra excursión' }, { akk: 'die Adresse', dat: 'der Adresse', es: 'la dirección' }],
    distractors: ['über (+ Akk)', 'von (+ Dat)', 'auf (+ Akk)', 'für (+ Akk)'], level: 'B1'
  },
  {
    verb: 'bitten',
    conj: { ich: 'bitte', du: 'bittest', er: 'bittet', sie: 'bittet', wir: 'bitten', ihr: 'bittet' },
    prep: 'um', caseName: 'Akk', wo: 'Worum?', da: 'Darum', es: 'pedir',
    objects: [{ akk: 'eine Bestätigung', dat: 'einer Bestätigung', es: 'una confirmación' }, { akk: 'Ihr Verständnis', dat: 'Ihrem Verständnis', es: 'su comprensión' }, { akk: 'einen neuen Termin', dat: 'einem neuen Termin', es: 'una nueva cita' }],
    distractors: ['für (+ Akk)', 'nach (+ Dat)', 'auf (+ Akk)', 'über (+ Akk)'], level: 'B1'
  },
  {
    verb: 'träumen',
    conj: { ich: 'träume', du: 'träumst', er: 'träumt', sie: 'träumt', wir: 'träumen', ihr: 'träumt' },
    prep: 'von', caseName: 'Dat', wo: 'Wovon?', da: 'Davon', es: 'soñar con',
    objects: [{ akk: 'einen Job am See', dat: 'einem Job am See', es: 'un trabajo junto al lago' }, { akk: 'eine ruhige Wohnung', dat: 'einer ruhigen Wohnung', es: 'un piso tranquilo' }],
    distractors: ['mit (+ Dat)', 'über (+ Akk)', 'um (+ Akk)', 'für (+ Akk)'], level: 'B1'
  },
  {
    verb: 'sich vorbereiten',
    conj: { ich: 'bereite', du: 'bereitest', er: 'bereitet', sie: 'bereitet', wir: 'bereiten', ihr: 'bereitet' },
    refl: true, sepEnd: ' vor', prep: 'auf', caseName: 'Akk', wo: 'Worauf?', da: 'Darauf', es: 'prepararse para',
    objects: [{ akk: 'die Prüfung', dat: 'der Prüfung', es: 'el examen' }, { akk: 'das Vorstellungsgespräch', dat: 'dem Vorstellungsgespräch', es: 'la entrevista' }],
    distractors: ['für (+ Akk)', 'über (+ Akk)', 'an (+ Dat)', 'zu (+ Dat)'], level: 'B1'
  },
  {
    verb: 'abhängen',
    conj: { ich: 'hänge', du: 'hängst', er: 'hängt', sie: 'hängt', wir: 'hängen', ihr: 'hängt' },
    sepEnd: ' ab', impersonal: true, prep: 'von', caseName: 'Dat', wo: 'Wovon?', da: 'Davon', es: 'depender de',
    objects: [{ akk: 'das Wetter', dat: 'dem Wetter', es: 'el tiempo' }, { akk: 'die Saison', dat: 'der Saison', es: 'la temporada' }, { akk: 'den Preis', dat: 'dem Preis', es: 'el precio' }],
    distractors: ['über (+ Akk)', 'auf (+ Akk)', 'um (+ Akk)', 'aus (+ Dat)'], level: 'B1'
  }
];

/** Cuatro formas distintas: en femenino, Dativo y Genitivo coinciden. */
function caseOptions(noun: string, gender: 'm' | 'f' | 'n'): string[] {
  const articles = gender === 'n' ? ['das', 'dem', 'den', 'der'] : ['der', 'die', 'den', 'dem'];
  return articles.map((article) => `${article} ${noun}`);
}

const CLOZE_DYNAMIC = [
  () => {
    const opinion = pick(['Meiner Meinung', 'Meiner Ansicht']);
    const adj = pick(['sinnvoll', 'wichtig', 'praktisch', 'günstig', 'notwendig']);
    return {
      parts: [`${opinion} `, ` ist das sehr ${adj}.`],
      ans: 'nach',
      opts: ['nach', 'für', 'über', 'bei'],
      exp: `Fórmula fija de opinión: "${opinion} nach" + verbo en posición 2 (sin coma).`,
      level: 'B1' as const
    };
  },
  () => {
    const day = pick(['Montag', 'Dienstag', 'Freitag', 'nächste Woche']);
    const verb = pick(['verschieben', 'absagen']);
    return {
      parts: [`Wäre es `, `, den Termin auf ${day} zu ${verb}?`],
      ans: 'möglich',
      opts: ['möglich', 'verboten', 'spät', 'billig'],
      exp: 'Konjunktiv II cortés para Schreiben Aufgabe 3 / trámites.',
      level: 'B1' as const
    };
  },
  () => {
    const g = pick(GENITIV_PREPS);
    const n = pick(g.nouns);
    return {
      parts: [`${g.prep} `, ` müssen wir den Plan ändern.`],
      ans: n.de,
      opts: [n.de, ...n.bad.slice(0, 3)],
      exp: `"${g.prep}" rige Genitivo en estándar B1: ${g.prep} ${n.de} (${g.es} ${n.es}).`,
      level: 'B1' as const
    };
  },
  () => {
    const w = pick(WECHSEL_ITEMS);
    const d = pick(DECL_NOUNS.filter((n) => n.noun !== 'Büro'));
    const isMotion = Math.random() < 0.5;
    if (isMotion) {
      return {
        parts: [`Ich lege ${w.objAkk} auf `, `.`],
        ans: d.akk,
        opts: caseOptions(d.noun, d.gender),
        exp: `Wohin? (movimiento con "legen") → Acusativo: auf ${d.akk}.`,
        level: 'A1-A2' as const
      };
    }
    return {
      parts: [`${w.obj.charAt(0).toUpperCase() + w.obj.slice(1)} liegt auf `, `.`],
      ans: d.dat,
      opts: caseOptions(d.noun, d.gender),
      exp: `Wo? (posición estática con "liegen") → Dativo: auf ${d.dat}.`,
      level: 'A1-A2' as const
    };
  },
  () => {
    const n = pick([
      { noun: 'Zeit', ans: 'keine' },
      { noun: 'Auto', ans: 'kein' },
      { noun: 'Termin', ans: 'keinen' },
      { noun: 'Wohnung', ans: 'keine' },
      { noun: 'Schlüssel', ans: 'keinen' }
    ]);
    return {
      parts: ['Ich habe leider ', ` ${n.noun}.`],
      ans: n.ans,
      opts: ['kein', 'keine', 'keinen', 'nicht'],
      exp: `Un sustantivo sin artículo se niega con "kein". En Acusativo: ${n.ans} ${n.noun}.`,
      level: 'A1-A2' as const
    };
  },
  () => {
    const v = pick([
      { rest: ' gestern nach Bern gefahren.', ans: 'bin' },
      { rest: ' gestern lange gearbeitet.', ans: 'habe' },
      { rest: ' am Samstag zu Hause geblieben.', ans: 'bin' },
      { rest: ' heute Morgen Kaffee getrunken.', ans: 'habe' }
    ]);
    return {
      parts: ['Ich ', v.rest],
      ans: v.ans,
      opts: ['bin', 'habe', 'ist', 'hat'],
      exp:
        v.ans === 'bin'
          ? 'Perfekt con "sein": movimiento de A a B, cambio de estado o "bleiben".'
          : 'Perfekt con "haben": es el auxiliar normal cuando no hay movimiento de A a B.',
      level: 'A1-A2' as const
    };
  }
];

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * True combinatorial offline drill generator.
 * Dynamically combines subjects, verbs, time adverbs, connectors, passive gender/plural agreement,
 * case declensions (Akk/Dat/Gen + Wo/Wohin), and verb+preposition+case pairs.
 */
export function generateProceduralDrill(mode: DrillMode, level: LevelFilter = 'mixed'): DrillItem {
  const effectiveLevel: 'A1-A2' | 'B1' =
    level === 'A1-A2' ? 'A1-A2' : level === 'B1' ? 'B1' : Math.random() < 0.38 ? 'A1-A2' : 'B1';

  // --- 1. ORDER (V2 inversion vs verb-final vs adverb connectors) ---
  if (mode === 'order') {
    if (effectiveLevel === 'A1-A2') {
      const adv = pick(TIME_ADVERBS);
      const subj = pick(SUBJECTS);
      const act = pick(V2_ACTIONS);
      const place = pick(act.places);
      const verb = act.conj[subj.key];
      const answerTokens = [adv.de, verb, subj.de, ...(act.obj ? [act.obj] : []), place.de];
      return {
        id: uid('proc-ord'),
        mode: 'order',
        level: 'A1-A2',
        errorCategory: 'E',
        prompt: `${[adv.es, subj.es, act.es[subj.es], act.objEs, place.es].filter(Boolean).join(' ')}.`,
        tokens: shuffle(answerTokens),
        answerTokens,
        audioText: answerTokens.join(' '),
        explanation: `Regla V2: al abrir con "${adv.de}", el verbo "${verb}" ocupa la posición 2 y "${subj.de}" va detrás.`
      };
    }

    if (Math.random() < 0.45) {
      const adv = pick(ADVERB_CONNECTORS);
      const cause = pick(ADVERB_CONTEXTS[adv.conn]);
      const subj = pick(SUBJECTS);
      const cons = pick(ADVERB_CONSEQUENCES);
      const answerTokens = [cause, adv.conn, ...cons.build(subj)];
      return {
        id: uid('proc-ord'),
        mode: 'order',
        level: 'B1',
        errorCategory: 'E',
        prompt: `Une con "${adv.conn.toLowerCase()}" (${adv.es}): ${subj.es} ${cons.es[subj.es]}.`,
        tokens: shuffle(answerTokens),
        answerTokens,
        audioText: answerTokens.join(' '),
        explanation: `"${adv.conn}" ocupa la posición 1 de la segunda oración → inversión obligatoria (Verbo + ${subj.de}).`
      };
    }

    const sub = pick(SUB_CONNECTORS);
    const frame = pick(MAIN_FRAMES[sub.conn]);
    const subj = pick(SUBJECTS);
    const ev = pick(SUB_EVENTS);
    const answerTokens = [frame.de, sub.conn, ...ev.build(subj)];
    return {
      id: uid('proc-ord'),
      mode: 'order',
      level: 'B1',
      errorCategory: 'E',
      prompt: `${frame.es}${sub.conn === 'dass' ? '' : ','} ${sub.es} ${subj.es} ${ev.es[subj.es]}.`,
      tokens: shuffle(answerTokens),
      answerTokens,
      audioText: answerTokens.join(' '),
      explanation: `Con "${sub.conn}" (subordinante), el verbo conjugado se va siempre al final absoluto.`
    };
  }

  // --- 2. CLOZE (Dynamic opinions, Genitive, Wo/Wohin declension, polite requests) ---
  if (mode === 'cloze') {
    const c = pick(CLOZE_DYNAMIC.map((build) => build()).filter((item) => item.level === effectiveLevel));
    return {
      id: uid('proc-clz'),
      mode: 'cloze',
      level: c.level,
      errorCategory: c.exp.includes('Genitivo') || c.exp.includes('Dativo') || c.exp.includes('Acusativo') ? 'G' : 'V',
      prompt: 'Completa el bloque con la forma exacta:',
      clozeParts: c.parts,
      clozeAnswers: [c.ans],
      options: shuffle(c.opts),
      correctAnswer: c.ans,
      audioText: `${c.parts[0]}${c.ans}${c.parts[1]}`,
      explanation: c.exp
    };
  }

  // --- 3. TRANSFORM (Dynamic Passive Präsens/Präteritum/Zustand/Modal, obwohl<->trotzdem, Wo/Wohin) ---
  if (mode === 'transform') {
    const roll = Math.random();
    if (effectiveLevel === 'B1' && roll < 0.6) {
      const act = pick(PASSIV_ACTIONS);
      const obj = pick(PASSIV_OBJECTS.filter((o) => act.objects.includes(o.nom)));
      const tense = pick(['praesens', 'praeteritum', 'zustand', 'modal'] as const);
      // La pasiva de estado describe un resultado, así que no lleva agente.
      const agent = tense === 'zustand' ? 'schon' : pick(act.agents);
      const aux =
        tense === 'praesens' ? (obj.plural ? 'werden' : 'wird')
        : tense === 'praeteritum' ? (obj.plural ? 'wurden' : 'wurde')
        : tense === 'zustand' ? (obj.plural ? 'sind' : 'ist')
        : (obj.plural ? 'müssen' : 'muss');
      const ok =
        tense === 'modal'
          ? `${obj.Nom} ${aux} ${agent} ${act.pp} werden.`
          : `${obj.Nom} ${aux} ${agent} ${act.pp}.`;
      const wrong1 =
        tense === 'modal'
          ? `${obj.Nom} ${aux} ${agent} ${act.pp}.`
          : `${obj.Nom} ${obj.plural ? 'haben' : 'hat'} ${agent} ${act.pp}.`;
      const wrong2 =
        tense === 'zustand'
          ? `${obj.Nom} ${obj.plural ? 'werden' : 'wird'} ${agent} ${act.pp}.`
          : `${obj.Nom} ${obj.plural ? 'sind' : 'ist'} ${agent} ${act.pp}.`;
      const label =
        tense === 'praesens' ? 'Pasiva de proceso (Präsens)'
        : tense === 'praeteritum' ? 'Pasiva de proceso (Präteritum)'
        : tense === 'zustand' ? 'Pasiva de estado (Zustandspassiv)'
        : 'Pasiva modal (müssen)';
      return {
        id: uid('proc-trf'),
        mode: 'transform',
        level: 'B1',
        errorCategory: 'G',
        prompt: `Elige la ${label} correcta:`,
        sourceSentence: `${cap(obj.es)} — acción: ${act.es}${tense === 'zustand' ? ', ya terminada' : ` (${agent})`}`,
        targetCue: `${obj.Nom} ...`,
        options: shuffle([ok, wrong1, wrong2]),
        correctAnswer: ok,
        audioText: ok,
        explanation: `${label}: concuerda con ${obj.plural ? 'plural' : 'singular'} (${aux} ... ${act.pp}${tense === 'modal' ? ' werden' : ''}).`
      };
    }

    // Dynamic obwohl <-> trotzdem conversion
    if (effectiveLevel === 'B1') {
      const pair = pick([
        { sub: 'es stark regnet', main: 'Es regnet stark', c1Es: 'Llueve mucho', c2verb: 'fahre', c2subj: 'ich', c2rest: 'mit dem Velo zur Arbeit', c2Es: 'voy en bici al trabajo' },
        { sub: 'der Weg lang ist', main: 'Der Weg ist lang', c1Es: 'El camino es largo', c2verb: 'gehen', c2subj: 'wir', c2rest: 'zu Fuß', c2Es: 'vamos a pie' },
        { sub: 'der Kurs teuer ist', main: 'Der Kurs ist teuer', c1Es: 'El curso es caro', c2verb: 'nimmt', c2subj: 'sie', c2rest: 'daran teil', c2Es: 'participa en él' }
      ]);
      const toTrotzdem = Math.random() < 0.5;
      if (toTrotzdem) {
        const src = `Obwohl ${pair.sub}, ${pair.c2verb} ${pair.c2subj} ${pair.c2rest}.`;
        const ok = `${pair.main}. Trotzdem ${pair.c2verb} ${pair.c2subj} ${pair.c2rest}.`;
        return {
          id: uid('proc-trf'),
          mode: 'transform',
          level: 'B1',
          errorCategory: 'E',
          prompt: 'Transforma "obwohl" a "trotzdem" (inversión V2):',
          sourceSentence: src,
          targetCue: 'Trotzdem ...',
          options: shuffle([
            ok,
            `${pair.main}. Trotzdem ${pair.c2subj} ${pair.c2verb} ${pair.c2rest}.`,
            `${pair.main}. Trotzdem ${pair.c2rest} ${pair.c2subj} ${pair.c2verb}.`
          ]),
          correctAnswer: ok,
          audioText: ok,
          explanation: '"trotzdem" va en posición 1 → exige el verbo inmediatamente detrás (V2).'
        };
      }
      const ok = `Obwohl ${pair.sub}, ${pair.c2verb} ${pair.c2subj} ${pair.c2rest}.`;
      return {
        id: uid('proc-trf'),
        mode: 'transform',
        level: 'B1',
        errorCategory: 'E',
        prompt: 'Transforma a subordinada con "obwohl" (verbo al final):',
        sourceSentence: `${pair.c1Es}. Aun así, ${pair.c2Es}.`,
        targetCue: 'Obwohl ...',
        options: shuffle([
          ok,
          `Obwohl ${pair.main.charAt(0).toLowerCase()}${pair.main.slice(1)}, ${pair.c2subj} ${pair.c2verb} ${pair.c2rest}.`,
          `Obwohl ${pair.sub}, ${pair.c2subj} ${pair.c2verb} ${pair.c2rest}.`
        ]),
        correctAnswer: ok,
        audioText: ok,
        explanation: '"obwohl" manda el verbo conjugado al final y activa "Verbo, Verbo" en la principal.'
      };
    }

    // Dynamic A1-A2 informal (du) <-> formal (Sie)
    const polite = pick([
      { du: 'Kannst du mir den Vertrag schicken?', sie: 'Könnten Sie mir bitte den Vertrag schicken?', b1: 'Könntest Sie mir den Vertrag schicken?', b2: 'Kannst Sie mir den Vertrag schicken?' },
      { du: 'Hast du morgen kurz Zeit?', sie: 'Hätten Sie morgen kurz Zeit?', b1: 'Hättest Sie morgen kurz Zeit?', b2: 'Hast Sie morgen kurz Zeit?' },
      { du: 'Hilfst du mir beim Umzug?', sie: 'Würden Sie mir beim Umzug helfen?', b1: 'Würdest Sie mir helfen?', b2: 'Hilfst Sie mir beim Umzug?' }
    ]);
    return {
      id: uid('proc-trf'),
      mode: 'transform',
      level: 'A1-A2',
      errorCategory: 'V',
      prompt: 'Pasa esta petición de informal (du) a formal cortés (Sie):',
      sourceSentence: polite.du,
      targetCue: 'Konjunktiv II con Sie:',
      options: shuffle([polite.sie, polite.b1, polite.b2]),
      correctAnswer: polite.sie,
      audioText: polite.sie,
      explanation: 'En alemán formal (Sie), el verbo siempre acaba en -en (Könnten Sie / Hätten Sie / Würden Sie).'
    };
  }

  // --- 4. ERROR HUNT (Dynamically injects real Spanish-speaker errors into combined sentences) ---
  if (mode === 'error_hunt') {
    const kind = pick(
      effectiveLevel === 'B1'
        ? (['weil', 'genitiv', 'genitiv'] as const)
        : (['v2', 'weil', 'wechsel', 'nicht_kein', 'perfekt_sein'] as const)
    );
    if (kind === 'v2') {
      const adv = pick(TIME_ADVERBS);
      const subj = pick(SUBJECTS);
      const act = pick(V2_ACTIONS);
      const verb = act.conj[subj.key];
      const place = pick(act.places);
      const advWords = adv.de.split(' ');
      const words = [...advWords, subj.de, verb, ...(act.obj ? [act.obj] : []), place.de];
      return {
        id: uid('proc-err'),
        mode: 'error_hunt',
        level: 'A1-A2',
        errorCategory: 'E',
        prompt: 'Toca la palabra que ocupa el sitio del verbo (regla V2):',
        sentenceWords: words,
        wrongIndex: advWords.length,
        correctedWord: `${verb} ${subj.de}`,
        audioText: `${adv.de} ${verb} ${subj.de} ${act.obj ? act.obj + ' ' : ''}${place.de}`,
        explanation: `Tras "${adv.de}", el verbo conjugado "${verb}" debe ir inmediatamente en posición 2.`
      };
    }
    if (kind === 'weil') {
      const subj = pick(SUBJECTS);
      const { conn, main } = pick([
        { conn: 'weil', main: 'Das geht nicht,' },
        { conn: 'obwohl', main: 'Es klappt,' },
        { conn: 'dass', main: 'Er sagt,' }
      ]);
      const mainWords = main.split(' ');
      const words = [...mainWords, conn, subj.de, subj.muss, 'heute', 'arbeiten.'];
      return {
        id: uid('proc-err'),
        mode: 'error_hunt',
        level: effectiveLevel,
        errorCategory: 'E',
        prompt: `Toca el verbo mal colocado tras "${conn}":`,
        sentenceWords: words,
        wrongIndex: mainWords.length + 2,
        correctedWord: `...arbeiten ${subj.muss}.`,
        audioText: `${main} ${conn} ${subj.de} heute arbeiten ${subj.muss}.`,
        explanation: `En subordinadas con "${conn}", el verbo conjugado "${subj.muss}" va siempre al final.`
      };
    }
    if (kind === 'wechsel') {
      const d = pick(DECL_NOUNS.filter((n) => n.gender === 'm'));
      const words = ['Das', 'Buch', 'liegt', 'auf', d.akk.split(' ')[0], d.noun + '.'];
      return {
        id: uid('proc-err'),
        mode: 'error_hunt',
        level: 'A1-A2',
        errorCategory: 'G',
        prompt: 'Toca el error de caso en la Wechselpräposition (Wo?):',
        sentenceWords: words,
        wrongIndex: 4,
        correctedWord: d.dat.split(' ')[0],
        audioText: `Das Buch liegt auf ${d.dat}.`,
        explanation: `"liegen" indica posición estática (Wo?) → Dativo masculino: ${d.dat}.`
      };
    }
    if (kind === 'nicht_kein') {
      const noun = pick(['Zeit.', 'Geld.', 'Lust.', 'Ahnung.']);
      const words = ['Ich', 'habe', 'nicht', noun];
      return {
        id: uid('proc-err'),
        mode: 'error_hunt',
        level: 'A1-A2',
        errorCategory: 'G',
        prompt: 'Toca el error de negación (nicht vs. kein):',
        sentenceWords: words,
        wrongIndex: 2,
        correctedWord: 'keine / kein',
        audioText: `Ich habe ${noun === 'Geld.' ? 'kein' : 'keine'} ${noun}`,
        explanation: 'Con sustantivos sin artículo se niega con "kein/keine", no con "nicht".'
      };
    }
    if (kind === 'genitiv') {
      const g = pick(GENITIV_PREPS);
      const n = pick(g.nouns.filter((x) => x.de.startsWith('des ')));
      const wrongArt = n.bad[0].split(' ')[0];
      const words = [g.prep, wrongArt, ...n.de.split(' ').slice(1), 'bleiben', 'wir', 'hier.'];
      return {
        id: uid('proc-err'),
        mode: 'error_hunt',
        level: 'B1',
        errorCategory: 'G',
        prompt: `Toca el artículo erróneo tras "${g.prep}" (Genitivo B1):`,
        sentenceWords: words,
        wrongIndex: 1,
        correctedWord: 'des',
        audioText: `${g.prep} ${n.de} bleiben wir hier.`,
        explanation: `En alemán estándar B1, "${g.prep}" exige Genitivo: ${g.prep} ${n.de}.`
      };
    }
    const subj = pick(SUBJECTS);
    const dest = pick(['Zürich', 'Bern', 'Basel', 'Genf']);
    const words = ['Gestern', subj.haben, subj.de, 'nach', dest, 'gefahren.'];
    return {
      id: uid('proc-err'),
      mode: 'error_hunt',
      level: 'A1-A2',
      errorCategory: 'G',
      prompt: 'Toca el auxiliar incorrecto en Perfekt:',
      sentenceWords: words,
      wrongIndex: 1,
      correctedWord: subj.sein,
      audioText: `Gestern ${subj.sein} ${subj.de} nach ${dest} gefahren.`,
      explanation: `Como "fahren" indica desplazamiento, el auxiliar obligatorio en Perfekt es "${subj.sein}".`
    };
  }

  // --- 5. VERB + PREPOSITION + CASE (Dynamic subject × verb × object OR da-/wo- question!) ---
  const vpPool = VERB_PREP_SPECS.filter((v) => level === 'mixed' || v.level === effectiveLevel);
  const spec = pick(vpPool.length ? vpPool : VERB_PREP_SPECS);
  const subj = spec.impersonal
    ? { key: 'er' as const, de: 'das', es: 'eso', refl: 'sich' }
    : pick(SUBJECTS);
  const obj = pick(spec.objects);
  const nounForm = spec.caseName === 'Akk' ? obj.akk : obj.dat;
  const conj = spec.conj[subj.key];
  const reflPart = spec.refl ? ` ${subj.refl}` : '';
  const sepPart = spec.sepEnd || '';
  const correctText = `${spec.prep} (+ ${spec.caseName})`;
  const askDaWo = Math.random() < 0.25;

  if (askDaWo) {
    const allWo = ['Worum?', 'Woran?', 'Worauf?', 'Worüber?', 'Wofür?', 'Wovon?', 'Wonach?'];
    const distractors = pickN(allWo.filter((w) => w !== spec.wo), 3);
    return {
      id: uid('proc-vp'),
      mode: 'verb_prep',
      level: spec.level,
      errorCategory: 'G',
      verbBase: `${spec.verb} ${correctText}`,
      prompt: `¿Cómo preguntas por la cosa con "${spec.verb}"?`,
      clozeParts: ['', ` ${conj} ${subj.de}${reflPart}${sepPart}?`],
      clozeAnswers: [spec.wo],
      options: shuffle([spec.wo, ...distractors]),
      correctAnswer: spec.wo,
      audioText: `${spec.wo} ${conj} ${subj.de}${reflPart}${sepPart}?`,
      explanation: `${spec.verb} ${correctText} → Pregunta: ${spec.wo} / Respuesta: ${spec.da}.`
    };
  }

  return {
    id: uid('proc-vp'),
    mode: 'verb_prep',
    level: spec.level,
    errorCategory: 'G',
    verbBase: `${spec.verb} + ?`,
    prompt: `${cap(subj.es)}: ${`${spec.es} ${obj.es}`.replace(/\ba el\b/, 'al').replace(/\bde el\b/, 'del')}`,
    clozeParts: [`${cap(subj.de)} ${conj}${reflPart} `, ` ${nounForm}${sepPart}.`],
    clozeAnswers: [spec.prep],
    options: shuffle([correctText, ...pickN(spec.distractors, 3)]),
    correctAnswer: correctText,
    audioText: `${cap(subj.de)} ${conj}${reflPart} ${spec.prep} ${nounForm}${sepPart}.`,
    explanation: `${spec.verb} ${correctText}. (${spec.wo} → ${spec.da}).`
  };
}
