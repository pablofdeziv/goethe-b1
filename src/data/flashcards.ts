import type { DeckId, Flashcard } from '../types';
import { IRREGULAR_VERB_CARDS } from './irregularVerbs';

export interface DeckMeta {
  id: DeckId;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  accent: string;
}

export const DECKS: DeckMeta[] = [
  {
    id: 'connectors',
    title: 'Conectores y Orden Verbal',
    shortTitle: 'Conectores',
    description: 'Patrón V2 (inversión), posición 0 o verbo al final marcado en cada tarjeta.',
    badge: 'V2 / Final',
    accent: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'schreiben',
    title: 'Redemittel Schreiben',
    shortTitle: 'Schreiben',
    description: 'Correos personal/formal y opinión por función listos para pegar en el examen.',
    badge: 'Examen',
    accent: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'sprechen',
    title: 'Redemittel Sprechen',
    shortTitle: 'Sprechen',
    description: 'Planificar, las 5 láminas de presentación, preguntar y frases de rescate.',
    badge: 'Oral',
    accent: 'from-violet-500 to-purple-600'
  },
  {
    id: 'traps',
    title: 'Palabras Trampa de Examen',
    shortTitle: 'Trampas',
    description: 'Los distractores clásicos de Lesen y Hören (erst/schon, absagen/verschieben…).',
    badge: 'Clave',
    accent: 'from-rose-500 to-red-600'
  },
  {
    id: 'verb_prep',
    title: 'Verbos con Preposición y Régimen',
    shortTitle: 'Verbo+Prep',
    description: 'Régimen Akk/Dat completo con ejemplo real y uso de da-/wo-.',
    badge: 'Akk / Dat',
    accent: 'from-amber-500 to-orange-600'
  },
  {
    id: 'vocab_b1',
    title: 'Vocabulario Productivo B1',
    shortTitle: 'Vocab B1',
    description: 'Siempre en bloque: artículo + plural + frase cotidiana (notas Suiza).',
    badge: 'Bloques',
    accent: 'from-cyan-500 to-sky-600'
  },
  {
    id: 'irregular_verbs',
    title: 'Verbos Irregulares (A1–B1)',
    shortTitle: '60 Verbos',
    description: 'Los 60 verbos fuertes más frecuentes: Infinitiv – Präteritum – Perfekt.',
    badge: '60 verbos',
    accent: 'from-slate-700 to-slate-900'
  }
];

const CONNECTORS: Flashcard[] = [
  { id: 'cn-1', deckId: 'connectors', level: 'A1-A2', front: 'porque (subordinante)', frontHint: 'Verbo al final', back: 'weil → ..., weil ich arbeiten muss.', audioText: 'Ich bleibe zu Hause, weil ich arbeiten muss.', grammarNote: 'Coma + verbo conjugado al final.' },
  { id: 'cn-2', deckId: 'connectors', level: 'A1-A2', front: 'que (completiva)', frontHint: 'Verbo al final', back: 'dass → Ich hoffe, dass es klappt.', audioText: 'Ich hoffe, dass es klappt.', grammarNote: 'Verbo conjugado al final.' },
  { id: 'cn-3', deckId: 'connectors', level: 'A1-A2', front: 'cuando / si (repetido o futuro)', frontHint: 'Verbo al final', back: 'wenn → Wenn ich Zeit habe, komme ich.', audioText: 'Wenn ich Zeit habe, komme ich.', grammarNote: 'Si va delante: Verbo, Verbo.' },
  { id: 'cn-4', deckId: 'connectors', level: 'A1-A2', front: 'pero / sin embargo (sin inversión)', frontHint: 'Posición 0', back: 'aber → Es ist teuer, aber es lohnt sich.', audioText: 'Es ist teuer, aber es lohnt sich.', grammarNote: 'Posición 0: no altera el sujeto + verbo.' },
  { id: 'cn-5', deckId: 'connectors', level: 'A1-A2', front: 'por eso (consecuencia)', frontHint: 'V2 inversión', back: 'deshalb → Ich bin müde, deshalb gehe ich schlafen.', audioText: 'Ich bin müde, deshalb gehe ich schlafen.', grammarNote: 'deshalb / darum / deswegen → verbo en pos. 2.' },
  { id: 'cn-6', deckId: 'connectors', level: 'B1', front: 'aunque (concesiva)', frontHint: 'Verbo al final', back: 'obwohl → Obwohl es regnet, gehe ich joggen.', audioText: 'Obwohl es regnet, gehe ich joggen.', grammarNote: 'Verbo al final; sinónimo con inversión: trotzdem.' },
  { id: 'cn-7', deckId: 'connectors', level: 'B1', front: 'a pesar de ello / aun así', frontHint: 'V2 inversión', back: 'trotzdem → Es regnet. Trotzdem gehe ich joggen.', audioText: 'Es regnet. Trotzdem gehe ich joggen.', grammarNote: 'trotzdem va seguido directamente del verbo.' },
  { id: 'cn-8', deckId: 'connectors', level: 'B1', front: 'sin embargo (con inversión)', frontHint: 'V2 inversión', back: 'jedoch → Der Job ist weit weg, jedoch ist er gut bezahlt.', audioText: 'Der Job ist weit weg, jedoch ist er gut bezahlt.', grammarNote: 'Más formal que aber (Schreiben!).' },
  { id: 'cn-9', deckId: 'connectors', level: 'B1', front: 'además', frontHint: 'V2 inversión', back: 'außerdem → Es ist günstig, außerdem liegt es zentral.', audioText: 'Es ist günstig, außerdem liegt es zentral.', grammarNote: 'Sube nota en Kohärenz (Schreiben/Sprechen).' },
  { id: 'cn-10', deckId: 'connectors', level: 'B1', front: 'por un lado ... por otro lado', frontHint: 'V2 inversión', back: 'einerseits ..., andererseits ...', audioText: 'Einerseits spart man Zeit, andererseits ist es teurer.', grammarNote: 'Ambos provocan inversión V2.' },
  { id: 'cn-11', deckId: 'connectors', level: 'B1', front: 'después de que (cambia tiempo)', frontHint: 'Verbo al final', back: 'nachdem → Nachdem ich gegessen hatte, ging ich los.', audioText: 'Nachdem ich gegessen hatte, ging ich los.', grammarNote: 'Plusquamperfekt → Präteritum/Perfekt.' },
  { id: 'cn-12', deckId: 'connectors', level: 'B1', front: 'antes de que', frontHint: 'Verbo al final', back: 'bevor → Bevor ich unterschreibe, lese ich alles.', audioText: 'Bevor ich unterschreibe, lese ich alles.', grammarNote: 'Verbo al final.' },
  { id: 'cn-13', deckId: 'connectors', level: 'B1', front: 'mientras', frontHint: 'Verbo al final', back: 'während → Während ich lerne, höre ich keine Musik.', audioText: 'Während ich lerne, höre ich keine Musik.', grammarNote: 'También existe como preposición con Genitivo.' },
  { id: 'cn-14', deckId: 'connectors', level: 'B1', front: 'de modo que (consecuencia)', frontHint: 'Verbo al final', back: 'sodass → Er spricht langsam, sodass ich alles verstehe.', audioText: 'Er spricht langsam, sodass ich alles verstehe.', grammarNote: 'Verbo al final (a diferencia de deshalb).' },
  { id: 'cn-15', deckId: 'connectors', level: 'B1', front: 'por medio de esto / así', frontHint: 'V2 inversión', back: 'dadurch → Ich übe täglich, dadurch spreche ich flüssiger.', audioText: 'Ich übe täglich, dadurch spreche ich flüssiger.', grammarNote: 'Inversión V2.' },
  { id: 'cn-16', deckId: 'connectors', level: 'B1', front: 'para (+ mismo sujeto)', frontHint: 'Infinitivo con zu', back: 'um ... zu + Inf. → Ich lerne, um die Prüfung zu bestehen.', audioText: 'Ich lerne, um die Prüfung zu bestehen.', grammarNote: 'Solo si ambos verbos tienen el mismo sujeto.' },
  { id: 'cn-17', deckId: 'connectors', level: 'B1', front: 'para que (+ sujetos distintos)', frontHint: 'Verbo al final', back: 'damit → Ich schreibe deutlich, damit du es verstehst.', audioText: 'Ich schreibe deutlich, damit du es verstehst.', grammarNote: 'Verbo conjugado al final.' },
  { id: 'cn-18', deckId: 'connectors', level: 'A1-A2', front: 'cuando (acción única en el pasado)', frontHint: 'Verbo al final', back: 'als → Als ich ankam, regnete es.', audioText: 'Als ich ankam, regnete es.', grammarNote: 'Una sola vez en pasado → als (NO wenn).' },
  { id: 'cn-19', deckId: 'connectors', level: 'B1', front: 'o ... o', frontHint: 'Doble conector', back: 'entweder ... oder → Wir kommen entweder heute oder morgen.', audioText: 'Wir kommen entweder heute oder morgen.', grammarNote: 'Conector doble B1 (U20).' },
  { id: 'cn-20', deckId: 'connectors', level: 'B1', front: 'ni ... ni', frontHint: 'Doble conector', back: 'weder ... noch → Ich habe weder Zeit noch Geld.', audioText: 'Ich habe weder Zeit noch Geld.', grammarNote: 'No lleva nicht (ya niega).' },
  { id: 'cn-21', deckId: 'connectors', level: 'B1', front: 'tanto ... como', frontHint: 'Doble conector', back: 'sowohl ... als auch → Sie spricht sowohl Deutsch als auch Englisch.', audioText: 'Sie spricht sowohl Deutsch als auch Englisch.', grammarNote: 'Muy útil en presentaciones.' },
  { id: 'cn-22', deckId: 'connectors', level: 'B1', front: 'no solo ... sino también', frontHint: 'Doble conector', back: 'nicht nur ... sondern auch', audioText: 'Der Kurs ist nicht nur günstig, sondern auch praxisnah.', grammarNote: 'Excelente para argumentos.' },
  { id: 'cn-23', deckId: 'connectors', level: 'B1', front: 'cuanto más ..., tanto más ...', frontHint: 'Proporcional', back: 'je ... desto / umso → Je mehr man übt, desto besser wird man.', audioText: 'Je mehr man übt, desto besser wird man.', grammarNote: 'je = verbo al final; desto + comp. + verbo.' },
  { id: 'cn-24', deckId: 'connectors', level: 'B1', front: 'sin hacer / en lugar de hacer', frontHint: 'zu + Infinitiv', back: 'ohne ... zu / statt ... zu + Inf.', audioText: 'Er ging weg, ohne sich zu verabschieden.', grammarNote: 'Mismo sujeto.' },
  { id: 'cn-25', deckId: 'connectors', level: 'B1', front: 'ya que / puesto que (motivo conocido)', frontHint: 'Verbo al final', back: 'da → Da es schon spät ist, fahren wir nach Hause.', audioText: 'Da es schon spät ist, fahren wir nach Hause.', grammarNote: 'Suele ir al principio de la frase.' }
];

