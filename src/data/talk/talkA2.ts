import type { TalkLesson } from '../../types';

/** Conversaciones de A2: dos o tres frases, y al final una respuesta más larga con opinión, motivo y ejemplo. */
export const TALK_A2: TalkLesson[] = [
  {
    unitId: 'a2-u8',
    goal: 'Contar qué hiciste',
    pieces: [
      { de: 'Zuerst *habe ich gearbeitet*.', es: 'Primero trabajé.', swaps: [['📞', 'telefonieren', 'hablar por teléfono', 'habe ich telefoniert'], ['🛒', 'einkaufen gehen', 'ir a comprar', 'bin ich einkaufen gegangen'], ['🍳', 'kochen', 'cocinar', 'habe ich gekocht']] },
      { de: 'Danach *war ich im Büro*.', es: 'Después estuve en la oficina.', swaps: [['😴', 'müde sein', 'estar cansado', 'war ich müde'], ['🏠', 'zu Hause sein', 'estar en casa', 'war ich zu Hause'], ['⏰', 'keine Zeit haben', 'no tener tiempo', 'hatte ich keine Zeit']] },
      { de: 'Ich habe *den Termin* vergessen.', es: 'Olvidé la cita.', swaps: [['🔑', 'der Schlüssel', 'la llave', 'den Schlüssel'], ['📱', 'das Handy', 'el móvil', 'das Handy'], ['👤', 'sein Name', 'su nombre', 'seinen Namen']] },
      { de: 'Es war *sehr schön*.', es: 'Fue muy bonito.', swaps: [['🥱', 'langweilig', 'aburrido'], ['😮‍💨', 'anstrengend', 'agotador'], ['💸', 'ziemlich teuer', 'bastante caro']] }
    ],
    questions: [
      { de: 'Wie war dein Wochenende?', es: '¿Qué tal el fin de semana?', model: 'Es war schön. Ich bin nach Luzern gefahren.', modelEs: 'Fue bonito. Fui a Lucerna.' },
      { de: 'Was hast du gestern Abend gemacht?', es: '¿Qué hiciste ayer por la noche?', model: 'Zuerst habe ich gekocht, danach habe ich gelesen.', modelEs: 'Primero cociné, después leí.' },
      { de: 'Wo warst du heute Morgen?', es: '¿Dónde estabas esta mañana?', model: 'Ich war im Büro. Ich hatte eine Besprechung.', modelEs: 'Estaba en la oficina. Tenía una reunión.' },
      { de: 'Hast du schon einmal etwas Wichtiges vergessen?', es: '¿Has olvidado alguna vez algo importante?', model: 'Ja, ich habe einmal meinen Pass vergessen.', modelEs: 'Sí, una vez olvidé el pasaporte.' },
      { de: 'Wie war dein erster Tag im Deutschkurs?', es: '¿Cómo fue tu primer día en el curso de alemán?', model: 'Es war anstrengend, aber die Leute waren nett.', modelEs: 'Fue agotador, pero la gente era simpática.' }
    ],
    scene: 'Lunes por la mañana. Tu compañera Rita te pregunta por el fin de semana.',
    turns: [
      { de: 'Guten Morgen! Wie war dein Wochenende?', es: '¡Buenos días! ¿Qué tal el fin de semana?', model: 'Sehr schön, danke. Ich bin in die Berge gefahren.', modelEs: 'Muy bien, gracias. Fui a la montaña.' },
      {
        de: 'Toll! Und was hast du dort gemacht?', es: '¡Qué bien! ¿Y qué hiciste allí?', model: 'Zuerst bin ich gewandert, danach habe ich gut gegessen.', modelEs: 'Primero hice senderismo, después comí bien.',
        alt: { de: 'Toll! Mit wem bist du gefahren?', es: '¡Qué bien! ¿Con quién fuiste?', model: 'Mit einem Freund. Wir sind mit dem Zug gefahren.', modelEs: 'Con un amigo. Fuimos en tren.' }
      },
      { de: 'Und wie war das Wetter?', es: '¿Y qué tal el tiempo?', model: 'Am Samstag war es gut, aber am Sonntag hat es geregnet.', modelEs: 'El sábado fue bueno, pero el domingo llovió.' },
      {
        de: 'Schade! Warst du danach sehr müde?', es: '¡Qué pena! ¿Estabas muy cansado después?', model: 'Ja, sehr. Und du? Was hast du gemacht?', modelEs: 'Sí, mucho. ¿Y tú? ¿Qué hiciste?',
        alt: { de: 'Schade! War es teuer?', es: '¡Qué pena! ¿Fue caro?', model: 'Nein, nicht sehr. Und wie war dein Wochenende?', modelEs: 'No, no mucho. ¿Y qué tal tu fin de semana?' }
      }
    ],
    speech: {
      de: 'Erzählen Sie von Ihrem letzten Wochenende.', es: 'Cuenta tu último fin de semana.', seconds: 30,
      points: ['Dónde estuviste', 'Qué hiciste primero', 'Qué hiciste después', 'Cómo fue'],
      starters: ['Am Wochenende war ich …', 'Zuerst …', 'Danach …', 'Es war …'],
      model: 'Am Wochenende war ich zu Hause. Zuerst habe ich lange geschlafen und eingekauft. Danach habe ich mit Freunden gekocht. Am Sonntag bin ich spazieren gegangen. Es war sehr schön.',
      modelEs: 'El fin de semana estuve en casa. Primero dormí mucho e hice la compra. Después cociné con amigos. El domingo salí a pasear. Fue muy bonito.'
    }
  },
  {
    unitId: 'a2-u9',
    goal: 'Hablar de tu casa',
    pieces: [
      { de: 'Das Sofa steht neben *dem Fenster*.', es: 'El sofá está al lado de la ventana.', swaps: [['🚪', 'die Tür', 'la puerta', 'der Tür'], ['🛏️', 'das Bett', 'la cama', 'dem Bett'], ['🪑', 'der Tisch', 'la mesa', 'dem Tisch']] },
      { de: 'Stell die Lampe bitte auf *den Tisch*!', es: '¡Pon la lámpara en la mesa, por favor!', swaps: [['📚', 'das Regal', 'la estantería', 'das Regal'], ['🪵', 'der Boden', 'el suelo', 'den Boden'], ['🗄️', 'der Schrank', 'el armario', 'den Schrank']] },
      { de: 'Ich helfe *dir* gern.', es: 'Te ayudo con gusto.', swaps: [['👨', 'er', 'él', 'ihm'], ['👩', 'sie', 'ella', 'ihr'], ['🧑‍💼', 'Sie', 'usted', 'Ihnen']] },
      { de: 'Am Abend bin ich gern *im Park*.', es: 'Por la tarde me gusta estar en el parque.', swaps: [['🍳', 'die Küche', 'la cocina', 'in der Küche'], ['🌿', 'der Balkon', 'el balcón', 'auf dem Balkon'], ['🏞️', 'der See', 'el lago', 'am See']] }
    ],
    questions: [
      { de: 'Wie ist deine Wohnung?', es: '¿Cómo es tu piso?', model: 'Sie ist klein, aber schön. Sie hat zwei Zimmer.', modelEs: 'Es pequeño, pero bonito. Tiene dos habitaciones.' },
      { de: 'Was steht in deinem Zimmer?', es: '¿Qué hay en tu habitación?', model: 'In meinem Zimmer stehen ein Bett und ein Tisch.', modelEs: 'En mi habitación hay una cama y una mesa.' },
      { de: 'Wo bist du zu Hause am liebsten?', es: '¿Dónde te gusta más estar en casa?', model: 'Am liebsten bin ich in der Küche.', modelEs: 'Donde más me gusta estar es en la cocina.' },
      { de: 'Kannst du mir beim Umzug helfen?', es: '¿Me puedes ayudar con la mudanza?', model: 'Ja, ich helfe dir gern. Wann?', modelEs: 'Sí, te ayudo con gusto. ¿Cuándo?' },
      { de: 'Was gefällt dir in deiner Stadt?', es: '¿Qué te gusta de tu ciudad?', model: 'Mir gefällt der Park im Zentrum.', modelEs: 'Me gusta el parque del centro.' }
    ],
    scene: 'Ida te ayuda a colocar las cosas en tu piso nuevo.',
    turns: [
      { de: 'Schöne Wohnung! Wohin soll ich die Lampe stellen?', es: '¡Qué piso más bonito! ¿Dónde pongo la lámpara?', model: 'Auf den Tisch, bitte.', modelEs: 'En la mesa, por favor.' },
      {
        de: 'Gut. Und wohin kommen die Bücher?', es: 'Vale. ¿Y dónde van los libros?', model: 'Stell sie bitte ins Regal.', modelEs: 'Ponlos en la estantería, por favor.',
        alt: { de: 'Gut. Und wo ist die Küche?', es: 'Vale. ¿Y dónde está la cocina?', model: 'Die Küche ist neben dem Bad.', modelEs: 'La cocina está al lado del baño.' }
      },
      { de: 'Gefällt dir die Wohnung?', es: '¿Te gusta el piso?', model: 'Ja, sie gefällt mir sehr. Sie hat einen Balkon.', modelEs: 'Sí, me gusta mucho. Tiene balcón.' },
      {
        de: 'Und wie sind die Nachbarn?', es: '¿Y qué tal los vecinos?', model: 'Sie sind nett. Sie haben mir gestern geholfen.', modelEs: 'Son simpáticos. Ayer me ayudaron.',
        alt: { de: 'Und wo kaufst du hier ein?', es: '¿Y dónde haces la compra aquí?', model: 'Es gibt einen Supermarkt neben dem Bahnhof.', modelEs: 'Hay un supermercado al lado de la estación.' }
      }
    ],
    speech: {
      de: 'Wie wohnen Sie?', es: '¿Cómo es tu casa?', seconds: 30,
      points: ['Dónde vives y con quién', 'Cómo es el piso', 'Qué hay en tu habitación', 'Qué te gusta más'],
      starters: ['Ich wohne in …', 'Die Wohnung hat …', 'In meinem Zimmer steht …', 'Mir gefällt …'],
      model: 'Ich wohne mit meiner Familie in einer Wohnung im Zentrum. Die Wohnung hat drei Zimmer und einen Balkon. In meinem Zimmer steht ein Tisch neben dem Fenster. Dort lerne ich Deutsch. Mir gefällt die Küche, weil sie groß ist.',
      modelEs: 'Vivo con mi familia en un piso del centro. El piso tiene tres habitaciones y balcón. En mi habitación hay una mesa al lado de la ventana. Allí estudio alemán. Me gusta la cocina porque es grande.'
    }
  },
  {
    unitId: 'a2-u10',
    goal: 'Dar tu opinión con un motivo',
    pieces: [
      { de: 'Ich glaube, dass *das eine gute Idee ist*.', es: 'Creo que es una buena idea.', swaps: [['💸', 'Das ist zu teuer.', 'Es demasiado caro.', 'das zu teuer ist'], ['🧩', 'Das ist schwierig.', 'Es difícil.', 'das schwierig ist'], ['👍', 'Das funktioniert.', 'Funciona.', 'das funktioniert']] },
      { de: 'Ich arbeite gern zu Hause, weil *ich dort Ruhe habe*.', es: 'Me gusta trabajar en casa porque allí tengo tranquilidad.', swaps: [['⏱️', 'Ich spare Zeit.', 'Ahorro tiempo.', 'ich Zeit spare'], ['🌅', 'Ich kann länger schlafen.', 'Puedo dormir más.', 'ich länger schlafen kann'], ['🍳', 'Ich kann kochen.', 'Puedo cocinar.', 'ich kochen kann']] },
      { de: 'Wenn ich Zeit habe, *lese ich*.', es: 'Cuando tengo tiempo, leo.', swaps: [['🏃', 'Sport machen', 'hacer deporte', 'mache ich Sport'], ['👥', 'Freunde treffen', 'quedar con amigos', 'treffe ich Freunde'], ['🍿', 'Filme sehen', 'ver películas', 'sehe ich Filme']] },
      { de: 'Es regnet, deshalb *bleibe ich zu Hause*.', es: 'Llueve, por eso me quedo en casa.', swaps: [['🚌', 'den Bus nehmen', 'coger el autobús', 'nehme ich den Bus'], ['🚶', 'nicht spazieren gehen', 'no salir a pasear', 'gehe ich nicht spazieren'], ['🎬', 'ins Kino gehen', 'ir al cine', 'gehe ich ins Kino']] }
    ],
    questions: [
      { de: 'Arbeiten Sie lieber zu Hause oder im Büro?', es: '¿Prefiere trabajar en casa o en la oficina?', model: 'Ich arbeite lieber zu Hause, weil ich dort Ruhe habe.', modelEs: 'Prefiero trabajar en casa, porque allí tengo tranquilidad.' },
      { de: 'Lernen Sie lieber allein oder mit anderen?', es: '¿Prefiere estudiar solo o con otros?', model: 'Lieber mit anderen, weil es mehr Spaß macht. Und Sie?', modelEs: 'Mejor con otros, porque es más divertido. ¿Y usted?' },
      { de: 'Was machst du, wenn du frei hast?', es: '¿Qué haces cuando tienes libre?', model: 'Wenn ich frei habe, treffe ich Freunde.', modelEs: 'Cuando tengo libre, quedo con amigos.' },
      { de: 'Glaubst du, dass Deutsch schwer ist?', es: '¿Crees que el alemán es difícil?', model: 'Ja, aber ich glaube, dass es mit der Zeit leichter wird.', modelEs: 'Sí, pero creo que con el tiempo se hace más fácil.' },
      { de: 'Warum möchtest du in der Schweiz leben?', es: '¿Por qué quieres vivir en Suiza?', model: 'Weil es dort gute Arbeit gibt und mir die Berge gefallen.', modelEs: 'Porque allí hay buen trabajo y me gustan las montañas.' }
    ],
    scene: 'Olga y tú habláis de trabajo en la cafetería.',
    turns: [
      { de: 'Meine Firma ist sehr weit weg. Arbeitest du lieber zu Hause?', es: 'Mi empresa está muy lejos. ¿Tú prefieres trabajar en casa?', model: 'Ja, weil ich dann Zeit spare. Und du?', modelEs: 'Sí, porque así ahorro tiempo. ¿Y tú?' },
      { de: 'Ich bin lieber im Büro. Zu Hause fehlen mir die Kollegen.', es: 'Yo prefiero la oficina. En casa echo de menos a los compañeros.', model: 'Das verstehe ich. Aber im Büro ist es oft laut.', modelEs: 'Lo entiendo. Pero en la oficina suele haber ruido.' },
      {
        de: 'Stimmt. Glaubst du, dass zwei Tage zu Hause genug sind?', es: 'Es verdad. ¿Crees que dos días en casa son suficientes?', model: 'Ja, ich glaube, dass das eine gute Lösung ist.', modelEs: 'Sí, creo que es una buena solución.',
        alt: { de: 'Stimmt. Und was machst du, wenn du Fragen hast?', es: 'Es verdad. ¿Y qué haces cuando tienes dudas?', model: 'Wenn ich Fragen habe, rufe ich einen Kollegen an.', modelEs: 'Cuando tengo dudas, llamo a un compañero.' }
      },
      {
        de: 'Suchst du auch eine neue Stelle?', es: '¿Tú también buscas otro trabajo?', model: 'Ja, ich möchte in der Schweiz arbeiten, deshalb lerne ich Deutsch.', modelEs: 'Sí, quiero trabajar en Suiza, por eso estudio alemán.',
        alt: { de: 'Hast du dich schon um eine Stelle beworben?', es: '¿Ya has solicitado algún puesto?', model: 'Nein, noch nicht, weil ich zuerst die Prüfung machen möchte.', modelEs: 'No, todavía no, porque antes quiero hacer el examen.' }
      }
    ],
    speech: {
      de: 'Arbeiten Sie lieber zu Hause oder im Büro?', es: '¿Prefieres trabajar en casa o en la oficina? Usa los cuatro pasos.', seconds: 40,
      points: ['Tu opinión', 'El motivo', 'Un ejemplo', 'Pregunta de vuelta'],
      starters: ['Ich arbeite lieber …', 'weil …', 'Zum Beispiel …', 'Und Sie?'],
      model: 'Ich arbeite lieber zu Hause, weil ich dort Ruhe habe. Zum Beispiel kann ich am Morgen zwei Stunden ohne Telefon arbeiten. Außerdem spare ich viel Zeit, weil ich nicht mit dem Bus fahren muss. Und Sie? Arbeiten Sie lieber im Büro?',
      modelEs: 'Prefiero trabajar en casa, porque allí tengo tranquilidad. Por ejemplo, por la mañana puedo trabajar dos horas sin teléfono. Además ahorro mucho tiempo, porque no tengo que ir en autobús. ¿Y usted? ¿Prefiere trabajar en la oficina?'
    }
  },
  {
    unitId: 'a2-u11',
    goal: 'Decir cómo estás y aconsejar',
    pieces: [
      { de: 'Mir tut *der Kopf* weh.', es: 'Me duele la cabeza.', swaps: [['🦷', 'der Zahn', 'el diente', 'der Zahn'], ['🦵', 'das Bein', 'la pierna', 'das Bein'], ['🔙', 'der Rücken', 'la espalda', 'der Rücken']] },
      { de: 'Du solltest *mehr schlafen*.', es: 'Deberías dormir más.', swaps: [['🍵', 'viel Tee trinken', 'beber mucho té'], ['👩‍⚕️', 'zum Arzt gehen', 'ir al médico'], ['🛋️', 'dich ausruhen', 'descansar']] },
      { de: 'Ich fühle mich *nicht gut*.', es: 'No me encuentro bien.', swaps: [['🙂', 'viel besser', 'mucho mejor'], ['🥱', 'müde', 'cansado'], ['😰', 'gestresst', 'estresado']] },
      { de: '*Ruf mich morgen an*!', es: '¡Llámame mañana!', swaps: [['🤝', 'mir helfen', 'ayudarme', 'Hilf mir morgen'], ['🚗', 'mich abholen', 'recogerme', 'Hol mich morgen ab'], ['✉️', 'mir schreiben', 'escribirme', 'Schreib mir morgen']] }
    ],
    questions: [
      { de: 'Wie fühlst du dich heute?', es: '¿Cómo te encuentras hoy?', model: 'Ich fühle mich gut, aber ein bisschen müde.', modelEs: 'Me encuentro bien, pero un poco cansado.' },
      { de: 'Was machst du, wenn du Kopfschmerzen hast?', es: '¿Qué haces cuando te duele la cabeza?', model: 'Ich trinke viel Wasser und ruhe mich aus.', modelEs: 'Bebo mucha agua y descanso.' },
      { de: 'Ich schlafe schlecht. Was soll ich machen?', es: 'Duermo mal. ¿Qué hago?', model: 'Du solltest am Abend keinen Kaffee trinken.', modelEs: 'No deberías beber café por la noche.' },
      { de: 'Wie entspannst du dich nach der Arbeit?', es: '¿Cómo te relajas después del trabajo?', model: 'Ich gehe spazieren oder höre Musik.', modelEs: 'Salgo a pasear o escucho música.' },
      { de: 'Machst du genug Sport?', es: '¿Haces suficiente deporte?', model: 'Nein, ich sollte mich mehr bewegen.', modelEs: 'No, debería moverme más.' }
    ],
    scene: 'Llamas a tu jefa porque estás enfermo.',
    turns: [
      { de: 'Guten Morgen, hier Keller. Was ist los?', es: 'Buenos días, soy Keller. ¿Qué pasa?', model: 'Guten Morgen, Frau Keller. Ich fühle mich nicht gut und kann heute nicht kommen.', modelEs: 'Buenos días, señora Keller. No me encuentro bien y hoy no puedo ir.' },
      {
        de: 'Oh, das tut mir leid. Was haben Sie denn?', es: 'Vaya, lo siento. ¿Qué tiene?', model: 'Ich habe Fieber und mir tut der Hals weh.', modelEs: 'Tengo fiebre y me duele la garganta.',
        alt: { de: 'Oh, das tut mir leid. Seit wann sind Sie krank?', es: 'Vaya, lo siento. ¿Desde cuándo está enfermo?', model: 'Seit gestern Abend. Ich habe mich erkältet.', modelEs: 'Desde ayer por la noche. Me he resfriado.' }
      },
      { de: 'Sie sollten zum Arzt gehen.', es: 'Debería ir al médico.', model: 'Ja, ich habe heute um elf einen Termin.', modelEs: 'Sí, tengo cita hoy a las once.' },
      {
        de: 'Gut. Rufen Sie mich danach bitte an!', es: 'Bien. ¡Llámeme después, por favor!', model: 'Natürlich, ich rufe Sie am Nachmittag an. Danke!', modelEs: 'Claro, la llamo por la tarde. ¡Gracias!',
        alt: { de: 'Gut. Und wer macht heute Ihre Arbeit?', es: 'Bien. ¿Y quién hace hoy su trabajo?', model: 'Mein Kollege kann mir helfen. Ich habe ihn schon angerufen.', modelEs: 'Mi compañero me puede ayudar. Ya lo he llamado.' }
      }
    ],
    speech: {
      de: 'Was machen Sie, um gesund zu bleiben?', es: '¿Qué haces para estar sano?', seconds: 40,
      points: ['Qué haces normalmente', 'Un ejemplo', 'Qué deberías cambiar', 'Pregunta de vuelta'],
      starters: ['Ich bewege mich …', 'Zum Beispiel …', 'Ich sollte …', 'Und Sie?'],
      model: 'Ich bewege mich viel und schlafe genug. Zum Beispiel gehe ich jeden Tag zu Fuß zur Arbeit. Wenn ich gestresst bin, entspanne ich mich mit Musik. Aber ich sollte weniger Kaffee trinken, weil ich danach schlecht schlafe. Und Sie? Machen Sie Sport?',
      modelEs: 'Me muevo mucho y duermo lo suficiente. Por ejemplo, voy a pie al trabajo todos los días. Cuando estoy estresado, me relajo con música. Pero debería beber menos café, porque luego duermo mal. ¿Y usted? ¿Hace deporte?'
    }
  },
  {
    unitId: 'a2-u12',
    goal: 'Pedir información con educación',
    pieces: [
      { de: 'Könnten Sie mir sagen, *wann der Zug fährt*?', es: '¿Podría decirme cuándo sale el tren?', swaps: [['💶', 'Was kostet das?', '¿Cuánto cuesta?', 'was das kostet'], ['📍', 'Wo ist das Büro?', '¿Dónde está la oficina?', 'wo das Büro ist'], ['🛗', 'Gibt es einen Lift?', '¿Hay ascensor?', 'ob es einen Lift gibt']] },
      { de: 'Ich weiß nicht, ob *er Zeit hat*.', es: 'No sé si tiene tiempo.', swaps: [['🚶', 'Sie kommt heute.', 'Viene hoy.', 'sie heute kommt'], ['🏪', 'Der Laden ist offen.', 'La tienda está abierta.', 'der Laden offen ist'], ['📦', 'Das Paket ist da.', 'El paquete ha llegado.', 'das Paket da ist']] },
      { de: 'Ich schicke *Ihnen das Foto*.', es: 'Le mando la foto.', swaps: [['📄', 'du, der Vertrag', 'a ti, el contrato', 'dir den Vertrag'], ['✉️', 'er, die E-Mail', 'a él, el correo', 'ihm die E-Mail'], ['📍', 'sie, die Adresse', 'a ella, la dirección', 'ihr die Adresse']] },
      { de: 'Seit *einer Woche* ist die Heizung kaputt.', es: 'La calefacción lleva una semana rota.', swaps: [['📅', 'der Montag', 'el lunes', 'Montag'], ['🗓️', 'der Monat', 'el mes', 'einem Monat'], ['', '2 Tage', 'dos días', 'zwei Tagen']] }
    ],
    questions: [
      { de: 'Wissen Sie, wann der nächste Bus fährt?', es: '¿Sabe cuándo sale el próximo autobús?', model: 'Nein, ich weiß leider nicht, wann er fährt.', modelEs: 'No, no sé cuándo sale, lo siento.' },
      { de: 'Seit wann lernen Sie Deutsch?', es: '¿Desde cuándo estudia alemán?', model: 'Seit einem Jahr.', modelEs: 'Desde hace un año.' },
      { de: 'Bei wem wohnen Sie?', es: '¿En casa de quién vive?', model: 'Ich wohne bei meinen Eltern.', modelEs: 'Vivo en casa de mis padres.' },
      { de: 'Könnten Sie mir Ihre E-Mail-Adresse geben?', es: '¿Podría darme su correo electrónico?', model: 'Natürlich, ich schreibe sie Ihnen auf.', modelEs: 'Claro, se lo apunto.' },
      { de: 'Was fragen Sie, wenn Sie eine Wohnung suchen?', es: '¿Qué pregunta cuando busca piso?', model: 'Ich frage, was sie kostet und ob sie noch frei ist.', modelEs: 'Pregunto cuánto cuesta y si sigue libre.' }
    ],
    scene: 'Llamas a la administración de tu edificio: la calefacción no funciona.',
    turns: [
      { de: 'Verwaltung Kunz, guten Tag. Was kann ich für Sie tun?', es: 'Administración Kunz, buenos días. ¿Qué puedo hacer por usted?', model: 'Guten Tag, hier ist Vidal. Meine Heizung ist kaputt.', modelEs: 'Buenos días, soy Vidal. Mi calefacción está rota.' },
      {
        de: 'Seit wann funktioniert sie nicht?', es: '¿Desde cuándo no funciona?', model: 'Seit zwei Tagen. Es ist sehr kalt.', modelEs: 'Desde hace dos días. Hace mucho frío.',
        alt: { de: 'In welchem Stock wohnen Sie?', es: '¿En qué piso vive?', model: 'Im dritten Stock. Könnte heute jemand kommen?', modelEs: 'En el tercero. ¿Podría venir alguien hoy?' }
      },
      { de: 'Ich schicke Ihnen einen Techniker.', es: 'Le mando un técnico.', model: 'Danke! Könnten Sie mir sagen, wann er kommt?', modelEs: '¡Gracias! ¿Podría decirme cuándo viene?' },
      {
        de: 'Morgen um neun. Sind Sie dann zu Hause?', es: 'Mañana a las nueve. ¿Estará en casa?', model: 'Nein, aber mein Nachbar kann ihm die Tür öffnen.', modelEs: 'No, pero mi vecino le puede abrir la puerta.',
        alt: { de: 'Morgen um neun. Könnten Sie mir vorher ein Foto schicken?', es: 'Mañana a las nueve. ¿Podría mandarme antes una foto?', model: 'Natürlich, ich schicke es Ihnen sofort.', modelEs: 'Claro, se la mando ahora mismo.' }
      }
    ],
    speech: {
      de: 'Sie suchen eine Wohnung. Rufen Sie den Vermieter an.', es: 'Buscas piso: llama al dueño y déjale un mensaje.', seconds: 40,
      points: ['Saluda y di por qué llamas', 'Preséntate', 'Dos preguntas educadas', 'Despídete'],
      starters: ['Guten Tag, mein Name ist …', 'Ich rufe wegen … an', 'Könnten Sie mir sagen, ob …?', 'Vielen Dank und …'],
      model: 'Guten Tag, mein Name ist Pablo Vidal. Ich rufe wegen der Wohnung an. Ich komme aus Spanien und arbeite seit einem Monat in Zürich. Könnten Sie mir sagen, ob die Wohnung noch frei ist? Ich möchte auch wissen, wann ich sie sehen kann. Vielen Dank und auf Wiederhören!',
      modelEs: 'Buenos días, me llamo Pablo Vidal. Llamo por el piso. Soy de España y trabajo en Zúrich desde hace un mes. ¿Podría decirme si el piso sigue libre? También me gustaría saber cuándo puedo verlo. ¡Muchas gracias y adiós!'
    }
  },
  {
    unitId: 'a2-u13',
    goal: 'Comparar y explicar tus planes',
    pieces: [
      { de: 'Der Zug ist *schneller* als das Auto.', es: 'El tren es más rápido que el coche.', swaps: [['💶', 'billig', 'barato', 'billiger'], ['🛋️', 'bequem', 'cómodo', 'bequemer'], ['👍', 'gut', 'bueno', 'besser']] },
      { de: 'Am liebsten *wohne ich in der Stadt*.', es: 'Lo que más me gusta es vivir en la ciudad.', swaps: [['🏊', 'schwimmen', 'nadar', 'schwimme ich'], ['🚆', 'mit dem Zug reisen', 'viajar en tren', 'reise ich mit dem Zug'], ['🍝', 'Pasta essen', 'comer pasta', 'esse ich Pasta']] },
      { de: 'Gestern musste ich *arbeiten*.', es: 'Ayer tuve que trabajar.', swaps: [['🧹', 'die Wohnung putzen', 'limpiar el piso'], ['👩‍⚕️', 'zum Arzt gehen', 'ir al médico'], ['⏳', 'lange warten', 'esperar mucho']] },
      { de: 'Ich würde gern *in Bern wohnen*.', es: 'Me gustaría vivir en Berna.', swaps: [['✈️', 'mehr reisen', 'viajar más'], ['🗣️', 'besser Deutsch sprechen', 'hablar mejor alemán'], ['🚲', 'ein Velo kaufen', 'comprar una bici']] }
    ],
    questions: [
      { de: 'Leben Sie lieber in der Stadt oder auf dem Land?', es: '¿Prefiere vivir en la ciudad o en el campo?', model: 'Lieber auf dem Land, weil es ruhiger und billiger ist.', modelEs: 'En el campo, porque es más tranquilo y barato.' },
      { de: 'Fahren Sie lieber mit dem Auto oder mit dem Zug?', es: '¿Prefiere ir en coche o en tren?', model: 'Mit dem Zug, weil er bequemer ist als das Auto.', modelEs: 'En tren, porque es más cómodo que el coche.' },
      { de: 'Was wolltest du als Kind werden?', es: '¿Qué querías ser de niño?', model: 'Ich wollte Pilot werden.', modelEs: 'Quería ser piloto.' },
      { de: 'Was würdest du gern lernen?', es: '¿Qué te gustaría aprender?', model: 'Ich würde gern Ski fahren lernen.', modelEs: 'Me gustaría aprender a esquiar.' },
      { de: 'Ist das Leben in der Schweiz teurer als in Spanien?', es: '¿La vida en Suiza es más cara que en España?', model: 'Ja, viel teurer. Aber man verdient auch mehr.', modelEs: 'Sí, mucho más cara. Pero también se gana más.' }
    ],
    scene: 'Kim y tú buscáis piso para compartir y miráis dos anuncios.',
    turns: [
      { de: 'Schau mal: Diese Wohnung ist im Zentrum, die andere am See. Welche gefällt dir besser?', es: 'Mira: este piso está en el centro y el otro junto al lago. ¿Cuál te gusta más?', model: 'Die Wohnung am See gefällt mir besser, weil sie ruhiger ist.', modelEs: 'Me gusta más el del lago, porque es más tranquilo.' },
      {
        de: 'Aber sie ist teurer als die im Zentrum.', es: 'Pero es más caro que el del centro.', model: 'Das stimmt, aber sie ist auch größer.', modelEs: 'Es verdad, pero también es más grande.',
        alt: { de: 'Aber sie ist weiter weg von der Arbeit.', es: 'Pero está más lejos del trabajo.', model: 'Das stimmt, aber mit dem Zug sind es nur zehn Minuten.', modelEs: 'Es verdad, pero en tren son solo diez minutos.' }
      },
      { de: 'Warum bist du gestern nicht zur Besichtigung gekommen?', es: '¿Por qué no viniste ayer a la visita?', model: 'Ich musste arbeiten und konnte nicht früher gehen.', modelEs: 'Tuve que trabajar y no pude salir antes.' },
      {
        de: 'Kein Problem. Wann würdest du sie gern sehen?', es: 'No pasa nada. ¿Cuándo te gustaría verlo?', model: 'Am Samstag würde es mir gut passen. Und dir?', modelEs: 'El sábado me vendría bien. ¿Y a ti?',
        alt: { de: 'Kein Problem. Was ist für dich am wichtigsten?', es: 'No pasa nada. ¿Qué es lo más importante para ti?', model: 'Am wichtigsten ist für mich ein eigenes Zimmer.', modelEs: 'Lo más importante para mí es tener mi propia habitación.' }
      }
    ],
    speech: {
      de: 'Leben Sie lieber in der Stadt oder auf dem Land?', es: '¿Prefieres vivir en la ciudad o en el campo?', seconds: 45,
      points: ['Tu opinión', 'Dos comparaciones', 'Un ejemplo tuyo', 'Pregunta de vuelta'],
      starters: ['Ich lebe lieber …', 'Dort ist es … als …', 'Früher musste ich …', 'Und Sie?'],
      model: 'Ich lebe lieber in der Stadt, weil dort mehr los ist als auf dem Land. Die Wege sind kürzer und man findet leichter Arbeit. Früher musste ich immer mit dem Auto fahren, jetzt gehe ich zu Fuß. Natürlich sind die Wohnungen teurer. Später würde ich gern in einem Dorf am See wohnen. Und Sie?',
      modelEs: 'Prefiero vivir en la ciudad, porque hay más ambiente que en el campo. Las distancias son más cortas y se encuentra trabajo más fácilmente. Antes siempre tenía que ir en coche, ahora voy a pie. Claro, los pisos son más caros. Más adelante me gustaría vivir en un pueblo junto al lago. ¿Y usted?'
    }
  },
  {
    unitId: 'a2-u14',
    goal: 'Planear algo con otra persona',
    pieces: [
      { de: 'Wollen wir *am Samstag wandern*?', es: '¿Hacemos senderismo el sábado?', swaps: [['🎁', 'zusammen ein Geschenk kaufen', 'comprar juntos un regalo'], ['🚆', 'mit dem Zug fahren', 'ir en tren'], ['🍽️', 'etwas zu essen mitnehmen', 'llevar algo de comer']] },
      { de: 'Obwohl *es regnet*, gehe ich raus.', es: 'Aunque llueve, salgo.', swaps: [['🥱', 'Ich bin müde.', 'Estoy cansado.', 'ich müde bin'], ['⏰', 'Ich habe wenig Zeit.', 'Tengo poco tiempo.', 'ich wenig Zeit habe'], ['🥶', 'Es ist kalt.', 'Hace frío.', 'es kalt ist']] },
      { de: 'Ich freue mich auf *das Wochenende*.', es: 'Tengo ganas de que llegue el fin de semana.', swaps: [['🏖️', 'der Urlaub', 'las vacaciones', 'den Urlaub'], ['🎉', 'die Party', 'la fiesta', 'die Party'], ['🏞️', 'der Ausflug', 'la excursión', 'den Ausflug']] },
      { de: 'Das ist eine gute Idee, *aber es ist zu teuer*.', es: 'Es una buena idea, pero es demasiado caro.', swaps: [['📏', 'zu weit', 'demasiado lejos', 'aber es ist zu weit'], ['🕘', 'zu spät', 'demasiado tarde', 'aber es ist zu spät'], ['🙅', 'Ich kann da nicht.', 'Ahí no puedo.', 'aber ich kann da nicht']] }
    ],
    questions: [
      { de: 'Worauf freust du dich gerade?', es: '¿Qué te hace ilusión ahora?', model: 'Ich freue mich auf den Urlaub.', modelEs: 'Me hacen ilusión las vacaciones.' },
      { de: 'Wollen wir am Sonntag einen Ausflug machen?', es: '¿Hacemos una excursión el domingo?', model: 'Gute Idee! Wohin wollen wir fahren?', modelEs: '¡Buena idea! ¿Adónde vamos?' },
      { de: 'Wer bringt das Essen mit?', es: '¿Quién trae la comida?', model: 'Ich bringe Brot und Käse mit. Und du?', modelEs: 'Yo traigo pan y queso. ¿Y tú?' },
      { de: 'Wir wollen am Samstag wandern. Und wenn es regnet?', es: 'Queremos hacer senderismo el sábado. ¿Y si llueve?', model: 'Dann gehen wir ins Museum.', modelEs: 'Entonces vamos al museo.' },
      { de: 'Machst du Sport, obwohl du viel arbeitest?', es: '¿Haces deporte aunque trabajas mucho?', model: 'Ja, ich gehe trotzdem zweimal pro Woche joggen.', modelEs: 'Sí, aun así salgo a correr dos veces por semana.' }
    ],
    scene: 'Como en la parte 1 del examen: Pia y tú planeáis una excursión. Poneos de acuerdo en el lugar, el transporte, la comida y la hora.',
    turns: [
      { de: 'Wollen wir am Samstag etwas zusammen machen?', es: '¿Hacemos algo juntos el sábado?', model: 'Ja, gern! Wollen wir an den See fahren?', modelEs: '¡Sí, vale! ¿Vamos al lago?' },
      {
        de: 'Gute Idee! Fahren wir mit dem Auto oder mit dem Zug?', es: '¡Buena idea! ¿Vamos en coche o en tren?', model: 'Lieber mit dem Zug, das ist bequemer. Was meinst du?', modelEs: 'Mejor en tren, es más cómodo. ¿Qué te parece?',
        alt: { de: 'Der See ist schön, aber es soll regnen.', es: 'El lago es bonito, pero dicen que va a llover.', model: 'Dann gehen wir lieber ins Museum. Was meinst du?', modelEs: 'Entonces mejor vamos al museo. ¿Qué te parece?' }
      },
      { de: 'Einverstanden. Und was essen wir?', es: 'De acuerdo. ¿Y qué comemos?', model: 'Ich bringe Brot und Käse mit. Kannst du Wasser kaufen?', modelEs: 'Yo llevo pan y queso. ¿Puedes comprar agua?' },
      {
        de: 'Kein Problem. Wann treffen wir uns?', es: 'Sin problema. ¿Cuándo quedamos?', model: 'Um neun am Bahnhof. Ich freue mich darauf!', modelEs: 'A las nueve en la estación. ¡Me hace ilusión!',
        alt: { de: 'Kein Problem. Treffen wir uns schon um sieben?', es: 'Sin problema. ¿Quedamos ya a las siete?', model: 'Das ist mir zu früh. Geht es auch um neun?', modelEs: 'Es demasiado pronto para mí. ¿Puede ser a las nueve?' }
      }
    ],
    speech: {
      de: 'Laden Sie einen Freund zu einem Ausflug ein.', es: 'Invita a un amigo a una excursión.', seconds: 45,
      points: ['Qué propones y cuándo', 'Cómo vais', 'Qué lleva cada uno', 'Qué hacéis si llueve'],
      starters: ['Hast du Lust, … zu …?', 'Wir können … fahren', 'Ich bringe … mit', 'Wenn es regnet, …'],
      model: 'Hallo Jan! Hast du Lust, am Samstag wandern zu gehen? Wir können um acht mit dem Zug fahren, das ist bequemer als mit dem Auto. Ich bringe Brot und Obst mit. Kannst du etwas zu trinken kaufen? Wenn es regnet, gehen wir ins Museum. Ich freue mich darauf!',
      modelEs: '¡Hola, Jan! ¿Te apetece ir de senderismo el sábado? Podemos ir en tren a las ocho, es más cómodo que en coche. Yo llevo pan y fruta. ¿Puedes comprar algo de beber? Si llueve, vamos al museo. ¡Me hace mucha ilusión!'
    }
  },
  {
    unitId: 'a2-u15',
    goal: 'Hablar de tu futuro',
    pieces: [
      { de: 'Ich habe vor, *eine Stelle zu suchen*.', es: 'Tengo pensado buscar trabajo.', swaps: [['📦', 'umziehen', 'mudarse', 'umzuziehen'], ['📝', 'die Prüfung machen', 'hacer el examen', 'die Prüfung zu machen'], ['🏠', 'eine Wohnung mieten', 'alquilar un piso', 'eine Wohnung zu mieten']] },
      { de: 'Es ist wichtig, *jeden Tag zu üben*.', es: 'Es importante practicar todos los días.', swaps: [['🗣️', 'viel sprechen', 'hablar mucho', 'viel zu sprechen'], ['⏸️', 'Pausen machen', 'hacer pausas', 'Pausen zu machen'], ['😴', 'genug schlafen', 'dormir lo suficiente', 'genug zu schlafen']] },
      { de: 'Sobald ich *die Prüfung bestanden habe*, ziehe ich um.', es: 'En cuanto apruebe el examen, me mudo.', swaps: [['💼', 'Ich habe eine Stelle.', 'Tengo un trabajo.', 'eine Stelle habe'], ['🏠', 'Ich finde eine Wohnung.', 'Encuentro piso.', 'eine Wohnung finde'], ['💶', 'Ich habe genug Geld.', 'Tengo suficiente dinero.', 'genug Geld habe']] },
      { de: 'Ich suche *eine ruhige Wohnung*.', es: 'Busco un piso tranquilo.', swaps: [['👥', 'ein Team, nett', 'un equipo, simpático', 'ein nettes Team'], ['🏢', 'eine Firma, groß', 'una empresa, grande', 'eine große Firma'], ['📚', 'ein Kurs, gut', 'un curso, bueno', 'einen guten Kurs']] }
    ],
    questions: [
      { de: 'Was haben Sie nächstes Jahr vor?', es: '¿Qué planes tiene para el año que viene?', model: 'Ich habe vor, in die Schweiz zu ziehen.', modelEs: 'Tengo pensado mudarme a Suiza.' },
      { de: 'Was wirst du nach der Prüfung machen?', es: '¿Qué harás después del examen?', model: 'Sobald ich sie bestanden habe, suche ich eine Stelle.', modelEs: 'En cuanto lo apruebe, busco trabajo.' },
      { de: 'Was ist beim Deutschlernen wichtig?', es: '¿Qué es importante al aprender alemán?', model: 'Es ist wichtig, jeden Tag ein bisschen zu sprechen.', modelEs: 'Es importante hablar un poco todos los días.' },
      { de: 'Arbeiten Sie lieber in einer großen oder in einer kleinen Firma?', es: '¿Prefiere trabajar en una empresa grande o pequeña?', model: 'Lieber in einer kleinen Firma, weil man alle Kollegen kennt.', modelEs: 'En una pequeña, porque conoces a todos los compañeros.' },
      { de: 'Was für eine Wohnung suchen Sie?', es: '¿Qué tipo de piso busca?', model: 'Ich suche eine helle Wohnung mit einem kleinen Balkon.', modelEs: 'Busco un piso luminoso con un balcón pequeño.' }
    ],
    scene: 'Nico te pregunta por tu idea de vivir en Suiza.',
    turns: [
      { de: 'Stimmt es, dass du in die Schweiz ziehst?', es: '¿Es verdad que te mudas a Suiza?', model: 'Ja, ich habe vor, nächstes Jahr umzuziehen.', modelEs: 'Sí, tengo pensado mudarme el año que viene.' },
      {
        de: 'Spannend! Und was für eine Arbeit suchst du?', es: '¡Qué emocionante! ¿Y qué trabajo buscas?', model: 'Eine Stelle in einem netten Team. Das ist mir wichtig.', modelEs: 'Un puesto en un equipo simpático. Eso es importante para mí.',
        alt: { de: 'Spannend! Hast du schon eine Wohnung?', es: '¡Qué emocionante! ¿Tienes ya piso?', model: 'Noch nicht. Sobald ich eine Stelle habe, suche ich eine Wohnung.', modelEs: 'Aún no. En cuanto tenga trabajo, busco piso.' }
      },
      { de: 'Hast du keine Angst vor der Sprache?', es: '¿No te da miedo el idioma?', model: 'Ein bisschen, aber ich versuche, jeden Tag zu sprechen.', modelEs: 'Un poco, pero intento hablar todos los días.' },
      {
        de: 'Und was wird dir am meisten fehlen?', es: '¿Y qué es lo que más echarás de menos?', model: 'Meine Familie und das gute Wetter!', modelEs: '¡A mi familia y el buen tiempo!',
        alt: { de: 'Wirst du lange dort bleiben?', es: '¿Te quedarás mucho tiempo?', model: 'Das weiß ich noch nicht, aber ich hoffe es.', modelEs: 'Aún no lo sé, pero eso espero.' }
      }
    ],
    speech: {
      de: 'Was sind Ihre Pläne für das nächste Jahr?', es: '¿Qué planes tienes para el año que viene?', seconds: 45,
      points: ['Tu plan principal', 'El motivo', 'Qué harás primero y qué después', 'Qué será difícil'],
      starters: ['Ich habe vor, … zu …', 'weil …', 'Sobald …, …', 'Es wird schwierig sein, … zu …'],
      model: 'Nächstes Jahr habe ich vor, in die Schweiz zu ziehen, weil ich dort eine gute Stelle finden möchte. Zuerst mache ich die Prüfung. Sobald ich sie bestanden habe, schicke ich Bewerbungen. Es wird schwierig sein, eine günstige Wohnung zu finden. Trotzdem freue ich mich auf mein neues Leben.',
      modelEs: 'El año que viene tengo pensado mudarme a Suiza, porque quiero encontrar allí un buen trabajo. Primero hago el examen. En cuanto lo apruebe, mando solicitudes. Será difícil encontrar un piso barato. Aun así, me hace ilusión mi nueva vida.'
    }
  }
];
