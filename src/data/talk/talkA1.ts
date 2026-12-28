import type { TalkLesson } from '../../types';

/** Conversaciones de A1: respuestas de una frase. Solo usan lo visto hasta su unidad. */
export const TALK_A1: TalkLesson[] = [
  {
    unitId: 'a1-u0',
    goal: 'Presentarte y pedir ayuda',
    pieces: [
      { de: 'Ich spreche *Spanisch*.', es: 'Hablo español.', swaps: [['🇬🇧', 'Englisch', 'inglés'], ['🇫🇷', 'Französisch', 'francés'], ['🇩🇪', 'ein bisschen Deutsch', 'un poco de alemán']] },
      { de: 'Können Sie das bitte *wiederholen*?', es: '¿Puede repetirlo, por favor?', swaps: [['✍️', 'aufschreiben', 'escribir'], ['🔤', 'buchstabieren', 'deletrear'], ['🐢', 'langsamer sagen', 'decir más despacio']] },
      { de: 'Das kostet *zehn* Franken.', es: 'Eso cuesta diez francos.', swaps: [['', '12', 'doce', 'zwölf'], ['', '25', 'veinticinco', 'fünfundzwanzig'], ['', '80', 'ochenta', 'achtzig']] },
      { de: 'Wie schreibt man *das*?', es: '¿Cómo se escribe eso?', swaps: [['🪪', 'Ihren Namen', 'su nombre'], ['📖', 'das Wort', 'la palabra'], ['🏘️', 'die Straße', 'la calle']] }
    ],
    questions: [
      { de: 'Wie ist Ihr Name?', es: '¿Cómo se llama?', model: 'Mein Name ist Pablo Vidal.', modelEs: 'Me llamo Pablo Vidal.' },
      { de: 'Sprechen Sie Deutsch?', es: '¿Habla alemán?', model: 'Ja, ein bisschen.', modelEs: 'Sí, un poco.' },
      { de: 'Wie ist Ihre Telefonnummer?', es: '¿Cuál es su teléfono?', model: 'Null sieben neun, drei vier zwei, eins acht.', modelEs: '079 342 18.' },
      { de: 'Was kostet ein Kaffee in Spanien?', es: '¿Cuánto cuesta un café en España?', model: 'Zwei Euro.', modelEs: 'Dos euros.' },
      { de: 'Verstehen Sie das?', es: '¿Lo entiende?', model: 'Nein. Können Sie das bitte wiederholen?', modelEs: 'No. ¿Puede repetirlo, por favor?' }
    ],
    scene: 'En la recepción de un hotel de Zúrich. Tú llegas con tu maleta.',
    turns: [
      { de: 'Guten Tag! Wie ist Ihr Name, bitte?', es: '¡Buenos días! ¿Cómo se llama, por favor?', model: 'Guten Tag! Mein Name ist Pablo Vidal.', modelEs: '¡Buenos días! Me llamo Pablo Vidal.' },
      {
        de: 'Wie schreibt man das?', es: '¿Cómo se escribe?', model: 'V, I, D, A, L.', modelEs: 'V, I, D, A, L.',
        alt: { de: 'Können Sie das bitte buchstabieren?', es: '¿Puede deletrearlo, por favor?', model: 'Ja. V, I, D, A, L.', modelEs: 'Sí. V, I, D, A, L.' }
      },
      { de: 'Danke. Sprechen Sie Englisch oder Deutsch?', es: 'Gracias. ¿Habla inglés o alemán?', model: 'Englisch und ein bisschen Deutsch.', modelEs: 'Inglés y un poco de alemán.' },
      {
        de: 'Sehr gut! Das Zimmer kostet neunzig Franken.', es: '¡Muy bien! La habitación cuesta noventa francos.', model: 'Neunzig Franken. Gut, danke!', modelEs: 'Noventa francos. ¡Vale, gracias!',
        alt: { de: 'Ihr Zimmer hat die Nummer zweihundertvierzehn.', es: 'Su habitación es la doscientos catorce.', model: 'Können Sie das bitte wiederholen?', modelEs: '¿Puede repetirlo, por favor?' }
      }
    ]
  },
  {
    unitId: 'a1-u1',
    goal: 'Conocer a alguien',
    pieces: [
      { de: 'Ich komme aus *Spanien*.', es: 'Soy de España.', swaps: [['🇮🇹', 'Italien', 'Italia'], ['🇦🇷', 'Argentinien', 'Argentina'], ['🇲🇽', 'Mexiko', 'México']] },
      { de: 'Ich bin *Techniker*.', es: 'Soy técnico.', swaps: [['🧑‍🏫', 'Lehrer', 'profesor'], ['🧑‍🍳', 'Koch', 'cocinero'], ['🎓', 'Student', 'estudiante']] },
      { de: 'Ich wohne in *Basel*.', es: 'Vivo en Basilea.', swaps: [['', 'Zürich', 'Zúrich'], ['', 'Bern', 'Berna'], ['', 'Madrid', 'Madrid']] },
      { de: 'Und du? *Woher kommst du*?', es: '¿Y tú? ¿De dónde eres?', swaps: [['🏠', 'Wo wohnst du', '¿dónde vives?'], ['🎂', 'Wie alt bist du', '¿cuántos años tienes?'], ['💼', 'Was machst du beruflich', '¿a qué te dedicas?']] }
    ],
    questions: [
      { de: 'Woher kommst du?', es: '¿De dónde eres?', model: 'Ich komme aus Spanien. Und du?', modelEs: 'Soy de España. ¿Y tú?' },
      { de: 'Wo wohnst du?', es: '¿Dónde vives?', model: 'Ich wohne in Spanien.', modelEs: 'Vivo en España.' },
      { de: 'Wie alt bist du?', es: '¿Cuántos años tienes?', model: 'Ich bin achtundzwanzig Jahre alt.', modelEs: 'Tengo 28 años.' },
      { de: 'Was machst du beruflich?', es: '¿A qué te dedicas?', model: 'Ich bin Techniker.', modelEs: 'Soy técnico.' },
      { de: 'Hast du Kinder?', es: '¿Tienes hijos?', model: 'Nein. Und du?', modelEs: 'No. ¿Y tú?' }
    ],
    scene: 'Primer día de un curso en Berna. Lena se sienta a tu lado.',
    turns: [
      { de: 'Hallo, ich bin Lena. Und wie heißt du?', es: 'Hola, soy Lena. ¿Y tú cómo te llamas?', model: 'Hallo Lena! Ich heiße Pablo.', modelEs: '¡Hola, Lena! Me llamo Pablo.' },
      { de: 'Freut mich! Woher kommst du?', es: '¡Encantada! ¿De dónde eres?', model: 'Ich komme aus Spanien. Und du?', modelEs: 'Soy de España. ¿Y tú?' },
      {
        de: 'Ich komme aus Österreich. Was machst du beruflich?', es: 'Soy de Austria. ¿A qué te dedicas?', model: 'Ich bin Techniker. Und du?', modelEs: 'Soy técnico. ¿Y tú?',
        alt: { de: 'Ich komme aus Österreich. Wohnst du schon in der Schweiz?', es: 'Soy de Austria. ¿Vives ya en Suiza?', model: 'Nein, ich wohne in Spanien. Und du?', modelEs: 'No, vivo en España. ¿Y tú?' }
      },
      {
        de: 'Ich bin Ärztin. Lernst du schon lange Deutsch?', es: 'Soy médica. ¿Hace mucho que estudias alemán?', model: 'Nein, noch nicht lange.', modelEs: 'No, no hace mucho.',
        alt: { de: 'Ich arbeite hier in Bern. Sprichst du auch Englisch?', es: 'Trabajo aquí en Berna. ¿Hablas también inglés?', model: 'Ja, Spanisch, Englisch und ein bisschen Deutsch.', modelEs: 'Sí, español, inglés y un poco de alemán.' }
      }
    ]
  },
  {
    unitId: 'a1-u2',
    goal: 'Decir qué haces y por qué',
    pieces: [
      { de: 'Heute *lerne ich Deutsch*.', es: 'Hoy estudio alemán.', swaps: [['💼', 'arbeiten', 'trabajar', 'arbeite ich'], ['⚽', 'Fußball spielen', 'jugar al fútbol', 'spiele ich Fußball'], ['🍳', 'kochen', 'cocinar', 'koche ich']] },
      { de: 'Ich trinke keinen *Kaffee*.', es: 'No bebo café.', swaps: [['🍵', 'Tee', 'té'], ['🍷', 'Wein', 'vino'], ['🥤', 'Saft', 'zumo']] },
      { de: 'Ich *arbeite* morgen nicht.', es: 'Mañana no trabajo.', swaps: [['📚', 'lernen', 'estudiar', 'lerne'], ['🍳', 'kochen', 'cocinar', 'koche'], ['🚶', 'kommen', 'venir', 'komme']] },
      { de: 'Ich lerne Deutsch, weil ich *in der Schweiz arbeiten möchte*.', es: 'Estudio alemán porque quiero trabajar en Suiza.', swaps: [['🇨🇭', 'in der Schweiz wohnen', 'vivir en Suiza', 'in der Schweiz wohnen möchte'], ['💬', 'Deutsch sprechen', 'hablar alemán', 'Deutsch sprechen möchte'], ['📝', 'die Prüfung machen', 'hacer el examen', 'die Prüfung machen möchte']] }
    ],
    questions: [
      { de: 'Was machst du heute?', es: '¿Qué haces hoy?', model: 'Heute lerne ich Deutsch.', modelEs: 'Hoy estudio alemán.' },
      { de: 'Warum lernst du Deutsch?', es: '¿Por qué estudias alemán?', model: 'Weil ich in der Schweiz arbeiten möchte.', modelEs: 'Porque quiero trabajar en Suiza.' },
      { de: 'Trinkst du Kaffee?', es: '¿Bebes café?', model: 'Nein, ich trinke keinen Kaffee. Ich trinke Tee.', modelEs: 'No, no bebo café. Bebo té.' },
      { de: 'Arbeitest du morgen?', es: '¿Trabajas mañana?', model: 'Nein, morgen arbeite ich nicht.', modelEs: 'No, mañana no trabajo.' },
      { de: 'Hast du heute Zeit?', es: '¿Tienes tiempo hoy?', model: 'Nein, heute habe ich keine Zeit.', modelEs: 'No, hoy no tengo tiempo.' }
    ],
    scene: 'Un viernes en el trabajo. Jan te habla en la máquina de café.',
    turns: [
      { de: 'Möchtest du einen Kaffee?', es: '¿Quieres un café?', model: 'Nein, danke. Ich trinke keinen Kaffee.', modelEs: 'No, gracias. No bebo café.' },
      {
        de: 'Und was machst du heute Abend?', es: '¿Y qué haces esta noche?', model: 'Heute Abend lerne ich Deutsch.', modelEs: 'Esta noche estudio alemán.',
        alt: { de: 'Und was machst du am Sonntag?', es: '¿Y qué haces el domingo?', model: 'Am Sonntag lerne ich Deutsch.', modelEs: 'El domingo estudio alemán.' }
      },
      { de: 'Schon wieder? Warum lernst du so viel?', es: '¿Otra vez? ¿Por qué estudias tanto?', model: 'Weil ich in der Schweiz arbeiten möchte.', modelEs: 'Porque quiero trabajar en Suiza.' },
      {
        de: 'Ach so! Und arbeitest du morgen?', es: '¡Ah, vale! ¿Y mañana trabajas?', model: 'Nein, morgen arbeite ich nicht. Und du?', modelEs: 'No, mañana no trabajo. ¿Y tú?',
        alt: { de: 'Ach so! Hast du morgen Zeit?', es: '¡Ah, vale! ¿Tienes tiempo mañana?', model: 'Ja, morgen habe ich Zeit.', modelEs: 'Sí, mañana tengo tiempo.' }
      }
    ]
  },
  {
    unitId: 'a1-u3',
    goal: 'Hablar de tu familia',
    pieces: [
      { de: 'Das ist *mein Bruder*.', es: 'Este es mi hermano.', swaps: [['👩', 'die Mutter', 'la madre', 'meine Mutter'], ['👨', 'der Vater', 'el padre', 'mein Vater'], ['👧', 'die Schwester', 'la hermana', 'meine Schwester']] },
      { de: 'Er *lebt* in Spanien.', es: 'Vive en España.', swaps: [['💼', 'arbeiten', 'trabajar', 'arbeitet'], ['🎓', 'studieren', 'estudiar en la universidad', 'studiert'], ['🏠', 'wohnen', 'vivir', 'wohnt']] },
      { de: 'Sie *spricht Englisch*.', es: 'Ella habla inglés.', swaps: [['📖', 'viel lesen', 'leer mucho', 'liest viel'], ['🚲', 'Velo fahren', 'ir en bici', 'fährt Velo'], ['😴', 'lange schlafen', 'dormir mucho', 'schläft lange']] },
      { de: 'Ich fahre *in die Schweiz*.', es: 'Voy a Suiza.', swaps: [['🇩🇪', 'Deutschland', 'Alemania', 'nach Deutschland'], ['🏔️', 'Bern', 'Berna', 'nach Bern'], ['🇹🇷', 'die Türkei', 'Turquía', 'in die Türkei']] }
    ],
    questions: [
      { de: 'Hast du Geschwister?', es: '¿Tienes hermanos?', model: 'Ja, ich habe einen Bruder.', modelEs: 'Sí, tengo un hermano.' },
      { de: 'Wo lebt deine Familie?', es: '¿Dónde vive tu familia?', model: 'Meine Familie lebt in Spanien.', modelEs: 'Mi familia vive en España.' },
      { de: 'Was macht dein Vater beruflich?', es: '¿A qué se dedica tu padre?', model: 'Mein Vater ist Lehrer.', modelEs: 'Mi padre es profesor.' },
      { de: 'Spricht deine Mutter Deutsch?', es: '¿Tu madre habla alemán?', model: 'Nein, sie spricht nur Spanisch.', modelEs: 'No, solo habla español.' },
      { de: 'Fährst du oft in die Schweiz?', es: '¿Vas mucho a Suiza?', model: 'Nein, nicht oft.', modelEs: 'No, no mucho.' }
    ],
    scene: 'Enseñas en el móvil una foto de tu familia a una compañera.',
    turns: [
      { de: 'Schönes Foto! Wer ist das?', es: '¡Qué foto más bonita! ¿Quién es?', model: 'Das ist meine Schwester.', modelEs: 'Es mi hermana.' },
      {
        de: 'Und wo wohnt sie?', es: '¿Y dónde vive?', model: 'Sie wohnt in Madrid.', modelEs: 'Vive en Madrid.',
        alt: { de: 'Und wie heißt sie?', es: '¿Y cómo se llama?', model: 'Sie heißt Carmen und wohnt in Madrid.', modelEs: 'Se llama Carmen y vive en Madrid.' }
      },
      { de: 'Was macht sie beruflich?', es: '¿A qué se dedica?', model: 'Sie ist Ärztin. Sie arbeitet viel.', modelEs: 'Es médica. Trabaja mucho.' },
      {
        de: 'Toll! Spricht sie auch Deutsch?', es: '¡Qué bien! ¿También habla alemán?', model: 'Nein, aber sie spricht sehr gut Englisch.', modelEs: 'No, pero habla muy bien inglés.',
        alt: { de: 'Toll! Kommt sie auch in die Schweiz?', es: '¡Qué bien! ¿También viene a Suiza?', model: 'Ja, sie kommt im Sommer.', modelEs: 'Sí, viene en verano.' }
      }
    ]
  },
  {
    unitId: 'a1-u4',
    goal: 'Contar tu día y buscar una hora',
    pieces: [
      { de: 'Ich stehe um *sieben* auf.', es: 'Me levanto a las siete.', swaps: [['🕧', '6:30', 'las seis y media', 'halb sieben'], ['🕗', '8:00', 'las ocho', 'acht'], ['🕘', '8:45', 'las nueve menos cuarto', 'Viertel vor neun']] },
      { de: 'Am *Montag* kann ich.', es: 'El lunes puedo.', swaps: [['📅', 'Donnerstag', 'jueves'], ['📅', 'Samstag', 'sábado'], ['🌅', 'der Vormittag', 'la mañana', 'Vormittag']] },
      { de: 'Ich muss heute *arbeiten*.', es: 'Hoy tengo que trabajar.', swaps: [['🛒', 'einkaufen', 'hacer la compra'], ['📞', 'meine Mutter anrufen', 'llamar a mi madre'], ['🌅', 'früh aufstehen', 'levantarse pronto']] },
      { de: 'Wollen wir um eins *essen*?', es: '¿Comemos a la una?', swaps: [['☕', 'Kaffee trinken', 'tomar café'], ['📚', 'zusammen lernen', 'estudiar juntos'], ['📞', 'telefonieren', 'hablar por teléfono']] }
    ],
    questions: [
      { de: 'Wann stehst du auf?', es: '¿A qué hora te levantas?', model: 'Ich stehe um sieben auf.', modelEs: 'Me levanto a las siete.' },
      { de: 'Was musst du heute machen?', es: '¿Qué tienes que hacer hoy?', model: 'Ich muss arbeiten und einkaufen.', modelEs: 'Tengo que trabajar y hacer la compra.' },
      { de: 'Kannst du am Montag?', es: '¿Puedes el lunes?', model: 'Ja, am Montag kann ich.', modelEs: 'Sí, el lunes puedo.' },
      { de: 'Wie spät ist es?', es: '¿Qué hora es?', model: 'Es ist halb acht.', modelEs: 'Son las siete y media.' },
      { de: 'Was möchtest du am Wochenende machen?', es: '¿Qué quieres hacer el fin de semana?', model: 'Ich möchte lange schlafen.', modelEs: 'Quiero dormir mucho.' }
    ],
    scene: 'Nina te llama para buscar un día y estudiar juntos.',
    turns: [
      { de: 'Wollen wir zusammen lernen? Kannst du morgen?', es: '¿Estudiamos juntos? ¿Puedes mañana?', model: 'Morgen muss ich leider arbeiten.', modelEs: 'Mañana tengo que trabajar, lo siento.' },
      {
        de: 'Schade. Und am Donnerstag?', es: 'Qué pena. ¿Y el jueves?', model: 'Ja, am Donnerstag kann ich.', modelEs: 'Sí, el jueves puedo.',
        alt: { de: 'Schade. Wann kannst du dann?', es: 'Qué pena. ¿Cuándo puedes entonces?', model: 'Am Samstag kann ich.', modelEs: 'Puedo el sábado.' }
      },
      { de: 'Super! Um wie viel Uhr?', es: '¡Genial! ¿A qué hora?', model: 'Um halb sechs?', modelEs: '¿A las cinco y media?' },
      {
        de: 'Das passt. Kannst du das Buch mitbringen?', es: 'Me viene bien. ¿Puedes traer el libro?', model: 'Ja, kein Problem. Bis dann!', modelEs: 'Sí, sin problema. ¡Hasta entonces!',
        alt: { de: 'Hm, da kann ich nicht. Geht es auch um sieben?', es: 'Mmm, ahí no puedo. ¿Puede ser a las siete?', model: 'Ja, um sieben geht es auch.', modelEs: 'Sí, a las siete también puede ser.' }
      }
    ]
  },
  {
    unitId: 'a1-u5',
    goal: 'Comprar y decir qué prefieres',
    pieces: [
      { de: 'Ich hätte gern *einen Salat*.', es: 'Quería una ensalada.', swaps: [['☕', 'der Kaffee', 'el café', 'einen Kaffee'], ['🍞', 'das Brot', 'el pan', 'ein Brot'], ['🍲', 'die Suppe', 'la sopa', 'eine Suppe']] },
      { de: 'Ich *trinke lieber Tee*.', es: 'Prefiero beber té.', swaps: [['🐟', 'Fisch essen', 'comer pescado', 'esse lieber Fisch'], ['🏊', 'schwimmen', 'nadar', 'schwimme lieber'], ['🏠', 'zu Hause arbeiten', 'trabajar en casa', 'arbeite lieber zu Hause']] },
      { de: 'Ich brauche noch *einen Apfel*.', es: 'Todavía necesito una manzana.', swaps: [['🧀', 'der Käse', 'el queso', 'Käse'], ['🥛', 'die Milch', 'la leche', 'Milch'], ['🔑', 'der Schlüssel', 'la llave', 'einen Schlüssel']] },
      { de: '*Der Käse* schmeckt mir gut.', es: 'El queso me gusta.', swaps: [['🍲', 'die Suppe', 'la sopa', 'Die Suppe'], ['🍞', 'das Brot', 'el pan', 'Das Brot'], ['🍷', 'der Wein', 'el vino', 'Der Wein']] }
    ],
    questions: [
      { de: 'Trinken Sie lieber Tee oder Kaffee?', es: '¿Prefiere té o café?', model: 'Ich trinke lieber Kaffee.', modelEs: 'Prefiero café.' },
      { de: 'Was isst du gern?', es: '¿Qué te gusta comer?', model: 'Ich esse gern Fisch.', modelEs: 'Me gusta el pescado.' },
      { de: 'Lernst du lieber morgens oder abends?', es: '¿Prefieres estudiar por la mañana o por la noche?', model: 'Ich lerne lieber morgens.', modelEs: 'Prefiero estudiar por la mañana.' },
      { de: 'Was möchten Sie trinken?', es: '¿Qué quiere beber?', model: 'Ich hätte gern ein Wasser, bitte.', modelEs: 'Quería un agua, por favor.' },
      { de: 'Arbeiten Sie lieber zu Hause oder im Büro?', es: '¿Prefiere trabajar en casa o en la oficina?', model: 'Ich arbeite lieber zu Hause.', modelEs: 'Prefiero trabajar en casa.' }
    ],
    scene: 'En una cafetería de Lucerna. El camarero viene a tu mesa.',
    turns: [
      { de: 'Guten Tag! Was möchten Sie trinken?', es: '¡Buenos días! ¿Qué quiere beber?', model: 'Ich hätte gern einen Kaffee, bitte.', modelEs: 'Quería un café, por favor.' },
      {
        de: 'Gern. Möchten Sie auch etwas essen?', es: 'Claro. ¿Quiere también algo de comer?', model: 'Ja, ich nehme eine Suppe.', modelEs: 'Sí, tomo una sopa.',
        alt: { de: 'Gern. Mit Milch oder ohne Milch?', es: 'Claro. ¿Con leche o sin leche?', model: 'Mit Milch, bitte. Und ein Brot.', modelEs: 'Con leche, por favor. Y un pan.' }
      },
      { de: 'So, bitte schön. Schmeckt es Ihnen?', es: 'Aquí tiene. ¿Le gusta?', model: 'Ja, es schmeckt sehr gut!', modelEs: '¡Sí, está muy bueno!' },
      {
        de: 'Das freut mich. Sonst noch etwas?', es: 'Me alegro. ¿Algo más?', model: 'Nein, danke. Was macht das zusammen?', modelEs: 'No, gracias. ¿Cuánto es todo?',
        alt: { de: 'Das freut mich. Zahlen Sie bar oder mit Karte?', es: 'Me alegro. ¿Paga en efectivo o con tarjeta?', model: 'Mit Karte, bitte.', modelEs: 'Con tarjeta, por favor.' }
      }
    ]
  },
  {
    unitId: 'a1-u6',
    goal: 'Preguntar y explicar el camino',
    pieces: [
      { de: 'Entschuldigung, gibt es hier *eine Apotheke*?', es: 'Perdone, ¿hay una farmacia por aquí?', swaps: [['🚉', 'der Bahnhof', 'la estación', 'einen Bahnhof'], ['🏧', 'die Bank', 'el banco', 'eine Bank'], ['🍽️', 'das Restaurant', 'el restaurante', 'ein Restaurant']] },
      { de: 'Ich fahre *mit dem Bus*.', es: 'Voy en autobús.', swaps: [['🚆', 'der Zug', 'el tren', 'mit dem Zug'], ['🚲', 'das Velo', 'la bici', 'mit dem Velo'], ['🚋', 'das Tram', 'el tranvía', 'mit dem Tram']] },
      { de: 'Gehen Sie *geradeaus*!', es: '¡Siga recto!', swaps: [['⬅️', 'links', 'a la izquierda', 'nach links'], ['➡️', 'rechts', 'a la derecha', 'nach rechts'], ['👣', 'zu Fuß', 'a pie']] },
      { de: 'Zu Fuß sind es *zehn Minuten*.', es: 'A pie son diez minutos.', swaps: [['', '5', 'cinco', 'fünf Minuten'], ['', '20', 'veinte', 'zwanzig Minuten'], ['', '2 km', 'dos kilómetros', 'zwei Kilometer']] }
    ],
    questions: [
      { de: 'Wie kommst du zur Arbeit?', es: '¿Cómo vas al trabajo?', model: 'Ich fahre mit dem Bus.', modelEs: 'Voy en autobús.' },
      { de: 'Entschuldigung, wo ist der Bahnhof?', es: 'Perdone, ¿dónde está la estación?', model: 'Gehen Sie geradeaus und dann links.', modelEs: 'Siga recto y luego a la izquierda.' },
      { de: 'Ist es weit zum Bahnhof?', es: '¿Está lejos la estación?', model: 'Nein, zu Fuß sind es fünf Minuten.', modelEs: 'No, a pie son cinco minutos.' },
      { de: 'Gibt es hier ein gutes Restaurant?', es: '¿Hay aquí un buen restaurante?', model: 'Ja, neben dem Bahnhof gibt es ein Restaurant.', modelEs: 'Sí, al lado de la estación hay un restaurante.' },
      { de: 'Fährst du lieber mit dem Bus oder mit dem Zug?', es: '¿Prefieres ir en autobús o en tren?', model: 'Ich fahre lieber mit dem Zug.', modelEs: 'Prefiero ir en tren.' }
    ],
    scene: 'En una calle de tu barrio, una turista te para.',
    turns: [
      { de: 'Entschuldigung, gibt es hier eine Bank?', es: 'Perdone, ¿hay un banco por aquí?', model: 'Ja, neben dem Bahnhof.', modelEs: 'Sí, al lado de la estación.' },
      { de: 'Und wie komme ich zum Bahnhof?', es: '¿Y cómo llego a la estación?', model: 'Gehen Sie geradeaus und dann links.', modelEs: 'Siga recto y luego a la izquierda.' },
      {
        de: 'Ist das weit?', es: '¿Está lejos?', model: 'Nein, zu Fuß sind es zehn Minuten.', modelEs: 'No, a pie son diez minutos.',
        alt: { de: 'Fährt auch ein Bus?', es: '¿También va un autobús?', model: 'Ja, nehmen Sie die Linie 4.', modelEs: 'Sí, tome la línea 4.' }
      },
      {
        de: 'Vielen Dank! Wohnen Sie hier?', es: '¡Muchas gracias! ¿Vive usted aquí?', model: 'Ja, ich wohne hier. Schönen Tag noch!', modelEs: 'Sí, vivo aquí. ¡Que tenga un buen día!',
        alt: { de: 'Vielen Dank! Ist die Bank heute offen?', es: '¡Muchas gracias! ¿Hoy está abierto el banco?', model: 'Das weiß ich leider nicht.', modelEs: 'Eso no lo sé, lo siento.' }
      }
    ]
  },
  {
    unitId: 'a1-u7',
    goal: 'Quedar con alguien',
    pieces: [
      { de: 'Ich kann leider nicht, ich muss *arbeiten*.', es: 'No puedo, tengo que trabajar.', swaps: [['📚', 'lernen', 'estudiar'], ['🛒', 'einkaufen', 'hacer la compra'], ['🌅', 'früh aufstehen', 'madrugar']] },
      { de: 'Hast du Lust, *ins Kino zu gehen*?', es: '¿Te apetece ir al cine?', swaps: [['☕', 'einen Kaffee trinken', 'tomar un café', 'einen Kaffee zu trinken'], ['🍕', 'essen gehen', 'salir a comer', 'essen zu gehen'], ['⚽', 'Fußball spielen', 'jugar al fútbol', 'Fußball zu spielen']] },
      { de: 'Am *Sonntag* habe ich Zeit.', es: 'El domingo tengo tiempo.', swaps: [['📅', 'Freitag', 'viernes'], ['🌆', 'der Abend', 'la tarde-noche', 'Abend'], ['📅', 'das Wochenende', 'el fin de semana', 'Wochenende']] },
      { de: 'Am Samstag habe ich *Deutsch gelernt*.', es: 'El sábado estudié alemán.', swaps: [['💼', 'arbeiten', 'trabajar', 'gearbeitet'], ['⚽', 'Fußball spielen', 'jugar al fútbol', 'Fußball gespielt'], ['🛒', 'einkaufen', 'hacer la compra', 'eingekauft']] }
    ],
    questions: [
      { de: 'Kommst du heute mit ins Kino?', es: '¿Te vienes hoy al cine?', model: 'Ich kann leider nicht, ich muss lernen.', modelEs: 'No puedo, tengo que estudiar.' },
      { de: 'Hast du am Wochenende Zeit?', es: '¿Tienes tiempo el fin de semana?', model: 'Ja, am Sonntag habe ich Zeit.', modelEs: 'Sí, el domingo tengo tiempo.' },
      { de: 'Was hast du gestern gemacht?', es: '¿Qué hiciste ayer?', model: 'Gestern habe ich gearbeitet.', modelEs: 'Ayer trabajé.' },
      { de: 'Hast du Lust, einen Kaffee zu trinken?', es: '¿Te apetece tomar un café?', model: 'Ja, gern! Und wann?', modelEs: '¡Sí, vale! ¿Y cuándo?' },
      { de: 'Warum kannst du nicht kommen?', es: '¿Por qué no puedes venir?', model: 'Weil ich arbeiten muss.', modelEs: 'Porque tengo que trabajar.' }
    ],
    scene: 'Tim te llama: quiere verte este fin de semana.',
    turns: [
      { de: 'Hallo! Hast du am Samstag Zeit?', es: '¡Hola! ¿Tienes tiempo el sábado?', model: 'Nein, leider nicht. Ich muss arbeiten.', modelEs: 'No, lo siento. Tengo que trabajar.' },
      {
        de: 'Und am Sonntag? Hast du Lust, essen zu gehen?', es: '¿Y el domingo? ¿Te apetece salir a comer?', model: 'Ja, gern! Und wann?', modelEs: '¡Sí, vale! ¿Y cuándo?',
        alt: { de: 'Und am Sonntag? Hast du Lust, ins Museum zu gehen?', es: '¿Y el domingo? ¿Te apetece ir al museo?', model: 'Ich gehe lieber ins Kino. Und wann?', modelEs: 'Prefiero ir al cine. ¿Y cuándo?' }
      },
      { de: 'Um zwei Uhr. Wo treffen wir uns?', es: 'A las dos. ¿Dónde quedamos?', model: 'Am Bahnhof?', modelEs: '¿En la estación?' },
      {
        de: 'Perfekt! Und was hast du letztes Wochenende gemacht?', es: '¡Perfecto! ¿Y qué hiciste el fin de semana pasado?', model: 'Ich habe Deutsch gelernt und lange geschlafen. Und du?', modelEs: 'Estudié alemán y dormí mucho. ¿Y tú?',
        alt: { de: 'Perfekt! Kommt deine Schwester auch mit?', es: '¡Perfecto! ¿Viene también tu hermana?', model: 'Nein, sie kann nicht, weil sie arbeiten muss.', modelEs: 'No, no puede, porque tiene que trabajar.' }
      }
    ]
  }
];
