import type { GuideVariant } from './types';

/** Frases según lo que toque planear o presentar en Sprechen. */
export const PLANNING: GuideVariant[] = [
  {
    id: 'fiesta',
    label: 'Una fiesta o celebración',
    clue: 'Cumpleaños, despedida, fiesta del curso o de la calle.',
    asks: { de: 'Abschiedsparty / Straßenfest / Kursabschluss', es: 'fiesta de despedida / fiesta en la calle / fin de curso' },
    tip: 'Cada línea es una propuesta para un punto. Termina siempre con una pregunta, como «Was meinst du?» (¿qué opinas?).',
    lines: [
      { role: 'Cuándo', de: 'Ich schlage vor, dass wir am ___ feiern. Dann haben alle Zeit. Was meinst du?', es: 'Propongo que lo celebremos el ___. Así todos tienen tiempo. ¿Qué opinas?' },
      { role: 'Dónde', de: 'Wir könnten ___ feiern. Dort ist genug Platz.', es: 'Podríamos celebrarlo en ___. Allí hay sitio suficiente.' },
      { role: 'Comida', de: 'Jeder bringt etwas mit. Ich mache ___. Was möchtest du machen?', es: 'Cada uno trae algo. Yo hago ___. ¿Qué quieres hacer tú?' },
      { role: 'Regalo', de: 'Wir könnten zusammen ___ kaufen. Wenn jeder ___ Euro bezahlt, ist es nicht teuer.', es: 'Podríamos comprar juntos ___. Si cada uno paga ___ euros, no sale caro.' },
      { role: 'Avisar', de: 'Ich schreibe allen eine Nachricht. Kannst du ___ anrufen?', es: 'Yo escribo un mensaje a todos. ¿Puedes llamar tú a ___?' }
    ]
  },
  {
    id: 'excursion',
    label: 'Una excursión o un viaje',
    clue: 'Un día fuera, un fin de semana, una visita a otra ciudad.',
    asks: { de: 'Ausflug / Reise / Fahrradtour', es: 'excursión / viaje / ruta en bicicleta' },
    tip: 'Compara dos medios de transporte: te obliga a dar una razón y alarga el diálogo.',
    lines: [
      { role: 'Adónde', de: 'Wie wäre es mit einem Ausflug nach ___? Dort kann man ___.', es: '¿Qué tal una excursión a ___? Allí se puede ___.' },
      { role: 'Cómo ir', de: 'Wir könnten mit dem ___ fahren. Das ist billiger als mit dem ___.', es: 'Podríamos ir en ___. Es más barato que en ___.' },
      { role: 'Hora', de: 'Treffen wir uns um ___ Uhr am ___? Oder ist das zu früh für dich?', es: '¿Quedamos a las ___ en ___? ¿O es demasiado pronto para ti?' },
      { role: 'Comida', de: 'Sollen wir etwas zu essen mitnehmen, oder gehen wir dort ins Restaurant?', es: '¿Llevamos algo de comer o vamos allí a un restaurante?' },
      { role: 'Si llueve', de: 'Und was machen wir, wenn es regnet? Dann könnten wir ___.', es: '¿Y qué hacemos si llueve? Entonces podríamos ___.' }
    ]
  },
  {
    id: 'ayudar',
    label: 'Ayudar o visitar a alguien',
    clue: 'Un compañero está en el hospital, se muda o necesita que le echéis una mano. Es el tipo del modelo oficial.',
    asks: { de: 'Besuch im Krankenhaus / Umzug / Kinderbetreuung', es: 'visita al hospital / mudanza / cuidado de niños' },
    tip: 'Si es una mujer, cambia «er» (él) por «sie» (ella), «ihn» (a él) por «sie» (a ella) e «ihm» (le, a él) por «ihr» (le, a ella).',
    lines: [
      { role: 'Cuándo ir', de: 'Ich finde, wir sollten ihn am ___ besuchen. Passt dir das?', es: 'Creo que deberíamos visitarlo el ___. ¿Te viene bien?' },
      { role: 'Cómo llegar', de: 'Wir könnten zusammen mit dem ___ fahren. Wo treffen wir uns?', es: 'Podríamos ir juntos en ___. ¿Dónde quedamos?' },
      { role: 'Qué llevar', de: 'Wir könnten ihm ___ mitbringen. Darüber freut er sich bestimmt.', es: 'Podríamos llevarle ___. Seguro que le hace ilusión.' },
      { role: 'Cómo ayudar', de: 'Er braucht sicher Hilfe zu Hause. Ich kann ___. Könntest du ___?', es: 'Seguro que necesita ayuda en casa. Yo puedo ___. ¿Podrías tú ___?' },
      { role: 'Quién más', de: 'Wir könnten auch ___ fragen. Dann ist es für alle weniger Arbeit.', es: 'También podríamos preguntar a ___. Así es menos trabajo para todos.' }
    ]
  },
  {
    id: 'proyecto',
    label: 'Estudiar o hacer un proyecto',
    clue: 'Un grupo de estudio, un trabajo del curso, un mercadillo, arreglar un aula.',
    asks: { de: 'Lerngruppe / Projekt / Flohmarkt', es: 'grupo de estudio / proyecto / mercadillo' },
    tip: 'Aquí lo importante es repartir tareas y poner una fecha.',
    lines: [
      { role: 'Por dónde empezar', de: 'Womit fangen wir an? Ich würde zuerst ___.', es: '¿Por dónde empezamos? Yo primero ___.' },
      { role: 'Cuándo y cuánto', de: 'Wir könnten uns ___ Mal pro Woche treffen, zum Beispiel am ___.', es: 'Podríamos vernos ___ veces por semana, por ejemplo el ___.' },
      { role: 'Dónde', de: 'Am besten treffen wir uns ___. Dort ist es ruhig.', es: 'Lo mejor es que quedemos en ___. Allí hay tranquilidad.' },
      { role: 'Qué hace falta', de: 'Wir brauchen noch ___. Hast du so etwas zu Hause?', es: 'Todavía necesitamos ___. ¿Tienes algo así en casa?' },
      { role: 'Repartir', de: 'Ich kann gut ___, deshalb mache ich das. Könntest du ___?', es: 'A mí se me da bien ___, por eso lo hago yo. ¿Podrías tú ___?' }
    ]
  }
];

