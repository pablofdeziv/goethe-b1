import type { SchreibenTask } from '../types';

export interface WritingPrompt extends SchreibenTask {
  level: 'A2' | 'B1';
  /** La situación, en español. */
  es: string;
  /** Una respuesta posible, para comparar después de escribir. */
  model: string;
}

type Register = SchreibenTask['register'];

const TASK_NUMBER: Record<Register, 1 | 2 | 3> = { personal: 1, opinion: 2, formal: 3 };

function writing(
  id: string,
  level: WritingPrompt['level'],
  register: Register,
  title: string,
  es: string,
  prompt: string,
  bullets: string[],
  redemittel: string[],
  model: string
): WritingPrompt {
  const targetWords = register === 'formal' || level === 'A2' ? 40 : 60;
  return {
    id: `wr-${id}`,
    number: TASK_NUMBER[register],
    maxPoints: 20,
    targetWords,
    minWordsWarning: targetWords / 2,
    level,
    register,
    title,
    es,
    prompt,
    bullets,
    redemittel,
    model
  };
}

/** Van en orden de dificultad: el plan propone la siguiente cada vez que se termina una. */
export const WRITING_PROMPTS: WritingPrompt[] = [
  writing('1', 'A2', 'personal', 'Invitar a un amigo', 'Quieres celebrar tu cumpleaños e invitas a tu amigo Jonas.',
    'Schreiben Sie eine E-Mail an Ihren Freund Jonas.',
    ['Warum schreiben Sie?', 'Wann und wo ist die Feier?', 'Was soll Jonas mitbringen?'],
    ['Lieber Jonas,', 'ich möchte dich einladen, weil …', 'Kannst du bitte … mitbringen?', 'Liebe Grüße'],
    'Lieber Jonas,\n\nam Samstag habe ich Geburtstag und ich möchte dich gern einladen. Wir feiern ab 18 Uhr bei mir zu Hause. Es gibt Pizza und Musik. Kannst du bitte einen Salat mitbringen? Sag mir bis Donnerstag, ob du kommen kannst.\n\nLiebe Grüße\nAlex'),
  writing('2', 'A2', 'formal', 'No puedes ir al curso', 'Mañana no puedes ir a clase de alemán. Escribe a tu profesora, Frau Berger.',
    'Schreiben Sie eine E-Mail an Ihre Kursleiterin, Frau Berger.',
    ['Entschuldigen Sie sich.', 'Erklären Sie, warum Sie nicht kommen können.', 'Fragen Sie nach den Hausaufgaben.'],
    ['Sehr geehrte Frau Berger,', 'leider kann ich morgen nicht kommen, weil …', 'Könnten Sie mir bitte …?', 'Mit freundlichen Grüßen'],
    'Sehr geehrte Frau Berger,\n\nleider kann ich morgen nicht zum Kurs kommen, weil ich einen Arzttermin habe. Das tut mir sehr leid. Könnten Sie mir bitte die Hausaufgaben schicken? Am Donnerstag bin ich wieder da.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('3', 'A2', 'personal', 'Contar el fin de semana', 'Tu amiga Mia te pregunta qué hiciste el fin de semana. Practica el Perfekt.',
    'Schreiben Sie eine E-Mail an Ihre Freundin Mia.',
    ['Was haben Sie am Wochenende gemacht?', 'Wie hat es Ihnen gefallen?', 'Schlagen Sie ein Treffen vor.'],
    ['Liebe Mia,', 'am Samstag bin ich … gefahren.', 'Es hat mir gut gefallen, weil …', 'Hast du Lust, … zu …?'],
    'Liebe Mia,\n\ndanke für deine Nachricht! Am Samstag bin ich mit dem Zug nach Bern gefahren und habe die Altstadt besichtigt. Es hat mir sehr gut gefallen, weil das Wetter schön war. Hast du Lust, nächste Woche mit mir essen zu gehen?\n\nLiebe Grüße\nAlex'),
  writing('4', 'A2', 'formal', 'Preguntar por un piso', 'Has visto un piso anunciado y te interesa. Escribe al propietario, Herr Frei.',
    'Schreiben Sie eine E-Mail an den Vermieter, Herrn Frei.',
    ['Warum schreiben Sie?', 'Stellen Sie sich kurz vor.', 'Fragen Sie nach einem Besichtigungstermin.'],
    ['Sehr geehrter Herr Frei,', 'ich interessiere mich für die Wohnung in …', 'Ich arbeite als … und …', 'Wann könnte ich die Wohnung besichtigen?'],
    'Sehr geehrter Herr Frei,\n\nich habe Ihre Anzeige gelesen und interessiere mich für die Wohnung in der Gartenstraße. Ich bin 30 Jahre alt, arbeite als Techniker und habe keine Haustiere. Wann könnte ich die Wohnung besichtigen? Abends habe ich immer Zeit.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('5', 'A2', 'formal', 'Cambiar una cita', 'Tienes cita en el dentista el martes, pero ese día trabajas.',
    'Schreiben Sie eine E-Mail an die Zahnarztpraxis.',
    ['Nennen Sie Ihren Termin.', 'Erklären Sie, warum Sie nicht kommen können.', 'Bitten Sie um einen neuen Termin.'],
    ['Sehr geehrte Damen und Herren,', 'ich habe am … um … einen Termin.', 'Leider muss ich an diesem Tag …', 'Hätten Sie auch … einen Termin frei?'],
    'Sehr geehrte Damen und Herren,\n\nich habe am Dienstag um 10 Uhr einen Termin bei Ihnen. Leider kann ich nicht kommen, weil ich an diesem Tag arbeiten muss. Hätten Sie auch am Freitagnachmittag einen Termin frei? Vielen Dank für Ihre Hilfe.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('6', 'A2', 'personal', 'Pedir ayuda con la mudanza', 'Te mudas el sábado y necesitas la ayuda de tu amigo Lukas.',
    'Schreiben Sie eine E-Mail an Ihren Freund Lukas.',
    ['Erzählen Sie von der neuen Wohnung.', 'Bitten Sie Lukas um Hilfe.', 'Was machen Sie nach dem Umzug?'],
    ['Lieber Lukas,', 'stell dir vor, …', 'Könntest du mir helfen, … zu …?', 'Danach können wir …'],
    'Lieber Lukas,\n\nstell dir vor, ich habe endlich eine Wohnung gefunden! Sie ist klein, aber sehr hell, und sie hat einen Balkon. Am Samstag ziehe ich um. Könntest du mir helfen, die Möbel zu tragen? Danach lade ich dich zum Essen ein.\n\nViele Grüße\nAlex'),
  writing('7', 'B1', 'personal', 'Tu nuevo trabajo', 'Has empezado en un trabajo nuevo y se lo cuentas a tu amiga Lena.',
    'Schreiben Sie eine E-Mail an Ihre Freundin Lena.',
    ['Beschreiben Sie Ihren ersten Arbeitstag.', 'Begründen Sie, was Ihnen gefällt und was schwierig ist.', 'Machen Sie einen Vorschlag für ein Treffen.'],
    ['Liebe Lena,', 'als ich im Büro ankam, …', 'Besonders gut gefällt mir, dass …', 'Schwierig ist für mich, … zu …', 'Wollen wir uns … treffen?'],
    'Liebe Lena,\n\nseit Montag arbeite ich in meiner neuen Firma! Als ich im Büro ankam, haben mich alle sehr freundlich begrüßt. Besonders gut gefällt mir, dass wir im Team arbeiten. Schwierig ist für mich, am Telefon alles zu verstehen, weil manche Kunden sehr schnell sprechen. Wollen wir uns am Freitag nach der Arbeit treffen? Dann erzähle ich dir mehr.\n\nLiebe Grüße\nAlex'),
  writing('8', 'B1', 'opinion', '¿Móvil en la escuela?', 'En un foro se discute si hay que prohibir el móvil en la escuela. Da tu opinión.',
    'In einem Online-Forum geht es um das Thema „Handyverbot in der Schule“. Schreiben Sie Ihre Meinung.',
    ['Sagen Sie Ihre Meinung.', 'Nennen Sie einen Grund und ein Beispiel.', 'Nennen Sie auch ein Argument der anderen Seite.'],
    ['Meiner Meinung nach …', 'Ein wichtiger Grund ist, dass …', 'Zum Beispiel …', 'Andererseits …', 'Deshalb finde ich, dass …'],
    'Meiner Meinung nach sollten Handys im Unterricht verboten sein. Ein wichtiger Grund ist, dass sich viele Kinder nicht konzentrieren können, wenn ständig Nachrichten kommen. Mein Neffe hat zum Beispiel bessere Noten, seit sein Handy in der Tasche bleibt. Andererseits kann ein Handy beim Lernen helfen, wenn man etwas suchen muss. Deshalb finde ich, dass man es nur mit Erlaubnis des Lehrers benutzen sollte.'),
  writing('9', 'B1', 'formal', 'Llegar tarde a una reunión', 'Tienes una reunión con tu jefe, Herr Baumann, pero no puedes llegar a la hora.',
    'Schreiben Sie eine E-Mail an Ihren Chef, Herrn Baumann.',
    ['Entschuldigen Sie sich höflich.', 'Erklären Sie den Grund.', 'Schlagen Sie eine Lösung vor.'],
    ['Sehr geehrter Herr Baumann,', 'leider kann ich nicht pünktlich zu … kommen.', 'Der Grund dafür ist, dass …', 'Wäre es möglich, … zu …?'],
    'Sehr geehrter Herr Baumann,\n\nleider kann ich morgen nicht pünktlich zu unserer Besprechung kommen. Der Grund dafür ist, dass ich um neun Uhr einen wichtigen Termin bei der Gemeinde habe. Wäre es möglich, die Besprechung auf elf Uhr zu verschieben? Ich bitte um Ihr Verständnis.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('10', 'B1', 'personal', 'Un viaje con problemas', 'Volviste de un viaje en el que algo salió mal. Escribe a tu amigo Tim.',
    'Schreiben Sie eine E-Mail an Ihren Freund Tim.',
    ['Beschreiben Sie, wo Sie waren.', 'Erklären Sie, welches Problem es gab und wie Sie es gelöst haben.', 'Geben Sie Tim einen Tipp.'],
    ['Lieber Tim,', 'letzte Woche war ich in …', 'Leider ist … passiert.', 'Zum Glück …', 'Wenn du auch einmal … fährst, solltest du …'],
    'Lieber Tim,\n\nletzte Woche war ich drei Tage in Wien. Die Stadt ist wunderschön, aber die Reise hat schlecht angefangen: Mein Koffer ist nicht angekommen! Ich musste am Flughafen ein Formular ausfüllen und neue Kleidung kaufen. Zum Glück hat man mir den Koffer am nächsten Tag ins Hotel gebracht. Wenn du auch einmal fliegst, solltest du das Wichtigste im Rucksack mitnehmen.\n\nViele Grüße\nAlex'),
  writing('11', 'B1', 'opinion', '¿Ciudad sin coches?', 'En un foro se habla de cerrar el centro a los coches. Da tu opinión.',
    'In einem Online-Forum geht es um das Thema „Innenstadt ohne Autos“. Schreiben Sie Ihre Meinung.',
    ['Sagen Sie Ihre Meinung.', 'Nennen Sie einen Vorteil und einen Nachteil.', 'Erzählen Sie, wie es in Ihrer Stadt ist.'],
    ['Ich bin der Meinung, dass …', 'Einerseits …, andererseits …', 'In meiner Stadt …', 'Ich würde mir wünschen, dass …'],
    'Ich bin der Meinung, dass es in der Innenstadt keine Autos geben sollte. Einerseits wäre die Luft besser und Kinder könnten sicherer spielen. Andererseits wäre es für ältere Menschen schwieriger, zum Arzt oder zum Einkaufen zu kommen. In meiner Stadt ist eine große Straße seit zwei Jahren gesperrt, und dort sitzen jetzt viele Leute draußen im Café. Ich würde mir wünschen, dass es mehr solche Straßen gibt.'),
  writing('12', 'B1', 'formal', 'Reclamar un producto', 'Compraste una cafetera por internet y no funciona. Escribe a la tienda.',
    'Schreiben Sie eine E-Mail an den Kundendienst des Online-Shops.',
    ['Was haben Sie wann gekauft?', 'Beschreiben Sie das Problem.', 'Sagen Sie, was Sie möchten.'],
    ['Sehr geehrte Damen und Herren,', 'am … habe ich bei Ihnen … bestellt.', 'Leider funktioniert … nicht.', 'Ich möchte Sie bitten, … zu …'],
    'Sehr geehrte Damen und Herren,\n\nam 3. März habe ich bei Ihnen eine Kaffeemaschine bestellt. Leider funktioniert sie nicht: Das Wasser wird nicht heiß. Ich möchte Sie bitten, mir eine neue Maschine zu schicken oder das Geld zurückzuzahlen. Die Rechnung finden Sie im Anhang.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('13', 'B1', 'personal', 'Aprender alemán', 'Tu amiga Sofia quiere empezar a estudiar alemán y te pide consejo.',
    'Schreiben Sie eine E-Mail an Ihre Freundin Sofia.',
    ['Erzählen Sie, wie Sie Deutsch gelernt haben.', 'Begründen Sie, was am meisten geholfen hat.', 'Schlagen Sie vor, zusammen zu lernen.'],
    ['Liebe Sofia,', 'am Anfang habe ich …', 'Am meisten hat mir geholfen, dass …', 'An deiner Stelle würde ich …', 'Was hältst du davon, wenn wir …?'],
    'Liebe Sofia,\n\nich freue mich, dass du Deutsch lernen möchtest! Am Anfang habe ich nur Grammatik geübt, aber dann konnte ich kaum sprechen. Am meisten hat mir geholfen, dass ich jeden Tag ein bisschen gelernt und laut gesprochen habe. An deiner Stelle würde ich auch einfache Podcasts hören. Was hältst du davon, wenn wir uns einmal pro Woche treffen und zusammen üben?\n\nLiebe Grüße\nAlex'),
  writing('14', 'B1', 'opinion', '¿Trabajar desde casa?', 'En un foro se habla del teletrabajo. Da tu opinión.',
    'In einem Online-Forum geht es um das Thema „Arbeiten im Homeoffice“. Schreiben Sie Ihre Meinung.',
    ['Sagen Sie Ihre Meinung.', 'Vergleichen Sie Homeoffice und Büro.', 'Schreiben Sie von Ihrer eigenen Erfahrung.'],
    ['Ich finde, dass …', 'Im Vergleich zum Büro …', 'Aus eigener Erfahrung weiß ich, dass …', 'Am besten wäre es, wenn …'],
    'Ich finde, dass Homeoffice eine gute Möglichkeit ist, aber nicht für jeden Tag. Im Vergleich zum Büro ist es zu Hause ruhiger und man spart den Weg zur Arbeit. Aus eigener Erfahrung weiß ich aber, dass man sich allein fühlen kann. Als ich drei Monate nur zu Hause gearbeitet habe, haben mir die Gespräche mit den Kollegen gefehlt. Am besten wäre es, wenn man zwei Tage zu Hause und drei Tage im Büro arbeiten könnte.'),
  writing('15', 'B1', 'formal', 'Pedir información de un curso', 'Quieres hacer un curso de alemán por la tarde y necesitas información.',
    'Schreiben Sie eine E-Mail an die Sprachschule.',
    ['Warum schreiben Sie?', 'Stellen Sie zwei Fragen zum Kurs.', 'Bitten Sie um eine schnelle Antwort.'],
    ['Sehr geehrte Damen und Herren,', 'ich interessiere mich für …', 'Könnten Sie mir bitte sagen, ob …?', 'Außerdem möchte ich wissen, wie …', 'Über eine baldige Antwort würde ich mich freuen.'],
    'Sehr geehrte Damen und Herren,\n\nich interessiere mich für Ihren B1-Kurs am Abend. Könnten Sie mir bitte sagen, ob es noch freie Plätze gibt? Außerdem möchte ich wissen, wie viel der Kurs kostet und wann er beginnt. Über eine baldige Antwort würde ich mich freuen.\n\nMit freundlichen Grüßen\nAlex Ruiz'),
  writing('16', 'B1', 'opinion', '¿Comprar por internet?', 'En un foro se compara comprar por internet y en la tienda. Da tu opinión.',
    'In einem Online-Forum geht es um das Thema „Einkaufen im Internet“. Schreiben Sie Ihre Meinung.',
    ['Sagen Sie Ihre Meinung.', 'Nennen Sie einen Vorteil und einen Nachteil.', 'Was machen Sie selbst?'],
    ['Heutzutage …', 'Der größte Vorteil ist, dass …', 'Ein Nachteil ist jedoch, dass …', 'Ich selbst …', 'Zusammenfassend kann man sagen, dass …'],
    'Heutzutage kaufen viele Menschen fast alles im Internet. Der größte Vorteil ist, dass man Preise vergleichen und auch abends bestellen kann. Ein Nachteil ist jedoch, dass kleine Geschäfte weniger Kunden haben und schließen müssen. Ich selbst bestelle nur Bücher online. Kleidung kaufe ich lieber im Geschäft, weil ich sie anprobieren möchte. Zusammenfassend kann man sagen, dass beides sinnvoll ist, wenn man bewusst einkauft.')
];
