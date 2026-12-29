import type { GuideVariant } from './types';

/** Una plantilla por cada tipo de encargo de Schreiben. Los ejemplos no repiten temas de los Modelltests. */
export const PERSONAL_EMAIL: GuideVariant[] = [
  {
    id: 'pasado',
    label: 'Contar algo que pasó',
    freq: { tag: 'Muy común', why: 'Sale en 28 de los 84 enunciados revisados. Es el tipo de dos de los tres modelos oficiales.' },
    clue: 'Has estado en una fiesta, un viaje o un concierto, o te ha pasado algo, y tu amigo no estaba.',
    asks: { de: 'Beschreiben Sie: Wie war …?', es: 'Describa: ¿cómo fue …?' },
    tip: 'Cuenta lo que hiciste con «haben» o «sein» y el participio al final: «haben wir getanzt» (bailamos). Si fue algo malo, como un accidente, cambia «sehr schön» por «nicht so schön» (no tan bonito).',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada', de: 'wie geht es dir? Schade, dass du am ___ nicht dabei warst! Ich möchte dir kurz davon erzählen.', es: '¿cómo estás? ¡Qué pena que no estuvieras el ___! Quiero contártelo un poco.' },
      { role: 'Punto 1: cómo fue', de: '___ war sehr schön. Zuerst haben wir ___, und danach haben wir ___. Es waren viele Leute da.', es: '___ estuvo muy bien. Primero ___, y después ___. Había mucha gente.' },
      { role: 'Punto 2: qué te gustó y por qué', de: 'Am besten hat mir ___ gefallen, weil ___. Nur ___ war nicht so gut.', es: 'Lo que más me gustó fue ___, porque ___. Solo ___ no estuvo tan bien.' },
      { role: 'Punto 3: proponer quedar', de: 'Hast du am ___ Zeit? Wir könnten zusammen ___. Dann zeige ich dir auch die Fotos.', es: '¿Tienes tiempo el ___? Podríamos ___ juntos. Así te enseño también las fotos.' },
      { role: 'Cierre', de: 'Ich freue mich auf deine Antwort.', es: 'Espero tu respuesta.' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Sie waren am Samstag auf einem Konzert. Ihr Freund Tom konnte nicht mitkommen, weil er arbeiten musste. Schreiben Sie ihm eine E-Mail. Beschreiben Sie: Wie war das Konzert? Begründen Sie: Was hat Ihnen am besten gefallen und warum? Machen Sie einen Vorschlag für ein Treffen.', es: 'El sábado estuvo usted en un concierto. Su amigo Tom no pudo ir porque tenía que trabajar. Escríbale un correo. Describa: ¿cómo fue el concierto? Dé razones: ¿qué fue lo que más le gustó y por qué? Proponga un encuentro.' },
      lines: [
        { de: 'Lieber Tom,', es: 'Querido Tom:' },
        { de: 'wie geht es dir? Schade, dass du am Samstag nicht dabei warst! Ich möchte dir kurz davon erzählen.', es: '¿cómo estás? ¡Qué pena que no estuvieras el sábado! Quiero contártelo un poco.' },
        { de: 'Das Konzert war sehr schön. Zuerst haben wir zwei Stunden getanzt, und danach haben wir noch etwas getrunken. Es waren viele Leute da.', es: 'El concierto estuvo muy bien. Primero bailamos dos horas, y después tomamos algo. Había mucha gente.' },
        { de: 'Am besten hat mir das letzte Lied gefallen, weil wir alle zusammen gesungen haben. Nur das Wetter war nicht so gut.', es: 'Lo que más me gustó fue la última canción, porque cantamos todos juntos. Solo el tiempo no estuvo tan bien.' },
        { de: 'Hast du am Sonntag Zeit? Wir könnten zusammen bei mir kochen. Dann zeige ich dir auch die Fotos.', es: '¿Tienes tiempo el domingo? Podríamos cocinar juntos en mi casa. Así te enseño también las fotos.' },
        { de: 'Ich freue mich auf deine Antwort.', es: 'Espero tu respuesta.' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  },
  {
    id: 'novedad',
    label: 'Contar una novedad tuya',
    freq: { tag: 'Muy común', why: 'Sale en 41 de los 84 enunciados revisados. Es el tipo que más se repite. También sale en un modelo oficial.' },
    clue: 'Tienes algo nuevo: un trabajo, un curso, un piso, una compra. Describes cómo es y por qué lo elegiste.',
    asks: { de: 'Sie haben eine neue Arbeit gefunden. … Begründen Sie, warum …', es: 'Ha encontrado un trabajo nuevo. … Explique por qué …' },
    tip: 'Aquí describes algo que sigue siendo así, por eso va en presente: «ist» (es), «hat» (tiene). El pasado solo sale para decir cuándo empezó.',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada', de: 'wie geht es dir? Bei mir gibt es etwas Neues: Vor ___ habe ich ___!', es: '¿cómo estás? Tengo novedades: ¡hace ___ que ___!' },
      { role: 'Punto 1: cómo es', de: '___ ist ___. Besonders gut finde ich, dass ___.', es: '___ es (o está) ___. Me parece especialmente bien que ___.' },
      { role: 'Punto 2: por qué lo elegiste', de: 'Ich habe mich dafür entschieden, weil ___. Außerdem ist ___.', es: 'Me decidí por ello porque ___. Además, ___.' },
      { role: 'Punto 3: proponer o invitar', de: 'Hast du Lust, mich am ___ zu besuchen? Danach könnten wir ___.', es: '¿Te apetece visitarme el ___? Después podríamos ___.' },
      { role: 'Cierre', de: 'Schreib mir bald!', es: '¡Escríbeme pronto!' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Sie haben eine neue Arbeit in einem Fahrradgeschäft. Schreiben Sie Ihrer Freundin Nele. Beschreiben Sie die Arbeit. Begründen Sie, warum Sie diese Arbeit gewählt haben. Machen Sie einen Vorschlag für ein Treffen.', es: 'Tiene usted un trabajo nuevo en una tienda de bicicletas. Escriba a su amiga Nele. Describa el trabajo. Explique por qué ha elegido ese trabajo. Proponga un encuentro.' },
      lines: [
        { de: 'Liebe Nele,', es: 'Querida Nele:' },
        { de: 'wie geht es dir? Bei mir gibt es etwas Neues: Vor zwei Wochen habe ich eine neue Arbeit angefangen!', es: '¿cómo estás? Tengo novedades: ¡hace dos semanas que empecé un trabajo nuevo!' },
        { de: 'Das Geschäft ist klein und liegt im Zentrum. Ich repariere Fahrräder und spreche mit den Kunden. Besonders gut finde ich, dass meine Kollegen so nett sind.', es: 'La tienda es pequeña y está en el centro. Reparo bicicletas y hablo con los clientes. Me parece especialmente bien que mis compañeros sean tan simpáticos.' },
        { de: 'Ich habe mich dafür entschieden, weil ich gern mit den Händen arbeite. Außerdem ist der Weg sehr kurz.', es: 'Me decidí por ello porque me gusta trabajar con las manos. Además, el camino es muy corto.' },
        { de: 'Hast du Lust, mich am Freitag zu besuchen? Danach könnten wir einen Kaffee trinken.', es: '¿Te apetece visitarme el viernes? Después podríamos tomar un café.' },
        { de: 'Schreib mir bald!', es: '¡Escríbeme pronto!' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  },
  {
    id: 'ayuda',
    label: 'Pedir ayuda o consejo',
    freq: { tag: 'A veces', why: 'Sale en 7 de los 84 enunciados revisados.' },
    clue: 'Tienes un problema o un plan que no puedes hacer solo. Explicas qué pasa, por qué necesitas ayuda y qué quieres que haga.',
    asks: { de: 'Bitten Sie Ihren Freund um Hilfe. / Bitten Sie um einen Rat.', es: 'Pida ayuda a su amigo. / Pida un consejo.' },
    tip: 'Pedir ayuda: «Könntest du …?» (¿podrías …?), con el otro verbo al final. Pedir consejo: «Was würdest du an meiner Stelle machen?» (¿qué harías tú en mi lugar?).',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada', de: 'wie geht es dir? Ich schreibe dir, weil ich deine Hilfe brauche.', es: '¿cómo estás? Te escribo porque necesito tu ayuda.' },
      { role: 'Punto 1: el problema', de: 'Ich möchte ___, aber ich habe ein Problem: ___.', es: 'Quiero ___, pero tengo un problema: ___.' },
      { role: 'Punto 2: por qué necesitas ayuda', de: 'Allein schaffe ich das nicht, weil ___. Es ist wichtig für mich, denn ___.', es: 'Solo no puedo, porque ___. Es importante para mí, porque ___.' },
      { role: 'Punto 3: qué le pides', de: 'Könntest du am ___ kommen und mir helfen? Vielleicht kannst du ___ mitbringen.', es: '¿Podrías venir el ___ y ayudarme? Quizás puedas traer ___.' },
      { role: 'Cierre', de: 'Danach lade ich dich zum Essen ein. Vielen Dank!', es: 'Después te invito a comer. ¡Muchas gracias!' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Sie möchten am Wochenende Ihr Wohnzimmer streichen. Schreiben Sie Ihrem Freund Emil. Beschreiben Sie Ihr Problem. Begründen Sie, warum Sie Hilfe brauchen. Machen Sie einen Vorschlag, wie er Ihnen helfen kann.', es: 'El fin de semana quiere usted pintar su salón. Escriba a su amigo Emil. Describa su problema. Explique por qué necesita ayuda. Proponga cómo puede ayudarle.' },
      lines: [
        { de: 'Lieber Emil,', es: 'Querido Emil:' },
        { de: 'wie geht es dir? Ich schreibe dir, weil ich deine Hilfe brauche.', es: '¿cómo estás? Te escribo porque necesito tu ayuda.' },
        { de: 'Ich möchte am Wochenende mein Wohnzimmer streichen, aber ich habe ein Problem: Der Schrank und das Sofa sind sehr schwer.', es: 'El fin de semana quiero pintar mi salón, pero tengo un problema: el armario y el sofá pesan mucho.' },
        { de: 'Allein schaffe ich das nicht, weil ich Probleme mit dem Rücken habe. Es ist wichtig für mich, denn am Montag kommen meine Eltern.', es: 'Solo no puedo, porque tengo problemas de espalda. Es importante para mí, porque el lunes vienen mis padres.' },
        { de: 'Könntest du am Samstag um zehn Uhr kommen und mir helfen? Vielleicht kannst du alte Kleidung mitbringen.', es: '¿Podrías venir el sábado a las diez y ayudarme? Quizás puedas traer ropa vieja.' },
        { de: 'Danach lade ich dich zum Essen ein. Vielen Dank!', es: 'Después te invito a comer. ¡Muchas gracias!' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  },
  {
    id: 'invitado',
    label: 'Contestar a una invitación',
    freq: { tag: 'A veces', why: 'Sale en 4 de los 84 enunciados revisados.' },
    clue: 'Un amigo te ha invitado. Das las gracias, dices si vas o no, explicas el motivo y propones otra cosa.',
    asks: { de: '… hat Sie eingeladen. Sie können nicht kommen.', es: '… le ha invitado. Usted no puede ir.' },
    tip: 'Si puedes ir, cambia los puntos 1 y 2 por: «Natürlich komme ich gern, weil …» (claro que voy con gusto, porque …) y «Soll ich etwas mitbringen?» (¿llevo algo?).',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada: dar las gracias', de: 'vielen Dank für deine Einladung! Ich habe mich sehr gefreut.', es: '¡muchas gracias por tu invitación! Me ha hecho mucha ilusión.' },
      { role: 'Punto 1: decir que no', de: 'Leider kann ich am ___ nicht zu ___ kommen. Das tut mir wirklich leid.', es: 'Por desgracia, el ___ no puedo ir a ___. Lo siento de verdad.' },
      { role: 'Punto 2: por qué', de: 'An diesem Tag muss ich ___, weil ___. Das kann ich leider nicht verschieben.', es: 'Ese día tengo que ___, porque ___. Por desgracia no puedo aplazarlo.' },
      { role: 'Punto 3: otra propuesta', de: 'Ich möchte dich aber bald sehen. Hast du am ___ Zeit? Wir könnten ___, und ich bringe ___ mit.', es: 'Pero quiero verte pronto. ¿Tienes tiempo el ___? Podríamos ___, y yo llevo ___.' },
      { role: 'Cierre', de: 'Ich wünsche dir viel Spaß! Schreib mir, wie es war.', es: '¡Que te lo pases muy bien! Escríbeme cómo fue.' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Ihre Freundin Marie hat Sie zu ihrem Grillfest eingeladen, aber Sie können nicht kommen. Schreiben Sie ihr eine E-Mail. Bedanken Sie sich für die Einladung. Erklären Sie, warum Sie nicht kommen können. Machen Sie einen Vorschlag für ein anderes Treffen.', es: 'Su amiga Marie le ha invitado a su barbacoa, pero no puede ir. Escríbale un correo. Dé las gracias por la invitación. Explique por qué no puede ir. Proponga otro encuentro.' },
      lines: [
        { de: 'Liebe Marie,', es: 'Querida Marie:' },
        { de: 'vielen Dank für deine Einladung! Ich habe mich sehr gefreut.', es: '¡muchas gracias por tu invitación! Me ha hecho mucha ilusión.' },
        { de: 'Leider kann ich am Samstag nicht zu deinem Grillfest kommen. Das tut mir wirklich leid.', es: 'Por desgracia, el sábado no puedo ir a tu barbacoa. Lo siento de verdad.' },
        { de: 'An diesem Tag muss ich nach Hamburg fahren, weil meine Schwester heiratet. Das kann ich leider nicht verschieben.', es: 'Ese día tengo que viajar a Hamburgo, porque se casa mi hermana. Por desgracia no puedo aplazarlo.' },
        { de: 'Ich möchte dich aber bald sehen. Hast du am Wochenende danach Zeit? Wir könnten bei mir auf dem Balkon grillen, und ich mache einen Salat.', es: 'Pero quiero verte pronto. ¿Tienes tiempo el fin de semana siguiente? Podríamos hacer una barbacoa en mi balcón, y yo preparo una ensalada.' },
        { de: 'Ich wünsche dir viel Spaß! Schreib mir, wie es war.', es: '¡Que te lo pases muy bien! Escríbeme cómo fue.' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  },
  {
    id: 'invitar',
    label: 'Invitar o proponer un plan',
    freq: { tag: 'Rara', why: 'Sale en 3 de los 84 enunciados revisados.' },
    clue: 'Organizas tú algo. Dices qué, cuándo y dónde, por qué lo haces y qué tiene que traer o contestar la otra persona.',
    asks: { de: 'Laden Sie Ihre Freundin ein. / Schlagen Sie vor, …', es: 'Invite a su amiga. / Proponga …' },
    tip: 'Con «möchte» (quiero, me gustaría) y «könntest» (podrías), el otro verbo va al final: «Könntest du Obst mitbringen?».',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada', de: 'wie geht es dir? Ich habe eine Idee und möchte dich gern einladen.', es: '¿cómo estás? Tengo una idea y me gustaría invitarte.' },
      { role: 'Punto 1: el plan', de: 'Am ___ möchte ich ___. Wir treffen uns um ___ Uhr ___. Danach können wir ___.', es: 'El ___ quiero ___. Quedamos a las ___ en ___. Después podemos ___.' },
      { role: 'Punto 2: por qué', de: 'Ich mache das, weil ___. Es kommen auch ___.', es: 'Lo hago porque ___. También vienen ___.' },
      { role: 'Punto 3: qué le pides', de: 'Könntest du ___ mitbringen? Ich kümmere mich um ___.', es: '¿Podrías traer ___? Yo me encargo de ___.' },
      { role: 'Cierre', de: 'Sag mir bitte bis ___, ob du kommen kannst. Ich freue mich schon!', es: 'Dime antes del ___, por favor, si puedes venir. ¡Ya tengo ganas!' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Sie möchten am Sonntag ein Picknick machen. Schreiben Sie Ihrer Freundin Klara und laden Sie sie ein. Beschreiben Sie, was Sie planen. Begründen Sie, warum Sie das Picknick machen. Bitten Sie sie, etwas mitzubringen.', es: 'El domingo quiere usted hacer un pícnic. Escriba a su amiga Klara e invítela. Describa lo que planea. Explique por qué hace el pícnic. Pídale que lleve algo.' },
      lines: [
        { de: 'Liebe Klara,', es: 'Querida Klara:' },
        { de: 'wie geht es dir? Ich habe eine Idee und möchte dich gern einladen.', es: '¿cómo estás? Tengo una idea y me gustaría invitarte.' },
        { de: 'Am Sonntag möchte ich im Stadtpark ein Picknick machen. Wir treffen uns um zwölf Uhr am Eingang. Danach können wir Volleyball spielen.', es: 'El domingo quiero hacer un pícnic en el parque. Quedamos a las doce en la entrada. Después podemos jugar al voleibol.' },
        { de: 'Ich mache das, weil wir uns so lange nicht gesehen haben. Es kommen auch Ben und seine Freundin.', es: 'Lo hago porque hace mucho que no nos vemos. También vienen Ben y su novia.' },
        { de: 'Könntest du Obst und etwas zu trinken mitbringen? Ich kümmere mich um das Brot und den Käse.', es: '¿Podrías traer fruta y algo de beber? Yo me encargo del pan y el queso.' },
        { de: 'Sag mir bitte bis Freitag, ob du kommen kannst. Ich freue mich schon!', es: 'Dime antes del viernes, por favor, si puedes venir. ¡Ya tengo ganas!' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  },
  {
    id: 'consejo',
    label: 'Dar consejos o recomendar',
    freq: { tag: 'Rara', why: 'Sale en 1 de los 84 enunciados revisados.' },
    clue: 'Tu amigo tiene un problema o te pide una recomendación. Le das ideas, dices por qué funcionan y propones algo.',
    asks: { de: 'Geben Sie Tipps. / Empfehlen Sie …', es: 'Dé consejos. / Recomiende …' },
    tip: 'Para aconsejar sirven dos frases: «An deiner Stelle würde ich …» (yo en tu lugar …) y «Du könntest …» (podrías …). En las dos, el otro verbo va al final.',
    lines: [
      { role: 'Saludo', de: 'Liebe ___, (chica) / Lieber ___, (chico)', es: 'Querida ___: / Querido ___:' },
      { role: 'Entrada', de: 'vielen Dank für deine Nachricht! Es tut mir leid, dass ___.', es: '¡muchas gracias por tu mensaje! Siento que ___.' },
      { role: 'Punto 1: los consejos', de: 'Ich habe zwei Tipps für dich: An deiner Stelle würde ich ___. Außerdem könntest du ___.', es: 'Tengo dos consejos para ti: yo en tu lugar ___. Además, podrías ___.' },
      { role: 'Punto 2: por qué ayudan', de: 'Das hilft bestimmt, weil ___. Ich habe es selbst probiert, und jetzt ___.', es: 'Seguro que ayuda, porque ___. Yo mismo lo he probado y ahora ___.' },
      { role: 'Punto 3: proponer', de: 'Wir könnten auch zusammen ___. Hast du am ___ Zeit?', es: 'También podríamos ___ juntos. ¿Tienes tiempo el ___?' },
      { role: 'Cierre', de: 'Schreib mir bald, wie es dir geht!', es: '¡Escríbeme pronto cómo estás!' },
      { role: 'Despedida', de: 'Liebe Grüße\n___', es: 'Un abrazo\n___ (tu nombre)' }
    ],
    example: {
      task: { de: 'Ihr Freund Malte schläft schlecht und ist immer müde. Schreiben Sie ihm eine E-Mail. Geben Sie ihm Tipps. Begründen Sie, warum diese Tipps helfen. Machen Sie einen Vorschlag für ein Treffen.', es: 'Su amigo Malte duerme mal y siempre está cansado. Escríbale un correo. Dele consejos. Explique por qué ayudan esos consejos. Proponga un encuentro.' },
      lines: [
        { de: 'Lieber Malte,', es: 'Querido Malte:' },
        { de: 'vielen Dank für deine Nachricht! Es tut mir leid, dass du so schlecht schläfst.', es: '¡muchas gracias por tu mensaje! Siento que duermas tan mal.' },
        { de: 'Ich habe zwei Tipps für dich: An deiner Stelle würde ich abends keinen Kaffee mehr trinken. Außerdem könntest du das Handy früher ausmachen.', es: 'Tengo dos consejos para ti: yo en tu lugar no tomaría más café por la noche. Además, podrías apagar antes el móvil.' },
        { de: 'Das hilft bestimmt, weil man dann ruhiger wird. Ich habe es selbst probiert, und jetzt schlafe ich viel besser.', es: 'Seguro que ayuda, porque así uno se relaja. Yo mismo lo he probado y ahora duermo mucho mejor.' },
        { de: 'Wir könnten auch zusammen spazieren gehen. Hast du am Mittwoch nach der Arbeit Zeit?', es: 'También podríamos dar un paseo juntos. ¿Tienes tiempo el miércoles después del trabajo?' },
        { de: 'Schreib mir bald, wie es dir geht!', es: '¡Escríbeme pronto cómo estás!' },
        { de: 'Liebe Grüße\nAlex', es: 'Un abrazo\nAlex' }
      ]
    }
  }
];

export const FORUM_OPINION: GuideVariant[] = [
  {
    id: 'contra',
    label: 'No estás de acuerdo',
    freq: { tag: 'Empieza por esta', why: 'El encargo de esta tarea es siempre el mismo: dar tu opinión. Con esta plantilla y la de estar de acuerdo puedes responder a casi cualquier comentario.' },
    clue: 'El comentario exagera: «nadie», «siempre», «todo». Es fácil llevarle la contraria con un ejemplo.',
    asks: { de: 'niemand / immer / alles', es: 'nadie / siempre / todo' },
    tip: 'Los huecos después de «dass» (que) llevan el verbo al final: «dass Bargeld wichtig ist» (que el dinero en efectivo es importante).',
    lines: [
      { role: 'Reaccionar', de: 'Ich habe den Kommentar von ___ gelesen, aber ich bin anderer Meinung.', es: 'He leído el comentario de ___, pero yo opino otra cosa.' },
      { role: 'Tu opinión', de: 'Ich finde, dass ___.', es: 'Me parece que ___.' },
      { role: 'Razones', de: 'Ein wichtiger Grund ist, dass ___. Außerdem ist es ein Problem, wenn ___.', es: 'Una razón importante es que ___. Además, es un problema cuando ___.' },
      { role: 'Ejemplo tuyo', de: 'Ich habe das selbst erlebt: ___.', es: 'Lo he vivido yo mismo: ___.' },
      { role: 'La otra cara', de: 'Natürlich stimmt es, dass ___. Trotzdem ist ___ wichtig.', es: 'Claro que es verdad que ___. Aun así, ___ es importante.' },
      { role: 'Conclusión', de: 'Deshalb denke ich, dass ___.', es: 'Por eso pienso que ___.' }
    ],
    example: {
      task: { de: 'Im Forum einer Online-Zeitung lesen Sie diesen Kommentar von Leon: „Bargeld braucht heute niemand mehr. Man kann doch überall mit der Karte oder dem Handy bezahlen!“ Schreiben Sie nun Ihre Meinung.', es: 'En el foro de un periódico digital lee usted este comentario de Leon: «Hoy ya nadie necesita dinero en efectivo. ¡Si se puede pagar en todas partes con la tarjeta o el móvil!». Escriba ahora su opinión.' },
      lines: [
        { de: 'Ich habe den Kommentar von Leon gelesen, aber ich bin anderer Meinung.', es: 'He leído el comentario de Leon, pero yo opino otra cosa.' },
        { de: 'Ich finde, dass wir Bargeld weiter brauchen.', es: 'Me parece que seguimos necesitando el dinero en efectivo.' },
        { de: 'Ein wichtiger Grund ist, dass viele ältere Menschen kein Smartphone haben. Außerdem ist es ein Problem, wenn die Karte nicht funktioniert.', es: 'Una razón importante es que muchas personas mayores no tienen móvil con internet. Además, es un problema cuando la tarjeta no funciona.' },
        { de: 'Ich habe das selbst erlebt: Im Urlaub war meine Karte kaputt, und ich konnte das Hotel nur bar bezahlen.', es: 'Lo he vivido yo mismo: en vacaciones se me estropeó la tarjeta y solo pude pagar el hotel en efectivo.' },
        { de: 'Natürlich stimmt es, dass die Karte praktisch ist. Trotzdem ist Bargeld für viele Leute wichtig.', es: 'Claro que es verdad que la tarjeta es práctica. Aun así, el dinero en efectivo es importante para mucha gente.' },
        { de: 'Deshalb denke ich, dass jeder selbst entscheiden sollte, wie er bezahlt.', es: 'Por eso pienso que cada uno debería decidir cómo paga.' }
      ]
    }
  },
  {
    id: 'favor',
    label: 'Estás de acuerdo',
    freq: { tag: 'Empieza por esta', why: 'El encargo de esta tarea es siempre el mismo: dar tu opinión. Con esta plantilla y la de no estar de acuerdo puedes responder a casi cualquier comentario.' },
    clue: 'El comentario dice algo con lo que casi todo el mundo está conforme. Das dos razones tuyas, sin copiar las suyas.',
    asks: { de: 'Das ist wichtig für … / Alle sollten …', es: 'Eso es importante para … / Todos deberían …' },
    tip: 'No repitas el comentario con otras palabras: aporta una razón nueva y un ejemplo de tu vida.',
    lines: [
      { role: 'Reaccionar', de: 'Ich habe den Kommentar von ___ gelesen und bin der gleichen Meinung.', es: 'He leído el comentario de ___ y opino lo mismo.' },
      { role: 'Tu opinión', de: 'Ich finde auch, dass ___.', es: 'A mí también me parece que ___.' },
      { role: 'Dos razones', de: 'Der erste Grund ist, dass ___. Der zweite Grund ist, dass ___.', es: 'La primera razón es que ___. La segunda razón es que ___.' },
      { role: 'Ejemplo tuyo', de: 'Ich selbst ___. Deshalb weiß ich, dass ___.', es: 'Yo mismo ___. Por eso sé que ___.' },
      { role: 'La otra cara', de: 'Manche Leute sagen, dass ___. Das verstehe ich, aber ___.', es: 'Hay gente que dice que ___. Lo entiendo, pero ___.' },
      { role: 'Conclusión', de: 'Zusammenfassend kann ich sagen, dass ___.', es: 'En resumen, puedo decir que ___.' }
    ],
    example: {
      task: { de: 'Im Online-Gästebuch einer Fernsehsendung lesen Sie diesen Kommentar von Eva: „Alle Kinder sollten in der Schule kochen lernen. Das braucht man das ganze Leben!“ Schreiben Sie nun Ihre Meinung.', es: 'En el libro de visitas digital de un programa de televisión lee usted este comentario de Eva: «Todos los niños deberían aprender a cocinar en el colegio. ¡Eso hace falta toda la vida!». Escriba ahora su opinión.' },
      lines: [
        { de: 'Ich habe den Kommentar von Eva gelesen und bin der gleichen Meinung.', es: 'He leído el comentario de Eva y opino lo mismo.' },
        { de: 'Ich finde auch, dass Kochen in der Schule wichtig ist.', es: 'A mí también me parece que cocinar en el colegio es importante.' },
        { de: 'Der erste Grund ist, dass viele Eltern wenig Zeit haben. Der zweite Grund ist, dass Kinder so gesünder essen.', es: 'La primera razón es que muchos padres tienen poco tiempo. La segunda razón es que así los niños comen más sano.' },
        { de: 'Ich selbst habe erst mit zwanzig Jahren kochen gelernt. Deshalb weiß ich, dass der Anfang schwer ist.', es: 'Yo mismo no aprendí a cocinar hasta los veinte años. Por eso sé que el principio es difícil.' },
        { de: 'Manche Leute sagen, dass die Schule dafür keine Zeit hat. Das verstehe ich, aber eine Stunde pro Woche ist genug.', es: 'Hay gente que dice que el colegio no tiene tiempo para eso. Lo entiendo, pero una hora a la semana es suficiente.' },
        { de: 'Zusammenfassend kann ich sagen, dass ich die Idee von Eva sehr gut finde.', es: 'En resumen, puedo decir que la idea de Eva me parece muy buena.' }
      ]
    }
  },
  {
    id: 'comparar',
    label: 'Comparar dos opciones',
    clue: 'El tema enfrenta dos cosas: ciudad o campo, libro o pantalla, solo o en grupo. Hablas de las dos y eliges una.',
    asks: { de: '… oder …? / … ist besser als …', es: '¿… o …? / … es mejor que …' },
    tip: 'Di siempre cuál prefieres tú. Quedarte solo en ventajas y desventajas deja el texto sin opinión.',
    lines: [
      { role: 'Reaccionar', de: 'Das Thema „___“ finde ich interessant, denn beides hat Vor- und Nachteile.', es: 'El tema «___» me parece interesante, porque las dos cosas tienen ventajas y desventajas.' },
      { role: 'Primera opción', de: 'Ein Vorteil von ___ ist, dass ___. Ein Nachteil ist aber, dass ___.', es: 'Una ventaja de ___ es que ___. Pero una desventaja es que ___.' },
      { role: 'Segunda opción', de: 'In ___ ist es anders: Dort kann man ___. / Mit ___ ist es anders: Damit kann man ___.', es: 'En ___ es distinto: allí se puede ___. / Con ___ es distinto: con eso se puede ___.' },
      { role: 'Ejemplo tuyo', de: 'Ich selbst ___, weil ___.', es: 'Yo mismo ___, porque ___.' },
      { role: 'Elegir', de: 'Für mich ist ___ besser, weil ___.', es: 'Para mí es mejor ___, porque ___.' },
      { role: 'Conclusión', de: 'Deshalb bin ich nicht ganz der Meinung von ___. Aber jeder muss selbst entscheiden, was besser passt.', es: 'Por eso no estoy del todo de acuerdo con ___. Pero cada uno tiene que decidir qué le va mejor.' }
    ],
    example: {
      task: { de: 'Im Forum einer Zeitschrift lesen Sie diesen Kommentar von Paul: „Auf dem Land ist das Leben viel besser als in der Stadt. In der Stadt gibt es nur Lärm und Stress!“ Schreiben Sie nun Ihre Meinung.', es: 'En el foro de una revista lee usted este comentario de Paul: «En el campo se vive mucho mejor que en la ciudad. ¡En la ciudad solo hay ruido y estrés!». Escriba ahora su opinión.' },
      lines: [
        { de: 'Das Thema „Stadt oder Land“ finde ich interessant, denn beides hat Vor- und Nachteile.', es: 'El tema «ciudad o campo» me parece interesante, porque las dos cosas tienen ventajas y desventajas.' },
        { de: 'Ein Vorteil vom Leben auf dem Land ist, dass es dort ruhig ist. Ein Nachteil ist aber, dass man fast immer ein Auto braucht.', es: 'Una ventaja de vivir en el campo es que allí hay tranquilidad. Pero una desventaja es que casi siempre hace falta coche.' },
        { de: 'In der Stadt ist es anders: Dort kann man viele Wege zu Fuß machen.', es: 'En la ciudad es distinto: allí se pueden hacer muchos trayectos a pie.' },
        { de: 'Ich selbst wohne in der Stadt, weil meine Arbeit und meine Freunde hier sind.', es: 'Yo mismo vivo en la ciudad, porque mi trabajo y mis amigos están aquí.' },
        { de: 'Für mich ist die Stadt besser, weil ich gern ins Kino und ins Theater gehe.', es: 'Para mí es mejor la ciudad, porque me gusta ir al cine y al teatro.' },
        { de: 'Deshalb bin ich nicht ganz der Meinung von Paul. Aber jeder muss selbst entscheiden, was besser passt.', es: 'Por eso no estoy del todo de acuerdo con Paul. Pero cada uno tiene que decidir qué le va mejor.' }
      ]
    }
  },
  {
    id: 'prohibir',
    label: 'Prohibir u obligar',
    clue: 'Alguien pide una norma: prohibir algo u obligar a todos. Dices si estás a favor y propones una solución.',
    asks: { de: 'Man sollte … verbieten. / … muss Pflicht sein.', es: 'Se debería prohibir … / … tiene que ser obligatorio.' },
    tip: 'Elige una sola: «dafür» (a favor) o «dagegen» (en contra). La frase «Statt eines Verbots …» solo encaja si estás en contra. Si estás a favor, pon: «Mit einem Verbot wäre es sicherer» (con una prohibición sería más seguro).',
    lines: [
      { role: 'Reaccionar', de: '___ schreibt, dass man ___ verbieten sollte. Ich bin dafür. / Ich bin dagegen.', es: '___ escribe que se debería prohibir ___. Estoy a favor. / Estoy en contra.' },
      { role: 'Lo que es verdad', de: 'Auf der einen Seite stimmt es, dass ___.', es: 'Por un lado es verdad que ___.' },
      { role: 'Tu razón', de: 'Auf der anderen Seite darf man nicht vergessen, dass ___.', es: 'Por otro lado, no hay que olvidar que ___.' },
      { role: 'Ejemplo tuyo', de: 'In meinem Heimatland ist es so, dass ___.', es: 'En mi país ocurre que ___.' },
      { role: 'Otra solución', de: 'Statt eines Verbots könnte man ___. Das wäre besser, weil ___.', es: 'En lugar de prohibirlo se podría ___. Sería mejor, porque ___.' },
      { role: 'Conclusión', de: 'Deshalb finde ich ein Verbot richtig. / Deshalb finde ich ein Verbot falsch.', es: 'Por eso una prohibición me parece bien. / Por eso una prohibición me parece mal.' }
    ],
    example: {
      task: { de: 'Im Online-Gästebuch einer Radiosendung lesen Sie diesen Kommentar von Nora: „Feuerwerk an Silvester sollte man verbieten. Es ist laut und gefährlich!“ Schreiben Sie nun Ihre Meinung.', es: 'En el libro de visitas digital de un programa de radio lee usted este comentario de Nora: «Se deberían prohibir los fuegos artificiales en Nochevieja. ¡Son ruidosos y peligrosos!». Escriba ahora su opinión.' },
      lines: [
        { de: 'Nora schreibt, dass man Feuerwerk verbieten sollte. Ich bin dagegen.', es: 'Nora escribe que se deberían prohibir los fuegos artificiales. Estoy en contra.' },
        { de: 'Auf der einen Seite stimmt es, dass jedes Jahr Unfälle passieren und viele Tiere Angst haben.', es: 'Por un lado es verdad que cada año hay accidentes y muchos animales tienen miedo.' },
        { de: 'Auf der anderen Seite darf man nicht vergessen, dass das Feuerwerk für viele Familien eine Tradition ist.', es: 'Por otro lado, no hay que olvidar que los fuegos son una tradición para muchas familias.' },
        { de: 'In meinem Heimatland ist es so, dass viele Städte ein großes Feuerwerk für alle organisieren.', es: 'En mi país ocurre que muchas ciudades organizan unos fuegos grandes para todos.' },
        { de: 'Statt eines Verbots könnte man das Feuerwerk nur auf bestimmten Plätzen erlauben. Das wäre besser, weil es dort sicherer ist.', es: 'En lugar de prohibirlo se podrían permitir los fuegos solo en ciertas plazas. Sería mejor, porque allí es más seguro.' },
        { de: 'Deshalb finde ich ein Verbot falsch.', es: 'Por eso una prohibición me parece mal.' }
      ]
    }
  }
];

export const FORMAL_EMAIL: GuideVariant[] = [
  {
    id: 'nopuedo',
    label: 'No puedes ir',
    freq: { tag: 'Muy común', why: 'Sale en 11 de los 37 enunciados revisados. Es el tipo de los tres modelos oficiales.' },
    clue: 'Te han invitado o tienes clase, y no puedes. Te disculpas y explicas por qué.',
    asks: { de: 'Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.', es: 'Discúlpese con educación y cuente por qué no puede ir.' },
    tip: 'Si solo piden disculpa y motivo, la petición es opcional, pero te ayuda a llegar a 40 palabras.',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Qué pasa y por qué', de: 'leider kann ich am ___ nicht zu ___ kommen, weil ich ___ muss.', es: 'por desgracia el ___ no puedo ir a ___, porque tengo que ___.' },
      { role: 'Disculpa', de: 'Das tut mir sehr leid.', es: 'Lo siento mucho.' },
      { role: 'Petición', de: 'Könnten Sie mir bitte ___ schicken?', es: '¿Podría enviarme ___, por favor?' },
      { role: 'Cierre', de: 'Nächste Woche bin ich wieder dabei. Vielen Dank für Ihr Verständnis.', es: 'La semana que viene vuelvo a ir. Muchas gracias por su comprensión.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie machen einen Kochkurs, aber am Dienstag können Sie nicht kommen. Schreiben Sie an den Kursleiter, Herrn Vogel. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können.', es: 'Hace usted un curso de cocina, pero el martes no puede ir. Escriba al profesor del curso, el señor Vogel. Discúlpese con educación y cuente por qué no puede ir.' },
      lines: [
        { de: 'Sehr geehrter Herr Vogel,', es: 'Estimado señor Vogel:' },
        { de: 'leider kann ich am Dienstag nicht zum Kochkurs kommen, weil ich für meine Firma nach Bern fahren muss.', es: 'por desgracia el martes no puedo ir al curso de cocina, porque tengo que viajar a Berna por mi empresa.' },
        { de: 'Das tut mir sehr leid.', es: 'Lo siento mucho.' },
        { de: 'Könnten Sie mir bitte die Rezepte per E-Mail schicken?', es: '¿Podría enviarme las recetas por correo, por favor?' },
        { de: 'Nächste Woche bin ich wieder dabei. Vielen Dank für Ihr Verständnis.', es: 'La semana que viene vuelvo a ir. Muchas gracias por su comprensión.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'otracita',
    label: 'Cambiar una cita',
    freq: { tag: 'Muy común', why: 'Sale en 15 de los 37 enunciados revisados. Es el tipo que más se repite en las webs y libros.' },
    clue: 'Tienes una cita concreta y necesitas otra: médico, entrevista, asesoramiento, ver un piso.',
    asks: { de: 'Bitten Sie um einen neuen Termin.', es: 'Pida una nueva cita.' },
    tip: 'Ofrece un día y una hora concretos. Con «am» van los días: «am Montag» (el lunes). Con «um», las horas: «um neun Uhr» (a las nueve).',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Qué cita tienes', de: 'ich habe am ___ um ___ Uhr einen Termin bei Ihnen.', es: 'tengo una cita con usted el ___ a las ___.' },
      { role: 'Que no puedes y por qué', de: 'Leider kann ich nicht kommen, weil ___. Das tut mir sehr leid.', es: 'Por desgracia no puedo ir, porque ___. Lo siento mucho.' },
      { role: 'Pedir otra cita', de: 'Könnten Sie mir bitte einen neuen Termin geben? Am ___ habe ich ab ___ Uhr Zeit.', es: '¿Podría darme otra cita, por favor? El ___ tengo tiempo a partir de las ___.' },
      { role: 'Cierre', de: 'Vielen Dank für Ihr Verständnis.', es: 'Muchas gracias por su comprensión.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie haben am Montag einen Termin bei Ihrer Bank, aber Sie können nicht kommen. Schreiben Sie an den Berater, Herrn Lindner. Entschuldigen Sie sich, erklären Sie den Grund und bitten Sie um einen neuen Termin.', es: 'El lunes tiene usted una cita en su banco, pero no puede ir. Escriba al asesor, el señor Lindner. Discúlpese, explique el motivo y pida una nueva cita.' },
      lines: [
        { de: 'Sehr geehrter Herr Lindner,', es: 'Estimado señor Lindner:' },
        { de: 'ich habe am Montag um neun Uhr einen Termin bei Ihnen.', es: 'tengo una cita con usted el lunes a las nueve.' },
        { de: 'Leider kann ich nicht kommen, weil mein Sohn krank ist. Das tut mir sehr leid.', es: 'Por desgracia no puedo ir, porque mi hijo está enfermo. Lo siento mucho.' },
        { de: 'Könnten Sie mir bitte einen neuen Termin geben? Am Donnerstag habe ich ab 14 Uhr Zeit.', es: '¿Podría darme otra cita, por favor? El jueves tengo tiempo a partir de las 14 h.' },
        { de: 'Vielen Dank für Ihr Verständnis.', es: 'Muchas gracias por su comprensión.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'informacion',
    label: 'Pedir información o apuntarte',
    freq: { tag: 'A veces', why: 'Sale en 4 de los 37 enunciados revisados.' },
    clue: 'Has visto un curso, un piso o una actividad y te interesa. Dices quién eres, preguntas y pides participar.',
    asks: { de: 'Bitten Sie um Informationen. / Fragen Sie, ob Sie teilnehmen können.', es: 'Pida información. / Pregunte si puede participar.' },
    tip: 'En la pregunta con «sagen», el verbo va al final: «wann der Kurs beginnt» (cuándo empieza el curso).',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Por qué escribes', de: 'ich habe Ihre Anzeige für ___ gelesen und möchte gern teilnehmen.', es: 'he leído su anuncio de ___ y me gustaría participar.' },
      { role: 'Quién eres', de: 'Ich bin ___ Jahre alt und ___.', es: 'Tengo ___ años y ___.' },
      { role: 'Preguntar', de: 'Könnten Sie mir bitte sagen, wann ___ und wie viel ___ kostet?', es: '¿Podría decirme, por favor, cuándo ___ y cuánto cuesta ___?' },
      { role: 'Cierre', de: 'Vielen Dank im Voraus. Ich freue mich auf Ihre Antwort.', es: 'Muchas gracias de antemano. Quedo a la espera de su respuesta.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie haben die Anzeige für einen Yogakurs gelesen und möchten teilnehmen. Schreiben Sie an die Kursleiterin, Frau Arslan. Stellen Sie sich kurz vor und bitten Sie um Informationen.', es: 'Ha leído usted el anuncio de un curso de yoga y quiere participar. Escriba a la profesora, la señora Arslan. Preséntese brevemente y pida información.' },
      lines: [
        { de: 'Sehr geehrte Frau Arslan,', es: 'Estimada señora Arslan:' },
        { de: 'ich habe Ihre Anzeige für den Yogakurs gelesen und möchte gern teilnehmen.', es: 'he leído su anuncio del curso de yoga y me gustaría participar.' },
        { de: 'Ich bin 30 Jahre alt und habe noch keine Erfahrung.', es: 'Tengo 30 años y todavía no tengo experiencia.' },
        { de: 'Könnten Sie mir bitte sagen, wann der Kurs beginnt und wie viel er kostet?', es: '¿Podría decirme, por favor, cuándo empieza el curso y cuánto cuesta?' },
        { de: 'Vielen Dank im Voraus. Ich freue mich auf Ihre Antwort.', es: 'Muchas gracias de antemano. Quedo a la espera de su respuesta.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'tarde',
    label: 'Llegas tarde u olvidaste algo',
    freq: { tag: 'A veces', why: 'Sale en 2 de los 37 enunciados revisados.' },
    clue: 'Has hecho algo mal o lo vas a hacer: llegas tarde, no entregaste algo, olvidaste devolverlo. Te disculpas y dices cómo lo arreglas.',
    asks: { de: 'Sie kommen zu spät. / Sie haben vergessen, …', es: 'Llega usted tarde. / Ha olvidado …' },
    tip: 'Para lo que ya pasó usa el pasado: «dass ich … vergessen habe» (que he olvidado …). Si vas a llegar tarde: «dass ich zu spät komme».',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Disculpa y qué pasó', de: 'es tut mir sehr leid, dass ich ___.', es: 'siento mucho ___.' },
      { role: 'Por qué', de: 'Der Grund ist, dass ___.', es: 'El motivo es que ___.' },
      { role: 'Cómo lo arreglas', de: 'Ich kann ___ am ___ bringen. Ist das für Sie in Ordnung?', es: 'Puedo llevar ___ el ___. ¿Le parece bien?' },
      { role: 'Cierre', de: 'Ich bitte um Entschuldigung.', es: 'Le pido disculpas.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie mussten letzte Woche ein Buch in die Bibliothek zurückbringen, aber Sie haben es nicht gemacht. Schreiben Sie an die Mitarbeiterin, Frau Pohl. Entschuldigen Sie sich und erklären Sie, wann Sie das Buch bringen.', es: 'La semana pasada tenía usted que devolver un libro a la biblioteca, pero no lo hizo. Escriba a la empleada, la señora Pohl. Discúlpese y explique cuándo llevará el libro.' },
      lines: [
        { de: 'Sehr geehrte Frau Pohl,', es: 'Estimada señora Pohl:' },
        { de: 'es tut mir sehr leid, dass ich das Buch letzte Woche nicht zurückgegeben habe.', es: 'siento mucho no haber devuelto el libro la semana pasada.' },
        { de: 'Der Grund ist, dass ich krank war und nicht aus dem Haus gehen konnte.', es: 'El motivo es que estaba enfermo y no podía salir de casa.' },
        { de: 'Ich kann das Buch am Mittwoch bringen. Ist das für Sie in Ordnung?', es: 'Puedo llevar el libro el miércoles. ¿Le parece bien?' },
        { de: 'Ich bitte um Entschuldigung.', es: 'Le pido disculpas.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'aceptar',
    label: 'Aceptar o confirmar',
    freq: { tag: 'A veces', why: 'Sale en 2 de los 37 enunciados revisados.' },
    clue: 'Te invitan o te proponen una cita y te viene bien. Das las gracias, confirmas y, si hace falta, preguntas algo.',
    asks: { de: 'Bedanken Sie sich und schreiben Sie, ob der Termin passt.', es: 'Dé las gracias y escriba si la cita le viene bien.' },
    tip: 'Si no te viene bien, usa «Cambiar una cita» y empieza igual, dando las gracias.',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Dar las gracias', de: 'vielen Dank für ___. Ich habe mich sehr darüber gefreut.', es: 'muchas gracias por ___. Me ha alegrado mucho.' },
      { role: 'Confirmar', de: 'Der Termin am ___ um ___ Uhr passt mir sehr gut. Ich komme gern.', es: 'La fecha del ___ a las ___ me viene muy bien. Iré con mucho gusto.' },
      { role: 'Preguntar algo', de: 'Könnten Sie mir bitte noch sagen, ob ___?', es: '¿Podría decirme también, por favor, si ___?' },
      { role: 'Cierre', de: 'Ich freue mich auf ___.', es: 'Tengo muchas ganas de ___.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Ihre Chefin, Frau Reuter, hat Sie zu ihrem Sommerfest eingeladen. Schreiben Sie ihr. Bedanken Sie sich höflich und schreiben Sie, ob Sie kommen können.', es: 'Su jefa, la señora Reuter, le ha invitado a su fiesta de verano. Escríbale. Dé las gracias con educación y diga si puede ir.' },
      lines: [
        { de: 'Sehr geehrte Frau Reuter,', es: 'Estimada señora Reuter:' },
        { de: 'vielen Dank für Ihre Einladung zum Sommerfest. Ich habe mich sehr darüber gefreut.', es: 'muchas gracias por su invitación a la fiesta de verano. Me ha alegrado mucho.' },
        { de: 'Der Termin am Samstag um 17 Uhr passt mir sehr gut. Ich komme gern.', es: 'La fecha del sábado a las 17 h me viene muy bien. Iré con mucho gusto.' },
        { de: 'Könnten Sie mir bitte noch sagen, ob ich etwas mitbringen soll?', es: '¿Podría decirme también, por favor, si tengo que llevar algo?' },
        { de: 'Ich freue mich auf das Fest.', es: 'Tengo muchas ganas de la fiesta.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'invitarformal',
    label: 'Invitar con educación',
    freq: { tag: 'A veces', why: 'Sale en 2 de los 37 enunciados revisados.' },
    clue: 'Organizas algo e invitas a alguien de usted: vecinos, compañeros, tu profesor.',
    asks: { de: 'Laden Sie Herrn … ein.', es: 'Invite al señor …' },
    tip: 'No olvides los tres datos: día, hora y lugar. Y pide que te contesten.',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Invitar', de: 'ich möchte Sie herzlich zu ___ einladen.', es: 'me gustaría invitarle cordialmente a ___.' },
      { role: 'Día, hora y lugar', de: 'Wir feiern am ___ um ___ Uhr ___. Es gibt ___.', es: 'Lo celebramos el ___ a las ___ en ___. Hay ___.' },
      { role: 'Pedir respuesta', de: 'Könnten Sie mir bitte bis ___ sagen, ob Sie kommen?', es: '¿Podría decirme antes del ___, por favor, si viene?' },
      { role: 'Cierre', de: 'Ich würde mich sehr freuen.', es: 'Me haría mucha ilusión.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie organisieren ein kleines Fest im Hof. Schreiben Sie an Ihren Nachbarn, Herrn Thiel, und laden Sie ihn ein. Nennen Sie Tag, Uhrzeit und Ort und bitten Sie um eine Antwort.', es: 'Organiza usted una pequeña fiesta en el patio. Escriba a su vecino, el señor Thiel, e invítelo. Diga el día, la hora y el lugar y pida una respuesta.' },
      lines: [
        { de: 'Sehr geehrter Herr Thiel,', es: 'Estimado señor Thiel:' },
        { de: 'ich möchte Sie herzlich zu unserem kleinen Hoffest einladen.', es: 'me gustaría invitarle cordialmente a nuestra pequeña fiesta en el patio.' },
        { de: 'Wir feiern am Samstag um 18 Uhr im Hof. Es gibt Pizza und Getränke.', es: 'Lo celebramos el sábado a las 18 h en el patio. Hay pizza y bebidas.' },
        { de: 'Könnten Sie mir bitte bis Donnerstag sagen, ob Sie kommen?', es: '¿Podría decirme antes del jueves, por favor, si viene?' },
        { de: 'Ich würde mich sehr freuen.', es: 'Me haría mucha ilusión.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'informar',
    label: 'Informar de un cambio',
    freq: { tag: 'Rara', why: 'Sale en 1 de los 37 enunciados revisados.' },
    clue: 'Ha cambiado un dato tuyo, como la dirección, el correo o el teléfono, y avisas a una oficina, una empresa o la universidad.',
    asks: { de: 'Teilen Sie … höflich mit.', es: 'Comunique … con educación.' },
    tip: '«Mitteilen» (comunicar) es la palabra clave. Escribe el dato nuevo completo.',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Qué ha cambiado', de: 'ich möchte Ihnen mitteilen, dass ___.', es: 'me gustaría comunicarle que ___.' },
      { role: 'El dato nuevo', de: 'Mein neuer / Meine neue ___ ist ab sofort: ___.', es: 'Mi nuevo / Mi nueva ___ es desde ahora: ___.' },
      { role: 'Petición', de: 'Könnten Sie das bitte in Ihrem System ändern und mir kurz antworten?', es: '¿Podría cambiarlo en su sistema, por favor, y contestarme brevemente?' },
      { role: 'Cierre', de: 'Vielen Dank für Ihre Hilfe.', es: 'Muchas gracias por su ayuda.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie sind umgezogen. Schreiben Sie an Ihre Versicherung, an Frau Brenner. Teilen Sie ihr höflich Ihre neue Adresse mit.', es: 'Se ha mudado usted. Escriba a su compañía de seguros, a la señora Brenner. Comuníquele con educación su nueva dirección.' },
      lines: [
        { de: 'Sehr geehrte Frau Brenner,', es: 'Estimada señora Brenner:' },
        { de: 'ich möchte Ihnen mitteilen, dass ich letzte Woche umgezogen bin.', es: 'me gustaría comunicarle que me mudé la semana pasada.' },
        { de: 'Meine neue Adresse ist ab sofort: Gartenstraße 12, 8004 Zürich.', es: 'Mi nueva dirección es desde ahora: Gartenstraße 12, 8004 Zúrich.' },
        { de: 'Könnten Sie das bitte in Ihrem System ändern und mir kurz antworten?', es: '¿Podría cambiarlo en su sistema, por favor, y contestarme brevemente?' },
        { de: 'Vielen Dank für Ihre Hilfe.', es: 'Muchas gracias por su ayuda.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  },
  {
    id: 'problema',
    label: 'Avisar de un problema',
    freq: { tag: 'Rara', why: 'No sale en ninguno de los 37 enunciados revisados. Solo sale en listas de práctica de algunas webs.' },
    clue: 'Algo que compraste, alquilaste o reservaste no funciona. Explicas qué pasa y pides una solución.',
    asks: { de: '… funktioniert nicht. Bitten Sie um eine Lösung.', es: '… no funciona. Pida una solución.' },
    tip: 'Quéjate sin enfadarte: «leider» (por desgracia) y «könnten Sie» (podría usted) bastan. Si no sabes el nombre, empieza con «Sehr geehrte Damen und Herren,» (estimados señores y señoras:).',
    lines: [
      { role: 'Saludo', de: 'Sehr geehrte Frau ___, / Sehr geehrter Herr ___,', es: 'Estimada señora ___: / Estimado señor ___:' },
      { role: 'Qué compraste y cuándo', de: 'am ___ habe ich bei Ihnen ___ gekauft.', es: 'el ___ compré en su tienda ___.' },
      { role: 'El problema', de: 'Leider funktioniert ___ nicht: ___.', es: 'Por desgracia, ___ no funciona: ___.' },
      { role: 'Pedir solución', de: 'Könnten Sie mir bitte ___ geben, oder bekomme ich mein Geld zurück?', es: '¿Podría darme ___, por favor, o me devuelven el dinero?' },
      { role: 'Cierre', de: 'Ich kann am ___ vorbeikommen. Vielen Dank für Ihre Hilfe.', es: 'Puedo pasarme el ___. Muchas gracias por su ayuda.' },
      { role: 'Despedida', de: 'Mit freundlichen Grüßen\n___', es: 'Atentamente\n___ (nombre y apellido)' }
    ],
    example: {
      task: { de: 'Sie haben in einem Geschäft eine Kaffeemaschine gekauft, aber sie funktioniert nicht. Schreiben Sie an die Verkäuferin, Frau Sander. Beschreiben Sie das Problem und bitten Sie um eine Lösung.', es: 'Ha comprado usted una cafetera en una tienda, pero no funciona. Escriba a la vendedora, la señora Sander. Describa el problema y pida una solución.' },
      lines: [
        { de: 'Sehr geehrte Frau Sander,', es: 'Estimada señora Sander:' },
        { de: 'am Freitag habe ich bei Ihnen eine Kaffeemaschine gekauft.', es: 'el viernes compré en su tienda una cafetera.' },
        { de: 'Leider funktioniert sie nicht: Das Wasser wird nicht heiß.', es: 'Por desgracia no funciona: el agua no se calienta.' },
        { de: 'Könnten Sie mir bitte eine neue Maschine geben, oder bekomme ich mein Geld zurück?', es: '¿Podría darme una máquina nueva, por favor, o me devuelven el dinero?' },
        { de: 'Ich kann am Montag vorbeikommen. Vielen Dank für Ihre Hilfe.', es: 'Puedo pasarme el lunes. Muchas gracias por su ayuda.' },
        { de: 'Mit freundlichen Grüßen\nAlex Ruiz', es: 'Atentamente\nAlex Ruiz' }
      ]
    }
  }
];
