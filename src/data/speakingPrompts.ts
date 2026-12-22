export interface SpeakingPrompt {
  question: string;
  es: string;
  starters: string[];
}

/** Un tema al día, de lo más cotidiano (A2) a dar una opinión (B1). */
export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  { question: 'Stellen Sie sich bitte vor: Wer sind Sie?', es: 'Preséntate: quién eres, de dónde, a qué te dedicas.', starters: ['Ich heiße … und komme aus …', 'Von Beruf bin ich …', 'In meiner Freizeit … ich gern …'] },
  { question: 'Wie sieht ein normaler Tag bei Ihnen aus?', es: 'Cuenta un día normal, en orden.', starters: ['Normalerweise stehe ich um … auf.', 'Danach … ich …', 'Am Abend …'] },
  { question: 'Was haben Sie am letzten Wochenende gemacht?', es: 'Cuenta tu último fin de semana en pasado (Perfekt).', starters: ['Am Samstag bin ich …', 'Dort habe ich …', 'Am besten hat mir … gefallen.'] },
  { question: 'Wie wohnen Sie?', es: 'Describe tu casa y tu barrio.', starters: ['Ich wohne in einer Wohnung mit …', 'Mein Lieblingszimmer ist …, weil …', 'In der Nähe gibt es …'] },
  { question: 'Warum lernen Sie Deutsch?', es: 'Explica tus motivos y cómo estudias.', starters: ['Ich lerne Deutsch, weil …', 'Am schwierigsten finde ich …', 'Mein Ziel ist es, … zu …'] },
  { question: 'Was essen Sie gern?', es: 'Habla de tu plato preferido y cómo se prepara.', starters: ['Mein Lieblingsessen ist …', 'Dafür braucht man …', 'Zuerst …, dann …'] },
  { question: 'Erzählen Sie von Ihrer letzten Reise.', es: 'Dónde fuiste, con quién y qué pasó.', starters: ['Letztes Jahr bin ich nach … gefahren.', 'Das Wetter war …', 'Ich möchte wieder hinfahren, weil …'] },
  { question: 'Beschreiben Sie einen Menschen, der Ihnen wichtig ist.', es: 'Describe a una persona importante para ti.', starters: ['Ein wichtiger Mensch für mich ist …', 'Wir kennen uns seit …', 'Ich schätze an ihm/ihr, dass …'] },
  { question: 'Was machen Sie, um gesund zu bleiben?', es: 'Deporte, comida, descanso.', starters: ['Ich achte darauf, dass …', 'Zweimal pro Woche …', 'Ich sollte öfter …'] },
  { question: 'Was ist Ihr Beruf und was gefällt Ihnen daran?', es: 'Explica tu trabajo o el que te gustaría.', starters: ['Ich arbeite als …', 'Zu meinen Aufgaben gehört …', 'Besonders gefällt mir, dass …'] },
  { question: 'Wie feiern Sie Ihren Geburtstag?', es: 'Cuenta cómo celebras tu cumpleaños.', starters: ['Meistens lade ich … ein.', 'Als Kind habe ich …', 'Dieses Jahr möchte ich …'] },
  { question: 'Sie sind krank und können nicht zur Arbeit. Rufen Sie Ihre Chefin an.', es: 'Simula la llamada: qué te pasa, cuánto faltarás.', starters: ['Guten Morgen, hier spricht …', 'Leider kann ich heute nicht kommen, weil …', 'Ich gehe heute noch …'] },
  { question: 'Sie suchen eine Wohnung. Rufen Sie den Vermieter an.', es: 'Preséntate y pregunta por el piso.', starters: ['Guten Tag, ich rufe wegen der Wohnung an.', 'Ist die Wohnung noch frei?', 'Wann könnte ich sie besichtigen?'] },
  { question: 'Leben Sie lieber in der Stadt oder auf dem Land?', es: 'Compara y da tu opinión.', starters: ['Ich lebe lieber …, weil …', 'Ein Vorteil ist, dass …', 'Andererseits …'] },
  { question: 'Wie wichtig ist Ihnen Ihr Handy?', es: 'Para qué lo usas y si lo usas demasiado.', starters: ['Ich benutze mein Handy, um … zu …', 'Ohne Handy könnte ich …', 'Man sollte …'] },
  { question: 'Fahren Sie lieber mit dem Auto oder mit dem Zug?', es: 'Compara los medios de transporte.', starters: ['Mit dem Zug kann man …', 'Das Auto ist praktischer, wenn …', 'Für die Umwelt ist es besser, …'] },
  { question: 'Was würden Sie machen, wenn Sie ein Jahr frei hätten?', es: 'Practica el condicional (würde, hätte, wäre).', starters: ['Wenn ich ein Jahr frei hätte, würde ich …', 'Zuerst würde ich …', 'Außerdem hätte ich Zeit, … zu …'] },
  { question: 'Welches Buch oder welchen Film können Sie empfehlen?', es: 'Cuenta de qué trata y por qué lo recomiendas.', starters: ['Ich möchte … empfehlen.', 'Es geht um …', 'Am Ende …'] },
  { question: 'Was kann jeder für die Umwelt tun?', es: 'Da ejemplos concretos y di qué haces tú.', starters: ['Jeder kann …', 'Ich versuche, weniger … zu …', 'Meiner Meinung nach sollte man …'] },
  { question: 'Ist es besser, online oder im Geschäft einzukaufen?', es: 'Una ventaja, una desventaja y tu opinión.', starters: ['Einerseits …, andererseits …', 'Wenn man online einkauft, …', 'Ich persönlich …'] },
  { question: 'Warum möchten Sie in der Schweiz leben?', es: 'Motivos, planes y qué te preocupa.', starters: ['Ich möchte in die Schweiz ziehen, weil …', 'Ich freue mich auf …', 'Schwierig wird vielleicht …'] },
  { question: 'Was ist in der Schweiz anders als in Ihrem Heimatland?', es: 'Compara costumbres, horarios o trabajo.', starters: ['Im Vergleich zu Spanien …', 'Während man in Spanien …, …', 'Mich hat überrascht, dass …'] },
  { question: 'Sollten Kinder früh eine Fremdsprache lernen?', es: 'Da tu opinión con un ejemplo personal.', starters: ['Ich bin der Meinung, dass …', 'Ich selbst habe … gelernt, als …', 'Ein Nachteil könnte sein, dass …'] },
  { question: 'Arbeiten Sie lieber zu Hause oder im Büro?', es: 'Ventajas y desventajas del teletrabajo.', starters: ['Im Homeoffice kann man …', 'Mir fehlt dann aber …', 'Am besten wäre …'] },
  { question: 'Erzählen Sie von einem Problem, das Sie gelöst haben.', es: 'Qué pasó, qué hiciste y qué aprendiste.', starters: ['Vor einiger Zeit hatte ich …', 'Deshalb habe ich …', 'Seitdem weiß ich, dass …'] },
  { question: 'Wie hat sich Ihr Leben in den letzten fünf Jahren verändert?', es: 'Compara antes y ahora.', starters: ['Früher habe ich …', 'Heute …', 'Die größte Veränderung war, dass …'] },
  { question: 'Laden Sie einen Freund zu einem Ausflug ein.', es: 'Propón día, lugar y plan.', starters: ['Hast du Lust, … zu …?', 'Wir könnten …', 'Was hältst du davon, wenn …?'] },
  { question: 'Ein Gerät, das Sie gekauft haben, funktioniert nicht. Beschweren Sie sich im Geschäft.', es: 'Explica el problema y qué quieres.', starters: ['Ich habe letzte Woche … gekauft.', 'Leider funktioniert … nicht.', 'Ich hätte gern …'] },
  { question: 'Was bedeutet Freundschaft für Sie?', es: 'Explícalo con un ejemplo.', starters: ['Für mich bedeutet Freundschaft, dass …', 'Mein bester Freund / meine beste Freundin …', 'Wichtig ist, dass man …'] },
  { question: 'Was sind Ihre Pläne für das nächste Jahr?', es: 'Habla de planes y deseos.', starters: ['Nächstes Jahr werde ich …', 'Ich habe vor, … zu …', 'Ich hoffe, dass …'] }
];