const SCHREIBEN: Flashcard[] = [
  { id: 'sc-1', deckId: 'schreiben', level: 'A1-A2', front: 'Saludo y apertura informal (Aufgabe 1)', frontHint: 'Personal (du)', back: 'Liebe/r [Name],\nvielen Dank für deine Nachricht! Wie geht es dir?', audioText: 'Vielen Dank für deine Nachricht! Wie geht es dir?', grammarNote: 'Tras la coma empieza en minúscula en alemán.' },
  { id: 'sc-2', deckId: 'schreiben', level: 'B1', front: 'Pedir disculpas por tardar en responder', frontHint: 'Personal', back: 'Tut mir leid, dass ich mich erst jetzt melde.', audioText: 'Tut mir leid, dass ich mich erst jetzt melde.', grammarNote: 'Alternativa: Entschuldige bitte die späte Antwort.' },
  { id: 'sc-3', deckId: 'schreiben', level: 'B1', front: 'Describir un lugar o experiencia pasada', frontHint: 'Aufgabe 1', back: 'Besonders gut hat mir gefallen, dass ...', audioText: 'Besonders gut hat mir gefallen, dass das Wetter perfekt war.', grammarNote: 'Inversión + dass con verbo final.' },
  { id: 'sc-4', deckId: 'schreiben', level: 'B1', front: 'Proponer quedar (Aufgabe 1)', frontHint: 'Personal', back: 'Hast du am Wochenende Zeit? Wir könnten uns auf einen Kaffee treffen.', audioText: 'Hast du am Wochenende Zeit? Wir könnten uns auf einen Kaffee treffen.', grammarNote: 'Konjunktiv II "könnten" suena natural.' },
  { id: 'sc-5', deckId: 'schreiben', level: 'A1-A2', front: 'Despedida informal', frontHint: 'Personal', back: 'Ich freue mich schon auf deine Antwort.\nLiebe Grüße\n[Tu nombre]', audioText: 'Ich freue mich schon auf deine Antwort. Liebe Grüße.', grammarNote: 'Sin coma tras Liebe Grüße.' },
  { id: 'sc-6', deckId: 'schreiben', level: 'B1', front: 'Saludo formal sin nombre (Aufgabe 3)', frontHint: 'Formal (Sie)', back: 'Sehr geehrte Damen und Herren,', audioText: 'Sehr geehrte Damen und Herren,', grammarNote: 'Tras coma va minúscula.' },
  { id: 'sc-7', deckId: 'schreiben', level: 'B1', front: 'Saludo formal con apellido', frontHint: 'Formal (Sie)', back: 'Sehr geehrte Frau Müller, / Sehr geehrter Herr Keller,', audioText: 'Sehr geehrte Frau Müller,', grammarNote: 'Ojo con -e (Frau) vs -er (Herr).' },
  { id: 'sc-8', deckId: 'schreiben', level: 'B1', front: 'Motivo de un correo formal (cancelar cita)', frontHint: 'Formal', back: 'leider muss ich meinen Termin am [Tag] aus persönlichen Gründen absagen.', audioText: 'Leider muss ich meinen Termin am Montag aus persönlichen Gründen absagen.', grammarNote: 'También válido: "beruflichen Gründen".' },
  { id: 'sc-9', deckId: 'schreiben', level: 'B1', front: 'Pedir cambiar una cita formal', frontHint: 'Formal', back: 'Wäre es möglich, den Termin auf nächste Woche zu verschieben?', audioText: 'Wäre es möglich, den Termin auf nächste Woche zu verschieben?', grammarNote: 'Konjunktiv II + zu + Infinitiv.' },
  { id: 'sc-10', deckId: 'schreiben', level: 'B1', front: 'Pedir comprensión formal', frontHint: 'Formal', back: 'Ich bitte um Ihr Verständnis und um eine kurze Bestätigung.', audioText: 'Ich bitte um Ihr Verständnis und um eine kurze Bestätigung.', grammarNote: 'bitten um + Akkusativ.' },
  { id: 'sc-11', deckId: 'schreiben', level: 'B1', front: 'Pedir que revisen algo formal', frontHint: 'Formal', back: 'Ich bitte um Prüfung, ob der Termin am Dienstag noch frei ist.', audioText: 'Ich bitte um Prüfung, ob der Termin am Dienstag noch frei ist.', grammarNote: 'Pregunta indirecta con ob.' },
  { id: 'sc-12', deckId: 'schreiben', level: 'B1', front: 'Agradecer de antemano (formal)', frontHint: 'Formal', back: 'Vielen Dank im Voraus für Ihre Mühe / Ihre schnelle Antwort.', audioText: 'Vielen Dank im Voraus für Ihre Mühe.', grammarNote: 'im Voraus con V mayúscula.' },
  { id: 'sc-13', deckId: 'schreiben', level: 'B1', front: 'Despedida formal', frontHint: 'Formal', back: 'Mit freundlichen Grüßen\n[Nombre y Apellido]', audioText: 'Mit freundlichen Grüßen.', grammarNote: 'Sin coma ni punto al final.' },
  { id: 'sc-14', deckId: 'schreiben', level: 'B1', front: 'Empezar una opinión de foro (Aufgabe 2)', frontHint: 'Meinung', back: 'Ich finde dieses Thema sehr interessant und möchte gern meine Meinung dazu sagen.', audioText: 'Ich finde dieses Thema sehr interessant und möchte gern meine Meinung dazu sagen.', grammarNote: 'Entrada segura y fluida.' },
  { id: 'sc-15', deckId: 'schreiben', level: 'B1', front: 'Dar opinión con V2 (bloque examen)', frontHint: 'V2', back: 'Meiner Meinung nach ist das sehr sinnvoll.', audioText: 'Meiner Meinung nach ist das sehr sinnvoll.', grammarNote: '¡NO lleva coma! Verbo inmediatamente después.' },
  { id: 'sc-16', deckId: 'schreiben', level: 'B1', front: 'Dar opinión con dass', frontHint: 'Verbo final', back: 'Ich bin der Ansicht, dass man das gut planen sollte.', audioText: 'Ich bin der Ansicht, dass man das gut planen sollte.', grammarNote: 'Alternativa: Ich bin der Meinung, dass...' },
  { id: 'sc-17', deckId: 'schreiben', level: 'B1', front: 'Estar de acuerdo con un comentario', frontHint: 'Aufgabe 2', back: 'Ich stimme [Name] vollkommen zu, weil ...', audioText: 'Ich stimme Anna vollkommen zu, weil die Kosten hoch sind.', grammarNote: 'zustimmen + Dativ.' },
  { id: 'sc-18', deckId: 'schreiben', level: 'B1', front: 'Discrepar con educación', frontHint: 'Aufgabe 2', back: 'Da bin ich anderer Meinung. Ich glaube eher, dass ...', audioText: 'Da bin ich anderer Meinung. Ich glaube eher, dass man das testen sollte.', grammarNote: 'Fórmula B1 clásica.' },
  { id: 'sc-19', deckId: 'schreiben', level: 'B1', front: 'Contar experiencia personal en opinión', frontHint: 'Aufgabe 2', back: 'Aus eigener Erfahrung weiß ich, dass ...', audioText: 'Aus eigener Erfahrung weiß ich, dass es am Anfang schwierig ist.', grammarNote: 'Inversión tras "Aus eigener Erfahrung".' },
  { id: 'sc-20', deckId: 'schreiben', level: 'B1', front: 'Introducir ventaja y desventaja', frontHint: 'Aufgabe 2', back: 'Ein großer Vorteil ist, dass ... Der Nachteil ist jedoch, dass ...', audioText: 'Ein großer Vorteil ist, dass man Zeit spart. Der Nachteil ist jedoch, dass es teuer ist.', grammarNote: 'Contraste claro.' },
  { id: 'sc-21', deckId: 'schreiben', level: 'B1', front: 'Dar un ejemplo concreto', frontHint: 'Kohärenz', back: 'Zum Beispiel kann man dadurch viel Geld sparen.', audioText: 'Zum Beispiel kann man dadurch viel Geld sparen.', grammarNote: 'V2 tras Zum Beispiel.' },
  { id: 'sc-22', deckId: 'schreiben', level: 'B1', front: 'Reclamar un problema (formal)', frontHint: 'Formal', back: 'Leider muss ich mich über [Problem] beschweren.', audioText: 'Leider muss ich mich über die Lieferung beschweren.', grammarNote: 'sich beschweren über + Akk.' },
  { id: 'sc-23', deckId: 'schreiben', level: 'B1', front: 'Concluir una opinión', frontHint: 'Aufgabe 2', back: 'Zusammenfassend lässt sich sagen, dass ...', audioText: 'Zusammenfassend lässt sich sagen, dass beide Seiten recht haben.', grammarNote: 'Estructura top B1.' },
  { id: 'sc-24', deckId: 'schreiben', level: 'B1', front: 'Confirmar que adjuntas un archivo', frontHint: 'Formal', back: 'Im Anhang sende ich Ihnen die gewünschten Unterlagen.', audioText: 'Im Anhang sende ich Ihnen die gewünschten Unterlagen.', grammarNote: 'Útil también para trámites reales en Suiza.' },
  { id: 'sc-25', deckId: 'schreiben', level: 'B1', front: 'Pedir información sobre un curso/piso', frontHint: 'Formal', back: 'Ich hätte gern noch einige Informationen über die Kosten und Termine.', audioText: 'Ich hätte gern noch einige Informationen über die Kosten und Termine.', grammarNote: 'Konjunktiv II cortés.' }
];

