import type { AudioLine, VocabExample } from '../types';

export interface SwissTerm {
  de: string;
  es: string;
}

export interface SwissQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface SwissSituation {
  id: string;
  title: string;
  subtitle: string;
  /** Lo que conviene saber antes, en español. */
  facts: string[];
  terms: SwissTerm[];
  dialogue: AudioLine[];
  phrases: VocabExample[];
  quiz: SwissQuestion[];
  /** Página oficial donde comprobar plazos e importes. */
  source: { label: string; url: string };
}

const a = (speakerName: string, text: string): AudioLine => ({ speaker: 'A', speakerName, text });
const b = (speakerName: string, text: string): AudioLine => ({ speaker: 'B', speakerName, text });

export const SWISS_SITUATIONS: SwissSituation[] = [
  {
    id: 'gemeinde',
    title: 'Registrarse en la comuna',
    subtitle: 'Einwohnerkontrolle',
    facts: [
      'Tienes 14 días desde tu llegada para registrarte, y debes hacerlo antes de empezar a trabajar.',
      'Si eres de la UE y tu contrato dura más de tres meses, pides el permiso de residencia en la propia comuna.',
      'Según la ciudad, la oficina se llama Einwohnerkontrolle, Einwohneramt o Kreisbüro.'
    ],
    terms: [
      { de: 'sich anmelden', es: 'registrarse' },
      { de: 'die Aufenthaltsbewilligung', es: 'el permiso de residencia' },
      { de: 'der Arbeitsvertrag', es: 'el contrato de trabajo' },
      { de: 'das Passfoto', es: 'la foto de carné' },
      { de: 'der Zivilstand', es: 'el estado civil (en Alemania: Familienstand)' },
      { de: 'zuziehen', es: 'llegar a vivir a un municipio' }
    ],
    dialogue: [
      a('Beamter', 'Grüezi, was kann ich für Sie tun?'),
      b('Frau Vega', 'Guten Tag. Ich bin letzte Woche aus Spanien hierhergezogen und möchte mich anmelden.'),
      a('Beamter', 'Gern. Haben Sie Ihren Pass und den Mietvertrag dabei?'),
      b('Frau Vega', 'Ja, hier bitte. Und das ist mein Arbeitsvertrag. Ich fange am ersten März an.'),
      a('Beamter', 'Sehr gut. Dann können wir auch gleich die Aufenthaltsbewilligung beantragen. Wie ist Ihr Zivilstand?'),
      b('Frau Vega', 'Entschuldigung, was bedeutet „Zivilstand“?'),
      a('Beamter', 'Ob Sie ledig oder verheiratet sind.'),
      b('Frau Vega', 'Ach so, ich bin ledig. Wie lange dauert es, bis ich die Bewilligung bekomme?'),
      a('Beamter', 'Ein paar Wochen. Wir schicken sie Ihnen per Post.')
    ],
    phrases: [
      { de: 'Ich bin neu in der Gemeinde und möchte mich anmelden.', es: 'Soy nuevo en el municipio y quiero registrarme.' },
      { de: 'Welche Unterlagen brauchen Sie von mir?', es: '¿Qué documentos necesita de mí?' },
      { de: 'Könnten Sie mir das bitte kurz erklären?', es: '¿Podría explicármelo brevemente?' },
      { de: 'Bekomme ich eine Bestätigung?', es: '¿Me dan un justificante?' }
    ],
    quiz: [
      { question: '¿Cuánto tiempo tienes para registrarte?', options: ['14 días', '30 días', 'Tres meses'], answer: '14 días', explanation: 'Son 14 días desde la llegada y siempre antes de empezar a trabajar.' },
      { question: 'Ich möchte mich in der Gemeinde ___.', options: ['anmelden', 'anrufen', 'anbieten'], answer: 'anmelden', explanation: '«sich anmelden» = registrarse.' },
      { question: 'Te preguntan por tu «Zivilstand». ¿Qué respondes?', options: ['Ich bin ledig.', 'Ich bin 30 Jahre alt.', 'Ich bin Spanierin.'], answer: 'Ich bin ledig.', explanation: 'Zivilstand es el estado civil.' }
    ],
    source: { label: 'ch.ch', url: 'https://www.ch.ch/de/' }
  },
  {
    id: 'wohnung',
    title: 'Encontrar piso',
    subtitle: 'Wohnungsbesichtigung',
    facts: [
      'Casi siempre te piden un Betreibungsauszug: un extracto oficial que demuestra que no tienes deudas.',
      'La fianza es como máximo de tres alquileres y se guarda en una cuenta a tu nombre.',
      'Al entrar se firma un Übergabeprotokoll con el estado del piso. Si descubres daños más tarde, avisa en 10 días por carta certificada.',
      'Los plazos para dejar el piso están en tu contrato: míralos antes de firmar.'
    ],
    terms: [
      { de: 'die Besichtigung', es: 'la visita al piso' },
      { de: 'der Betreibungsauszug', es: 'el certificado de no tener deudas' },
      { de: 'das Übergabeprotokoll', es: 'el acta de entrega' },
      { de: 'die Verwaltung', es: 'la administración de la finca' },
      { de: 'die Waschküche', es: 'el cuarto de lavadoras común' },
      { de: 'der Mangel, die Mängel', es: 'el defecto' }
    ],
    dialogue: [
      a('Vermieter', 'Das ist also die Wohnung: dreieinhalb Zimmer, Balkon, vierter Stock.'),
      b('Frau Vega', 'Sie ist schön hell. Sind die Nebenkosten in der Miete inbegriffen?'),
      a('Vermieter', 'Nein, die kommen noch dazu, ungefähr zweihundert Franken im Monat.'),
      b('Frau Vega', 'Gibt es im Haus eine Waschmaschine?'),
      a('Vermieter', 'Ja, die Waschküche ist im Keller. Sie bekommen alle zwei Wochen einen Waschtag.'),
      b('Frau Vega', 'Und ab wann ist die Wohnung frei?'),
      a('Vermieter', 'Ab dem ersten April. Wenn Sie Interesse haben, füllen Sie bitte dieses Formular aus. Wir brauchen auch einen Betreibungsauszug.'),
      b('Frau Vega', 'Ich wohne erst seit Kurzem in der Schweiz. Reicht auch mein Arbeitsvertrag?'),
      a('Vermieter', 'Schicken Sie mir am besten beides, dann schauen wir es uns an.')
    ],
    phrases: [
      { de: 'Ich interessiere mich für die Wohnung. Ist sie noch frei?', es: 'Me interesa el piso. ¿Sigue libre?' },
      { de: 'Wann könnte ich die Wohnung besichtigen?', es: '¿Cuándo podría ver el piso?' },
      { de: 'Wie hoch sind die Nebenkosten?', es: '¿A cuánto ascienden los gastos?' },
      { de: 'Im Bad ist ein Mangel. Können wir das ins Protokoll schreiben?', es: 'En el baño hay un defecto. ¿Podemos anotarlo en el acta?' }
    ],
    quiz: [
      { question: '¿Cuál es la fianza máxima?', options: ['Un alquiler', 'Tres alquileres', 'Seis alquileres'], answer: 'Tres alquileres', explanation: 'Y se guarda en una cuenta a nombre del inquilino.' },
      { question: 'Para demostrar que no tienes deudas necesitas el ___.', options: ['Betreibungsauszug', 'Übergabeprotokoll', 'Arbeitszeugnis'], answer: 'Betreibungsauszug', explanation: 'Lo expide la oficina de cobros (Betreibungsamt).' },
      { question: 'Sind die Nebenkosten in der Miete ___?', options: ['inbegriffen', 'begriffen', 'angegriffen'], answer: 'inbegriffen', explanation: '«inbegriffen» = incluido.' }
    ],
    source: { label: 'ch.ch: Wohnen', url: 'https://www.ch.ch/de/' }
  },
  {
    id: 'krankenkasse',
    title: 'Contratar el seguro médico',
    subtitle: 'Krankenkasse',
    facts: [
      'El seguro básico (Grundversicherung) es obligatorio: tienes tres meses para contratarlo.',
      'Las prestaciones básicas son iguales en todas las aseguradoras; cambia el precio.',
      'La Franchise es lo que pagas tú cada año antes de que pague el seguro. La ordinaria para adultos es de 300 francos; una más alta baja la cuota mensual.',
      'Después pagas el 10 % de los gastos (Selbstbehalt), con un máximo de 700 francos al año.'
    ],
    terms: [
      { de: 'die Grundversicherung', es: 'el seguro básico obligatorio' },
      { de: 'die Prämie', es: 'la cuota mensual' },
      { de: 'die Franchise', es: 'la franquicia anual' },
      { de: 'der Selbstbehalt', es: 'la parte que pagas tú (10 %)' },
      { de: 'die Zusatzversicherung', es: 'el seguro complementario' },
      { de: 'das Hausarztmodell', es: 'modalidad más barata: vas primero al médico de cabecera' }
    ],
    dialogue: [
      a('Berater', 'Guten Tag, Krankenkasse Helvia, Sie sprechen mit Lukas Meier.'),
      b('Frau Vega', 'Guten Tag. Ich bin neu in der Schweiz und brauche eine Grundversicherung.'),
      a('Berater', 'Gern. Welche Franchise möchten Sie? Je höher die Franchise ist, desto tiefer ist die Prämie.'),
      b('Frau Vega', 'Ich gehe selten zum Arzt. Was würden Sie mir empfehlen?'),
      a('Berater', 'Dann kann sich eine hohe Franchise lohnen. Sie sollten aber genug Geld gespart haben, falls doch etwas passiert.'),
      b('Frau Vega', 'Das verstehe ich. Können Sie mir bitte eine Offerte schicken?'),
      a('Berater', 'Natürlich. Ich schicke Ihnen heute noch eine E-Mail.')
    ],
    phrases: [
      { de: 'Ich möchte eine Grundversicherung abschliessen.', es: 'Quiero contratar un seguro básico.' },
      { de: 'Wie hoch ist die monatliche Prämie?', es: '¿Cuánto es la cuota mensual?' },
      { de: 'Übernimmt die Krankenkasse diese Kosten?', es: '¿Cubre el seguro estos gastos?' },
      { de: 'Können Sie mir eine Offerte schicken?', es: '¿Puede enviarme un presupuesto?' }
    ],
    quiz: [
      { question: '¿Qué es la «Franchise»?', options: ['Lo que pagas tú antes de que pague el seguro', 'La cuota mensual', 'Un seguro dental'], answer: 'Lo que pagas tú antes de que pague el seguro', explanation: 'La cuota mensual se llama Prämie.' },
      { question: 'Je höher die Franchise, ___ tiefer die Prämie.', options: ['desto', 'als', 'wie'], answer: 'desto', explanation: '«je …, desto …» = cuanto más…, más…' },
      { question: '¿Cuánto tiempo tienes para contratar el seguro básico?', options: ['Tres meses', 'Un año', 'Dos semanas'], answer: 'Tres meses', explanation: 'Tres meses desde que empiezas a vivir en Suiza.' }
    ],
    source: { label: 'Bundesamt für Gesundheit', url: 'https://www.bag.admin.ch/de' }
  },
  {
    id: 'vorstellung',
    title: 'Entrevista de trabajo',
    subtitle: 'Vorstellungsgespräch',
    facts: [
      'La jornada se expresa en porcentaje: un Pensum de 80 % son cuatro días por semana.',
      'Los sueldos se hablan en bruto y por año. Pregunta si hay decimotercera paga (13. Monatslohn).',
      'Es habitual pedir Arbeitszeugnisse, los certificados de tus trabajos anteriores.'
    ],
    terms: [
      { de: 'das Pensum', es: 'el porcentaje de jornada' },
      { de: 'die Stelle', es: 'el puesto' },
      { de: 'der Lohn', es: 'el sueldo (en Alemania también: Gehalt)' },
      { de: 'die Stärke, die Schwäche', es: 'el punto fuerte, el punto débil' },
      { de: 'die Zusammenarbeit', es: 'la colaboración' },
      { de: 'die Ferien (Pl.)', es: 'las vacaciones (en Alemania: Urlaub)' }
    ],
    dialogue: [
      a('Herr Keller', 'Frau Vega, schön, dass Sie da sind. Erzählen Sie doch kurz etwas über sich.'),
      b('Frau Vega', 'Gern. Ich habe in Sevilla eine Ausbildung gemacht und danach vier Jahre in einem Hotel gearbeitet.'),
      a('Herr Keller', 'Und warum möchten Sie bei uns arbeiten?'),
      b('Frau Vega', 'Ihr Hotel hat viele internationale Gäste, und ich spreche Spanisch, Englisch und Deutsch.'),
      a('Herr Keller', 'Das ist ein grosser Vorteil. Was sind Ihre Stärken?'),
      b('Frau Vega', 'Ich bleibe auch bei Stress ruhig und arbeite gern im Team.'),
      a('Herr Keller', 'Die Stelle ist mit einem Pensum von achtzig Prozent. Passt das für Sie?'),
      b('Frau Vega', 'Ja, das passt gut. Darf ich fragen, wie die Arbeitszeiten am Wochenende sind?'),
      a('Herr Keller', 'Natürlich. Sie arbeiten an zwei Wochenenden im Monat.')
    ],
    phrases: [
      { de: 'Ich habe mich beworben, weil mich die Aufgaben interessieren.', es: 'Me he presentado porque me interesan las tareas.' },
      { de: 'Zu meinen Stärken gehört, dass ich zuverlässig bin.', es: 'Entre mis puntos fuertes está que soy fiable.' },
      { de: 'Mein Deutsch ist noch nicht perfekt, aber ich lerne jeden Tag.', es: 'Mi alemán aún no es perfecto, pero aprendo cada día.' },
      { de: 'Wann darf ich mit einer Antwort rechnen?', es: '¿Cuándo puedo contar con una respuesta?' }
    ],
    quiz: [
      { question: 'Un «Pensum» de 80 % suele significar…', options: ['Cuatro días por semana', 'Ocho horas por semana', 'Un 80 % del sueldo de tus compañeros'], answer: 'Cuatro días por semana', explanation: 'El 100 % es la jornada completa de cinco días.' },
      { question: 'Ich habe mich ___ die Stelle beworben.', options: ['um', 'an', 'für'], answer: 'um', explanation: '«sich bewerben um + Akkusativ». También se dice «auf eine Stelle».' },
      { question: 'En Suiza, «vacaciones» se dice normalmente…', options: ['Ferien', 'Freitag', 'Feierabend'], answer: 'Ferien', explanation: 'Feierabend es el final de la jornada.' }
    ],
    source: { label: 'arbeit.swiss', url: 'https://www.arbeit.swiss/' }
  },
  {
    id: 'bank',
    title: 'Banco y correos',
    subtitle: 'Bank und Post',
    facts: [
      'Para abrir una cuenta suelen pedirte el documento de identidad y el permiso de residencia o el contrato de trabajo.',
      'Las facturas se pagan con una QR-Rechnung: escaneas el código con la app del banco.',
      'Una carta certificada se llama eingeschriebener Brief o Einschreiben.'
    ],
    terms: [
      { de: 'ein Konto eröffnen', es: 'abrir una cuenta' },
      { de: 'die QR-Rechnung', es: 'la factura con código QR' },
      { de: 'das Einschreiben', es: 'la carta certificada' },
      { de: 'das Paket', es: 'el paquete' },
      { de: 'der Schalter', es: 'la ventanilla' },
      { de: 'der Abholschein', es: 'el aviso de recogida (la Post suiza lo llama Abholungseinladung)' }
    ],
    dialogue: [
      a('Angestellter', 'Grüezi, der Nächste bitte.'),
      b('Frau Vega', 'Guten Tag. Ich möchte diesen Brief per Einschreiben schicken.'),
      a('Angestellter', 'Innerhalb der Schweiz?'),
      b('Frau Vega', 'Ja, nach Bern. Es geht um meine Wohnung. Wann kommt er an?'),
      a('Angestellter', 'Wahrscheinlich morgen. Hier ist die Quittung, bewahren Sie sie bitte gut auf.'),
      b('Frau Vega', 'Danke. Und ich habe noch diesen Abholschein bekommen.'),
      a('Angestellter', 'Einen Moment, ich hole das Paket. Haben Sie einen Ausweis dabei?')
    ],
    phrases: [
      { de: 'Ich möchte ein Konto eröffnen.', es: 'Quiero abrir una cuenta.' },
      { de: 'Gibt es eine Gebühr für die Karte?', es: '¿La tarjeta tiene comisión?' },
      { de: 'Ich möchte ein Paket nach Spanien schicken.', es: 'Quiero enviar un paquete a España.' },
      { de: 'Kann ich diese Rechnung hier bezahlen?', es: '¿Puedo pagar esta factura aquí?' }
    ],
    quiz: [
      { question: 'Para avisar de un defecto del piso conviene enviar…', options: ['ein Einschreiben', 'eine Postkarte', 'einen Abholschein'], answer: 'ein Einschreiben', explanation: 'La carta certificada deja prueba de la fecha.' },
      { question: 'Ich möchte ein Konto ___.', options: ['eröffnen', 'abschliessen', 'anfangen'], answer: 'eröffnen', explanation: '«ein Konto eröffnen» es la combinación fija.' },
      { question: '¿Qué te piden para recoger un paquete?', options: ['einen Ausweis', 'einen Mietvertrag', 'ein Passfoto'], answer: 'einen Ausweis', explanation: 'Un documento de identidad.' }
    ],
    source: { label: 'ch.ch', url: 'https://www.ch.ch/de/' }
  },
  {
    id: 'arzt',
    title: 'En el médico y en urgencias',
    subtitle: 'Beim Arzt',
    facts: [
      'Emergencias sanitarias: 144. Policía: 117. Bomberos: 118. El 112 también funciona.',
      'Para lo que no es urgente se llama primero al médico de cabecera (Hausarzt).',
      'Avisa si no puedes ir a una cita: normalmente te cobran si no cancelas a tiempo.'
    ],
    terms: [
      { de: 'der Notfall', es: 'la urgencia' },
      { de: 'die Praxis', es: 'la consulta' },
      { de: 'die Beschwerden (Pl.)', es: 'las molestias, los síntomas' },
      { de: 'der Termin', es: 'la cita' },
      { de: 'das Spital', es: 'el hospital (en Alemania: Krankenhaus)' },
      { de: 'die Versichertenkarte', es: 'la tarjeta del seguro' }
    ],
    dialogue: [
      b('Frau Vega', 'Guten Tag, hier ist Lucía Vega. Ich hätte gern einen Termin bei Doktor Frei.'),
      a('Praxisassistent', 'Waren Sie schon einmal bei uns?'),
      b('Frau Vega', 'Nein, ich bin eine neue Patientin.'),
      a('Praxisassistent', 'Was für Beschwerden haben Sie?'),
      b('Frau Vega', 'Ich habe seit drei Tagen starke Halsschmerzen und seit gestern auch Fieber.'),
      a('Praxisassistent', 'Dann kommen Sie am besten noch heute. Geht es um halb fünf?'),
      b('Frau Vega', 'Halb fünf, also sechzehn Uhr dreissig? Ja, das geht.'),
      a('Praxisassistent', 'Genau. Bringen Sie bitte Ihre Versichertenkarte mit. Gute Besserung!')
    ],
    phrases: [
      { de: 'Ich brauche dringend einen Termin.', es: 'Necesito una cita urgente.' },
      { de: 'Mir tut der Rücken weh.', es: 'Me duele la espalda.' },
      { de: 'Wie oft muss ich das Medikament nehmen?', es: '¿Cada cuánto debo tomar el medicamento?' },
      { de: 'Ich brauche ein Arztzeugnis für die Arbeit.', es: 'Necesito un justificante médico para el trabajo.' }
    ],
    quiz: [
      { question: '¿Qué número es el de emergencias sanitarias?', options: ['144', '117', '118'], answer: '144', explanation: '117 es la policía y 118 los bomberos.' },
      { question: '«Halb fünf» son…', options: ['las 4:30', 'las 5:30', 'las 4:45'], answer: 'las 4:30', explanation: 'Halb fünf es media hora antes de las cinco.' },
      { question: 'Ich habe ___ drei Tagen Halsschmerzen.', options: ['seit', 'vor', 'für'], answer: 'seit', explanation: '«seit + Dativ» para algo que empezó y continúa.' }
    ],
    source: { label: 'ch.ch', url: 'https://www.ch.ch/de/' }
  },
  {
    id: 'oev',
    title: 'Tren, bus y tranvía',
    subtitle: 'Öffentlicher Verkehr',
    facts: [
      'El billete es das Billett (en Alemania: die Fahrkarte) y la bici, das Velo (en Alemania: das Fahrrad).',
      'Con el Halbtax pagas la mitad en casi todo el país; el GA permite viajar todo el año.',
      'El revisor no vende billetes en el tren: cómpralo antes de subir.'
    ],
    terms: [
      { de: 'das Perron', es: 'el andén (en Alemania: der Bahnsteig)' },
      { de: 'das Halbtax', es: 'la tarjeta para viajar a mitad de precio' },
      { de: 'einfach oder retour', es: 'ida o ida y vuelta' },
      { de: 'die Haltestelle', es: 'la parada' },
      { de: 'der Fahrplan', es: 'el horario' },
      { de: 'die Zone', es: 'la zona tarifaria' }
    ],
    dialogue: [
      b('Frau Vega', 'Entschuldigung, fährt dieser Zug nach Luzern?'),
      a('Passant', 'Nein, der hier fährt nach Basel. Nach Luzern müssen Sie auf Gleis sieben.'),
      b('Frau Vega', 'Vielen Dank. Muss ich umsteigen?'),
      a('Passant', 'Nein, der Zug fährt direkt. Er fährt aber schon in fünf Minuten ab.'),
      b('Frau Vega', 'Oje. Kann ich das Billett auch im Zug kaufen?'),
      a('Passant', 'Nein, das sollten Sie vorher machen. Mit der App geht es am schnellsten.'),
      b('Frau Vega', 'Danke für den Tipp! Schönen Tag noch.')
    ],
    phrases: [
      { de: 'Einmal nach Luzern retour, mit Halbtax, bitte.', es: 'Uno de ida y vuelta a Lucerna, con Halbtax, por favor.' },
      { de: 'Von welchem Gleis fährt der Zug ab?', es: '¿De qué vía sale el tren?' },
      { de: 'Hat der Zug Verspätung?', es: '¿El tren va con retraso?' },
      { de: 'Wo muss ich umsteigen?', es: '¿Dónde tengo que hacer transbordo?' }
    ],
    quiz: [
      { question: 'En Suiza, «billete de tren» es…', options: ['das Billett', 'der Schein', 'das Rezept'], answer: 'das Billett', explanation: 'En Alemania se dice Fahrkarte o Ticket.' },
      { question: '«Retour» significa…', options: ['ida y vuelta', 'con retraso', 'solo ida'], answer: 'ida y vuelta', explanation: 'Solo ida es «einfach».' },
      { question: 'Der Zug fährt ___ Gleis sieben ab.', options: ['von', 'zu', 'nach'], answer: 'von', explanation: '«von Gleis … abfahren».' }
    ],
    source: { label: 'SBB', url: 'https://www.sbb.ch/de' }
  },
  {
    id: 'alltag',
    title: 'Compras, basura y vecinos',
    subtitle: 'Alltag',
    facts: [
      'La mayoría de las tiendas cierran el domingo; en estaciones y aeropuertos hay supermercados abiertos.',
      'En muchos municipios la basura va en bolsas oficiales de pago (Gebührensack o Züri-Sack).',
      'Vidrio, latas, papel y cartón se reciclan aparte, cada uno a su manera.',
      'Se respeta el silencio por la noche y los domingos: nada de taladros ni de tirar vidrio.'
    ],
    terms: [
      { de: 'der Gebührensack', es: 'la bolsa de basura oficial' },
      { de: 'die Sammelstelle', es: 'el punto de reciclaje' },
      { de: 'das Altglas', es: 'el vidrio para reciclar' },
      { de: 'die Nachtruhe', es: 'las horas de silencio nocturno' },
      { de: 'das Säckli', es: 'la bolsita (suizo)' },
      { de: 'parkieren, grillieren', es: 'aparcar, hacer barbacoa (en Alemania: parken, grillen)' }
    ],
    dialogue: [
      a('Herr Brunner', 'Grüezi! Sie sind sicher die neue Nachbarin.'),
      b('Frau Vega', 'Ja, guten Tag. Ich heisse Lucía Vega und wohne im dritten Stock.'),
      a('Herr Brunner', 'Freut mich, Brunner. Haben Sie schon alles gefunden?'),
      b('Frau Vega', 'Fast. Können Sie mir sagen, wo ich die Flaschen hinbringen kann?'),
      a('Herr Brunner', 'Die Sammelstelle ist neben dem Schulhaus. Aber bitte nicht am Sonntag, da stört der Lärm.'),
      b('Frau Vega', 'Gut zu wissen. Und welche Säcke brauche ich für den Abfall?'),
      a('Herr Brunner', 'Die offiziellen von der Gemeinde. Sie bekommen sie an der Kasse im Supermarkt.'),
      b('Frau Vega', 'Vielen Dank, das ist sehr nett von Ihnen!')
    ],
    phrases: [
      { de: 'Ich bin gerade eingezogen und wollte mich kurz vorstellen.', es: 'Acabo de mudarme y quería presentarme.' },
      { de: 'Wann wird der Abfall abgeholt?', es: '¿Cuándo recogen la basura?' },
      { de: 'Brauchen Sie ein Säckli?', es: '¿Necesita una bolsa? (te lo preguntan en la caja)' },
      { de: 'Entschuldigung, könnten Sie bitte etwas leiser sein?', es: 'Disculpe, ¿podría hacer un poco menos de ruido?' }
    ],
    quiz: [
      { question: '¿Dónde llevas las botellas de vidrio?', options: ['Zur Sammelstelle', 'In den Gebührensack', 'Zur Verwaltung'], answer: 'Zur Sammelstelle', explanation: 'El Gebührensack es para lo que no se recicla.' },
      { question: 'En la caja te dicen «Brauchen Sie ein Säckli?». Te ofrecen…', options: ['una bolsa', 'un descuento', 'el tique'], answer: 'una bolsa', explanation: 'El tique es die Quittung o der Kassenzettel.' },
      { question: '¿Cuándo no debes llevar vidrio a reciclar?', options: ['El domingo', 'El lunes', 'El sábado por la mañana'], answer: 'El domingo', explanation: 'Es día de descanso y se evita el ruido.' }
    ],
    source: { label: 'ch.ch', url: 'https://www.ch.ch/de/' }
  }
];

