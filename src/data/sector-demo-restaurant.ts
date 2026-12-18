/**
 * Textos de la demo de restaurantes («Casa Martina», un negocio ficticio) en
 * los tres idiomas.
 *
 * Esta demo tiene marcado y escenas propias, así que sus textos se reparten
 * entre el componente (components/SectorDemo.astro) y el script
 * (scripts/sector-demo.ts). Los dos los leen de aquí para que no se
 * desparejen. Las demás demos van en sector-demos.ts y sus traducciones.
 */
import type { Lang } from './i18n.ts';

type Msg = [kind: 'sys' | 'u' | 'a', text: string];

export type RestaurantDemoText = {
  /** Nombre accesible del móvil. */
  label: string;
  /* 1 · la web */
  tagline: string;
  book: string;
  info: [string, string, string];
  menu: string;
  dishA: [title: string, note: string];
  dishB: [title: string, note: string];
  fab: string;
  /* 2 · reserva */
  bookSub: string;
  day: string;
  days: [string, string, string];
  people: string;
  fewer: string;
  more: string;
  hour: string;
  confirm: string;
  tryIt: string;
  doneTitle: string;
  sent: string;
  direct: string;
  again: string;
  persons: [one: string, many: string];
  /* 3 · WhatsApp */
  intro: Msg[];
  extra: [question: string, answer: Msg[]][];
  /**
   * 4 · carta. Idioma en que arranca, como índice de la fila de botones
   * (ES, EN, FR, EU), y los tres rótulos de ese idioma para el marcado inicial.
   */
  cartaStart: number;
  carta: [title: string, updated: string, hide: string];
  /* 5 · mapa */
  mapQuery: string;
  mapSub: string;
  mapOpen: string;
  mapActs: [string, string, string];
  /* 6 · reseñas */
  reviews: string;
  reviewsSub: string;
  stars: string;
  isNew: string;
  review: string;
  reply: string;
  tagReady: string;
  tagPreparing: string;
  tagDraft: string;
  tagPublished: string;
  draftLabel: string;
  edit: string;
  done: string;
  publish: string;
  published: string;
  /** Pie de cada una de las seis escenas. */
  caps: [string, string, string, string, string, string];
};