const SPRECHEN: Flashcard[] = [
  { id: 'sp-1', deckId: 'sprechen', level: 'A1-A2', front: 'Iniciar planificación (Teil 1)', frontHint: 'Planen', back: 'Hallo! Wollen wir zusammen planen, wie wir das machen?', audioText: 'Hallo! Wollen wir zusammen planen, wie wir das machen?', grammarNote: 'Abre el diálogo con naturalidad.' },
  { id: 'sp-2', deckId: 'sprechen', level: 'B1', front: 'Hacer una propuesta (Teil 1)', frontHint: 'Planen', back: 'Ich schlage vor, dass wir uns am Samstag um 10 Uhr treffen.', audioText: 'Ich schlage vor, dass wir uns am Samstag um zehn Uhr treffen.', grammarNote: 'vorschlagen + dass (verbo final).' },
  { id: 'sp-3', deckId: 'sprechen', level: 'B1', front: 'Proponer alternativa con Konjunktiv II', frontHint: 'Planen', back: 'Wie wäre es, wenn wir den Zug nehmen würden?', audioText: 'Wie wäre es, wenn wir den Zug nehmen würden?', grammarNote: 'Suena muy natural y educado.' },
  { id: 'sp-4', deckId: 'sprechen', level: 'A1-A2', front: 'Aceptar una idea con entusiasmo', frontHint: 'Planen', back: 'Das ist eine super Idee! Das passt mir gut.', audioText: 'Das ist eine super Idee! Das passt mir gut.', grammarNote: 'passen + Dativ.' },
  { id: 'sp-5', deckId: 'sprechen', level: 'B1', front: 'Rechazar educadamente y dar razón', frontHint: 'Planen', back: 'Da kann ich leider nicht, weil ich arbeiten muss. Geht es am Sonntag?', audioText: 'Da kann ich leider nicht, weil ich arbeiten muss. Geht es am Sonntag?', grammarNote: 'Siempre ofrece una alternativa.' },
  { id: 'sp-6', deckId: 'sprechen', level: 'B1', front: 'Repartir tareas (Teil 1)', frontHint: 'Planen', back: 'Wenn du möchtest, kümmere ich mich um das Essen.', audioText: 'Wenn du möchtest, kümmere ich mich um das Essen.', grammarNote: 'sich kümmern um + Akk.' },
  { id: 'sp-7', deckId: 'sprechen', level: 'B1', front: 'Cerrar y resumir el acuerdo (Teil 1)', frontHint: 'Planen', back: 'Super, dann machen wir das so! Ich fasse kurz zusammen: ...', audioText: 'Super, dann machen wir das so! Ich fasse kurz zusammen.', grammarNote: 'Impresiona al examinador.' },
  { id: 'sp-8', deckId: 'sprechen', level: 'B1', front: 'Lámina 1: Presentar tema y estructura', frontHint: 'Teil 2 · Folie 1', back: 'Heute möchte ich über das Thema „…“ sprechen. Zuerst berichte ich von meinen Erfahrungen, dann spreche ich über mein Heimatland, nenne Vor- und Nachteile und sage am Ende meine Meinung.', audioText: 'Heute möchte ich über das Thema sprechen. Zuerst berichte ich von meinen Erfahrungen, dann spreche ich über mein Heimatland, nenne Vor- und Nachteile und sage am Ende meine Meinung.', grammarNote: 'Apréndela de memoria como bloque fijo.' },
  { id: 'sp-9', deckId: 'sprechen', level: 'B1', front: 'Lámina 2: Experiencia personal', frontHint: 'Teil 2 · Folie 2', back: 'Aus eigener Erfahrung kann ich sagen, dass ... Bei mir persönlich ist es so, dass ...', audioText: 'Aus eigener Erfahrung kann ich sagen, dass ich täglich damit zu tun habe.', grammarNote: 'Usa 1–2 frases en Perfekt.' },
  { id: 'sp-10', deckId: 'sprechen', level: 'B1', front: 'Lámina 3: Situación en mi país', frontHint: 'Teil 2 · Folie 3', back: 'In meinem Heimatland Spanien ist es üblich, dass ...', audioText: 'In meinem Heimatland Spanien ist es üblich, dass man spät zu Abend isst.', grammarNote: 'Conecta luego con Suiza o Alemania si procede.' },
  { id: 'sp-11', deckId: 'sprechen', level: 'B1', front: 'Lámina 4: Ventajas y desventajas', frontHint: 'Teil 2 · Folie 4', back: 'Einerseits gibt es den Vorteil, dass ... Andererseits darf man nicht vergessen, dass ...', audioText: 'Einerseits gibt es den Vorteil, dass man flexibel ist. Andererseits darf man nicht vergessen, dass es Disziplin braucht.', grammarNote: 'Al menos 1 ventaja y 1 desventaja.' },
  { id: 'sp-12', deckId: 'sprechen', level: 'B1', front: 'Lámina 4: Dar tu opinión final', frontHint: 'Teil 2 · Folie 4', back: 'Alles in allem bin ich der Meinung, dass ...', audioText: 'Alles in allem bin ich der Meinung, dass die Vorteile überwiegen.', grammarNote: '"die Vorteile überwiegen" = las ventajas pesan más.' },
  { id: 'sp-13', deckId: 'sprechen', level: 'B1', front: 'Lámina 5: Cerrar y agradecer', frontHint: 'Teil 2 · Folie 5', back: 'Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', audioText: 'Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', grammarNote: 'Cierre obligatorio en Goethe B1.' },
  { id: 'sp-14', deckId: 'sprechen', level: 'B1', front: 'Dar feedback concreto al compañero (Teil 3)', frontHint: 'Feedback', back: 'Deine Präsentation hat mir sehr gut gefallen. Besonders interessant fand ich, dass ...', audioText: 'Deine Präsentation hat mir sehr gut gefallen. Besonders interessant fand ich das Beispiel aus deinem Land.', grammarNote: 'Evita decir solo "gut". Menciona un detalle.' },
  { id: 'sp-15', deckId: 'sprechen', level: 'B1', front: 'Hacer una pregunta al compañero (Teil 3)', frontHint: 'Frage', back: 'Ich hätte noch eine Frage dazu: Wie ist das bei dir im Alltag?', audioText: 'Ich hätte noch eine Frage dazu: Wie ist das bei dir im Alltag?', grammarNote: 'Siempre formula una pregunta real.' },
  { id: 'sp-16', deckId: 'sprechen', level: 'A1-A2', front: 'Rescate: pedir un segundo para pensar', frontHint: 'Rescate', back: 'Einen Moment bitte, ich überlege kurz.', audioText: 'Einen Moment bitte, ich überlege kurz.', grammarNote: 'Mejor que quedarte en silencio.' },
  { id: 'sp-17', deckId: 'sprechen', level: 'A1-A2', front: 'Rescate: pedir que repitan la pregunta', frontHint: 'Rescate', back: 'Entschuldigung, könnten Sie die Frage bitte wiederholen?', audioText: 'Entschuldigung, könnten Sie die Frage bitte wiederholen?', grammarNote: 'No baja nota si lo usas con naturalidad.' },
  { id: 'sp-18', deckId: 'sprechen', level: 'B1', front: 'Rescate: explicar una palabra que olvidaste', frontHint: 'Rescate', back: 'Mir fällt das Wort gerade nicht ein, ich meine das Ding für ...', audioText: 'Mir fällt das Wort gerade nicht ein, ich meine das Ding für die Arbeit.', grammarNote: 'Parafrasear suma puntos de estrategia.' },
  { id: 'sp-19', deckId: 'sprechen', level: 'A1-A2', front: 'Rescate: pedir que hablen más despacio', frontHint: 'Rescate', back: 'Könnten Sie bitte etwas langsamer sprechen?', audioText: 'Könnten Sie bitte etwas langsamer sprechen?', grammarNote: 'Útil con examinadores nerviosos o rápidos.' },
  { id: 'sp-20', deckId: 'sprechen', level: 'B1', front: 'Rescate: reformular / corregirse', frontHint: 'Rescate', back: 'Also, was ich eigentlich sagen wollte, ist ...', audioText: 'Also, was ich eigentlich sagen wollte, ist, dass wir früh losfahren sollten.', grammarNote: 'Permite empezar una frase limpia.' },
  { id: 'sp-21', deckId: 'sprechen', level: 'B1', front: 'Involucrar al compañero (Teil 1)', frontHint: 'Interaktion', back: 'Was hältst du davon? / Was meinst du dazu?', audioText: 'Was hältst du davon? Was meinst du dazu?', grammarNote: 'halten von + Dativ.' },
  { id: 'sp-22', deckId: 'sprechen', level: 'B1', front: 'Pasar de una lámina a otra (Teil 2)', frontHint: 'Übergang', back: 'Nun komme ich zum nächsten Punkt: den Vor- und Nachteilen.', audioText: 'Nun komme ich zum nächsten Punkt: den Vor- und Nachteilen.', grammarNote: 'Da sensación de estructura sólida.' },
  { id: 'sp-23', deckId: 'sprechen', level: 'B1', front: 'Responder a pregunta difícil (Teil 3)', frontHint: 'Teil 3', back: 'Das ist eine gute Frage. Das hängt natürlich von der Situation ab.', audioText: 'Das ist eine gute Frage. Das hängt natürlich von der Situation ab.', grammarNote: 'abhängen von + Dativ; te da tiempo a pensar.' },
  { id: 'sp-24', deckId: 'sprechen', level: 'B1', front: 'Aclarar que entendiste bien', frontHint: 'Interaktion', back: 'Wenn ich dich richtig verstehe, schlägst du vor, dass ...', audioText: 'Wenn ich dich richtig verstehe, schlägst du vor, dass wir später beginnen.', grammarNote: 'Nivel B1 sólido.' },
  { id: 'sp-25', deckId: 'sprechen', level: 'B1', front: 'Añadir un ejemplo rápido en el oral', frontHint: 'Teil 2', back: 'Ein typisches Beispiel dafür ist, dass ...', audioText: 'Ein typisches Beispiel dafür ist, dass viele mit dem Velo zur Arbeit fahren.', swissNote: 'En Suiza, Velo = bicicleta.' }
];