export const PRESENTATION: GuideVariant[] = [
  {
    id: 'costumbre',
    label: 'Un tema o una costumbre',
    clue: 'El título es una cosa: mascotas, música, voluntariado. Hablas de si lo haces y de cómo es en tu país.',
    asks: { de: 'Haustiere / Musik / Sport im Alltag', es: 'mascotas / música / deporte en el día a día' },
    tip: 'Las láminas 1 y 5 son las de la plantilla de arriba. Aquí tienes las otras tres.',
    lines: [
      { role: 'Lámina 2: tu experiencia', de: 'Ich beginne mit meiner persönlichen Erfahrung. Als Kind habe ich ___. Heute mache ich ___, weil ___.', es: 'Empiezo con mi experiencia personal. De niño ___. Hoy hago ___, porque ___.' },
      { role: 'Lámina 3: tu país', de: 'In Spanien ist ___ sehr beliebt. Viele Leute ___. Vor allem in den Städten ist es so, dass ___.', es: 'En España ___ gusta mucho. Mucha gente ___. Sobre todo en las ciudades ocurre que ___.' },
      { role: 'Lámina 4: a favor, en contra y opinión', de: 'Ein Vorteil ist, dass ___. Ein Nachteil ist, dass ___. Ich persönlich finde ___ gut, weil ___.', es: 'Una ventaja es que ___. Una desventaja es que ___. A mí personalmente ___ me parece bien, porque ___.' }
    ]
  },
  {
    id: 'elegir',
    label: 'Elegir entre dos cosas',
    clue: 'El título lleva «oder» (o): mar o montaña, solo o en grupo. Tienes que hablar de las dos y quedarte con una.',
    asks: { de: '… oder …?', es: '¿… o …?' },
    tip: 'Usa las mismas dos palabras del título en las tres láminas: así no te pierdes.',
    lines: [
      { role: 'Lámina 2: tu experiencia', de: 'Ich habe beides schon ausprobiert. Meistens wähle ich ___, weil ___. Nur manchmal wähle ich ___.', es: 'He probado las dos cosas. Casi siempre elijo ___, porque ___. Solo a veces elijo ___.' },
      { role: 'Lámina 3: tu país', de: 'In Spanien finden viele Leute ___ besser, weil ___. Aber immer mehr Leute wählen ___.', es: 'En España a mucha gente le parece mejor ___, porque ___. Pero cada vez más gente elige ___.' },
      { role: 'Lámina 4: comparar y opinar', de: 'Ein Vorteil von ___ ist, dass ___. Aber ___ ist besser, wenn man ___. Für mich persönlich ist ___ die bessere Wahl.', es: 'Una ventaja de ___ es que ___. Pero ___ es mejor cuando uno ___. Para mí personalmente, ___ es la mejor opción.' }
    ]
  },
  {
    id: 'deberia',
    label: '¿Se debería …?',
    clue: 'El título es una pregunta con «soll» o «sollte»: si algo debe permitirse, prohibirse o ser obligatorio.',
    asks: { de: 'Sollte man …? / Brauchen … ein …?', es: '¿Se debería …? / ¿Necesitan … un …?' },
    tip: 'Di claramente «Ich bin dafür» (estoy a favor) o «Ich bin dagegen» (estoy en contra).',
    lines: [
      { role: 'Lámina 2: tu experiencia', de: 'Ich habe damit eigene Erfahrungen gemacht: ___. Damals fand ich das ___, weil ___.', es: 'Tengo experiencia propia con esto: ___. Entonces me pareció ___, porque ___.' },
      { role: 'Lámina 3: tu país', de: 'In Spanien wird viel darüber diskutiert. Die einen sagen, dass ___. Die anderen meinen, dass ___.', es: 'En España se discute mucho sobre esto. Unos dicen que ___. Otros opinan que ___.' },
      { role: 'Lámina 4: a favor, en contra y opinión', de: 'Dafür spricht, dass ___. Dagegen spricht, dass ___. Ich bin dafür, weil ___. / Ich bin dagegen, weil ___.', es: 'A favor está que ___. En contra está que ___. Estoy a favor, porque ___. / Estoy en contra, porque ___.' }
    ]
  }
];