export const RESTAURANT_DEMO: Record<Lang, RestaurantDemoText> = {
  es: {
    label: 'Demostración con un restaurante de ejemplo',
    tagline: 'Cocina de mercado',
    book: 'Reservar mesa',
    info: ['Abierto hoy', 'Terraza', 'Sin gluten'],
    menu: 'La carta',
    dishA: ['Para compartir', 'Alérgenos marcados en cada plato'],
    dishB: ['Ensalada de temporada', 'Cambia cada semana'],
    fab: 'Reservar · Hoy 21:30',
    bookSub: 'Casa Martina · reserva directa',
    day: 'Día',
    days: ['Hoy', 'Mañana', 'Sábado'],
    people: 'Personas',
    fewer: 'Menos personas',
    more: 'Más personas',
    hour: 'Hora',
    confirm: 'Confirmar reserva',
    tryIt: 'Pruébalo: toca y reserva',
    doneTitle: 'Mesa reservada',
    sent: 'Confirmación enviada por WhatsApp',
    direct: 'Directo con el restaurante, sin intermediarios.',
    again: 'Hacer otra reserva',
    persons: ['persona', 'personas'],
    intro: [
      ['sys', 'Sábado · sala llena'],
      ['u', 'Hola! ¿Tenéis mesa para 6 este sábado a las 21:30?'],
      ['a', '¡Hola! Sí, nos queda una mesa para 6 a las 21:30. ¿A nombre de quién la apunto?'],
      ['u', 'Mikel'],
      ['a', 'Hecho, Mikel: sábado a las 21:30, 6 personas. El mismo día te llegará un recordatorio.'],
      ['sys', 'Reserva añadida a la agenda'],
    ],
    extra: [
      [
        '¿Tenéis opciones sin gluten?',
        [['a', 'Sí. En la carta marcamos los platos sin gluten y la cocina puede adaptar varios. Si me dices qué necesitáis, lo dejo anotado en la reserva.']],
      ],
      [
        '¿Dónde se puede aparcar?',
        [['a', 'Hay un parking público a tres minutos andando. Te mando la ubicación y cómo llegar desde allí.']],
      ],
      [
        'Somos 14, es una cena de empresa',
        [
          ['a', '¡Qué bien! Los grupos grandes los confirma el equipo del restaurante. Te lo dejo anotado y mañana por la mañana te escriben.'],
          ['sys', 'Anotado para que lo revise el restaurante'],
        ],
      ],
    ],
    cartaStart: 0,
    carta: ['Carta', 'Actualizada hoy', 'Ocultar platos con:'],
    mapQuery: 'restaurante con terraza cerca',
    mapSub: 'Cocina de mercado · Terraza · Centro',
    mapOpen: 'Cierra a las 23:30',
    mapActs: ['Reservar', 'Web', 'Cómo llegar'],
    reviews: 'Reseñas',
    reviewsSub: 'Casa Martina · panel del restaurante',
    stars: '5 estrellas',
    isNew: 'Nueva',
    review: 'Las croquetas, espectaculares, y el servicio muy atento aunque estaba lleno. Volveremos con la familia.',
    reply:
      '¡Gracias, Laura! Nos alegra mucho que disfrutarais de las croquetas, y se lo diremos al equipo de sala, que aquella noche lo dio todo. Os esperamos con la familia cuando queráis.',
    tagReady: 'El agente ha preparado una respuesta',
    tagPreparing: 'El agente está preparando una respuesta…',
    tagDraft: 'Borrador listo · esperando tu revisión',
    tagPublished: 'Respuesta publicada',
    draftLabel: 'Borrador de respuesta',
    edit: 'Editar',
    done: 'Hecho',
    publish: 'Publicar',
    published: 'Publicada por ti. La última palabra siempre es tuya.',
    caps: [
      'Así podría verse tu web en el móvil',
      'Reserva directa desde tu web',
      'Tu agente atiende el WhatsApp a las 21:34',
      'La carta en cuatro idiomas, con alérgenos',
      'Tu ficha cuando buscan dónde comer',
      'El agente prepara, tú publicas',
    ],
  },
  en: {
    label: 'Demo with a sample restaurant',
    tagline: 'Market cooking',
    book: 'Book a table',
    info: ['Open today', 'Terrace', 'Gluten-free'],
    menu: 'The menu',
    dishA: ['To share', 'Allergens marked on every dish'],
    dishB: ['Seasonal salad', 'Changes every week'],
    fab: 'Book · Today 21:30',
    bookSub: 'Casa Martina · direct booking',
    day: 'Day',
    days: ['Today', 'Tomorrow', 'Saturday'],
    people: 'Guests',
    fewer: 'Fewer guests',
    more: 'More guests',
    hour: 'Time',
    confirm: 'Confirm booking',
    tryIt: 'Try it: tap and book',
    doneTitle: 'Table booked',
    sent: 'Confirmation sent by WhatsApp',
    direct: 'Straight with the restaurant, no middlemen.',
    again: 'Make another booking',
    persons: ['guest', 'guests'],
    intro: [
      ['sys', 'Saturday · full house'],
      ['u', 'Hi! Do you have a table for 6 this Saturday at 21:30?'],
      ['a', 'Hi! Yes, we have one table for 6 left at 21:30. What name shall I put it under?'],
      ['u', 'Mikel'],
      ['a', 'Done, Mikel: Saturday at 21:30, 6 guests. You will get a reminder on the day.'],
      ['sys', 'Booking added to the diary'],
    ],
    extra: [
      [
        'Do you have gluten-free options?',
        [['a', 'Yes. Gluten-free dishes are marked on the menu and the kitchen can adapt several others. Tell me what you need and I will note it on the booking.']],
      ],
      [
        'Where can we park?',
        [['a', 'There is a public car park a three-minute walk away. I will send you the location and how to get here from there.']],
      ],
      [
        'There are 14 of us, it is a work dinner',
        [
          ['a', 'Lovely! Large groups are confirmed by the restaurant team. I will note it down and they will write to you tomorrow morning.'],
          ['sys', 'Noted for the restaurant to review'],
        ],
      ],
    ],
    cartaStart: 1,
    carta: ['Menu', 'Updated today', 'Hide dishes with:'],
    mapQuery: 'restaurant with terrace nearby',
    mapSub: 'Market cooking · Terrace · Centre',
    mapOpen: 'Closes at 23:30',
    mapActs: ['Book', 'Website', 'Directions'],
    reviews: 'Reviews',
    reviewsSub: 'Casa Martina · restaurant dashboard',
    stars: '5 stars',
    isNew: 'New',
    review: 'The croquettes were spectacular, and the service was very attentive even though it was full. We will be back with the family.',
    reply:
      'Thank you, Laura! We are so glad you enjoyed the croquettes, and we will tell the front-of-house team, who gave it their all that night. Come back with the family whenever you like.',
    tagReady: 'The agent has prepared a reply',
    tagPreparing: 'The agent is preparing a reply…',
    tagDraft: 'Draft ready · waiting for your review',
    tagPublished: 'Reply published',
    draftLabel: 'Draft reply',
    edit: 'Edit',
    done: 'Done',
    publish: 'Publish',
    published: 'Published by you. The last word is always yours.',
    caps: [
      'This is how your website could look on a phone',
      'Direct booking from your website',
      'Your agent answers WhatsApp at 21:34',
      'The menu in four languages, with allergens',
      'Your listing when people look for somewhere to eat',
      'The agent drafts, you publish',
    ],
  },
  eu: {
    label: 'Adibidezko jatetxe batekin egindako erakustaldia',
    tagline: 'Merkatuko sukaldaritza',
    book: 'Mahaia erreserbatu',
    info: ['Gaur irekita', 'Terraza', 'Glutenik gabe'],
    menu: 'Karta',
    dishA: ['Partekatzeko', 'Alergenoak plater bakoitzean adierazita'],
    dishB: ['Sasoiko entsalada', 'Astero aldatzen da'],
    fab: 'Erreserbatu · Gaur 21:30',
    bookSub: 'Casa Martina · erreserba zuzena',
    day: 'Eguna',
    days: ['Gaur', 'Bihar', 'Larunbata'],
    people: 'Lagunak',
    fewer: 'Lagun gutxiago',
    more: 'Lagun gehiago',
    hour: 'Ordua',
    confirm: 'Erreserba baieztatu',
    tryIt: 'Probatu: ukitu eta erreserbatu',
    doneTitle: 'Mahaia erreserbatuta',
    sent: 'Baieztapena WhatsApp bidez bidalita',
    direct: 'Zuzenean jatetxearekin, bitartekaririk gabe.',
    again: 'Beste erreserba bat egin',
    persons: ['lagun', 'lagun'],
    intro: [
      ['sys', 'Larunbata · jangela beteta'],
      ['u', 'Kaixo! Ba al duzue 6 lagunentzako mahairik larunbat honetan 21:30ean?'],
      ['a', 'Kaixo! Bai, 6 lagunentzako mahai bat geratzen zaigu 21:30ean. Noren izenean apuntatuko dut?'],
      ['u', 'Mikel'],
      ['a', 'Eginda, Mikel: larunbatean 21:30ean, 6 lagun. Egun berean oroigarri bat iritsiko zaizu.'],
      ['sys', 'Erreserba agendan sartuta'],
    ],
    extra: [
      [
        'Ba al duzue glutenik gabeko aukerarik?',
        [['a', 'Bai. Kartan glutenik gabeko platerak adierazita daude, eta sukaldeak beste batzuk egokitu ditzake. Zer behar duzuen esaten badidazu, erreserban jasoko dut.']],
      ],
      [
        'Non aparka daiteke?',
        [['a', 'Aparkaleku publiko bat dago oinez hiru minutura. Kokapena bidaliko dizut, eta handik nola iritsi ere bai.']],
      ],
      [
        '14 gara, enpresako afaria da',
        [
          ['a', 'Primeran! Talde handiak jatetxeko taldeak baieztatzen ditu. Jasota uzten dut, eta bihar goizean idatziko dizute.'],
          ['sys', 'Jatetxeak berrikusteko jasota'],
        ],
      ],
    ],
    cartaStart: 3,
    carta: ['Karta', 'Gaur eguneratua', 'Ezkutatu hau duten platerak:'],
    mapQuery: 'terraza duen jatetxea gertu',
    mapSub: 'Merkatuko sukaldaritza · Terraza · Erdigunea',
    mapOpen: '23:30ean ixten da',
    mapActs: ['Erreserbatu', 'Weba', 'Nola iritsi'],
    reviews: 'Iritziak',
    reviewsSub: 'Casa Martina · jatetxearen panela',
    stars: '5 izar',
    isNew: 'Berria',
    review: 'Kroketak, ikusgarriak, eta zerbitzua oso arretatsua, beteta egon arren. Familiarekin itzuliko gara.',
    reply:
      'Eskerrik asko, Laura! Asko pozten gara kroketak gustatu izanaz, eta jangelako taldeari esango diogu, gau hartan dena eman baitzuen. Nahi duzuenean itxarongo zaituztegu familiarekin.',
    tagReady: 'Agenteak erantzun bat prestatu du',
    tagPreparing: 'Agentea erantzun bat prestatzen ari da…',
    tagDraft: 'Zirriborroa prest · zuk berrikusteko zain',
    tagPublished: 'Erantzuna argitaratuta',
    draftLabel: 'Erantzunaren zirriborroa',
    edit: 'Editatu',
    done: 'Eginda',
    publish: 'Argitaratu',
    published: 'Zuk argitaratua. Azken hitza beti zurea da.',
    caps: [
      'Horrela ikus liteke zure weba mugikorrean',
      'Erreserba zuzena zure webetik',
      'Zure agenteak WhatsAppa artatzen du 21:34an',
      'Karta lau hizkuntzatan, alergenoekin',
      'Zure fitxa, non jan bilatzen dutenean',
      'Agenteak prestatu, zuk argitaratu',
    ],
  },
};