export interface DialectWord {
  dialect: string;
  standard: string;
  es: string;
}

/** Suizo alemán, sobre todo de Zúrich. No hay ortografía oficial: verás variantes. */
export const DIALECT_WORDS: DialectWord[] = [
  { dialect: 'Grüezi', standard: 'Guten Tag', es: 'Buenos días (de usted)' },
  { dialect: 'Hoi / Sali', standard: 'Hallo', es: 'Hola (de tú)' },
  { dialect: 'Grüessech', standard: 'Guten Tag', es: 'Buenos días (en Berna)' },
  { dialect: 'Uf Widerluege', standard: 'Auf Wiedersehen', es: 'Adiós (formal)' },
  { dialect: 'Tschau / Ade', standard: 'Tschüss', es: 'Adiós' },
  { dialect: 'Merci vilmal', standard: 'Vielen Dank', es: 'Muchas gracias' },
  { dialect: 'Bitte, gärn gscheh', standard: 'Bitte, gern geschehen', es: 'De nada' },
  { dialect: 'Exgüsi', standard: 'Entschuldigung', es: 'Perdón' },
  { dialect: 'Wie gaht’s?', standard: 'Wie geht’s?', es: '¿Qué tal?' },
  { dialect: 'En Guete!', standard: 'Guten Appetit!', es: '¡Que aproveche!' },
  { dialect: 'Schöne Tag no', standard: 'Schönen Tag noch', es: 'Que tenga buen día' },
  { dialect: 'Ich verstah nöd', standard: 'Ich verstehe nicht', es: 'No entiendo' },
  { dialect: 'Chönd Sie Hochdüütsch rede?', standard: 'Können Sie Hochdeutsch sprechen?', es: '¿Puede hablar alemán estándar?' },
  { dialect: 'nöd / nid', standard: 'nicht', es: 'no (negación)' },
  { dialect: 'öppis', standard: 'etwas', es: 'algo' },
  { dialect: 'öpper', standard: 'jemand', es: 'alguien' },
  { dialect: 'nüt', standard: 'nichts', es: 'nada' },
  { dialect: 'es bitzeli', standard: 'ein bisschen', es: 'un poquito' },
  { dialect: 'jetzt / jetz', standard: 'jetzt', es: 'ahora' },
  { dialect: 'hüt', standard: 'heute', es: 'hoy' },
  { dialect: 'morn', standard: 'morgen', es: 'mañana' },
  { dialect: 'gester', standard: 'gestern', es: 'ayer' },
  { dialect: 'luege', standard: 'schauen', es: 'mirar' },
  { dialect: 'lose', standard: 'zuhören', es: 'escuchar' },
  { dialect: 'schaffe', standard: 'arbeiten', es: 'trabajar' },
  { dialect: 'poschte', standard: 'einkaufen', es: 'hacer la compra' },
  { dialect: 'ässe', standard: 'essen', es: 'comer' },
  { dialect: 'Znüni', standard: 'die Vormittagspause', es: 'el almuerzo de media mañana' },
  { dialect: 'Zmittag', standard: 'das Mittagessen', es: 'la comida' },
  { dialect: 'Znacht', standard: 'das Abendessen', es: 'la cena' },
  { dialect: 'Zmorge', standard: 'das Frühstück', es: 'el desayuno' },
  { dialect: 'Chuchichäschtli', standard: 'der Küchenschrank', es: 'el armario de cocina (la palabra con la que te pondrán a prueba)' },
  { dialect: 'Huus', standard: 'das Haus', es: 'la casa' },
  { dialect: 'Ziit', standard: 'die Zeit', es: 'el tiempo' },
  { dialect: 'chli', standard: 'klein', es: 'pequeño' },
  { dialect: 'gäll?', standard: 'nicht wahr?', es: '¿verdad?' }
];

export const DIALECT_RULES: { title: string; detail: string }[] = [
  { title: 'K se convierte en CH', detail: 'Kind suena «Chind» y klein, «chli». Es como la jota española.' },
  { title: 'EI se queda en II', detail: 'Zeit es «Ziit» y mein es «miin»: una i larga.' },
  { title: 'AU se queda en UU', detail: 'Haus es «Huus» y auf es «uf».' },
  { title: 'ST y SP suenan siempre SCHT y SCHP', detail: 'También en medio de palabra: Post suena «Poscht».' },
  { title: 'La -N final desaparece', detail: 'machen es «mache» y essen, «ässe».' },
  { title: 'No existe la ß', detail: 'Tampoco al escribir alemán estándar: en Suiza verás «Strasse», «gross» y «heissen». En estos textos se usa así.' },
  { title: 'El pasado es siempre Perfekt', detail: 'No existe el Präteritum: ich war se dice «ich bi gsi».' }
];