const TRAPS: Flashcard[] = [
  { id: 'tr-1', deckId: 'traps', level: 'A1-A2', front: 'absagen vs. verschieben', frontHint: '¡Trampa Hören!', back: 'absagen = cancelar definitivamente\nverschieben = aplazar a otro día/hora', audioText: 'Wir müssen den Termin absagen. Wir müssen den Termin verschieben.', grammarNote: 'El distractor favorito de Hören T1.' },
  { id: 'tr-2', deckId: 'traps', level: 'A1-A2', front: 'erlaubt vs. verboten vs. nicht müssen', frontHint: 'Lesen T5', back: 'erlaubt = permitido (dürfen)\nverboten = prohibido (nicht dürfen)\nnicht müssen = no es obligatorio', audioText: 'Das ist hier nicht erlaubt. Das muss man nicht machen.', grammarNote: 'Nunca confundir nicht müssen con prohibición.' },
  { id: 'tr-3', deckId: 'traps', level: 'B1', front: 'erst vs. schon vs. noch nicht', frontHint: 'Tiempo', back: 'erst = recién / solo (tarde o poco)\nschon = ya\nnoch nicht = todavía no', audioText: 'Der Kurs beginnt erst um zehn Uhr. Er ist schon da.', grammarNote: 'En Hören decide si algo empieza tarde o pronto.' },
  { id: 'tr-4', deckId: 'traps', level: 'B1', front: 'spätestens vs. frühestens', frontHint: 'Plazos', back: 'spätestens = como muy tarde (deadline)\nfrühestens = como muy pronto (no antes de)', audioText: 'Bitte schicken Sie das Formular spätestens bis Freitag.', grammarNote: 'Clave en Lesen T3 y trámites suizos.' },
  { id: 'tr-5', deckId: 'traps', level: 'A1-A2', front: 'halb zehn', frontHint: '¡Falso amigo horario!', back: '9:30 (NO 10:30)', audioText: 'Wir treffen uns um halb zehn.', grammarNote: 'halb X = media hora ANTES de X.' },
  { id: 'tr-6', deckId: 'traps', level: 'A1-A2', front: 'Viertel vor acht vs. Viertel nach acht', frontHint: 'Hora', back: 'Viertel vor acht = 7:45\nViertel nach acht = 8:15', audioText: 'Der Zug fährt um Viertel vor acht ab.', grammarNote: 'En Suiza oirás "Viertel ab acht" (8:15). En el sur y el este de Alemania, "drei viertel acht" es 7:45.' },
  { id: 'tr-7', deckId: 'traps', level: 'B1', front: 'die Kosten vs. kostenlos / umsonst', frontHint: 'Lesen T3', back: 'kostenpflichtig = de pago\nkostenlos / gratis / frei = gratuito\numsonst = gratis (o en vano)', audioText: 'Der Eintritt ist kostenlos, aber die Führung ist kostenpflichtig.', grammarNote: 'Mira siempre "zzgl. Gebühren" (más tasas).' },
  { id: 'tr-8', deckId: 'traps', level: 'B1', front: 'alle vs. einige vs. wenige vs. kaum', frontHint: 'Matizadores', back: 'alle = todos | die meisten = la mayoría\neinige = algunos | kaum = apenas (kaum jemand = casi nadie)', audioText: 'Kaum jemand hat das gewusst.', grammarNote: 'Los extremos ("alle", "nie", "immer") suelen hacer una afirmación Falsa.' },
  { id: 'tr-9', deckId: 'traps', level: 'B1', front: 'sich leihen vs. leihen (+ Dat)', frontHint: 'Verbos confusos', back: 'sich etwas leihen = pedir prestado\njdm. etwas leihen = prestar a alguien', audioText: 'Kannst du mir dein Velo leihen?', grammarNote: 'Ojo con el sujeto en Hören.' },
  { id: 'tr-10', deckId: 'traps', level: 'B1', front: 'mieten vs. vermieten', frontHint: 'Vivienda', back: 'mieten = alquilar (inquilino)\nvermieten = poner en alquiler (propietario)', audioText: 'Ich möchte eine Wohnung mieten.', swissNote: 'En Suiza: Mieter (inquilino) / Vermieter (propietario).' },
  { id: 'tr-11', deckId: 'traps', level: 'B1', front: 'das Angebot vs. die Nachfrage', frontHint: 'Economía / T3', back: 'das Angebot = la oferta\ndie Nachfrage = la demanda', audioText: 'Das Angebot ist nur diese Woche gültig.', grammarNote: 'Im Angebot = de oferta.' },
  { id: 'tr-12', deckId: 'traps', level: 'A1-A2', front: 'bekommen (¡Falso amigo!)', frontHint: 'Falso amigo', back: 'recibir / conseguir (NO convertirse en)', audioText: 'Ich habe eine Antwort bekommen.', grammarNote: 'Convertirse en = werden.' },
  { id: 'tr-13', deckId: 'traps', level: 'B1', front: 'kündigen vs. sich bewerben', frontHint: 'Trabajo', back: 'kündigen = rescindir/dimitir/cancelar contrato\nsich bewerben = postularse a un puesto', audioText: 'Ich muss meine Wohnung drei Monate vorher kündigen.', swissNote: 'En Suiza las Kündigungsfristen suelen ser muy estrictas.' },
  { id: 'tr-14', deckId: 'traps', level: 'A1-A2', front: 'umziehen vs. sich umziehen', frontHint: 'Reflexivo', back: 'umziehen (sein) = mudarse de casa\nsich umziehen (haben) = cambiarse de ropa', audioText: 'Wir ziehen nächsten Monat um.', grammarNote: 'Un pequeño "sich" cambia todo el sentido.' },
  { id: 'tr-15', deckId: 'traps', level: 'B1', front: 'anmelden vs. abmelden', frontHint: 'Trámites', back: 'anmelden = inscribirse / empadronarse\nabmelden = darse de baja', audioText: 'Bitte melden Sie sich bis Freitag an.', swissNote: 'Anmeldung / Abmeldung en la Einwohnerkontrolle.' },
  { id: 'tr-16', deckId: 'traps', level: 'A1-A2', front: 'hin- vs. her-', frontHint: 'Dirección', back: 'hin = alejándose del hablante\nher = acercándose al hablante', audioText: 'Komm bitte kurz her! Ich gehe dorthin.', grammarNote: 'herkommen / hingehen.' },
  { id: 'tr-17', deckId: 'traps', level: 'B1', front: 'bis auf + Akk', frontHint: 'Excepción', back: 'excepto / salvo (¡NO "hasta"!)', audioText: 'Alle kommen, bis auf Lukas.', grammarNote: '¡Trampa clásica en Lesen!' },
  { id: 'tr-18', deckId: 'traps', level: 'B1', front: 'außer + Dat', frontHint: 'Excepción', back: 'además de / excepto', audioText: 'Außer meinem Bruder kommen alle. Außer montags haben wir jeden Tag geöffnet.', grammarNote: 'Con sustantivos, dativo: außer meinem Bruder. En horarios, fíjate en los días excluidos.' },
  { id: 'tr-19', deckId: 'traps', level: 'B1', front: 'mindestens vs. höchstens', frontHint: 'Cantidades', back: 'mindestens = al menos / mínimo\nhöchstens = como máximo', audioText: 'Man braucht mindestens das Niveau B1.', grammarNote: 'Comparar con números en anuncios.' },
  { id: 'tr-20', deckId: 'traps', level: 'B1', front: 'einmalig vs. regelmäßig', frontHint: 'Frecuencia', back: 'einmalig = único (una sola vez)\nregelmäßig = regularmente', audioText: 'Es gibt eine einmalige Anmeldegebühr.', grammarNote: 'Ojo en Lesen T3/T5.' },
  { id: 'tr-21', deckId: 'traps', level: 'B1', front: 'ehemalig vs. künftig', frontHint: 'Tiempo', back: 'ehemalig = antiguo / ex-\nkünftig / zukünftig = futuro', audioText: 'Das ist mein ehemaliger Chef.', grammarNote: 'Muy común en artículos (T2).' },
  { id: 'tr-22', deckId: 'traps', level: 'B1', front: 'verpassen vs. verlieren', frontHint: 'Verbos confusos', back: 'verpassen = perder un tren/oportunidad\nverlieren = perder un objeto/partido', audioText: 'Ich habe leider den Anschlusszug verpasst.', grammarNote: 'No se dice "den Zug verlieren".' },
  { id: 'tr-23', deckId: 'traps', level: 'A1-A2', front: 'kennen vs. wissen vs. können', frontHint: 'Saber/Conocer', back: 'kennen = conocer\nwissen = saber (un hecho/dato)\nkönnen = saber (habilidad)', audioText: 'Ich weiß nicht, ob sie Deutsch kann.', grammarNote: 'Error clásico de hispanohablantes.' },
  { id: 'tr-24', deckId: 'traps', level: 'B1', front: 'um ... Uhr vs. bis ... Uhr', frontHint: 'Horarios', back: 'um = a las\nbis = hasta las\nab = a partir de', audioText: 'Ab dem 1. Mai gelten neue Öffnungszeiten.', grammarNote: 'Leer con lupa en anuncios.' },
  { id: 'tr-25', deckId: 'traps', level: 'B1', front: 'die Haftung / haften für', frontHint: 'Normas (T5)', back: 'responsabilidad legal / responder por daños', audioText: 'Für verlorene Gegenstände wird keine Haftung übernommen.', grammarNote: 'Típico en normas de piscinas/hoteles/gimnasios.' }
];

