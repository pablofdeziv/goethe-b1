import type { Flashcard } from '../types';

interface VerbSpec {
  inf: string;
  prat: string;
  perf: string;
  es: string;
  ex: string;
  level: 'A1-A2' | 'B1';
  note?: string;
}

const VERBS: VerbSpec[] = [
  { inf: 'sein', prat: 'war', perf: 'ist gewesen', es: 'ser / estar', ex: 'Gestern war ich den ganzen Tag müde.', level: 'A1-A2', note: 'Siempre con sein.' },
  { inf: 'haben', prat: 'hatte', perf: 'hat gehabt', es: 'tener / haber', ex: 'Ich habe leider keine Zeit gehabt.', level: 'A1-A2' },
  { inf: 'werden', prat: 'wurde', perf: 'ist geworden', es: 'llegar a ser / hacerse', ex: 'Das Wetter ist plötzlich kalt geworden.', level: 'A1-A2', note: 'Cambio de estado → sein.' },
  { inf: 'gehen', prat: 'ging', perf: 'ist gegangen', es: 'ir (a pie)', ex: 'Wir sind ins Kino gegangen.', level: 'A1-A2' },
  { inf: 'kommen', prat: 'kam', perf: 'ist gekommen', es: 'venir / llegar', ex: 'Er ist pünktlich zum Termin gekommen.', level: 'A1-A2' },
  { inf: 'fahren', prat: 'fuhr', perf: 'ist gefahren', es: 'ir en vehículo / conducir', ex: 'Ich bin mit dem Zug nach Zürich gefahren.', level: 'A1-A2', note: 'fährt en presente.' },
  { inf: 'fliegen', prat: 'flog', perf: 'ist geflogen', es: 'volar', ex: 'Sie ist nach Madrid geflogen.', level: 'A1-A2' },
  { inf: 'bleiben', prat: 'blieb', perf: 'ist geblieben', es: 'quedarse', ex: 'Wegen des Regens sind wir zu Hause geblieben.', level: 'A1-A2', note: '¡Siempre con sein!' },
  { inf: 'laufen', prat: 'lief', perf: 'ist gelaufen', es: 'correr / caminar', ex: 'Er ist fünf Kilometer gelaufen.', level: 'A1-A2', note: 'läuft en presente.' },
  { inf: 'geben', prat: 'gab', perf: 'hat gegeben', es: 'dar (es gibt = hay)', ex: 'Es hat viele gute Angebote gegeben.', level: 'A1-A2', note: 'gibt en presente.' },
  { inf: 'nehmen', prat: 'nahm', perf: 'hat genommen', es: 'tomar / coger', ex: 'Ich habe den Bus um acht genommen.', level: 'A1-A2', note: 'nimmt en presente.' },
  { inf: 'sehen', prat: 'sah', perf: 'hat gesehen', es: 'ver', ex: 'Hast du den Film schon gesehen?', level: 'A1-A2', note: 'sieht en presente.' },
  { inf: 'lesen', prat: 'las', perf: 'hat gelesen', es: 'leer', ex: 'Ich habe den Artikel zweimal gelesen.', level: 'A1-A2', note: 'liest en presente.' },
  { inf: 'sprechen', prat: 'sprach', perf: 'hat gesprochen', es: 'hablar', ex: 'Wir haben lange über den Vertrag gesprochen.', level: 'A1-A2', note: 'spricht en presente.' },
  { inf: 'essen', prat: 'aß', perf: 'hat gegessen', es: 'comer', ex: 'Habt ihr schon etwas gegessen?', level: 'A1-A2', note: 'isst en presente.' },
  { inf: 'trinken', prat: 'trank', perf: 'hat getrunken', es: 'beber', ex: 'Ich habe morgens nur Wasser getrunken.', level: 'A1-A2' },
  { inf: 'schreiben', prat: 'schrieb', perf: 'hat geschrieben', es: 'escribir', ex: 'Ich habe der Vermieterin eine E-Mail geschrieben.', level: 'A1-A2' },
  { inf: 'schlafen', prat: 'schlief', perf: 'hat geschlafen', es: 'dormir', ex: 'Heute Nacht habe ich sehr gut geschlafen.', level: 'A1-A2', note: 'schläft en presente.' },
  { inf: 'treffen', prat: 'traf', perf: 'hat getroffen', es: 'encontrarse con / quedar', ex: 'Ich habe gestern meine Kollegen getroffen.', level: 'A1-A2', note: 'trifft en presente.' },
  { inf: 'helfen', prat: 'half', perf: 'hat geholfen', es: 'ayudar (+ Dat)', ex: 'Der Nachbar hat mir beim Umzug geholfen.', level: 'A1-A2', note: 'hilft + Dativ.' },
  { inf: 'finden', prat: 'fand', perf: 'hat gefunden', es: 'encontrar / opinar', ex: 'Ich habe meinen Schlüssel wieder gefunden.', level: 'A1-A2' },
  { inf: 'stehen', prat: 'stand', perf: 'hat gestanden', es: 'estar de pie / ubicado', ex: 'Das Velo hat vor dem Bahnhof gestanden.', level: 'A1-A2', note: 'En Hochdeutsch con haben.' },
  { inf: 'sitzen', prat: 'saß', perf: 'hat gesessen', es: 'estar sentado', ex: 'Wir haben zwei Stunden im Wartezimmer gesessen.', level: 'A1-A2' },
  { inf: 'liegen', prat: 'lag', perf: 'hat gelegen', es: 'estar tumbado / situado', ex: 'Der Brief hat auf dem Tisch gelegen.', level: 'A1-A2' },
  { inf: 'fallen', prat: 'fiel', perf: 'ist gefallen', es: 'caerse', ex: 'Der Schnee ist über Nacht gefallen.', level: 'A1-A2', note: 'fällt en presente.' },
  { inf: 'beginnen', prat: 'begann', perf: 'hat begonnen', es: 'empezar / comenzar', ex: 'Der Kurs hat letzte Woche begonnen.', level: 'A1-A2' },
  { inf: 'verstehen', prat: 'verstand', perf: 'hat verstanden', es: 'entender', ex: 'Ich habe die Frage nicht ganz verstanden.', level: 'A1-A2' },
  { inf: 'vergessen', prat: 'vergaß', perf: 'hat vergessen', es: 'olvidar', ex: 'Entschuldigung, ich habe die Unterlagen vergessen.', level: 'A1-A2', note: 'vergisst en presente.' },
  { inf: 'wissen', prat: 'wusste', perf: 'hat gewusst', es: 'saber (un dato)', ex: 'Das habe ich leider nicht gewusst.', level: 'A1-A2', note: 'ich/er weiß en presente.' },
  { inf: 'tun', prat: 'tat', perf: 'hat getan', es: 'hacer', ex: 'Was hast du gestern getan?', level: 'A1-A2' },
  { inf: 'denken', prat: 'dachte', perf: 'hat gedacht', es: 'pensar', ex: 'Ich habe sofort an dich gedacht.', level: 'A1-A2', note: 'Verbo mixto (dachte/gedacht).' },
  { inf: 'bringen', prat: 'brachte', perf: 'hat gebracht', es: 'traer / llevar', ex: 'Er hat mir die Unterlagen gebracht.', level: 'A1-A2', note: 'Verbo mixto.' },
  { inf: 'kennen', prat: 'kannte', perf: 'hat gekannt', es: 'conocer (personas/lugares)', ex: 'Ich habe diese Regel früher nicht gekannt.', level: 'A1-A2', note: 'Verbo mixto.' },
  { inf: 'nennen', prat: 'nannte', perf: 'hat genannt', es: 'nombrar / mencionar', ex: 'Er hat drei wichtige Vorteile genannt.', level: 'B1', note: 'Verbo mixto.' },
  { inf: 'bitten', prat: 'bat', perf: 'hat gebeten', es: 'pedir / rogar (um + Akk)', ex: 'Ich habe um eine Bestätigung gebeten.', level: 'B1', note: '¡No confundir con bieten!' },
  { inf: 'bieten', prat: 'bot', perf: 'hat geboten', es: 'ofrecer', ex: 'Die Firma hat mir einen guten Vertrag geboten.', level: 'B1' },
  { inf: 'anbieten', prat: 'bot an', perf: 'hat angeboten', es: 'ofrecer (separable)', ex: 'Sie hat mir eine Tasse Kaffee angeboten.', level: 'B1' },
  { inf: 'entscheiden', prat: 'entschied', perf: 'hat entschieden', es: 'decidir', ex: 'Wir haben uns für Zürich entschieden.', level: 'B1', note: 'sich entscheiden für + Akk.' },
  { inf: 'unterschreiben', prat: 'unterschrieb', perf: 'hat unterschrieben', es: 'firmar', ex: 'Haben Sie das Dokument schon unterschrieben?', level: 'B1', note: 'Inseparable (sin ge-).' },
  { inf: 'empfehlen', prat: 'empfahl', perf: 'hat empfohlen', es: 'recomendar (+ Dat)', ex: 'Mein Freund hat mir diese Ärztin empfohlen.', level: 'B1', note: 'empfiehlt en presente.' },
  { inf: 'verlieren', prat: 'verlor', perf: 'hat verloren', es: 'perder', ex: 'Ich habe meinen Pass im Bus verloren.', level: 'A1-A2' },
  { inf: 'gewinnen', prat: 'gewann', perf: 'hat gewonnen', es: 'ganar', ex: 'Unser Team hat das Spiel gewonnen.', level: 'A1-A2' },
  { inf: 'sterben', prat: 'starb', perf: 'ist gestorben', es: 'morir', ex: 'Sein Großvater ist vor zwei Jahren gestorben.', level: 'B1', note: 'stirbt + sein.' },
  { inf: 'wachsen', prat: 'wuchs', perf: 'ist gewachsen', es: 'crecer', ex: 'Die Stadt ist stark gewachsen.', level: 'B1', note: 'wächst + sein.' },
  { inf: 'umziehen', prat: 'zog um', perf: 'ist umgezogen', es: 'mudarse', ex: 'Wir sind im Mai nach Basel umgezogen.', level: 'B1', note: 'Con cambio de casa → sein.' },
  { inf: 'einladen', prat: 'lud ein', perf: 'hat eingeladen', es: 'invitar', ex: 'Sie hat mich zum Abendessen eingeladen.', level: 'A1-A2', note: 'lädt ein en presente.' },
  { inf: 'vorschlagen', prat: 'schlug vor', perf: 'hat vorgeschlagen', es: 'proponer', ex: 'Ich habe einen anderen Termin vorgeschlagen.', level: 'B1', note: 'schlägt vor; clave en Sprechen T1.' },
  { inf: 'teilnehmen', prat: 'nahm teil', perf: 'hat teilgenommen', es: 'participar (an + Dat)', ex: 'Er hat am Deutschkurs teilgenommen.', level: 'B1' },
  { inf: 'stattfinden', prat: 'fand statt', perf: 'hat stattgefunden', es: 'tener lugar / celebrarse', ex: 'Die Prüfung hat pünktlich stattgefunden.', level: 'B1' },
  { inf: 'verschieben', prat: 'verschob', perf: 'hat verschoben', es: 'posponer / aplazar', ex: 'Wir haben das Meeting auf Dienstag verschoben.', level: 'B1', note: 'Palabra trampa de examen.' },
  { inf: 'aufstehen', prat: 'stand auf', perf: 'ist aufgestanden', es: 'levantarse', ex: 'Heute bin ich um sechs Uhr aufgestanden.', level: 'A1-A2', note: 'Cambio de postura → sein.' },
  { inf: 'einschlafen', prat: 'schlief ein', perf: 'ist eingeschlafen', es: 'quedarse dormido', ex: 'Ich bin sofort eingeschlafen.', level: 'B1', note: 'Cambio de estado → sein.' },
  { inf: 'aussehen', prat: 'sah aus', perf: 'hat ausgesehen', es: 'parecer / tener aspecto', ex: 'Die Wohnung hat auf den Fotos größer ausgesehen.', level: 'A1-A2' },
  { inf: 'vergleichen', prat: 'verglich', perf: 'hat verglichen', es: 'comparar', ex: 'Ich habe die drei Angebote verglichen.', level: 'B1' },
  { inf: 'beschreiben', prat: 'beschrieb', perf: 'hat beschrieben', es: 'describir', ex: 'Sie hat das Problem sehr genau beschrieben.', level: 'B1' },
  { inf: 'bewerben (sich)', prat: 'bewarb sich', perf: 'hat sich beworben', es: 'postularse (um + Akk)', ex: 'Ich habe mich um die Stelle beworben.', level: 'B1', note: 'bewirbt sich en presente.' },
  { inf: 'entstehen', prat: 'entstand', perf: 'ist entstanden', es: 'surgir / originarse', ex: 'Durch den Stau ist eine Verspätung entstanden.', level: 'B1', note: 'Con sein.' },
  { inf: 'gelten', prat: 'galt', perf: 'hat gegolten', es: 'ser válido / regir', ex: 'Dieses Ticket hat nur einen Tag gegolten.', level: 'B1', note: 'gilt en presente.' },
  { inf: 'ziehen', prat: 'zog', perf: 'hat/ist gezogen', es: 'tirar / mudarse', ex: 'Ich bin wegen der Arbeit in die Schweiz gezogen.', level: 'B1', note: 'Con desplazamiento → sein.' },
  { inf: 'geschehen', prat: 'geschah', perf: 'ist geschehen', es: 'ocurrir / suceder', ex: 'Was ist genau geschehen?', level: 'B1', note: 'geschieht + sein.' }
];

export const IRREGULAR_VERB_CARDS: Flashcard[] = VERBS.map((v, idx) => ({
  id: `iv-${idx + 1}`,
  deckId: 'irregular_verbs',
  level: v.level,
  front: `${v.inf} — ¿Präteritum y Perfekt?`,
  frontHint: v.es,
  back: `${v.inf} – ${v.prat} – ${v.perf} (${v.es})\nEjemplo: ${v.ex}`,
  audioText: `${v.inf}, ${v.prat}, ${v.perf}. ${v.ex}`,
  grammarNote: v.note || (v.perf.startsWith('ist ') ? 'Auxiliar: sein' : 'Auxiliar: haben')
}));
