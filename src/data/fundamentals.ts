import type { ArticleContextDrill } from '../types';

export type CaseKey = 'nom' | 'akk' | 'dat' | 'gen' | 'verb';

export const CASE_COLORS: Record<CaseKey, { label: string; badge: string; text: string; bg: string }> = {
  nom: { label: 'Nominativo (sujeto)', badge: 'bg-sky-600 text-white', text: 'text-sky-700 dark:text-sky-300', bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800' },
  akk: { label: 'Acusativo (obj. directo / Wohin)', badge: 'bg-emerald-600 text-white', text: 'text-emerald-700 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800' },
  dat: { label: 'Dativo (obj. indirecto / Wo)', badge: 'bg-amber-600 text-white', text: 'text-amber-700 dark:text-amber-300', bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800' },
  gen: { label: 'Genitivo (posesión / wegen)', badge: 'bg-violet-600 text-white', text: 'text-violet-700 dark:text-violet-300', bg: 'bg-violet-50 dark:bg-violet-950/40 border-violet-200 dark:border-violet-800' },
  verb: { label: 'Verbo (núcleo V2 / final)', badge: 'bg-sign text-ink', text: 'text-ink bg-sign px-1', bg: 'bg-brand-50 dark:bg-brand-950 border-sign' }
};

export interface WortartCard {
  id: string;
  name: string;
  deName: string;
  rule: string;
  exampleTokens: { text: string; role: CaseKey | 'plain' }[];
  es: string;
}

export const WORTARTEN_CARDS: WortartCard[] = [
  {
    id: 'noun',
    name: 'Sustantivos',
    deName: 'Nomen / Substantive',
    rule: 'SIEMPRE empiezan en mayúscula y se estudian como paquete: artículo + sustantivo + plural.',
    exampleTokens: [
      { text: 'Der Termin', role: 'nom' },
      { text: 'ist', role: 'verb' },
      { text: 'wichtig.', role: 'plain' }
    ],
    es: 'La cita es importante.'
  },
  {
    id: 'article',
    name: 'Artículos',
    deName: 'Artikel',
    rule: 'Definidos (der/die/das), indefinidos (ein/eine/ein) y negativos (kein/keine). ¡Son el semáforo del caso!',
    exampleTokens: [
      { text: 'Ich', role: 'nom' },
      { text: 'habe', role: 'verb' },
      { text: 'einen Vertrag', role: 'akk' },
      { text: 'unterschrieben.', role: 'verb' }
    ],
    es: 'He firmado un contrato.'
  },
  {
    id: 'verb',
    name: 'Verbos',
    deName: 'Verben',
    rule: 'En principal ocupan la Posición 2 (o forman pinza verbal). En subordinada saltan al final.',
    exampleTokens: [
      { text: 'Heute', role: 'plain' },
      { text: 'schreibe', role: 'verb' },
      { text: 'ich', role: 'nom' },
      { text: 'dem Chef', role: 'dat' },
      { text: 'eine E-Mail.', role: 'akk' }
    ],
    es: 'Hoy escribo un correo al jefe.'
  },
  {
    id: 'adjective',
    name: 'Adjetivos',
    deName: 'Adjektive',
    rule: 'Delante del sustantivo se declinan (-e/-en/-er/-es). Detrás de sein/werden no cambian.',
    exampleTokens: [
      { text: 'Ich', role: 'nom' },
      { text: 'suche', role: 'verb' },
      { text: 'eine ruhige Wohnung.', role: 'akk' }
    ],
    es: 'Busco un piso tranquilo.'
  },
  {
    id: 'pronoun',
    name: 'Pronombres',
    deName: 'Pronomen',
    rule: 'Personales (ich/mich/mir), posesivos (mein/dein), reflexivos (sich) y relativos (der/die/denen).',
    exampleTokens: [
      { text: 'Er', role: 'nom' },
      { text: 'hilft', role: 'verb' },
      { text: 'mir', role: 'dat' },
      { text: 'bei dem Umzug.', role: 'dat' }
    ],
    es: 'Él me ayuda con la mudanza.'
  },
  {
    id: 'prep',
    name: 'Preposiciones',
    deName: 'Präpositionen',
    rule: 'Cada preposición manda un caso exacto (Akk, Dat, Gen o Wechsel Wo/Wohin).',
    exampleTokens: [
      { text: 'Wegen', role: 'plain' },
      { text: 'des Regens', role: 'gen' },
      { text: 'nehmen', role: 'verb' },
      { text: 'wir', role: 'nom' },
      { text: 'den Bus.', role: 'akk' }
    ],
    es: 'A causa de la lluvia cogemos el autobús.'
  },
  {
    id: 'adverb',
    name: 'Adverbios y Conectores',
    deName: 'Adverbien / Konnektoren',
    rule: 'Pos. 0 (und, aber, denn) · V2 inversión (deshalb, trotzdem, dann) · Final (weil, dass, obwohl).',
    exampleTokens: [
      { text: 'Deshalb', role: 'plain' },
      { text: 'bleibe', role: 'verb' },
      { text: 'ich', role: 'nom' },
      { text: 'heute hier.', role: 'plain' }
    ],
    es: 'Por eso me quedo hoy aquí.'
  }
];

export interface GenderRule {
  article: 'der' | 'die' | 'das';
  endings: string;
  semantic?: string;
  examples: string;
  pluralTip: string;
}

export const GENDER_RULES: GenderRule[] = [
  {
    article: 'der',
    endings: '-ling, -ig, -ismus, -or, -ant, -ent',
    semantic: 'Días, meses, estaciones, puntos cardinales, bebidas alcohólicas (excepto das Bier), la mayoría de sustantivos en -er de personas/herramientas.',
    examples: 'der Lehrling, der Honig, der Tourismus, der Motor, der Montag, der Sommer, der Wein',
    pluralTip: 'Muchas veces -e o ¨-e (der Vertrag → die Verträge, der Tisch → die Tische).'
  },
  {
    article: 'die',
    endings: '-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei, -anz, -enz',
    semantic: 'La mayoría (~90%) de los sustantivos terminados en -e (die Lampe, die Straße), números y árboles/flores.',
    examples: 'die Wohnung, die Gesundheit, die Möglichkeit, die Freundschaft, die Situation, die Qualität, die Musik',
    pluralTip: 'Casi siempre -en o -n (die Wohnung → die Wohnungen, die Firma → die Firmen).'
  },
  {
    article: 'das',
    endings: '-chen, -lein, -ment, -um, -ma (das Thema, pero die Firma), -nis (mayoría)',
    semantic: 'Infinitivos sustantivados (das Essen, das Lernen), colores, idiomas, letras, diminutivos y préstamos (das Ticket, das Projekt, das Velo).',
    examples: 'das Mädchen, das Brötchen, das Dokument, das Studium, das Thema, das Ergebnis',
    pluralTip: 'En préstamos suele ser -s (das Auto → die Autos); en -chen/-lein no cambia.'
  }
];

export type DeclTableId = 'def' | 'indef' | 'kein' | 'poss' | 'pron' | 'adj';

export interface DeclTableSpec {
  id: DeclTableId;
  label: string;
  subtitle: string;
  headers: string[];
  rows: { caseKey: CaseKey; caseName: string; cells: string[] }[];
}

export const DECLINATION_TABLES: DeclTableSpec[] = [
  {
    id: 'def',
    label: 'Definidos',
    subtitle: 'der / die / das / die',
    headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['der', 'die', 'das', 'die'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['den', 'die', 'das', 'die'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['dem', 'der', 'dem', 'den (+n)'] },
      { caseKey: 'gen', caseName: 'Genitiv', cells: ['des (+s/es)', 'der', 'des (+s/es)', 'der'] }
    ]
  },
  {
    id: 'indef',
    label: 'Indefinidos',
    subtitle: 'ein / eine / ein',
    headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['ein', 'eine', 'ein', '–'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['einen', 'eine', 'ein', '–'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['einem', 'einer', 'einem', '– (+n)'] },
      { caseKey: 'gen', caseName: 'Genitiv', cells: ['eines (+s/es)', 'einer', 'eines (+s/es)', '–'] }
    ]
  },
  {
    id: 'kein',
    label: 'Negación kein',
    subtitle: 'Igual que ein + plural',
    headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['kein', 'keine', 'kein', 'keine'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['keinen', 'keine', 'kein', 'keine'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['keinem', 'keiner', 'keinem', 'keinen (+n)'] },
      { caseKey: 'gen', caseName: 'Genitiv', cells: ['keines (+s/es)', 'keiner', 'keines (+s/es)', 'keiner'] }
    ]
  },
  {
    id: 'poss',
    label: 'Posesivos',
    subtitle: 'mein / dein / sein / ihr / unser / Ihr',
    headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['mein', 'meine', 'mein', 'meine'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['meinen', 'meine', 'mein', 'meine'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['meinem', 'meiner', 'meinem', 'meinen (+n)'] },
      { caseKey: 'gen', caseName: 'Genitiv', cells: ['meines (+s/es)', 'meiner', 'meines (+s/es)', 'meiner'] }
    ]
  },
  {
    id: 'pron',
    label: 'Pronombres',
    subtitle: 'ich / du / er / sie / es / wir / ihr / sie / Sie',
    headers: ['Caso', '1.ª sg', '2.ª sg', '3.ª sg (m/f/n)', '1./2./3. pl · Formal'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['ich', 'du', 'er / sie / es', 'wir / ihr / sie / Sie'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['mich', 'dich', 'ihn / sie / es', 'uns / euch / sie / Sie'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['mir', 'dir', 'ihm / ihr / ihm', 'uns / euch / ihnen / Ihnen'] },
      { caseKey: 'gen', caseName: 'Posesivo', cells: ['mein-', 'dein-', 'sein- / ihr- / sein-', 'unser- / euer- / ihr- / Ihr-'] }
    ]
  },
  {
    id: 'adj',
    label: 'Adjetivo',
    subtitle: 'Tras artículo definido (der/die/das)',
    headers: ['Caso', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
    rows: [
      { caseKey: 'nom', caseName: 'Nominativ', cells: ['der gute', 'die gute', 'das gute', 'die guten'] },
      { caseKey: 'akk', caseName: 'Akkusativ', cells: ['den guten', 'die gute', 'das gute', 'die guten'] },
      { caseKey: 'dat', caseName: 'Dativ', cells: ['dem guten', 'der guten', 'dem guten', 'den guten (+n)'] },
      { caseKey: 'gen', caseName: 'Genitiv', cells: ['des guten (+s)', 'der guten', 'des guten (+s)', 'der guten'] }
    ]
  }
];

export interface ChameleonSet {
  id: string;
  noun: string;
  meaning: string;
  sentences: { caseKey: CaseKey; label: string; before: string; target: string; after: string; why: string; es: string }[];
}

export const CHAMELEON_EXAMPLES: ChameleonSet[] = [
  {
    id: 'termin',
    noun: 'der Termin',
    meaning: 'la cita (masculino)',
    sentences: [
      { caseKey: 'nom', label: 'Nominativ', before: '', target: 'Der Termin', after: ' ist am Montag um 10 Uhr.', why: 'Sujeto de la frase (¿Quién/Qué es el lunes?).', es: 'La cita es el lunes a las 10.' },
      { caseKey: 'akk', label: 'Akkusativ', before: 'Ich verschiebe ', target: 'den Termin', after: ' auf Freitag.', why: 'Objeto directo de verschieben (masculino → den).', es: 'Aplazo la cita al viernes.' },
      { caseKey: 'dat', label: 'Dativ', before: 'Ich komme pünktlich zu ', target: 'dem Termin', after: ' (zum Termin).', why: 'Preposición "zu" SIEMPRE rige Dativo (dem).', es: 'Llego puntual a la cita.' },
      { caseKey: 'gen', label: 'Genitiv', before: 'Wegen ', target: 'des Termins', after: ' fahre ich früher los.', why: 'Preposición "wegen" rige Genitivo (des + -s).', es: 'A causa de la cita salgo antes.' }
    ]
  },
  {
    id: 'firma',
    noun: 'die Firma',
    meaning: 'la empresa (femenino)',
    sentences: [
      { caseKey: 'nom', label: 'Nominativ', before: '', target: 'Die Firma', after: ' liegt direkt in Zürich.', why: 'Sujeto femenino.', es: 'La empresa está en Zúrich.' },
      { caseKey: 'akk', label: 'Akkusativ', before: 'Ich kenne ', target: 'die Firma', after: ' schon seit Jahren.', why: 'Objeto directo femenino (no cambia: die).', es: 'Conozco la empresa desde hace años.' },
      { caseKey: 'dat', label: 'Dativ', before: 'Er arbeitet seit Mai bei ', target: 'der Firma', after: '.', why: 'Preposición "bei" rige Dativo (femenino → der).', es: 'Él trabaja en la empresa desde mayo.' },
      { caseKey: 'gen', label: 'Genitiv', before: 'Der Chef ', target: 'der Firma', after: ' spricht Spanisch.', why: 'Posesión femenino en Genitivo (der).', es: 'El jefe de la empresa habla español.' }
    ]
  },
  {
    id: 'projekt',
    noun: 'das Projekt',
    meaning: 'el proyecto (neutro)',
    sentences: [
      { caseKey: 'nom', label: 'Nominativ', before: '', target: 'Das Projekt', after: ' beginnt nächste Woche.', why: 'Sujeto neutro.', es: 'El proyecto empieza la próxima semana.' },
      { caseKey: 'akk', label: 'Akkusativ', before: 'Wir planen ', target: 'das Projekt', after: ' gemeinsam.', why: 'Objeto directo neutro (no cambia: das).', es: 'Planificamos el proyecto juntos.' },
      { caseKey: 'dat', label: 'Dativ', before: 'Ich arbeite an ', target: 'dem Projekt', after: ' (am Projekt).', why: 'Posición estática / arbeiten an + Dativo (dem).', es: 'Trabajo en el proyecto.' },
      { caseKey: 'gen', label: 'Genitiv', before: 'Während ', target: 'des Projekts', after: ' lernen wir viel.', why: 'Preposición "während" rige Genitivo (des + -s).', es: 'Durante el proyecto aprendemos mucho.' }
    ]
  }
];

export const PREPOSITION_MAP: {
  caseKey: CaseKey;
  title: string;
  preps: string[];
  rule: string;
  example: string;
  es: string;
}[] = [
  {
    caseKey: 'akk',
    title: 'Solo Acusativo',
    preps: ['durch', 'für', 'gegen', 'ohne', 'um', 'bis', 'entlang (detrás del sustantivo)'],
    rule: 'Truco: F-U-D-G-O (für, um, durch, gegen, ohne).',
    example: 'Ich lerne für die Prüfung und fahre durch die Stadt.',
    es: 'Estudio para el examen y cruzo la ciudad.'
  },
  {
    caseKey: 'dat',
    title: 'Solo Dativo',
    preps: ['aus', 'bei', 'mit', 'nach', 'seit', 'von', 'zu', 'gegenüber'],
    rule: 'Cántalas: aus-bei-mit-nach-seit-von-zu.',
    example: 'Nach dem Kurs fahre ich mit dem Zug zu meiner Freundin.',
    es: 'Después del curso voy en tren a casa de mi amiga.'
  },
  {
    caseKey: 'dat',
    title: 'Doble caso (Wechselpräpositionen)',
    preps: ['in', 'an', 'auf', 'unter', 'über', 'vor', 'hinter', 'neben', 'zwischen'],
    rule: '¿Hay movimiento hacia un destino (Wohin)? → Acusativo. ¿Posición fija (Wo)? → Dativo.',
    example: 'Ich stelle die Tasche neben den Tisch (Wohin) / Sie steht neben dem Tisch (Wo).',
    es: 'Pongo la bolsa junto a la mesa / Está junto a la mesa.'
  },
  {
    caseKey: 'gen',
    title: 'Genitivo (B1 oficial y Suiza)',
    preps: ['wegen', 'trotz', 'während', 'innerhalb', 'außerhalb', 'statt'],
    rule: 'En masculino y neutro: des + -(e)s. En femenino y plural: der.',
    example: 'Trotz des Regens gehen wir zu Fuß, aber wegen des Termins etwas früher.',
    es: 'A pesar de la lluvia vamos a pie, pero por la cita salimos un poco antes.'
  }
];

export interface SatzbauPattern {
  id: string;
  label: string;
  rule: string;
  blocks: { slot: string; text: string; role: CaseKey | 'plain' }[];
  es: string;
}

export const SATZBAU_PATTERNS: SatzbauPattern[] = [
  {
    id: 'v2',
    label: 'Principal (V2)',
    rule: 'El verbo conjugado SIEMPRE ocupa el 2.º bloque lógico. Si empiezas con tiempo/lugar, el sujeto pasa detrás.',
    blocks: [
      { slot: 'Pos. 1', text: 'Morgen', role: 'plain' },
      { slot: 'Pos. 2 (VERBO)', text: 'fahre', role: 'verb' },
      { slot: 'Sujeto', text: 'ich', role: 'nom' },
      { slot: 'Resto', text: 'mit dem Zug nach Bern.', role: 'dat' }
    ],
    es: 'Mañana voy en tren a Berna.'
  },
  {
    id: 'question',
    label: 'Pregunta W- / Ja-Nein',
    rule: 'Con W-Frage: interrogativo + verbo + sujeto. Con Ja/Nein: el verbo abre en posición 1.',
    blocks: [
      { slot: 'Pos. 1 (W-)', text: 'Wann', role: 'plain' },
      { slot: 'Pos. 2 (VERBO)', text: 'beginnt', role: 'verb' },
      { slot: 'Sujeto', text: 'der Deutschkurs', role: 'nom' },
      { slot: 'Resto', text: 'in Zürich?', role: 'dat' }
    ],
    es: '¿Cuándo empieza el curso de alemán en Zúrich?'
  },
  {
    id: 'klammer',
    label: 'Pinza Verbal',
    rule: 'Modales, Perfekt y separables abren la frase con el verbo/auxiliar y la cierran al final con el infinitivo/participio/prefijo.',
    blocks: [
      { slot: 'Pos. 1', text: 'Ich', role: 'nom' },
      { slot: 'Pos. 2 (Aux/Mod)', text: 'muss', role: 'verb' },
      { slot: 'Mittelfeld', text: 'den Mietvertrag heute', role: 'akk' },
      { slot: 'FINAL', text: 'unterschreiben.', role: 'verb' }
    ],
    es: 'Tengo que firmar el contrato de alquiler hoy.'
  },
  {
    id: 'tekamolo',
    label: 'Orden TeKaMoLo',
    rule: 'Orden natural en el centro de la frase: Temporal (cuándo) → Kausal (por qué) → Modal (cómo) → Lokal (adónde).',
    blocks: [
      { slot: 'Suj.+Verbo', text: 'Ich fahre', role: 'verb' },
      { slot: 'Te (Cuándo)', text: 'morgen', role: 'plain' },
      { slot: 'Ka (Por qué)', text: 'wegen der Arbeit', role: 'gen' },
      { slot: 'Mo (Cómo)', text: 'mit dem Velo', role: 'dat' },
      { slot: 'Lo (Adónde)', text: 'ins Büro.', role: 'akk' }
    ],
    es: 'Mañana voy por trabajo en bici a la oficina.'
  },
  {
    id: 'sub',
    label: 'Subordinada (Final)',
    rule: 'Tras weil, dass, wenn, obwohl, ob, nachdem, bevor, sodass, el verbo conjugado salta al final absoluto.',
    blocks: [
      { slot: 'Principal', text: 'Ich bleibe hier,', role: 'nom' },
      { slot: 'Conector', text: 'weil', role: 'plain' },
      { slot: 'Centro', text: 'ich morgen früh', role: 'nom' },
      { slot: 'Inf. + VERBO', text: 'arbeiten muss.', role: 'verb' }
    ],
    es: 'Me quedo aquí porque mañana por la mañana tengo que trabajar.'
  }
];

export interface ArticleNounItem {
  id: string;
  noun: string;
  article: 'der' | 'die' | 'das';
  plural: string;
  es: string;
  hint: string;
}

export const ARTICLE_FLASH_POOL: ArticleNounItem[] = [
  { id: 'an-1', noun: 'Wohnung', article: 'die', plural: 'die Wohnungen', es: 'piso / vivienda', hint: '-ung → casi siempre die' },
  { id: 'an-2', noun: 'Vertrag', article: 'der', plural: 'die Verträge', es: 'contrato', hint: 'Masculino frecuente (der Mietvertrag)' },
  { id: 'an-3', noun: 'Termin', article: 'der', plural: 'die Termine', es: 'cita', hint: 'Palabra clave B1: der Termin' },
  { id: 'an-4', noun: 'Projekt', article: 'das', plural: 'die Projekte', es: 'proyecto', hint: 'Préstamo neutro: das Projekt' },
  { id: 'an-5', noun: 'Möglichkeit', article: 'die', plural: 'die Möglichkeiten', es: 'posibilidad', hint: '-keit → siempre die' },
  { id: 'an-6', noun: 'Gesundheit', article: 'die', plural: '–', es: 'salud', hint: '-heit → siempre die' },
  { id: 'an-7', noun: 'Dokument', article: 'das', plural: 'die Dokumente', es: 'documento', hint: '-ment → casi siempre das' },
  { id: 'an-8', noun: 'Studium', article: 'das', plural: 'die Studien', es: 'estudios universitarios', hint: '-um → casi siempre das' },
  { id: 'an-9', noun: 'Frühling', article: 'der', plural: 'die Frühlinge', es: 'primavera', hint: '-ling y estaciones → der' },
  { id: 'an-10', noun: 'Motor', article: 'der', plural: 'die Motoren', es: 'motor', hint: '-or → casi siempre der' },
  { id: 'an-11', noun: 'Ergebnis', article: 'das', plural: 'die Ergebnisse', es: 'resultado', hint: '-nis → mayoría das' },
  { id: 'an-12', noun: 'Bewerbung', article: 'die', plural: 'die Bewerbungen', es: 'candidatura / solicitud', hint: '-ung → siempre die' },
  { id: 'an-13', noun: 'Velo', article: 'das', plural: 'die Velos', es: 'bicicleta (CH)', hint: 'Préstamo neutro suizo (das Fahrrad / das Velo)' },
  { id: 'an-14', noun: 'Freundschaft', article: 'die', plural: 'die Freundschaften', es: 'amistad', hint: '-schaft → siempre die' },
  { id: 'an-15', noun: 'Mädchen', article: 'das', plural: 'die Mädchen', es: 'chica / niña', hint: '-chen → SIEMPRE das (diminutivo)' },
  { id: 'an-16', noun: 'Schlüssel', article: 'der', plural: 'die Schlüssel', es: 'llave', hint: 'Suele ser der; plural idéntico' },
  { id: 'an-17', noun: 'Rechnung', article: 'die', plural: 'die Rechnungen', es: 'factura', hint: '-ung → siempre die' },
  { id: 'an-18', noun: 'Ticket', article: 'das', plural: 'die Tickets', es: 'billete (CH: das Billett)', hint: 'Anglicismo neutro: das Ticket / das Billett' },
  { id: 'an-19', noun: 'Qualität', article: 'die', plural: 'die Qualitäten', es: 'calidad', hint: '-tät → siempre die' },
  { id: 'an-20', noun: 'Bahnhof', article: 'der', plural: 'die Bahnhöfe', es: 'estación de tren', hint: 'Sigue el género de der Hof' },
  { id: 'an-21', noun: 'Gemeinde', article: 'die', plural: 'die Gemeinden', es: 'ayuntamiento / municipio (CH)', hint: 'Acaba en -e → suele ser die' },
  { id: 'an-22', noun: 'Problem', article: 'das', plural: 'die Probleme', es: 'problema', hint: 'Neutro (¡Ojo: en español es masculino!)' },
  { id: 'an-23', noun: 'Universität', article: 'die', plural: 'die Universitäten', es: 'universidad', hint: '-tät → siempre die' },
  { id: 'an-24', noun: 'Arbeitstag', article: 'der', plural: 'die Arbeitstage', es: 'jornada laboral', hint: 'Sigue el género de der Tag' },
  { id: 'an-25', noun: 'Krankenkasse', article: 'die', plural: 'die Krankenkassen', es: 'seguro médico (CH)', hint: 'Acaba en -e → die Kasse' }
];

export const ARTICLE_CONTEXT_DRILLS: ArticleContextDrill[] = [
  {
    id: 'ac-1',
    before: 'Ich verschiebe ',
    after: ' Termin auf Freitag.',
    answer: 'den',
    options: ['der', 'den', 'dem', 'des'],
    caseLabel: 'Akkusativ',
    reason: 'Akkusativ masculino: objeto directo de verschieben (der Termin → den Termin).',
    audioText: 'Ich verschiebe den Termin auf Freitag.'
  },
  {
    id: 'ac-2',
    before: 'Er arbeitet seit zwei Jahren bei ',
    after: ' Firma.',
    answer: 'der',
    options: ['die', 'der', 'dem', 'den'],
    caseLabel: 'Dativ',
    reason: 'Preposición "bei" SIEMPRE rige Dativo femenino (die Firma → der Firma).',
    audioText: 'Er arbeitet seit zwei Jahren bei der Firma.'
  },
  {
    id: 'ac-3',
    before: 'Wegen ',
    after: ' schlechten Wetters bleiben wir hier.',
    answer: 'des',
    options: ['der', 'den', 'dem', 'des'],
    caseLabel: 'Genitiv',
    reason: 'Preposición "wegen" rige Genitivo neutro (das Wetter → des schlechten Wetters).',
    audioText: 'Wegen des schlechten Wetters bleiben wir hier.'
  },
  {
    id: 'ac-4',
    before: 'Der Mietvertrag liegt auf ',
    after: ' Tisch.',
    answer: 'dem',
    options: ['der', 'den', 'dem', 'des'],
    caseLabel: 'Dativ',
    reason: 'liegen indica posición fija (Wo?) → Dativo masculino (dem Tisch).',
    audioText: 'Der Mietvertrag liegt auf dem Tisch.'
  },
  {
    id: 'ac-5',
    before: 'Ich lege den Pass auf ',
    after: ' Tisch.',
    answer: 'den',
    options: ['der', 'den', 'dem', 'des'],
    caseLabel: 'Akkusativ',
    reason: 'legen indica movimiento/destino (Wohin?) → Acusativo masculino (den Tisch).',
    audioText: 'Ich lege den Pass auf den Tisch.'
  },
  {
    id: 'ac-6',
    before: 'Ich gebe ',
    after: ' Kollegen meine Telefonnummer.',
    answer: 'dem',
    options: ['der', 'die', 'dem', 'des'],
    caseLabel: 'Dativ',
    reason: 'Objeto indirecto de geben (¿a quién?) → Dativo masculino (dem Kollegen, n-Deklination).',
    audioText: 'Ich gebe dem Kollegen meine Telefonnummer.'
  },
  {
    id: 'ac-7',
    before: '',
    after: ' Kurs beginnt morgen um halb neun.',
    answer: 'Der',
    options: ['Der', 'Den', 'Dem', 'Des'],
    caseLabel: 'Nominativ',
    reason: 'Sujeto de la oración (¿Qué empieza mañana?) → Nominativo masculino.',
    audioText: 'Der Kurs beginnt morgen um halb neun.'
  },
  {
    id: 'ac-8',
    before: 'Trotz ',
    after: ' hohen Kosten ziehen wir nach Zürich.',
    answer: 'der',
    options: ['die', 'das', 'dem', 'der'],
    caseLabel: 'Genitiv',
    reason: 'Preposición "trotz" rige Genitivo plural (die Kosten → der hohen Kosten).',
    audioText: 'Trotz der hohen Kosten ziehen wir nach Zürich.'
  },
  {
    id: 'ac-9',
    before: 'Wir bereiten uns auf ',
    after: ' Prüfung vor.',
    answer: 'die',
    options: ['die', 'der', 'dem', 'den'],
    caseLabel: 'Akkusativ',
    reason: 'sich vorbereiten auf + Acusativo femenino (die Prüfung).',
    audioText: 'Wir bereiten uns auf die Prüfung vor.'
  },
  {
    id: 'ac-10',
    before: 'Sie fährt jeden Morgen mit ',
    after: ' Velo zur Arbeit.',
    answer: 'dem',
    options: ['das', 'den', 'dem', 'des'],
    caseLabel: 'Dativ',
    reason: 'Preposición "mit" SIEMPRE rige Dativo neutro (das Velo → dem Velo).',
    audioText: 'Sie fährt jeden Morgen mit dem Velo zur Arbeit.'
  },
  {
    id: 'ac-11',
    before: 'Ich brauche ',
    after: ' neuen Schlüssel für den Keller.',
    answer: 'einen',
    options: ['ein', 'einen', 'einem', 'einer'],
    caseLabel: 'Akkusativ',
    reason: 'brauchen rige Acusativo masculino (ein → einen neuen Schlüssel).',
    audioText: 'Ich brauche einen neuen Schlüssel für den Keller.'
  },
  {
    id: 'ac-12',
    before: 'Während ',
    after: ' Urlaubs habe ich kein Handy dabei.',
    answer: 'des',
    options: ['der', 'den', 'dem', 'des'],
    caseLabel: 'Genitiv',
    reason: 'während rige Genitivo masculino (der Urlaub → des Urlaubs).',
    audioText: 'Während des Urlaubs habe ich kein Handy dabei.'
  }
];