const VERB_PREP: Flashcard[] = [
  { id: 'vp-1', deckId: 'verb_prep', level: 'B1', front: 'postularse a un puesto', frontHint: 'sich bewerben + ?', back: 'sich bewerben um + Akk\nIch bewerbe mich um die Stelle.\n(Worum? → Darum)', audioText: 'Ich bewerbe mich um die Stelle.', grammarNote: 'Worum hast du dich beworben? También es correcto «auf eine Stelle».' },
  { id: 'vp-2', deckId: 'verb_prep', level: 'B1', front: 'participar en algo', frontHint: 'teilnehmen + ?', back: 'teilnehmen an + Dat\nIch nehme am Deutschkurs teil.\n(Woran? → Daran)', audioText: 'Ich nehme am Deutschkurs teil.', grammarNote: 'Verbo separable: nimmt teil.' },
  { id: 'vp-3', deckId: 'verb_prep', level: 'A1-A2', front: 'esperar a alguien/algo', frontHint: 'warten + ?', back: 'warten auf + Akk\nIch warte auf den Zug.\n(Worauf? → Darauf)', audioText: 'Ich warte auf den Zug.', grammarNote: 'Persona: auf wen? / Cosa: worauf?' },
  { id: 'vp-4', deckId: 'verb_prep', level: 'A1-A2', front: 'alegrarse por algo futuro', frontHint: 'sich freuen auf + ?', back: 'sich freuen auf + Akk (futuro)\nIch freue mich auf den Urlaub.', audioText: 'Ich freue mich auf den Urlaub.', grammarNote: 'Contraste: freuen über = presente/pasado.' },
  { id: 'vp-5', deckId: 'verb_prep', level: 'B1', front: 'alegrarse por algo que ya ocurrió/ocurre', frontHint: 'sich freuen über + ?', back: 'sich freuen über + Akk (presente/pasado)\nIch freue mich über deine Nachricht.', audioText: 'Ich freue mich über deine Nachricht.', grammarNote: 'Worüber? → Darüber.' },
  { id: 'vp-6', deckId: 'verb_prep', level: 'A1-A2', front: 'interesarse por algo', frontHint: 'sich interessieren + ?', back: 'sich interessieren für + Akk\nEr interessiert sich für Musik.', audioText: 'Er interessiert sich für Musik.', grammarNote: 'Wofür? → Dafür.' },
  { id: 'vp-7', deckId: 'verb_prep', level: 'B1', front: 'encargarse de algo', frontHint: 'sich kümmern + ?', back: 'sich kümmern um + Akk\nIch kümmere mich um die Tickets.', audioText: 'Ich kümmere mich um die Tickets.', grammarNote: 'Worum? → Darum.' },
  { id: 'vp-8', deckId: 'verb_prep', level: 'B1', front: 'quejarse de algo', frontHint: 'sich beschweren + ?', back: 'sich beschweren über + Akk (+ bei + Dat persona)\nIch beschwere mich über den Lärm.', audioText: 'Ich beschwere mich über den Lärm.', grammarNote: 'Clásico de Schreiben Aufgabe 3.' },
  { id: 'vp-9', deckId: 'verb_prep', level: 'B1', front: 'acordarse de algo', frontHint: 'sich erinnern + ?', back: 'sich erinnern an + Akk\nIch erinnere mich gut an unseren Urlaub.', audioText: 'Ich erinnere mich gut an unseren Urlaub.', grammarNote: 'Woran? → Daran.' },
  { id: 'vp-10', deckId: 'verb_prep', level: 'A1-A2', front: 'pensar en algo/alguien', frontHint: 'denken + ?', back: 'denken an + Akk\nIch denke oft an meine Familie.', audioText: 'Ich denke oft an meine Familie.', grammarNote: 'Woran denkst du?' },
  { id: 'vp-11', deckId: 'verb_prep', level: 'B1', front: 'depender de algo', frontHint: 'abhängen + ?', back: 'abhängen von + Dat\nDas hängt vom Wetter ab.', audioText: 'Das hängt vom Wetter ab.', grammarNote: 'Wovon? → Davon.' },
  { id: 'vp-12', deckId: 'verb_prep', level: 'B1', front: 'decidirse por algo', frontHint: 'sich entscheiden + ?', back: 'sich entscheiden für + Akk\nWir haben uns für das Hotel entschieden.', audioText: 'Wir haben uns für das Hotel entschieden.', grammarNote: 'Wofür? → Dafür.' },
  { id: 'vp-13', deckId: 'verb_prep', level: 'B1', front: 'pedir algo (formal)', frontHint: 'bitten + ?', back: 'bitten um + Akk\nIch bitte um eine schnelle Antwort.', audioText: 'Ich bitte um eine schnelle Antwort.', grammarNote: 'Worum? → Darum.' },
  { id: 'vp-14', deckId: 'verb_prep', level: 'B1', front: 'agradecer a alguien por algo', frontHint: 'sich bedanken + ?', back: 'sich bedanken bei + Dat für + Akk\nIch bedanke mich bei Ihnen für Ihre Hilfe.', audioText: 'Ich bedanke mich bei Ihnen für Ihre Hilfe.', grammarNote: 'También sin reflexivo: danken + Dat + für.' },
  { id: 'vp-15', deckId: 'verb_prep', level: 'B1', front: 'disculparse ante alguien por algo', frontHint: 'sich entschuldigen + ?', back: 'sich entschuldigen bei + Dat für + Akk\nIch entschuldige mich für die Verspätung.', audioText: 'Ich entschuldige mich für die Verspätung.', grammarNote: 'Wofür? → Dafür.' },
  { id: 'vp-16', deckId: 'verb_prep', level: 'B1', front: 'concentrarse en algo', frontHint: 'sich konzentrieren + ?', back: 'sich konzentrieren auf + Akk\nIch konzentriere mich auf die Prüfung.', audioText: 'Ich konzentriere mich auf die Prüfung.', grammarNote: 'Worauf? → Darauf.' },
  { id: 'vp-17', deckId: 'verb_prep', level: 'B1', front: 'prepararse para algo', frontHint: 'sich vorbereiten + ?', back: 'sich vorbereiten auf + Akk\nWir bereiten uns auf das Gespräch vor.', audioText: 'Wir bereiten uns auf das Gespräch vor.', grammarNote: 'Worauf? → Darauf.' },
  { id: 'vp-18', deckId: 'verb_prep', level: 'A1-A2', front: 'hablar de / sobre algo', frontHint: 'sprechen + ?', back: 'sprechen über + Akk (o von + Dat)\nWir sprechen über die Wohnung.', audioText: 'Wir sprechen über die Wohnung.', grammarNote: 'mit + Dat (con alguien).' },
  { id: 'vp-19', deckId: 'verb_prep', level: 'B1', front: 'informarse sobre algo', frontHint: 'sich informieren + ?', back: 'sich informieren über + Akk\nIch informiere mich über die Krankenkasse.', audioText: 'Ich informiere mich über die Krankenkasse.', grammarNote: 'Worüber? → Darüber.', swissNote: 'En Suiza el seguro médico (Krankenkasse) es obligatorio.' },
  { id: 'vp-20', deckId: 'verb_prep', level: 'B1', front: 'acostumbrarse a algo', frontHint: 'sich gewöhnen + ?', back: 'sich gewöhnen an + Akk\nIch gewöhne mich langsam an die Kälte.', audioText: 'Ich gewöhne mich langsam an die Kälte.', grammarNote: 'Woran? → Daran.' },
  { id: 'vp-21', deckId: 'verb_prep', level: 'B1', front: 'soñar con algo', frontHint: 'träumen + ?', back: 'träumen von + Dat\nIch träume von einem Job in Zürich.', audioText: 'Ich träume von einem Job in Zürich.', grammarNote: 'Wovon? → Davon.' },
  { id: 'vp-22', deckId: 'verb_prep', level: 'B1', front: 'preocuparse por algo', frontHint: 'sich Sorgen machen + ?', back: 'sich Sorgen machen um + Akk\nMach dir keine Sorgen um die Kosten.', audioText: 'Mach dir keine Sorgen um die Kosten.', grammarNote: 'Expresión muy natural.' },
  { id: 'vp-23', deckId: 'verb_prep', level: 'B1', front: 'trabajar en (empresa / tema)', frontHint: 'arbeiten + ?', back: 'arbeiten bei + Dat (empresa) / an + Dat (proyecto)', audioText: 'Er arbeitet bei einer Bank an einem neuen Projekt.', grammarNote: 'Distinción clave en entrevistas.' },
  { id: 'vp-24', deckId: 'verb_prep', level: 'B1', front: 'preguntar por algo / pedir info de', frontHint: 'fragen + ?', back: 'fragen nach + Dat\nDer Kunde fragt nach dem Preis.', audioText: 'Der Kunde fragt nach dem Preis.', grammarNote: 'Wonach? → Danach.' },
  { id: 'vp-25', deckId: 'verb_prep', level: 'B1', front: 'ocuparse de algo / dar lugar a algo', frontHint: 'sorgen + ?', back: 'sorgen für + Akk\nGute Planung sorgt für weniger Stress.', audioText: 'Gute Planung sorgt für weniger Stress.', grammarNote: 'Wofür? → Dafür.' }
];

