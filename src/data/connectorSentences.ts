export interface ConnectorSentence {
  conn: string;
  es: string;
  /** Bloques en el orden correcto; solo hay un orden posible. */
  tokens: string[];
}

/** Subordinantes: el verbo conjugado va al final. Frases escritas a mano para que la relación lógica tenga sentido. */
export const SUBORDINATE_SENTENCES: ConnectorSentence[] = [
  { conn: 'weil', es: 'Me quedo hoy en casa porque estoy enfermo.', tokens: ['Ich bleibe heute zu Hause,', 'weil', 'ich', 'krank', 'bin.'] },
  { conn: 'weil', es: 'Aplazamos la reunión porque el jefe no tiene tiempo.', tokens: ['Wir verschieben das Treffen,', 'weil', 'der Chef', 'keine Zeit', 'hat.'] },
  { conn: 'weil', es: 'Él busca un piso nuevo porque ha encontrado trabajo en Berna.', tokens: ['Er sucht eine neue Wohnung,', 'weil', 'er', 'in Bern eine Stelle', 'gefunden', 'hat.'] },
  { conn: 'weil', es: 'Ella se acuesta pronto porque mañana tiene que madrugar.', tokens: ['Sie geht früh ins Bett,', 'weil', 'sie', 'morgen früh', 'aufstehen', 'muss.'] },
  { conn: 'weil', es: 'Estudio alemán porque quiero vivir en Suiza.', tokens: ['Ich lerne Deutsch,', 'weil', 'ich', 'in der Schweiz', 'leben', 'will.'] },
  { conn: 'weil', es: 'Llegamos tarde porque el tren tuvo retraso.', tokens: ['Wir sind zu spät gekommen,', 'weil', 'der Zug', 'Verspätung', 'hatte.'] },
  { conn: 'obwohl', es: 'Voy en bici aunque llueve mucho.', tokens: ['Ich fahre mit dem Velo,', 'obwohl', 'es', 'stark', 'regnet.'] },
  { conn: 'obwohl', es: 'Ella hace el curso aunque tiene poco tiempo.', tokens: ['Sie macht den Kurs,', 'obwohl', 'sie', 'wenig Zeit', 'hat.'] },
  { conn: 'obwohl', es: 'Él va a trabajar aunque no se encuentra bien.', tokens: ['Er geht zur Arbeit,', 'obwohl', 'er', 'sich', 'nicht wohl', 'fühlt.'] },
  { conn: 'obwohl', es: 'Alquilamos el piso aunque es bastante caro.', tokens: ['Wir mieten die Wohnung,', 'obwohl', 'sie', 'ziemlich teuer', 'ist.'] },
  { conn: 'obwohl', es: 'No he aprobado el examen aunque he estudiado mucho.', tokens: ['Ich habe die Prüfung nicht bestanden,', 'obwohl', 'ich', 'viel', 'gelernt', 'habe.'] },
  { conn: 'obwohl', es: 'Ella no contesta aunque le he escrito dos veces.', tokens: ['Sie antwortet nicht,', 'obwohl', 'ich', 'ihr', 'zweimal', 'geschrieben', 'habe.'] },
  { conn: 'dass', es: 'Estoy seguro de que aprobarás el examen.', tokens: ['Ich bin sicher,', 'dass', 'du', 'die Prüfung', 'bestehen', 'wirst.'] },
  { conn: 'dass', es: 'El profesor dice que tenemos que hablar más.', tokens: ['Der Lehrer sagt,', 'dass', 'wir', 'mehr', 'sprechen', 'müssen.'] },
  { conn: 'dass', es: 'Todos esperan que el tiempo siga siendo bueno.', tokens: ['Alle hoffen,', 'dass', 'das Wetter', 'schön', 'bleibt.'] },
  { conn: 'dass', es: 'Me alegro de que tengas trabajo nuevo.', tokens: ['Ich freue mich,', 'dass', 'du', 'eine neue Stelle', 'hast.'] },
  { conn: 'dass', es: 'Ella cuenta que se ha mudado a Zúrich.', tokens: ['Sie erzählt,', 'dass', 'sie', 'nach Zürich', 'umgezogen', 'ist.'] },
  { conn: 'dass', es: 'Creo que puedo pagar la factura por internet.', tokens: ['Ich glaube,', 'dass', 'ich', 'die Rechnung online', 'bezahlen', 'kann.'] },
  { conn: 'da', es: 'Cogemos un taxi, ya que no sale ningún autobús más.', tokens: ['Wir nehmen ein Taxi,', 'da', 'kein Bus', 'mehr', 'fährt.'] },
  { conn: 'da', es: 'Llamo allí, ya que no he recibido respuesta.', tokens: ['Ich rufe dort an,', 'da', 'ich', 'keine Antwort', 'bekommen', 'habe.'] },
  { conn: 'da', es: 'Ella trabaja a tiempo parcial, ya que tiene dos hijos pequeños.', tokens: ['Sie arbeitet Teilzeit,', 'da', 'sie', 'zwei kleine Kinder', 'hat.'] },
  { conn: 'da', es: 'La tienda está cerrada, ya que hoy es festivo.', tokens: ['Das Geschäft ist geschlossen,', 'da', 'heute', 'ein Feiertag', 'ist.'] },
  { conn: 'sodass', es: 'Ella habla muy claro, de modo que lo entiendo todo.', tokens: ['Sie spricht sehr deutlich,', 'sodass', 'ich', 'alles', 'verstehe.'] },
  { conn: 'sodass', es: 'El tren tuvo retraso, de modo que perdí la conexión.', tokens: ['Der Zug hatte Verspätung,', 'sodass', 'ich', 'den Anschluss', 'verpasst', 'habe.'] },
  { conn: 'sodass', es: 'Él estaba enfermo, de modo que no pudo trabajar.', tokens: ['Er war krank,', 'sodass', 'er', 'nicht', 'arbeiten', 'konnte.'] },
  { conn: 'sodass', es: 'El piso está en el centro, de modo que no necesitamos coche.', tokens: ['Die Wohnung liegt zentral,', 'sodass', 'wir', 'kein Auto', 'brauchen.'] }
];

