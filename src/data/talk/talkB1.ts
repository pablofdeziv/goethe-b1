import type { TalkLesson } from '../../types';

/**
 * Conversaciones de B1. La respuesta larga entrena el examen por partes: cada lámina de la presentación (Teil 2),
 * la reacción a la de otra persona (Teil 3) y, en U22 y U23, varias láminas seguidas hasta los tres minutos.
 */
export const TALK_B1: TalkLesson[] = [
  {
    unitId: 'u16',
    goal: 'Contar algo que te pasó',
    pieces: [
      { de: 'Als ich *am Bahnhof ankam*, war der Zug schon weg.', es: 'Cuando llegué a la estación, el tren ya se había ido.', swaps: [['🚉', 'am Gleis ankommen', 'llegar al andén', 'am Gleis ankam'], ['🎟️', 'das Ticket kaufen wollen', 'querer comprar el billete', 'das Ticket kaufen wollte'], ['🌅', 'aufwachen', 'despertarse', 'aufwachte']] },
      { de: 'Nachdem ich *gegessen hatte*, ging ich spazieren.', es: 'Después de comer, salí a pasear.', swaps: [['💼', 'arbeiten', 'trabajar', 'gearbeitet hatte'], ['🏨', 'im Hotel ankommen', 'llegar al hotel', 'im Hotel angekommen war'], ['📞', 'meine Familie anrufen', 'llamar a mi familia', 'meine Familie angerufen hatte']] },
      { de: 'Ich hatte *die Uhrzeit* vergessen, deshalb kam ich zu spät.', es: 'Había olvidado la hora, por eso llegué tarde.', swaps: [['📍', 'die Adresse', 'la dirección'], ['📱', 'mein Handy', 'mi móvil'], ['📅', 'der Termin', 'la cita', 'den Termin']] },
      { de: 'Aus eigener Erfahrung kann ich sagen, dass *das nicht einfach ist*.', es: 'Por experiencia propia puedo decir que no es fácil.', swaps: [['✨', 'Es lohnt sich.', 'Vale la pena.', 'es sich lohnt'], ['⏳', 'Man braucht Geduld.', 'Hace falta paciencia.', 'man Geduld braucht'], ['📖', 'Man lernt viel.', 'Se aprende mucho.', 'man viel lernt']] }
    ],
    questions: [
      { de: 'Haben Sie schon einmal einen Zug verpasst?', es: '¿Ha perdido alguna vez un tren?', model: 'Ja, einmal. Als ich am Bahnhof ankam, war er schon abgefahren.', modelEs: 'Sí, una vez. Cuando llegué a la estación, ya había salido.' },
      { de: 'Was war Ihre schönste Reise?', es: '¿Cuál fue su viaje más bonito?', model: 'Eine Reise nach Portugal. Wir sind eine Woche an der Küste gewandert.', modelEs: 'Un viaje a Portugal. Caminamos una semana por la costa.' },
      { de: 'Was machen Sie, bevor Sie verreisen?', es: '¿Qué hace antes de irse de viaje?', model: 'Bevor ich verreise, mache ich eine Liste, damit ich nichts vergesse.', modelEs: 'Antes de viajar hago una lista para no olvidar nada.' },
      { de: 'Reisen Sie lieber allein oder mit Freunden?', es: '¿Prefiere viajar solo o con amigos?', model: 'Lieber mit Freunden, weil man die Erlebnisse teilen kann.', modelEs: 'Con amigos, porque se pueden compartir las experiencias.' },
      { de: 'Was ist Ihnen auf einer Reise schon einmal passiert?', es: '¿Qué le ha pasado alguna vez en un viaje?', model: 'Ich hatte meinen Pass verloren und musste zur Polizei gehen.', modelEs: 'Había perdido el pasaporte y tuve que ir a la policía.' }
    ],
    scene: 'Llegas tarde al trabajo y Anja te pregunta qué ha pasado.',
    turns: [
      { de: 'Da bist du ja! Was ist denn passiert?', es: '¡Por fin! ¿Qué ha pasado?', model: 'Entschuldige! Als ich am Bahnhof ankam, war der Zug schon weg.', modelEs: '¡Perdona! Cuando llegué a la estación, el tren ya se había ido.' },
      {
        de: 'Und warum hast du nicht den nächsten genommen?', es: '¿Y por qué no cogiste el siguiente?', model: 'Der nächste hatte Verspätung, deshalb musste ich eine Stunde warten.', modelEs: 'El siguiente iba con retraso, por eso tuve que esperar una hora.',
        alt: { de: 'Warum hast du nicht angerufen?', es: '¿Por qué no llamaste?', model: 'Ich hatte mein Handy zu Hause vergessen. Und der nächste Zug kam erst nach einer Stunde.', modelEs: 'Me había dejado el móvil en casa. Y el siguiente tren no llegó hasta una hora después.' }
      },
      { de: 'So ein Pech! Und was hast du in der Zeit gemacht?', es: '¡Qué mala suerte! ¿Y qué hiciste mientras tanto?', model: 'Nachdem ich einen Kaffee getrunken hatte, habe ich ein bisschen gelesen.', modelEs: 'Después de tomarme un café, leí un poco.' },
      {
        de: 'Passiert dir das oft?', es: '¿Te pasa a menudo?', model: 'Nein, zum Glück nicht. Und dir? Ist dir das auch schon passiert?', modelEs: 'No, por suerte. ¿Y a ti? ¿Te ha pasado también?',
        alt: { de: 'Die Besprechung ist leider schon vorbei.', es: 'La reunión ya ha terminado, por desgracia.', model: 'Das tut mir leid. Kannst du mir kurz erzählen, was ihr besprochen habt?', modelEs: 'Lo siento. ¿Me cuentas rápido de qué hablasteis?' }
      }
    ],
    speech: {
      exam: 'Parte 2, lámina 2: tu experiencia', de: 'Allein reisen: Was haben Sie persönlich erlebt?', es: 'Tema: viajar solo. Cuenta tu experiencia personal.', seconds: 45,
      points: ['Di que hablas de tu experiencia', 'Dónde y cuándo fue', 'Qué pasó', 'Qué aprendiste'],
      starters: ['Nun möchte ich von meinen Erfahrungen berichten.', 'Vor zwei Jahren …', 'Als ich …', 'Aus eigener Erfahrung kann ich sagen, dass …'],
      model: 'Nun möchte ich von meinen persönlichen Erfahrungen berichten. Vor zwei Jahren bin ich allein nach Wien gereist. Am ersten Tag war ich ein bisschen nervös, weil ich niemanden kannte. Nachdem ich im Hotel angekommen war, ging ich in ein Café. Dort habe ich nette Leute kennengelernt. Aus eigener Erfahrung kann ich sagen, dass man allein viel mutiger wird.',
      modelEs: 'Ahora quiero hablar de mis experiencias personales. Hace dos años viajé solo a Viena. El primer día estaba un poco nervioso, porque no conocía a nadie. Después de llegar al hotel, fui a un café. Allí conocí a gente simpática. Por experiencia propia puedo decir que viajando solo te vuelves mucho más valiente.'
    }
  },
  {
    unitId: 'u17',
    goal: 'Explicar un problema y cómo es en tu país',
    pieces: [
      { de: 'Der Lift muss *repariert* werden.', es: 'Hay que reparar el ascensor.', swaps: [['🧼', 'putzen', 'limpiar', 'geputzt'], ['🔍', 'kontrollieren', 'revisar', 'kontrolliert'], ['🔄', 'ersetzen', 'sustituir', 'ersetzt']] },
      { de: 'Das ist der Nachbar, *der mir geholfen hat*.', es: 'Es el vecino que me ayudó.', swaps: [['📞', 'Ich habe ihn angerufen.', 'Lo llamé.', 'den ich angerufen habe'], ['🏢', 'Er wohnt im dritten Stock.', 'Vive en el tercero.', 'der im dritten Stock wohnt'], ['🔑', 'Ich habe ihm den Schlüssel gegeben.', 'Le di la llave.', 'dem ich den Schlüssel gegeben habe']] },
      { de: 'In meinem Heimatland ist es üblich, dass *man spät isst*.', es: 'En mi país es habitual cenar tarde.', swaps: [['🏠', 'Man kauft eine Wohnung.', 'Se compra un piso.', 'man eine Wohnung kauft'], ['👪', 'Man wohnt lange bei den Eltern.', 'Se vive mucho tiempo con los padres.', 'man lange bei den Eltern wohnt'], ['🌙', 'Die Geschäfte sind abends offen.', 'Las tiendas abren por la noche.', 'die Geschäfte abends offen sind']] },
      { de: 'Bei uns wird viel *gefeiert*.', es: 'En mi país se celebra mucho.', swaps: [['🍳', 'kochen', 'cocinar', 'gekocht'], ['💬', 'reden', 'hablar', 'geredet'], ['📱', 'telefonieren', 'hablar por teléfono', 'telefoniert']] }
    ],
    questions: [
      { de: 'Wie wohnen die Menschen in Ihrem Heimatland?', es: '¿Cómo vive la gente en su país?', model: 'Viele wohnen in einer Wohnung, die sie gekauft haben.', modelEs: 'Muchos viven en un piso que han comprado.' },
      { de: 'Wann wird in Spanien zu Abend gegessen?', es: '¿A qué hora se cena en España?', model: 'Meistens wird erst um neun oder zehn Uhr gegessen.', modelEs: 'Normalmente no se cena hasta las nueve o las diez.' },
      { de: 'Was machen Sie, wenn in der Wohnung etwas kaputt ist?', es: '¿Qué hace cuando se rompe algo en casa?', model: 'Ich rufe den Vermieter an, damit es repariert wird.', modelEs: 'Llamo al casero para que lo arreglen.' },
      { de: 'Kennen Sie Ihre Nachbarn gut?', es: '¿Conoce bien a sus vecinos?', model: 'Ja, besonders die Familie, die neben mir wohnt.', modelEs: 'Sí, sobre todo a la familia que vive al lado.' },
      { de: 'Was ist in der Schweiz anders als in Spanien?', es: '¿Qué es distinto en Suiza y en España?', model: 'In der Schweiz wohnen die meisten Leute zur Miete, bei uns nicht.', modelEs: 'En Suiza la mayoría de la gente vive de alquiler; en mi país no.' }
    ],
    scene: 'La lavadora común del edificio no funciona. Hablas con la señora Senn.',
    turns: [
      { de: 'Guten Tag! Haben Sie auch ein Problem mit der Waschmaschine?', es: '¡Buenos días! ¿Usted también tiene un problema con la lavadora?', model: 'Ja, sie ist schon wieder kaputt. Sie muss repariert werden.', modelEs: 'Sí, está otra vez rota. Hay que repararla.' },
      {
        de: 'Sie wurde doch letzte Woche repariert!', es: '¡Pero si la repararon la semana pasada!', model: 'Der Techniker, der hier war, hat gesagt, dass ein Teil fehlt.', modelEs: 'El técnico que estuvo aquí dijo que falta una pieza.',
        alt: { de: 'Wissen Sie, wer dafür zuständig ist?', es: '¿Sabe quién se encarga de eso?', model: 'Ich glaube, der Hauswart, der im Erdgeschoss wohnt.', modelEs: 'Creo que el conserje que vive en la planta baja.' }
      },
      { de: 'Und was machen wir jetzt?', es: '¿Y qué hacemos ahora?', model: 'Ich schlage vor, dass wir die Verwaltung anrufen. Was meinen Sie?', modelEs: 'Propongo llamar a la administración. ¿Qué le parece?' },
      {
        de: 'Gut. Ist das in Spanien auch so, mit einer Waschmaschine für alle?', es: 'Bien. ¿En España también hay una lavadora para todos?', model: 'Nein, bei uns ist es üblich, dass jeder eine eigene hat.', modelEs: 'No, en mi país lo habitual es que cada uno tenga la suya.',
        alt: { de: 'Gut. Wie werden solche Probleme in Spanien gelöst?', es: 'Bien. ¿Cómo se resuelven esos problemas en España?', model: 'Bei uns wird viel mit den Nachbarn geredet.', modelEs: 'En mi país se habla mucho con los vecinos.' }
      }
    ],
    speech: {
      exam: 'Parte 2, lámina 3: tu país', de: 'Mieten oder kaufen: Wie ist die Situation in Ihrem Heimatland?', es: 'Tema: alquilar o comprar piso. Explica cómo es en tu país, con ejemplos.', seconds: 45,
      points: ['Anuncia que hablas de tu país', 'Qué es lo habitual', 'Un ejemplo', 'Qué está cambiando'],
      starters: ['Jetzt möchte ich über die Situation in Spanien sprechen.', 'Bei uns ist es üblich, dass …', 'Ein Beispiel: …', 'Heute …'],
      model: 'Jetzt möchte ich über die Situation in Spanien sprechen. Bei uns ist es üblich, dass man eine Wohnung kauft. Meine Eltern haben zum Beispiel mit dreißig eine Wohnung gekauft, die sie zwanzig Jahre lang abbezahlt haben. Heute ist das anders. Viele junge Menschen, die wenig verdienen, müssen mieten oder wohnen lange bei den Eltern. In den großen Städten werden außerdem viele Wohnungen an Touristen vermietet.',
      modelEs: 'Ahora quiero hablar de la situación en España. En mi país lo habitual es comprar un piso. Mis padres, por ejemplo, compraron a los treinta un piso que pagaron durante veinte años. Hoy es distinto. Muchos jóvenes que ganan poco tienen que alquilar o viven mucho tiempo con sus padres. Además, en las ciudades grandes se alquilan muchos pisos a turistas.'
    }
  },
  {
    unitId: 'u18',
    goal: 'Hacer trámites y abrir una presentación',
    pieces: [
      { de: 'Könnten Sie mir bitte *das Formular geben*?', es: '¿Podría darme el formulario, por favor?', swaps: [['✍️', 'beim Ausfüllen helfen', 'ayudar a rellenarlo'], ['📅', 'einen Termin geben', 'dar una cita'], ['✉️', 'die Unterlagen schicken', 'enviar los documentos']] },
      { de: 'Ich hätte gern *einen Termin*.', es: 'Querría una cita.', swaps: [['ℹ️', 'die Information', 'la información', 'eine Information'], ['📄', 'die Kopie', 'la copia', 'eine Kopie'], ['🧾', 'die Bestätigung', 'el justificante', 'eine Bestätigung']] },
      { de: 'Wegen *des Umzugs* habe ich wenig Zeit.', es: 'Por la mudanza tengo poco tiempo.', swaps: [['💼', 'die Arbeit', 'el trabajo', 'der Arbeit'], ['📝', 'die Prüfung', 'el examen', 'der Prüfung'], ['📚', 'der Kurs', 'el curso', 'des Kurses']] },
      { de: 'Heute möchte ich über das Thema *„Umzug“* sprechen.', es: 'Hoy quiero hablar del tema «Mudanza».', swaps: [['🥗', '„Gesundes Essen“', 'comida sana'], ['📱', '„Handys in der Schule“', 'móviles en el colegio'], ['🚲', '„Verkehr in der Stadt“', 'tráfico en la ciudad']] }
    ],
    questions: [
      { de: 'Was muss man machen, wenn man in eine neue Stadt zieht?', es: '¿Qué hay que hacer al mudarse a otra ciudad?', model: 'Man muss sich bei der Gemeinde anmelden.', modelEs: 'Hay que empadronarse en el ayuntamiento.' },
      { de: 'Haben Sie alle Unterlagen dabei?', es: '¿Lleva todos los documentos?', model: 'Leider nicht. Dürfte ich den Vertrag per E-Mail schicken?', modelEs: 'No, por desgracia. ¿Podría enviar el contrato por correo?' },
      { de: 'Was würden Sie einem neuen Kollegen raten?', es: '¿Qué le aconsejaría a un compañero nuevo?', model: 'Er sollte viele Fragen stellen und nicht zu nervös sein.', modelEs: 'Debería hacer muchas preguntas y no ponerse muy nervioso.' },
      { de: 'Was darf man in Ihrem Büro nicht machen?', es: '¿Qué no se puede hacer en su oficina?', model: 'Man darf nicht rauchen und nicht laut telefonieren.', modelEs: 'No se puede fumar ni hablar alto por teléfono.' },
      { de: 'Worüber möchten Sie heute sprechen?', es: '¿De qué quiere hablar hoy?', model: 'Ich möchte über das Leben in einer neuen Stadt sprechen.', modelEs: 'Quiero hablar de la vida en una ciudad nueva.' }
    ],
    scene: 'En la oficina municipal. Vas a empadronarte.',
    turns: [
      { de: 'Guten Tag. Was kann ich für Sie tun?', es: 'Buenos días. ¿Qué puedo hacer por usted?', model: 'Guten Tag. Ich bin umgezogen und möchte mich anmelden.', modelEs: 'Buenos días. Me he mudado y quiero empadronarme.' },
      {
        de: 'Gern. Haben Sie den Mietvertrag dabei?', es: 'Claro. ¿Lleva el contrato de alquiler?', model: 'Leider nicht. Könnte ich ihn später schicken?', modelEs: 'No, por desgracia. ¿Podría enviarlo más tarde?',
        alt: { de: 'Gern. Seit wann wohnen Sie hier?', es: 'Claro. ¿Desde cuándo vive aquí?', model: 'Seit dem ersten Mai. Könnte ich den Mietvertrag später schicken?', modelEs: 'Desde el uno de mayo. ¿Podría enviar el contrato de alquiler más tarde?' }
      },
      { de: 'Ja, aber innerhalb einer Woche. Füllen Sie bitte dieses Formular aus.', es: 'Sí, pero en el plazo de una semana. Rellene este formulario, por favor.', model: 'Könnten Sie mir bitte helfen? Ich verstehe dieses Wort nicht.', modelEs: '¿Podría ayudarme, por favor? No entiendo esta palabra.' },
      {
        de: 'Natürlich. Haben Sie noch eine Frage?', es: 'Por supuesto. ¿Alguna pregunta más?', model: 'Ja. Muss ich noch einmal persönlich kommen?', modelEs: 'Sí. ¿Tengo que volver en persona?',
        alt: { de: 'Natürlich. Das macht fünfundzwanzig Franken.', es: 'Por supuesto. Son veinticinco francos.', model: 'Könnte ich mit Karte bezahlen?', modelEs: '¿Podría pagar con tarjeta?' }
      }
    ],
    speech: {
      exam: 'Parte 2, lámina 1: tema y estructura', de: 'Stellen Sie das Thema „In eine andere Stadt ziehen“ und die Struktur Ihrer Präsentation vor.', es: 'Tema: mudarse a otra ciudad. Presenta el tema y di qué partes tendrá tu presentación.', seconds: 35,
      points: ['Saluda', 'Di el tema', 'Anuncia las partes en orden', 'Pasa a la primera'],
      starters: ['Guten Tag und herzlich willkommen!', 'Heute möchte ich über das Thema … sprechen.', 'Zuerst …, danach …', 'Am Ende …'],
      model: 'Guten Tag! Heute möchte ich über das Thema „In eine andere Stadt ziehen“ sprechen. Zuerst berichte ich von meinen persönlichen Erfahrungen. Danach spreche ich über die Situation in meinem Heimatland. Dann nenne ich einige Vorteile und Nachteile und sage meine Meinung. Am Ende können Sie mir gern Fragen stellen.',
      modelEs: '¡Buenos días! Hoy quiero hablar del tema «Mudarse a otra ciudad». Primero hablo de mis experiencias personales. Después hablo de la situación en mi país. Luego nombro algunas ventajas y desventajas y doy mi opinión. Al final pueden hacerme preguntas.'
    }
  },
  {
    unitId: 'u19',
    goal: 'Imaginar, aconsejar y argumentar',
    pieces: [
      { de: 'Wenn ich mehr Zeit hätte, würde ich *reisen*.', es: 'Si tuviera más tiempo, viajaría.', swaps: [['🎸', 'Gitarre lernen', 'aprender guitarra'], ['🏃', 'mehr Sport machen', 'hacer más deporte'], ['👪', 'meine Familie öfter besuchen', 'visitar más a mi familia']] },
      { de: 'An deiner Stelle würde ich *früh buchen*.', es: 'Yo en tu lugar reservaría pronto.', swaps: [['📄', 'den Vertrag lesen', 'leer el contrato'], ['🗣️', 'mit dem Chef sprechen', 'hablar con el jefe'], ['🚆', 'den Zug nehmen', 'coger el tren']] },
      { de: 'Ich lerne Deutsch, um *in der Schweiz zu arbeiten*.', es: 'Estudio alemán para trabajar en Suiza.', swaps: [['📝', 'die Prüfung bestehen', 'aprobar el examen', 'die Prüfung zu bestehen'], ['👥', 'Leute kennenlernen', 'conocer gente', 'Leute kennenzulernen'], ['💼', 'eine Stelle finden', 'encontrar trabajo', 'eine Stelle zu finden']] },
      { de: 'Ein Vorteil ist, dass *man Zeit spart*.', es: 'Una ventaja es que se ahorra tiempo.', swaps: [['💶', 'Es ist billiger.', 'Es más barato.', 'es billiger ist'], ['🌍', 'Es ist gut für die Umwelt.', 'Es bueno para el medio ambiente.', 'es gut für die Umwelt ist'], ['🕊️', 'Man ist frei.', 'Eres libre.', 'man frei ist']] }
    ],
    questions: [
      { de: 'Was würden Sie machen, wenn Sie ein Jahr frei hätten?', es: '¿Qué haría si tuviera un año libre?', model: 'Ich würde durch Südamerika reisen und Leute kennenlernen.', modelEs: 'Viajaría por Sudamérica y conocería gente.' },
      { de: 'Ich habe Angst vor der Prüfung. Was würden Sie mir raten?', es: 'Me da miedo el examen. ¿Qué me aconsejaría?', model: 'An Ihrer Stelle würde ich jeden Tag laut sprechen.', modelEs: 'Yo en su lugar hablaría en voz alta todos los días.' },
      { de: 'Wozu lernen Sie Deutsch?', es: '¿Para qué estudia alemán?', model: 'Um in der Schweiz zu arbeiten und dort zu leben.', modelEs: 'Para trabajar y vivir en Suiza.' },
      { de: 'Welchen Vorteil hat es, online einzukaufen?', es: '¿Qué ventaja tiene comprar por internet?', model: 'Ein Vorteil ist, dass man die Preise vergleichen kann.', modelEs: 'Una ventaja es que puedes comparar los precios.' },
      { de: 'Welchen Nachteil hat es, online einzukaufen?', es: '¿Qué desventaja tiene comprar por internet?', model: 'Ein Nachteil ist, dass man die Kleidung nicht anprobieren kann.', modelEs: 'Una desventaja es que no puedes probarte la ropa.' }
    ],
    scene: 'Parte 1 del examen: Gabi y tú planeáis un viaje de fin de semana. Acordad el destino, el alojamiento, el presupuesto y quién reserva.',
    turns: [
      { de: 'Also, wir wollen zusammen wegfahren. Hast du schon eine Idee?', es: 'Bueno, queremos irnos juntos. ¿Tienes ya alguna idea?', model: 'Ja, ich würde gern nach Hamburg fahren. Was hältst du davon?', modelEs: 'Sí, me gustaría ir a Hamburgo. ¿Qué te parece?' },
      {
        de: 'Hamburg ist schön, aber ziemlich weit. Wie wäre es mit Basel?', es: 'Hamburgo es bonito, pero está bastante lejos. ¿Qué tal Basilea?', model: 'Gute Idee, das wäre näher. Und wo könnten wir schlafen?', modelEs: 'Buena idea, quedaría más cerca. ¿Y dónde podríamos dormir?',
        alt: { de: 'Hamburg gefällt mir! Aber was machen wir, wenn es regnet?', es: '¡Hamburgo me gusta! Pero ¿qué hacemos si llueve?', model: 'Dann könnten wir ins Museum gehen. Und wo schlafen wir?', modelEs: 'Entonces podríamos ir a un museo. ¿Y dónde dormimos?' }
      },
      { de: 'Vielleicht in einem Hotel im Zentrum?', es: '¿Quizá en un hotel del centro?', model: 'Das wäre teuer. Ich würde lieber ein Hostel nehmen, um Geld zu sparen.', modelEs: 'Sería caro. Yo preferiría un hostal, para ahorrar.' },
      {
        de: 'Einverstanden. Wer bucht die Tickets?', es: 'De acuerdo. ¿Quién reserva los billetes?', model: 'Das kann ich machen. Könntest du das Hostel reservieren?', modelEs: 'Lo puedo hacer yo. ¿Podrías reservar el hostal?',
        alt: { de: 'Einverstanden. Am Freitag muss ich aber bis sechs arbeiten.', es: 'De acuerdo. Pero el viernes tengo que trabajar hasta las seis.', model: 'Dann nehmen wir den Zug um sieben, damit du genug Zeit hast.', modelEs: 'Entonces cogemos el tren de las siete, para que tengas tiempo.' }
      }
    ],
    speech: {
      exam: 'Parte 2, lámina 4: ventajas, desventajas y opinión', de: 'Online einkaufen: Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung.', es: 'Tema: comprar por internet. Da ventajas, desventajas y tu opinión.', seconds: 60,
      points: ['Dos ventajas', 'Una o dos desventajas', 'Un ejemplo', 'Tu opinión'],
      starters: ['Ein Vorteil ist, dass …', 'Außerdem …', 'Ein Nachteil ist, dass …', 'Meiner Meinung nach …'],
      model: 'Nun komme ich zu den Vor- und Nachteilen. Ein großer Vorteil ist, dass man Zeit spart. Außerdem kann man die Preise gut vergleichen. Es gibt aber auch Nachteile. Man kann die Kleidung nicht anprobieren und muss oft Pakete zurückschicken. Das ist schlecht für die Umwelt. Außerdem hätten die kleinen Geschäfte mehr Kunden, wenn wir weniger online kaufen würden. Meiner Meinung nach ist beides wichtig. Bücher kaufe ich online, aber Schuhe würde ich immer im Geschäft kaufen.',
      modelEs: 'Ahora paso a las ventajas y desventajas. Una gran ventaja es que se ahorra tiempo. Además, se pueden comparar bien los precios. Pero también hay desventajas. No puedes probarte la ropa y a menudo hay que devolver paquetes. Eso es malo para el medio ambiente. Además, las tiendas pequeñas tendrían más clientes si compráramos menos por internet. En mi opinión, las dos cosas son importantes. Los libros los compro por internet, pero los zapatos los compraría siempre en la tienda.'
    }
  },
  {
    unitId: 'u20',
    goal: 'Organizar algo y cerrar una presentación',
    pieces: [
      { de: 'Wir könnten entweder *am Freitag oder am Samstag* feiern.', es: 'Podríamos celebrarlo o el viernes o el sábado.', swaps: [['🏠', 'zu Hause / im Park', 'en casa / en el parque', 'zu Hause oder im Park'], ['🕕', 'mittags / abends', 'a mediodía / por la noche', 'mittags oder abends'], ['🍽️', 'im Restaurant / im Büro', 'en el restaurante / en la oficina', 'im Restaurant oder im Büro']] },
      { de: 'Das ist zwar *teurer*, aber besser.', es: 'Es más caro, pero mejor.', swaps: [['📏', 'weiter weg', 'más lejos'], ['⏳', 'mehr Arbeit', 'más trabajo'], ['🧩', 'schwieriger', 'más difícil']] },
      { de: 'Der Raum muss noch *reserviert* werden.', es: 'Todavía hay que reservar la sala.', swaps: [['💶', 'bezahlen', 'pagar', 'bezahlt'], ['🎈', 'dekorieren', 'decorar', 'dekoriert'], ['🧹', 'putzen', 'limpiar', 'geputzt']] },
      { de: 'Statt *lange zu diskutieren*, rufe ich gleich an.', es: 'En vez de discutir tanto, llamo ahora mismo.', swaps: [['⏳', 'warten', 'esperar', 'zu warten'], ['✉️', 'eine E-Mail schreiben', 'escribir un correo', 'eine E-Mail zu schreiben'], ['🔎', 'lange suchen', 'buscar mucho', 'lange zu suchen']] }
    ],
    questions: [
      { de: 'Feiern Sie lieber zu Hause oder im Restaurant?', es: '¿Prefiere celebrar en casa o en un restaurante?', model: 'Zu Hause. Das ist zwar mehr Arbeit, aber gemütlicher.', modelEs: 'En casa. Da más trabajo, pero es más acogedor.' },
      { de: 'Was muss vor einer Party gemacht werden?', es: '¿Qué hay que hacer antes de una fiesta?', model: 'Die Gäste müssen eingeladen werden und das Essen muss gekauft werden.', modelEs: 'Hay que invitar a la gente y comprar la comida.' },
      { de: 'Wann passt es Ihnen besser?', es: '¿Cuándo le viene mejor?', model: 'Ich kann sowohl am Freitag als auch am Samstag.', modelEs: 'Puedo tanto el viernes como el sábado.' },
      { de: 'Schenken Sie lieber Geld oder etwas Persönliches?', es: '¿Prefiere regalar dinero o algo personal?', model: 'Etwas Persönliches, weil es nicht nur um den Preis geht.', modelEs: 'Algo personal, porque no se trata solo del precio.' },
      { de: 'Haben Sie noch Fragen zu meiner Präsentation?', es: '¿Tiene alguna pregunta sobre mi presentación?', model: 'Ja, ich hätte noch eine Frage: Wie feiert man bei Ihnen Geburtstag?', modelEs: 'Sí, tengo una pregunta: ¿cómo se celebran los cumpleaños en su país?' }
    ],
    scene: 'Parte 1 del examen: Olaf y tú preparáis la fiesta de cumpleaños de una compañera. Acordad el lugar, el día, la comida y el regalo.',
    turns: [
      { de: 'Vera hat bald Geburtstag. Wo wollen wir feiern?', es: 'Pronto es el cumpleaños de Vera. ¿Dónde lo celebramos?', model: 'Wir könnten entweder im Büro oder im Park feiern. Was meinst du?', modelEs: 'Podríamos celebrarlo o en la oficina o en el parque. ¿Qué te parece?' },
      {
        de: 'Im Park ist es schöner. Aber was machen wir bei Regen?', es: 'En el parque es más bonito. Pero ¿qué hacemos si llueve?', model: 'Dann müsste ein Raum reserviert werden. Ich kann mich darum kümmern.', modelEs: 'Entonces habría que reservar una sala. Me puedo encargar yo.',
        alt: { de: 'Im Büro haben wir wenig Platz.', es: 'En la oficina tenemos poco sitio.', model: 'Stimmt. Der Park ist zwar weiter weg, aber dort haben wir mehr Platz.', modelEs: 'Es verdad. El parque está más lejos, pero allí tenemos más sitio.' }
      },
      { de: 'Super. Und was machen wir mit dem Essen?', es: 'Genial. ¿Y qué hacemos con la comida?', model: 'Statt alles selbst zu kochen, könnte jeder etwas mitbringen.', modelEs: 'En vez de cocinarlo todo nosotros, cada uno podría traer algo.' },
      {
        de: 'Einverstanden. Und das Geschenk?', es: 'De acuerdo. ¿Y el regalo?', model: 'Wie wäre es mit einem Gutschein? Dann halten wir fest: Samstag, im Park, und jeder bringt etwas mit.', modelEs: '¿Qué tal un vale? Entonces quedamos en esto: sábado, en el parque, y cada uno trae algo.',
        alt: { de: 'Einverstanden. Am Samstag kann ich aber nicht.', es: 'De acuerdo. Pero el sábado no puedo.', model: 'Kein Problem, dann feiern wir am Freitag. Passt dir sechs Uhr?', modelEs: 'No pasa nada, entonces lo celebramos el viernes. ¿Te viene bien a las seis?' }
      }
    ],
    speech: {
      exam: 'Parte 2, láminas 4 y 5: opinión y cierre', de: 'Große Feste oder kleine Feste? Nennen Sie Vor- und Nachteile, sagen Sie Ihre Meinung und beenden Sie die Präsentation.', es: 'Tema: fiestas grandes o pequeñas. Ventajas, desventajas, tu opinión y el cierre.', seconds: 60,
      points: ['Ventajas y desventajas', 'Tu opinión con un motivo', 'Di que has terminado', 'Da las gracias y pide preguntas'],
      starters: ['Einerseits …, andererseits …', 'Alles in allem bin ich der Meinung, dass …', 'Damit bin ich am Ende meiner Präsentation.', 'Vielen Dank für Ihre Aufmerksamkeit!'],
      model: 'Jetzt komme ich zu den Vor- und Nachteilen. Einerseits sind große Feste lustig, weil man viele Leute trifft. Andererseits kosten sie viel Geld und alles muss lange vorher geplant werden. Kleine Feste sind zwar nicht so lustig, aber man kann mit allen Gästen sprechen. Alles in allem bin ich der Meinung, dass kleine Feste persönlicher sind. Deshalb feiere ich lieber mit zehn guten Freunden als mit hundert Gästen. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
      modelEs: 'Ahora paso a las ventajas y desventajas. Por un lado, las fiestas grandes son divertidas, porque ves a mucha gente. Por otro lado, cuestan mucho dinero y hay que planearlo todo con mucha antelación. Las fiestas pequeñas no son tan divertidas, pero puedes hablar con todos los invitados. En conjunto, opino que las fiestas pequeñas son más personales. Por eso prefiero celebrar con diez buenos amigos que con cien invitados. Con esto termino mi presentación. ¡Muchas gracias por su atención! ¿Tienen alguna pregunta?'
    }
  },
  {
    unitId: 'u21',
    goal: 'Preguntar y responder sobre una presentación',
    pieces: [
      { de: 'Besonders interessant fand ich, *was du über Spanien erzählt hast*.', es: 'Me pareció muy interesante lo que contaste sobre España.', swaps: [['👪', 'Du hast von deiner Familie erzählt.', 'Hablaste de tu familia.', 'was du von deiner Familie erzählt hast'], ['🧾', 'Du hast ein Beispiel gegeben.', 'Diste un ejemplo.', 'dass du ein Beispiel gegeben hast'], ['👎', 'Du hast auch Nachteile genannt.', 'Nombraste también desventajas.', 'dass du auch Nachteile genannt hast']] },
      { de: 'Ich möchte gern wissen, ob *das bei euch oft vorkommt*.', es: 'Me gustaría saber si eso pasa a menudo en tu país.', swaps: [['🔁', 'Du würdest es wieder machen.', 'Lo volverías a hacer.', 'du es wieder machen würdest'], ['💶', 'Das ist teuer.', 'Es caro.', 'das teuer ist'], ['👶', 'Das ist auch gut für Kinder.', 'También es bueno para los niños.', 'das auch gut für Kinder ist']] },
      { de: 'Das ist etwas, *worüber ich oft nachdenke*.', es: 'Es algo en lo que pienso a menudo.', swaps: [['💬', 'sprechen über', 'hablar de', 'worüber wir oft sprechen'], ['❤️', 'sich freuen über', 'alegrarse de', 'worüber ich mich freue'], ['😠', 'sich ärgern über', 'enfadarse por', 'worüber ich mich ärgere']] },
      { de: 'Danke für die Frage! *Ich denke, das kommt darauf an*.', es: '¡Gracias por la pregunta! Creo que depende.', swaps: [['👍', 'Ja, auf jeden Fall.', 'Sí, sin duda.', 'Ja, auf jeden Fall'], ['🤷', 'Das weiß ich leider nicht genau.', 'No lo sé exactamente.', 'Das weiß ich leider nicht genau'], ['🙅', 'Nein, das sehe ich anders.', 'No, yo lo veo de otra manera.', 'Nein, das sehe ich anders']] }
    ],
    questions: [
      { de: 'Wie hat dir meine Präsentation gefallen?', es: '¿Qué te ha parecido mi presentación?', model: 'Sehr gut! Besonders interessant fand ich dein Beispiel aus der Schule.', modelEs: '¡Muy bien! Me pareció muy interesante tu ejemplo del colegio.' },
      { de: 'Hast du eine Frage an mich?', es: '¿Tienes alguna pregunta para mí?', model: 'Ja, ich möchte gern wissen, ob du das wieder machen würdest.', modelEs: 'Sí, me gustaría saber si lo volverías a hacer.' },
      { de: 'Bei uns gibt es in der Schule viele Regeln. Ist das in deinem Land auch so?', es: 'En mi país hay muchas normas en el colegio. ¿En el tuyo también es así?', model: 'Nein, das ist anders. Bei uns gibt es weniger Regeln.', modelEs: 'No, es distinto. En mi país hay menos normas.' },
      { de: 'Du bist allein gereist. Würdest du das auch anderen empfehlen?', es: 'Has viajado solo. ¿Se lo recomendarías a otros?', model: 'Ja, auf jeden Fall, vor allem Leuten, die gern reisen.', modelEs: 'Sí, sin duda, sobre todo a la gente que le gusta viajar.' },
      { de: 'Warum hast du dieses Thema gewählt?', es: '¿Por qué has elegido este tema?', model: 'Weil es etwas ist, worüber ich oft mit Freunden spreche.', modelEs: 'Porque es algo de lo que hablo mucho con mis amigos.' }
    ],
    scene: 'Parte 3 del examen: acabas de presentar el tema «Vivir sin coche». Te hacen preguntas y luego reaccionas a la otra presentación.',
    turns: [
      { de: 'Danke für deine Präsentation! Fährst du wirklich nie mit dem Auto?', es: '¡Gracias por tu presentación! ¿De verdad no vas nunca en coche?', model: 'Danke für die Frage! Doch, manchmal, wenn ich meine Eltern besuche.', modelEs: '¡Gracias por la pregunta! Sí, a veces, cuando visito a mis padres.' },
      {
        de: 'Und was machen Familien, die auf dem Land wohnen?', es: '¿Y qué hacen las familias que viven en el campo?', model: 'Das ist eine gute Frage. Ich denke, dass sie ein Auto brauchen, weil es wenige Busse gibt.', modelEs: 'Es una buena pregunta. Creo que necesitan coche, porque hay pocos autobuses.',
        alt: { de: 'Glaubst du, dass bald alle ohne Auto leben?', es: '¿Crees que pronto todos vivirán sin coche?', model: 'Nein, das glaube ich nicht. Aber in den Städten wird es weniger Autos geben.', modelEs: 'No, no lo creo. Pero en las ciudades habrá menos coches.' }
      },
      { de: 'So, und ich habe über „Haustiere in der Stadt“ gesprochen. Wie fandest du es?', es: 'Bueno, y yo he hablado de «Mascotas en la ciudad». ¿Qué te ha parecido?', model: 'Es hat mir gut gefallen. Besonders interessant fand ich, was du über deinen Hund erzählt hast.', modelEs: 'Me ha gustado. Me ha parecido muy interesante lo que has contado de tu perro.' },
      {
        de: 'Danke! Möchtest du noch etwas wissen?', es: '¡Gracias! ¿Quieres saber algo más?', model: 'Ja. Wer kümmert sich um den Hund, wenn du arbeitest?', modelEs: 'Sí. ¿Quién se ocupa del perro cuando trabajas?',
        alt: { de: 'Danke! Hättest du auch gern ein Haustier?', es: '¡Gracias! ¿A ti también te gustaría tener una mascota?', model: 'Ja, aber meine Wohnung ist zu klein. Darf man bei dir im Haus Tiere haben?', modelEs: 'Sí, pero mi piso es demasiado pequeño. ¿En tu edificio se pueden tener animales?' }
      }
    ],
    speech: {
      exam: 'Parte 3: comentar y preguntar', de: 'Ihre Partnerin hat über „Kochen statt Fast Food“ gesprochen. Sie kocht jeden Sonntag für die ganze Woche. Reagieren Sie und stellen Sie eine Frage.', es: 'Tu compañera ha hablado de «Cocinar en vez de comida rápida»: cocina los domingos para toda la semana. Reacciona y hazle una pregunta.', seconds: 40,
      points: ['Da las gracias y valora la presentación', 'Di qué te ha interesado y por qué', 'Compáralo contigo', 'Haz una pregunta'],
      starters: ['Vielen Dank für deine Präsentation!', 'Besonders interessant fand ich, dass …', 'Bei mir ist das …', 'Ich möchte gern wissen, …'],
      model: 'Vielen Dank für deine Präsentation! Sie hat mir sehr gut gefallen, weil du viele Beispiele gegeben hast. Besonders interessant fand ich, dass du jeden Sonntag für die ganze Woche kochst. Bei mir ist das leider anders. Ich habe abends oft keine Lust zu kochen. Ich möchte gern wissen, wie lange du am Sonntag in der Küche stehst. Und schmeckt das Essen am Freitag noch gut?',
      modelEs: '¡Muchas gracias por tu presentación! Me ha gustado mucho, porque has dado muchos ejemplos. Me ha parecido muy interesante que cocines cada domingo para toda la semana. En mi caso, por desgracia, es distinto. Por la noche muchas veces no tengo ganas de cocinar. Me gustaría saber cuánto tiempo pasas el domingo en la cocina. ¿Y el viernes la comida sigue estando buena?'
    }
  },
  {
    unitId: 'u22',
    goal: 'Negociar y llegar a un acuerdo',
    pieces: [
      { de: 'Ich schlage vor, dass *wir uns am Samstag treffen*.', es: 'Propongo que quedemos el sábado.', swaps: [['🚆', 'Wir fahren mit dem Zug.', 'Vamos en tren.', 'wir mit dem Zug fahren'], ['🎁', 'Wir kaufen zusammen ein Geschenk.', 'Compramos un regalo juntos.', 'wir zusammen ein Geschenk kaufen'], ['💶', 'Jeder zahlt zehn Franken.', 'Cada uno paga diez francos.', 'jeder zehn Franken zahlt']] },
      { de: 'Das ist eine gute Idee, allerdings *ist es zu teuer*.', es: 'Es una buena idea, aunque es demasiado caro.', swaps: [['🕗', 'Ich muss bis acht arbeiten.', 'Tengo que trabajar hasta las ocho.', 'muss ich bis acht arbeiten'], ['📏', 'Es ist ziemlich weit.', 'Está bastante lejos.', 'ist es ziemlich weit'], ['🌧️', 'Es soll regnen.', 'Dicen que va a llover.', 'soll es regnen']] },
      { de: 'Ich kümmere mich um *das Essen*.', es: 'Yo me encargo de la comida.', swaps: [['🎟️', 'die Tickets', 'los billetes'], ['🎵', 'die Musik', 'la música'], ['🚗', 'der Transport', 'el transporte', 'den Transport']] },
      { de: 'Je *früher wir anfangen*, desto besser.', es: 'Cuanto antes empecemos, mejor.', swaps: [['👥', 'Es kommen viele Leute.', 'Viene mucha gente.', 'mehr Leute kommen'], ['🗓️', 'Wir buchen schnell.', 'Reservamos rápido.', 'schneller wir buchen'], ['💶', 'Es ist billig.', 'Es barato.', 'billiger es ist']] }
    ],
    questions: [
      { de: 'Ich schlage vor, dass wir ins teuerste Restaurant gehen.', es: 'Propongo ir al restaurante más caro.', model: 'Das wäre schön, allerdings ist es zu teuer. Wie wäre es mit einem Picknick?', modelEs: 'Estaría bien, aunque es demasiado caro. ¿Qué tal un pícnic?' },
      { de: 'Treffen wir uns am Sonntag um sieben Uhr morgens?', es: '¿Quedamos el domingo a las siete de la mañana?', model: 'Das ist mir zu früh. Könnten wir uns um zehn treffen?', modelEs: 'Es demasiado pronto para mí. ¿Podríamos quedar a las diez?' },
      { de: 'Wir machen ein Picknick. Wer macht was?', es: 'Hacemos un pícnic. ¿Quién hace qué?', model: 'Ich kümmere mich um das Essen. Könntest du die Getränke besorgen?', modelEs: 'Yo me encargo de la comida. ¿Podrías conseguir las bebidas?' },
      { de: 'Ich finde, wir brauchen kein Geschenk.', es: 'Creo que no hace falta regalo.', model: 'Das sehe ich anders. Ein kleines Geschenk wäre nett.', modelEs: 'Yo lo veo de otra manera. Un regalito estaría bien.' },
      { de: 'Also, was haben wir jetzt beschlossen?', es: 'Entonces, ¿en qué hemos quedado?', model: 'Wir treffen uns am Samstag um zehn am Bahnhof, und du bringst die Getränke mit.', modelEs: 'Quedamos el sábado a las diez en la estación y tú traes las bebidas.' }
    ],
    scene: 'Parte 1 del examen: Ivo y tú organizáis la despedida de una compañera que se va a otra ciudad. Acordad cuándo, dónde, el regalo y quién hace qué.',
    turns: [
      { de: 'Maria zieht nächsten Monat um. Wollen wir etwas organisieren?', es: 'Maria se muda el mes que viene. ¿Organizamos algo?', model: 'Ja, unbedingt! Ich schlage vor, dass wir am Freitag nach der Arbeit feiern.', modelEs: '¡Sí, claro! Propongo celebrarlo el viernes después del trabajo.' },
      {
        de: 'Am Freitag sind viele schon weg. Was machen wir da?', es: 'El viernes muchos ya se habrán ido. ¿Qué hacemos?', model: 'Da hast du recht. Dann lieber am Donnerstag. Je mehr Leute kommen, desto besser.', modelEs: 'Tienes razón. Entonces mejor el jueves. Cuanta más gente venga, mejor.',
        alt: { de: 'Gern. Und wo? Im Restaurant?', es: 'Vale. ¿Y dónde? ¿En un restaurante?', model: 'Das wäre schön, allerdings ist es teuer. Wie wäre es mit der Küche im Büro?', modelEs: 'Estaría bien, aunque es caro. ¿Qué tal la cocina de la oficina?' }
      },
      { de: 'Gut. Und was schenken wir ihr?', es: 'Bien. ¿Y qué le regalamos?', model: 'Was hältst du von einem Fotobuch? Jeder könnte ein Foto schicken.', modelEs: '¿Qué te parece un libro de fotos? Cada uno podría mandar una foto.' },
      {
        de: 'Tolle Idee! Wer macht das?', es: '¡Qué buena idea! ¿Quién lo hace?', model: 'Ich kümmere mich um das Fotobuch. Könntest du das Essen bestellen?', modelEs: 'Yo me encargo del libro. ¿Podrías pedir la comida?',
        alt: { de: 'Tolle Idee! Haben wir an alles gedacht?', es: '¡Qué buena idea! ¿Hemos pensado en todo?', model: 'Ich glaube schon. Ich fasse kurz zusammen: Freitag, im Büro, ich mache das Fotobuch und du bestellst das Essen.', modelEs: 'Creo que sí. Resumo: viernes, en la oficina, yo hago el libro y tú pides la comida.' }
      }
    ],
    speech: {
      exam: 'Parte 2, láminas 1 a 3 seguidas', de: 'Sollten Kinder ein eigenes Handy haben? Präsentieren Sie das Thema, Ihre Erfahrungen und die Situation in Ihrem Heimatland.', es: 'Tema: ¿deberían los niños tener móvil propio? Haz seguidas la introducción, tu experiencia y la situación en tu país.', seconds: 110,
      points: ['Lámina 1: tema y partes', 'Lámina 2: tu experiencia', 'Lámina 3: tu país, con un ejemplo'],
      starters: ['Heute möchte ich über das Thema … sprechen.', 'Zuerst berichte ich von meinen Erfahrungen.', 'Als ich ein Kind war, …', 'In meinem Heimatland …'],
      model: 'Guten Tag! Heute möchte ich über das Thema „Sollten Kinder ein eigenes Handy haben?“ sprechen. Zuerst berichte ich von meinen Erfahrungen, danach spreche ich über die Situation in Spanien. Am Ende nenne ich Vor- und Nachteile und sage meine Meinung.\nIch beginne mit meinen Erfahrungen. Als ich ein Kind war, hatte ich kein Handy. Ich habe mit vierzehn Jahren mein erstes Handy bekommen, weil ich allein mit dem Bus zur Schule fahren musste. Ich konnte damit nur telefonieren, aber ich war sehr stolz darauf.\nNun komme ich zu der Situation in meinem Heimatland. In Spanien haben viele Kinder schon mit elf oder zwölf Jahren ein Handy. Meine Nichte hat zum Beispiel eins bekommen, als sie auf die neue Schule gekommen ist. Viele Eltern machen sich Sorgen und diskutieren darüber. In vielen Schulen dürfen Handys nicht mehr benutzt werden.',
      modelEs: '¡Buenos días! Hoy quiero hablar del tema «¿Deberían los niños tener móvil propio?». Primero cuento mis experiencias, después hablo de la situación en España. Al final nombro ventajas y desventajas y doy mi opinión.\nEmpiezo con mis experiencias. De niño no tenía móvil. Me dieron el primero a los catorce años, porque tenía que ir solo en autobús al colegio. Solo podía llamar, pero estaba muy orgulloso.\nPaso a la situación en mi país. En España muchos niños ya tienen móvil a los once o doce años. A mi sobrina, por ejemplo, le dieron uno cuando pasó al nuevo colegio. Muchos padres se preocupan y discuten sobre ello. En muchos colegios ya no se pueden usar los móviles.'
    }
  },
  {
    unitId: 'u23',
    goal: 'Hacer el Sprechen completo',
    pieces: [
      { de: 'Entschuldigung, *könnten Sie die Frage wiederholen?*', es: 'Perdone, ¿podría repetir la pregunta?', swaps: [['🐢', 'etwas langsamer sprechen', 'hablar un poco más despacio', 'könnten Sie etwas langsamer sprechen?'], ['❓', 'Was bedeutet das Wort?', '¿Qué significa la palabra?', 'was bedeutet das Wort?'], ['💭', 'Ich muss kurz überlegen.', 'Tengo que pensarlo un momento.', 'ich muss kurz überlegen.']] },
      { de: 'Nun komme ich zu *meinen Erfahrungen*.', es: 'Paso ahora a mis experiencias.', swaps: [['🇪🇸', 'die Situation in Spanien', 'la situación en España', 'der Situation in Spanien'], ['⚖️', 'die Vor- und Nachteile', 'las ventajas y desventajas', 'den Vor- und Nachteilen'], ['💬', 'meine Meinung', 'mi opinión', 'meiner Meinung']] },
      { de: 'Wenn ich dich richtig verstehe, *möchtest du lieber am Sonntag fahren*.', es: 'Si te entiendo bien, prefieres ir el domingo.', swaps: [['💶', 'Es ist dir zu teuer.', 'Te parece demasiado caro.', 'ist es dir zu teuer'], ['⏰', 'Du hast am Freitag keine Zeit.', 'El viernes no tienes tiempo.', 'hast du am Freitag keine Zeit'], ['🏠', 'Du willst zu Hause bleiben.', 'Quieres quedarte en casa.', 'willst du zu Hause bleiben']] },
      { de: 'Dann halten wir fest: *Samstag um neun am Bahnhof*.', es: 'Entonces quedamos en esto: el sábado a las nueve en la estación.', swaps: [['🛍️', 'du: Essen / ich: Tickets', 'tú: comida / yo: billetes', 'Du kaufst das Essen und ich die Tickets'], ['🚆', 'mit dem Zug fahren', 'ir en tren', 'Wir fahren mit dem Zug'], ['☔', 'bei Regen: Museum', 'si llueve: museo', 'Bei Regen gehen wir ins Museum']] }
    ],
    questions: [
      { de: 'Wie haben Sie sich auf die Prüfung vorbereitet?', es: '¿Cómo se ha preparado para el examen?', model: 'Ich habe jeden Tag gesprochen und mich dabei aufgenommen.', modelEs: 'He hablado todos los días y me he grabado.' },
      { de: 'Sollte man als Erwachsener noch eine neue Sprache lernen?', es: '¿Debería uno aprender otro idioma de adulto?', model: 'Ja, auf jeden Fall. Man lernt zwar langsamer, aber man weiß genau, warum.', modelEs: 'Sí, sin duda. Se aprende más despacio, pero sabes bien por qué.' },
      { de: 'Was halten Sie von Homeoffice?', es: '¿Qué opina del teletrabajo?', model: 'Einerseits spart man Zeit, andererseits fehlt der Kontakt zu den Kollegen.', modelEs: 'Por un lado se ahorra tiempo; por otro, falta el contacto con los compañeros.' },
      { de: 'Hat Ihnen die Präsentation Ihrer Partnerin gefallen?', es: '¿Le ha gustado la presentación de su compañera?', model: 'Ja, sehr. Ich hätte aber noch eine Frage: Wie ist das in ihrem Heimatland?', modelEs: 'Sí, mucho. Pero tengo una pregunta: ¿cómo es en su país?' },
      { de: 'Ich habe Sie nicht ganz verstanden.', es: 'No le he entendido del todo.', model: 'Entschuldigung, ich erkläre es noch einmal mit anderen Worten.', modelEs: 'Perdone, lo explico otra vez con otras palabras.' }
    ],
    scene: 'Parte 1 del examen: tu curso termina y planeáis una excursión de todo el grupo. Acordad el día, el destino, el transporte, la comida y quién se encarga de cada cosa.',
    turns: [
      { de: 'Der Kurs ist bald zu Ende. Wohin könnten wir alle zusammen fahren?', es: 'El curso termina pronto. ¿Adónde podríamos ir todos juntos?', model: 'Wie wäre es, wenn wir nach Luzern fahren? Dort könnten wir am See spazieren gehen.', modelEs: '¿Qué tal si vamos a Lucerna? Allí podríamos pasear junto al lago.' },
      {
        de: 'Schön! Aber einige haben am Wochenende keine Zeit.', es: '¡Qué bien! Pero algunos no tienen tiempo el fin de semana.', model: 'Wenn ich dich richtig verstehe, wäre ein Freitag besser. Passt dir der letzte Freitag im Monat?', modelEs: 'Si te entiendo bien, sería mejor un viernes. ¿Te viene bien el último viernes del mes?',
        alt: { de: 'Schön! Aber die Zugtickets sind sehr teuer.', es: '¡Qué bien! Pero los billetes de tren son muy caros.', model: 'Da hast du recht. In einer Gruppe ist es allerdings billiger. Ich kann mich informieren.', modelEs: 'Tienes razón. Aunque en grupo es más barato. Me puedo informar.' }
      },
      { de: 'Gut. Und wie machen wir das mit dem Essen?', es: 'Bien. ¿Y qué hacemos con la comida?', model: 'Statt ins Restaurant zu gehen, könnten wir ein Picknick machen. Jeder bringt etwas mit.', modelEs: 'En vez de ir a un restaurante, podríamos hacer un pícnic. Cada uno trae algo.' },
      {
        de: 'Einverstanden. Und wer informiert die anderen?', es: 'De acuerdo. ¿Y quién avisa a los demás?', model: 'Das mache ich. Dann halten wir fest: Freitag, mit dem Zug nach Luzern, und jeder bringt etwas mit.', modelEs: 'Lo hago yo. Entonces quedamos en esto: viernes, en tren a Lucerna, y cada uno trae algo.',
        alt: { de: 'Einverstanden. Und was machen wir, wenn es regnet?', es: 'De acuerdo. ¿Y qué hacemos si llueve?', model: 'Dann gehen wir ins Verkehrshaus. Könntest du die Öffnungszeiten prüfen?', modelEs: 'Entonces vamos al Museo del Transporte. ¿Podrías mirar el horario?' }
      }
    ],
    speech: {
      exam: 'Parte 2 completa: las cinco láminas en 3 minutos', de: 'Präsentieren Sie das Thema: „Als Erwachsener eine neue Sprache lernen“.', es: 'Tema: aprender un idioma de adulto. Haz la presentación entera.', seconds: 180,
      points: ['Tema y estructura', 'Tu experiencia', 'La situación en tu país', 'Ventajas, desventajas y opinión', 'Cierre y gracias'],
      starters: ['Heute möchte ich über das Thema … sprechen.', 'Nun komme ich zu …', 'In meinem Heimatland …', 'Einerseits …, andererseits …', 'Vielen Dank für Ihre Aufmerksamkeit!'],
      model: 'Guten Tag! Heute möchte ich über das Thema „Als Erwachsener eine neue Sprache lernen“ sprechen. Zuerst berichte ich von meinen Erfahrungen. Danach spreche ich über mein Heimatland. Dann nenne ich Vor- und Nachteile und sage meine Meinung.\nIch beginne mit meinen Erfahrungen. Ich lerne Deutsch, weil ich in der Schweiz leben möchte. Am Anfang konnte ich zwar schreiben, aber nicht sprechen. Deshalb habe ich angefangen, jeden Tag zehn Minuten laut zu üben. Nach einigen Monaten konnte ich ein kurzes Gespräch führen. Darüber habe ich mich sehr gefreut.\nNun komme ich zu der Situation in Spanien. Bei uns lernen viele Erwachsene Englisch, weil sie es für den Beruf brauchen. Eine Kollegin von mir geht zum Beispiel zweimal pro Woche nach der Arbeit in einen Kurs. Deutsch wird seltener gelernt, obwohl es viele gute Stellen gibt.\nJetzt möchte ich über die Vor- und Nachteile sprechen. Einerseits hat man als Erwachsener ein klares Ziel und lernt mehr über andere Kulturen. Andererseits hat man wegen der Arbeit und der Familie wenig Zeit. Außerdem haben viele Leute Angst, Fehler zu machen. Meiner Meinung nach lohnt es sich trotzdem. Je mehr man spricht, desto sicherer fühlt man sich.\nDamit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Wenn Sie Fragen haben, beantworte ich sie gern.',
      modelEs: '¡Buenos días! Hoy quiero hablar del tema «Aprender un idioma de adulto». Primero cuento mis experiencias. Después hablo de mi país. Luego nombro ventajas y desventajas y doy mi opinión.\nEmpiezo con mis experiencias. Estudio alemán porque quiero vivir en Suiza. Al principio sabía escribir, pero no hablar. Por eso empecé a practicar en voz alta diez minutos al día. Tras unos meses podía mantener una conversación corta. Me alegré mucho.\nPaso a la situación en España. Allí muchos adultos aprenden inglés porque lo necesitan para el trabajo. Una compañera mía, por ejemplo, va a un curso dos veces por semana después del trabajo. El alemán se estudia menos, aunque hay muchos buenos puestos.\nAhora quiero hablar de las ventajas y desventajas. Por un lado, de adulto tienes un objetivo claro y aprendes más sobre otras culturas. Por otro lado, tienes poco tiempo por el trabajo y la familia. Además, a mucha gente le da miedo equivocarse. En mi opinión, aun así vale la pena. Cuanto más hablas, más seguro te sientes.\nCon esto termino mi presentación. ¡Muchas gracias por su atención! Si tienen preguntas, las respondo con gusto.'
    }
  }
];