const VOCAB_B1: Flashcard[] = [
  { id: 'vb-1', deckId: 'vocab_b1', level: 'B1', front: 'el contrato de alquiler', frontHint: 'Bloque (Art+Pl+Frase)', back: 'der Mietvertrag, die Mietverträge\nIch unterschreibe den Mietvertrag morgen.', audioText: 'der Mietvertrag, die Mietverträge. Ich unterschreibe den Mietvertrag morgen.', swissNote: 'En Suiza suele ir acompañado de un depósito (Mietkaution) de hasta 3 meses.' },
  { id: 'vb-2', deckId: 'vocab_b1', level: 'B1', front: 'los gastos comunitarios', frontHint: 'Vivienda', back: 'die Nebenkosten (Plural)\nSind die Nebenkosten in der Miete enthalten?', audioText: 'die Nebenkosten. Sind die Nebenkosten in der Miete enthalten?', grammarNote: 'Siempre plural.' },
  { id: 'vb-3', deckId: 'vocab_b1', level: 'B1', front: 'el empadronamiento / ayuntamiento', frontHint: 'Trámites Suiza', back: 'die Anmeldung, die Anmeldungen / die Gemeinde, -n\nDie Anmeldung erfolgt bei der Gemeinde.', audioText: 'die Anmeldung, die Gemeinde. Die Anmeldung erfolgt bei der Gemeinde.', swissNote: 'En Suiza se llama Einwohnerkontrolle (en los 14 días tras llegar).' },
  { id: 'vb-4', deckId: 'vocab_b1', level: 'B1', front: 'el permiso de residencia', frontHint: 'Trámites Suiza', back: 'die Aufenthaltsbewilligung, -en\nIch brauche meine Aufenthaltsbewilligung für das Bankkonto.', audioText: 'die Aufenthaltsbewilligung. Ich brauche meine Aufenthaltsbewilligung für das Bankkonto.', swissNote: 'En Suiza: Ausweis B (residencia) o L (corta duración).' },
  { id: 'vb-5', deckId: 'vocab_b1', level: 'B1', front: 'el seguro médico', frontHint: 'Salud / Suiza', back: 'die Krankenkasse, die Krankenkassen\nIn der Schweiz ist die Krankenkasse Pflicht.', audioText: 'die Krankenkasse, die Krankenkassen. In der Schweiz ist die Krankenkasse Pflicht.', swissNote: 'Hay que contratarla en los 3 meses desde la llegada.' },
  { id: 'vb-6', deckId: 'vocab_b1', level: 'B1', front: 'la entrevista de trabajo', frontHint: 'Trabajo', back: 'das Vorstellungsgespräch, -e\nIch bereite mich auf das Vorstellungsgespräch vor.', audioText: 'das Vorstellungsgespräch. Ich bereite mich auf das Vorstellungsgespräch vor.' },
  { id: 'vb-7', deckId: 'vocab_b1', level: 'B1', front: 'el currículum / carta de presentación', frontHint: 'Trabajo', back: 'der Lebenslauf, die Lebensläufe / das Anschreiben, -\nIch schicke meinen Lebenslauf per E-Mail.', audioText: 'der Lebenslauf, das Anschreiben. Ich schicke meinen Lebenslauf per E-Mail.' },
  { id: 'vb-8', deckId: 'vocab_b1', level: 'B1', front: 'el sueldo bruto / neto', frontHint: 'Trabajo', back: 'das Gehalt, die Gehälter (o der Lohn, Löhne)\nWie hoch ist das monatliche Gehalt?', audioText: 'das Gehalt, der Lohn. Wie hoch ist das monatliche Gehalt?', swissNote: 'En Suiza se dice mucho "der Lohn" y suele hablarse en bruto (brutto).' },
  { id: 'vb-9', deckId: 'vocab_b1', level: 'B1', front: 'la experiencia laboral', frontHint: 'Trabajo', back: 'die Berufserfahrung, -en\nIch habe drei Jahre Berufserfahrung.', audioText: 'die Berufserfahrung. Ich habe drei Jahre Berufserfahrung.' },
  { id: 'vb-10', deckId: 'vocab_b1', level: 'B1', front: 'la bicicleta (término suizo vs alemán)', frontHint: 'Suiza vs DE', back: 'das Fahrrad, die Fahrräder (DE)\ndas Velo, die Velos (CH)', audioText: 'das Fahrrad, das Velo. Ich fahre mit dem Velo zur Arbeit.', swissNote: 'En toda la Suiza alemana se dice siempre "Velo".' },
  { id: 'vb-11', deckId: 'vocab_b1', level: 'B1', front: 'la acera (Suiza vs Alemania)', frontHint: 'Suiza vs DE', back: 'der Gehweg / Bürgersteig (DE)\ndas Trottoir, die Trottoirs (CH)', audioText: 'das Trottoir. Bitte parken Sie nicht auf dem Trottoir.', swissNote: 'Se usa en leyes y señales en Suiza.' },
  { id: 'vb-12', deckId: 'vocab_b1', level: 'B1', front: 'el recibo / justificante', frontHint: 'Compras / Trámites', back: 'die Quittung, -en / der Beleg, -e\nHaben Sie eine Quittung für mich?', audioText: 'die Quittung, der Beleg. Haben Sie eine Quittung für mich?' },
  { id: 'vb-13', deckId: 'vocab_b1', level: 'B1', front: 'la factura', frontHint: 'Finanzas', back: 'die Rechnung, -en\nIch bezahle die Rechnung innerhalb von zehn Tagen.', audioText: 'die Rechnung. Ich bezahle die Rechnung innerhalb von zehn Tagen.', swissNote: 'En Suiza se paga con código QR (QR-Rechnung).' },
  { id: 'vb-14', deckId: 'vocab_b1', level: 'B1', front: 'la cita (médico / trámite)', frontHint: 'Cotidiano', back: 'der Termin, die Termine\nIch möchte einen Termin vereinbaren.', audioText: 'der Termin. Ich möchte einen Termin vereinbaren.' },
  { id: 'vb-15', deckId: 'vocab_b1', level: 'B1', front: 'los documentos / papeles', frontHint: 'Trámites', back: 'die Unterlagen (Plural)\nBitte bringen Sie alle Unterlagen mit.', audioText: 'die Unterlagen. Bitte bringen Sie alle Unterlagen mit.' },
  { id: 'vb-16', deckId: 'vocab_b1', level: 'B1', front: 'el transporte público', frontHint: 'Movilidad', back: 'die öffentlichen Verkehrsmittel (Pl.) / der ÖV (CH)\nDer ÖV ist hier sehr pünktlich.', audioText: 'die öffentlichen Verkehrsmittel. Der ÖV ist hier sehr pünktlich.', swissNote: 'En Suiza todo el mundo usa la sigla "ÖV" (SBB/PostAuto).' },
  { id: 'vb-17', deckId: 'vocab_b1', level: 'B1', front: 'el retraso', frontHint: 'Movilidad', back: 'die Verspätung, -en\nDer Zug hat leider zehn Minuten Verspätung.', audioText: 'die Verspätung. Der Zug hat leider zehn Minuten Verspätung.' },
  { id: 'vb-18', deckId: 'vocab_b1', level: 'B1', front: 'el medio ambiente / reciclaje', frontHint: 'Tema B1', back: 'die Umwelt (sg.) / die Mülltrennung (CH: Abfalltrennung)\nUmweltschutz ist heute sehr wichtig.', audioText: 'die Umwelt, die Mülltrennung. Umweltschutz ist heute sehr wichtig.' },
  { id: 'vb-19', deckId: 'vocab_b1', level: 'B1', front: 'la ventaja / la desventaja', frontHint: 'Argumentación', back: 'der Vorteil, -e / der Nachteil, -e\nJede Lösung hat Vor- und Nachteile.', audioText: 'der Vorteil, der Nachteil. Jede Lösung hat Vor- und Nachteile.' },
  { id: 'vb-20', deckId: 'vocab_b1', level: 'B1', front: 'la solución', frontHint: 'Argumentación', back: 'die Lösung, -en\nWir müssen eine praktische Lösung finden.', audioText: 'die Lösung. Wir müssen eine praktische Lösung finden.' },
  { id: 'vb-21', deckId: 'vocab_b1', level: 'B1', front: 'la opinión', frontHint: 'Argumentación', back: 'die Meinung, -en\nMeiner Meinung nach stimmt das nicht.', audioText: 'die Meinung. Meiner Meinung nach stimmt das nicht.' },
  { id: 'vb-22', deckId: 'vocab_b1', level: 'B1', front: 'la vecindad / el vecino', frontHint: 'Vivienda', back: 'der Nachbar, -n / die Nachbarschaft\nWir haben eine ruhige Nachbarschaft.', audioText: 'der Nachbar, die Nachbarschaft. Wir haben eine ruhige Nachbarschaft.', grammarNote: 'der Nachbar sigue n-Deklination.' },
  { id: 'vb-23', deckId: 'vocab_b1', level: 'B1', front: 'la alimentación saludable', frontHint: 'Salud', back: 'die Ernährung (sg.)\nEine gesunde Ernährung ist wichtig für den Körper.', audioText: 'die Ernährung. Eine gesunde Ernährung ist wichtig für den Körper.' },
  { id: 'vb-24', deckId: 'vocab_b1', level: 'B1', front: 'el tiempo libre / afición', frontHint: 'Cotidiano', back: 'die Freizeit (sg.) / das Hobby, -s\nIn meiner Freizeit wandere ich gern.', audioText: 'die Freizeit, das Hobby. In meiner Freizeit wandere ich gern.' },
  { id: 'vb-25', deckId: 'vocab_b1', level: 'B1', front: 'el plazo / fecha límite', frontHint: 'Trámites', back: 'die Frist, -en\nDie Frist läuft am Freitag ab.', audioText: 'die Frist. Die Frist läuft am Freitag ab.', grammarNote: 'ablaufen = vencer / expirar.' }
];

export const PRELOADED_FLASHCARDS: Flashcard[] = [
  ...CONNECTORS,
  ...SCHREIBEN,
  ...SPRECHEN,
  ...TRAPS,
  ...VERB_PREP,
  ...VOCAB_B1,
  ...IRREGULAR_VERB_CARDS
];