/** Adverbios conectores: ocupan la posición 1 y el verbo va justo detrás. */
export const ADVERB_SENTENCES: ConnectorSentence[] = [
  { conn: 'Deshalb', es: 'El tren tuvo retraso. Por eso llegué tarde.', tokens: ['Der Zug hatte Verspätung.', 'Deshalb', 'bin', 'ich', 'zu spät', 'gekommen.'] },
  { conn: 'Deshalb', es: 'El alquiler era muy alto. Por eso nos mudamos.', tokens: ['Die Miete war sehr hoch.', 'Deshalb', 'sind', 'wir', 'umgezogen.'] },
  { conn: 'Deshalb', es: 'El formulario no estaba claro. Por eso él tuvo que preguntar.', tokens: ['Das Formular war unklar.', 'Deshalb', 'musste', 'er', 'nachfragen.'] },
  { conn: 'Deshalb', es: 'Estoy enfermo. Por eso no puedo ir hoy.', tokens: ['Ich bin krank.', 'Deshalb', 'kann', 'ich', 'heute nicht', 'kommen.'] },
  { conn: 'Trotzdem', es: 'Hoy llueve mucho. Aun así, vamos a pie.', tokens: ['Es regnet heute stark.', 'Trotzdem', 'gehen', 'wir', 'zu Fuß.'] },
  { conn: 'Trotzdem', es: 'El examen fue difícil. Aun así, lo aprobé.', tokens: ['Die Prüfung war schwer.', 'Trotzdem', 'habe', 'ich', 'sie', 'bestanden.'] },
  { conn: 'Trotzdem', es: 'Estoy cansado. Aun así, estudio una hora más.', tokens: ['Ich bin müde.', 'Trotzdem', 'lerne', 'ich', 'noch eine Stunde.'] },
  { conn: 'Trotzdem', es: 'El camino es bastante largo. Aun así, él va en bici.', tokens: ['Der Weg ist ziemlich weit.', 'Trotzdem', 'fährt', 'er', 'mit dem Velo.'] },
  { conn: 'Außerdem', es: 'El piso es céntrico. Además tiene balcón.', tokens: ['Die Wohnung liegt zentral.', 'Außerdem', 'hat', 'sie', 'einen Balkon.'] },
  { conn: 'Außerdem', es: 'El curso es muy barato. Además se puede hacer por internet.', tokens: ['Der Kurs ist sehr günstig.', 'Außerdem', 'kann', 'man', 'ihn', 'online', 'machen.'] },
  { conn: 'Außerdem', es: 'El trabajo es interesante. Además gano más.', tokens: ['Die Arbeit ist interessant.', 'Außerdem', 'verdiene', 'ich', 'mehr.'] },
  { conn: 'Dadurch', es: 'Practico veinte minutos cada día. Así mejora mi alemán.', tokens: ['Ich übe jeden Tag zwanzig Minuten.', 'Dadurch', 'wird', 'mein Deutsch', 'besser.'] },
  { conn: 'Dadurch', es: 'Lo planificamos todo con antelación. Así ahorramos mucho tiempo.', tokens: ['Wir planen alles im Voraus.', 'Dadurch', 'sparen', 'wir', 'viel Zeit.'] },
  { conn: 'Dadurch', es: 'Ella habla mucho con compañeros. Así aprende muchas palabras nuevas.', tokens: ['Sie spricht viel mit Kollegen.', 'Dadurch', 'lernt', 'sie', 'viele neue Wörter.'] },
  { conn: 'Darum', es: 'La cita es muy importante. Por eso salgo antes de casa.', tokens: ['Der Termin ist sehr wichtig.', 'Darum', 'gehe', 'ich', 'früher', 'los.'] },
  { conn: 'Darum', es: 'El plazo acaba mañana. Por eso tenemos que enviar el formulario hoy.', tokens: ['Die Frist läuft morgen ab.', 'Darum', 'müssen', 'wir', 'das Formular heute', 'abschicken.'] },
  { conn: 'Darum', es: 'Él quiere trabajar en Basilea. Por eso busca allí un piso.', tokens: ['Er möchte in Basel arbeiten.', 'Darum', 'sucht', 'er', 'dort eine Wohnung.'] }
];
