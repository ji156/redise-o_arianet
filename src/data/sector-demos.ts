/**
 * Escenas de las demos por sector que se pintan a partir de datos: clínicas,
 * inmobiliarias, despachos, tiendas e industria. (La de restaurantes tiene su marcado propio en
 * components/SectorDemo.astro.)
 *
 * Todo es un EJEMPLO con negocios ficticios. SectorDemo.astro recorre estas
 * escenas y sirve el marcado; scripts/sector-demo.ts les da vida leyendo del
 * propio HTML lo que necesita, así que estos datos no viajan en el JS.
 */
import type { SectorDemoId } from './copy.ts';
import type { Lang } from './i18n.ts';

/** Foto de public/demo: nombre del fichero (sin extensión), ancho y alto reales. */
export type Photo = [file: string, width: number, height: number];

export const CLIN: Photo = ['clin-hero', 700, 468];
export const GEN: Photo = ['gen-hero', 800, 534];
export const HOME: Photo = ['home-hero', 700, 464];
export const HOME1: Photo = ['home-1', 400, 297];
export const HOME2: Photo = ['home-2', 400, 266];
export const HOME3: Photo = ['home-3', 400, 266];
// Recorte de shop-hero.jpg que deja fuera una prenda con un rótulo legible.
export const SHOP: Photo = ['shop-hero-crop', 580, 295];
export const SHOP1: Photo = ['shop-1', 360, 540];
export const SHOP4: Photo = ['shop-4', 360, 540];
export const IND: Photo = ['ind-hero', 700, 467];
export const IND1: Photo = ['ind-1', 400, 267];

/** Mensaje del chat: aviso del sistema, visitante o agente. */
export type Msg = ['sys' | 'u' | 'a', string];

/** Origen de un contacto de la bandeja, con el rótulo de su etiqueta. */
export const ORIGINS = { web: 'Web', w: 'WhatsApp', p: 'Portal', ig: 'Instagram', m: 'Email' };
export type Origin = keyof typeof ORIGINS;

/**
 * Textos fijos del móvil, comunes a todos los sectores, en cada idioma. Las
 * escenas de cada sector están en sector-demos.ts (castellano) y en
 * sector-demos.eu.ts y sector-demos.en.ts.
 */
export type DemoUI = {
  badge: string;
  /** Arranque del pie de escena: «Ejemplo.» */
  example: string;
  tryIt: string;
  restart: string;
  agentOnline: string;
  askIt: string;
  now: string;
  confirm: string;
  change: string;
  slots: string;
  open: string;
  noResults: string;
  draft: string;
  edit: string;
  askMissing: string;
  /** Expediente: `{g}` recibidos de `{t}`. */
  docsState: string;
  docsFull: string;
  docsSent: string;
  received: string;
  missing: string;
  /** Contador del buscador: una vivienda, y varias con `{n}`. */
  homes: [one: string, many: string];
  /** Botón de edición mientras se está editando. */
  done: string;
  /** Conjunción de la lista de documentos que faltan. */
  and: string;
  /** Pestañas de la bandeja cuando la escena no define las suyas. */
  inboxTabs: [label: string, origin: Origin | ''][];
};

export const DEMO_UI: Record<Lang, DemoUI> = {
  es: {
    badge: 'Ejemplo',
    example: 'Ejemplo.',
    tryIt: 'Pruébalo: elige y confirma',
    restart: 'Volver a empezar',
    agentOnline: 'Agente de IA · en línea',
    askIt: 'Pregúntale tú:',
    now: 'ahora',
    confirm: 'Confirmar',
    change: 'Cambiar cita',
    slots: 'Huecos libres:',
    open: 'Abierto',
    noResults: 'Sin resultados. Te avisamos cuando entre una.',
    draft: 'Borrador del agente · pendiente de tu revisión',
    edit: 'Editar',
    askMissing: 'Pedir lo que falta por WhatsApp',
    docsState: '{g} de {t} documentos recibidos',
    docsFull: 'Expediente completo. Ya puedes revisarlo',
    docsSent: 'Recordatorio enviado',
    received: 'Recibido',
    missing: 'Falta',
    homes: ['1 vivienda', '{n} viviendas'],
    done: 'Hecho',
    and: 'y',
    inboxTabs: [
      ['Todos', ''],
      ['Web', 'web'],
      ['WhatsApp', 'w'],
      ['Portales', 'p'],
    ],
  },
  en: {
    badge: 'Example',
    example: 'Example.',
    tryIt: 'Try it: choose and confirm',
    restart: 'Start again',
    agentOnline: 'AI agent · online',
    askIt: 'Ask it yourself:',
    now: 'now',
    confirm: 'Confirm',
    change: 'Change appointment',
    slots: 'Free slots:',
    open: 'Open',
    noResults: 'No results. We will let you know when one comes in.',
    draft: 'Agent draft · waiting for your review',
    edit: 'Edit',
    askMissing: 'Ask for what is missing on WhatsApp',
    docsState: '{g} of {t} documents received',
    docsFull: 'File complete. You can review it now',
    docsSent: 'Reminder sent',
    received: 'Received',
    missing: 'Missing',
    homes: ['1 property', '{n} properties'],
    done: 'Done',
    and: 'and',
    inboxTabs: [
      ['All', ''],
      ['Web', 'web'],
      ['WhatsApp', 'w'],
      ['Portals', 'p'],
    ],
  },
  eu: {
    badge: 'Adibidea',
    example: 'Adibidea.',
    tryIt: 'Probatu: aukeratu eta baieztatu',
    restart: 'Hasi berriro',
    agentOnline: 'IA agentea · linean',
    askIt: 'Galdetu zuk:',
    now: 'orain',
    confirm: 'Baieztatu',
    change: 'Aldatu hitzordua',
    slots: 'Tarte libreak:',
    open: 'Irekita',
    noResults: 'Emaitzarik ez. Bat sartzen denean abisatuko dizugu.',
    draft: 'Agentearen zirriborroa · zuk berrikusteko zain',
    edit: 'Editatu',
    askMissing: 'Eskatu falta dena WhatsApp bidez',
    docsState: '{t} dokumentutik {g} jasota',
    docsFull: 'Espedientea osatuta. Orain berrikus dezakezu',
    docsSent: 'Oroigarria bidalita',
    received: 'Jasota',
    missing: 'Falta da',
    homes: ['Etxebizitza 1', '{n} etxebizitza'],
    done: 'Eginda',
    and: 'eta',
    inboxTabs: [
      ['Denak', ''],
      ['Web', 'web'],
      ['WhatsApp', 'w'],
      ['Atariak', 'p'],
    ],
  },
};

/** Fila de opciones de una escena de cita: etiqueta, opciones y la elegida al empezar. */
type Pick = { l: string; o: string[]; d: number };

export type Scene =
  /** La web del negocio, montándose pieza a pieza. */
  | {
      k: 'build';
      cap: string;
      img: Photo;
      name: string;
      title: string;
      btn: string;
      pills: string[];
      sec: string;
      rows: [title: string, sub: string, img?: Photo][];
      fab: string;
    }
  /** Cita, visita o consulta: se eligen opciones y se confirma. */
  | { k: 'booking'; cap: string; title: string; sub: string; rows: Pick[]; btn: string; done: string; lines: [string, string] }
  /** El agente en WhatsApp: conversación inicial y tres preguntas para probar. */
  | { k: 'chat'; cap: string; av: string; name: string; intro: Msg[]; extra: [question: string, answer: Msg[]][] }
  /**
   * Aviso en la pantalla de bloqueo, con confirmar o cambiar. `ok`, `chg` y
   * `altL` son los textos de los dos botones y de la lista de alternativas; si
   * faltan, valen los de una cita («Confirmar», «Cambiar cita», «Huecos libres:»).
   */
  | {
      k: 'notif';
      cap: string;
      time: string;
      date: string;
      from: string;
      msg: string;
      ok?: string;
      chg?: string;
      altL?: string;
      alt: string[];
      okText: string;
      movedText: string;
    }
  /** La ficha del negocio en el mapa al buscar. */
  | { k: 'map'; cap: string; q: string; img: Photo; name: string; sub: string; open: string; acts: string[] }
  /** Normas del agente: [norma, activa, bloqueada, aclaración]. */
  | { k: 'rules'; cap: string; title: string; sub: string; items: [string, boolean, boolean, string][]; foot: string }
  /** Buscador de viviendas con filtros. `f`: campo; `v`: mínimo (h, tz) o máximo (p); 0 = sin filtro. */
  | {
      k: 'filter';
      cap: string;
      title: string;
      sub: string;
      groups: { f: 'h' | 'p' | 'tz'; o: [label: string, v: number][] }[];
      items: { img: Photo; t: string; d: string; h: number; p: number; tz: number }[];
    }
  /**
   * Bandeja común de contactos. `s`: origen de cada uno. `tabs`: pestañas como
   * [rótulo, origen que filtra] ('' = todos); si faltan, las de `INBOX_TABS`.
   */
  | {
      k: 'inbox';
      cap: string;
      title: string;
      sub: string;
      tabs?: [label: string, origin: Origin | ''][];
      items: { n: string; s: Origin; x: string; e: string }[];
    }
  /** Parte de trabajo: la nota de voz del operario y los campos que salen de ella (el último, la incidencia). */
  | { k: 'parte'; cap: string; title: string; sub: string; voice: string; fields: [label: string, value: string][]; btn: string; okText: string }
  /** Resumen semanal: cifras [rótulo, valor, en rojo] y la lista de pedidos con riesgo. */
  | {
      k: 'report';
      cap: string;
      title: string;
      sub: string;
      kpis: [label: string, value: string, warn: boolean][];
      riskL: string;
      risk: string[];
      btn: string;
      okText: string;
    }
  /**
   * Expediente con los documentos recibidos y los que faltan. Cada documento
   * lleva cómo se nombra dentro del mensaje (con su artículo) y si es plural;
   * `msg` es el mensaje cuando falta uno solo en singular y cuando faltan varios.
   */
  | {
      k: 'docs';
      cap: string;
      title: string;
      sub: string;
      client: string;
      items: [name: string, received: boolean, phrase: string, plural: boolean][];
      msg: { one: string; many: string };
    };

export type SectorDemoData = {
  /** Nombre accesible del móvil. */
  label: string;
  /** Hora de la barra de estado. */
  time: string;
  scenes: Scene[];
};

export const SECTOR_DEMO_DATA: Partial<Record<SectorDemoId, SectorDemoData>> = {
  /* ---------------------------------------------------------------------
   * Clínicas — «Clínica Dental Velasco»
   * ------------------------------------------------------------------ */
  clinicas: {
    label: 'Demostración con una clínica de ejemplo',
    time: '19:02',
    scenes: [
      {
        k: 'build',
        cap: 'Así podría verse la web de tu clínica en el móvil',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        title: 'Tu sonrisa, en buenas manos',
        btn: 'Pedir cita',
        pills: ['Abierto hasta las 20:00', 'Primera visita'],
        sec: 'Tratamientos',
        rows: [
          ['Revisión y limpieza', 'Unos 45 minutos'],
          ['Ortodoncia invisible', 'Primera visita de estudio'],
        ],
        fab: 'Pedir cita · Hoy 18:30',
      },
      {
        k: 'booking',
        cap: 'Cita online a cualquier hora',
        title: 'Pedir cita',
        sub: 'Clínica Dental Velasco · cita online',
        rows: [
          { l: 'Tratamiento', o: ['Revisión', 'Limpieza', 'Ortodoncia'], d: 1 },
          { l: 'Día', o: ['Mañana', 'Jueves', 'Viernes'], d: 1 },
          { l: 'Hora', o: ['10:00', '17:00', '18:30'], d: 1 },
        ],
        btn: 'Confirmar cita',
        done: 'Cita confirmada',
        lines: ['Recordatorio el día antes por WhatsApp', 'Si te surge algo, puedes cambiarla desde el mismo mensaje.'],
      },
      {
        k: 'chat',
        cap: 'Tu agente atiende el WhatsApp mientras estás en consulta',
        av: 'CV',
        name: 'Clínica Dental Velasco',
        intro: [
          ['sys', 'Martes · 11:20 · en consulta'],
          ['u', 'Hola, ¿tenéis hueco esta semana para una limpieza?'],
          ['a', '¡Hola! Sí: el jueves a las 17:00 o el viernes a las 10:30. ¿Cuál te viene mejor?'],
          ['u', 'El jueves'],
          ['a', 'Hecho, Lucía: limpieza el jueves a las 17:00 con Marta. El día antes te llegará un recordatorio.'],
          ['sys', 'Cita añadida a la agenda'],
        ],
        extra: [
          [
            '¿Trabajáis con mi seguro?',
            [['a', 'Trabajamos con varias aseguradoras. Dime cuál tienes y te confirmo antes de la cita qué está cubierto.']],
          ],
          [
            '¿Hay aparcamiento cerca?',
            [['a', 'Sí, hay un parking público a dos minutos, en la misma calle. Te mando la ubicación.']],
          ],
          [
            'Me duele mucho una muela',
            [
              ['a', 'Siento que estés así. He avisado al equipo para que te llamen en cuanto termine la consulta en curso y te busquen un hueco hoy.'],
              ['sys', 'Urgencia avisada al equipo'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'Recordatorio el día antes, con un toque para confirmar',
        time: '19:02',
        date: 'miércoles, 16 de diciembre',
        from: 'Clínica Dental Velasco',
        msg: 'Hola, Lucía. Te recordamos tu cita de mañana jueves a las 17:00 (limpieza). ¿Nos confirmas?',
        alt: ['Viernes 10:30', 'Lunes 18:00'],
        okText: 'Cita confirmada. La clínica lo ve en su agenda al momento.',
        movedText: 'Cita cambiada a {h}. La hora del jueves queda libre para otro paciente.',
      },
      {
        k: 'map',
        cap: 'Tu ficha cuando buscan clínica cerca',
        q: 'dentista abierto por la tarde',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        sub: 'Clínica dental · Ortodoncia · Centro',
        open: 'Cierra a las 20:00',
        acts: ['Pedir cita', 'Web', 'Cómo llegar'],
      },
      {
        k: 'rules',
        cap: 'Tú decides qué contesta el agente',
        title: 'Normas del agente',
        sub: 'Clínica Dental Velasco · lo decide la clínica',
        items: [
          ['Dar y cambiar citas', true, false, 'Con la agenda de la clínica'],
          ['Explicar la primera visita', true, false, 'Qué incluye y cuánto dura'],
          ['Responder sobre aseguradoras', true, false, 'Con la lista que tú mantienes'],
          ['Hablar de síntomas o diagnósticos', false, true, 'Nunca: siempre pasa a un profesional'],
          ['Avisar al equipo de urgencias', true, true, 'Siempre activo'],
        ],
        foot: 'Datos guardados en servidores de la UE, conforme al RGPD',
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Inmobiliarias — «Inmobiliaria Castillo»
   * ------------------------------------------------------------------ */
  inmobiliarias: {
    label: 'Demostración con una inmobiliaria de ejemplo',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'Así podría verse la web de tu inmobiliaria en el móvil',
        img: HOME,
        name: 'Inmobiliaria Castillo',
        title: 'Tu próxima casa, sin perder tiempo',
        btn: 'Ver viviendas',
        pills: ['Venta', 'Alquiler', 'Obra nueva'],
        sec: 'Novedades',
        rows: [
          ['Piso de 3 hab. · Centro', '95 m² · 3.º con ascensor', HOME1],
          ['Ático con terraza', '70 m² · terraza de 20 m²', HOME2],
        ],
        fab: 'Pedir información',
      },
      {
        k: 'filter',
        cap: 'Un buscador que filtra de verdad',
        title: 'Viviendas',
        sub: 'Inmobiliaria Castillo · buscador',
        groups: [
          { f: 'h', o: [['Todas', 0], ['2+ hab.', 2], ['3+ hab.', 3]] },
          { f: 'p', o: [['Todos los precios', 0], ['Hasta 250.000 €', 250000], ['Hasta 350.000 €', 350000]] },
          { f: 'tz', o: [['Con o sin terraza', 0], ['Con terraza', 1]] },
        ],
        items: [
          { img: HOME1, t: 'Piso de 3 hab. · Centro', d: '95 m² · 289.000 €', h: 3, p: 289000, tz: 0 },
          { img: HOME2, t: 'Ático con terraza', d: '70 m² · 2 hab. · 245.000 €', h: 2, p: 245000, tz: 1 },
          { img: HOME3, t: 'Casa con jardín', d: '160 m² · 4 hab. · 420.000 €', h: 4, p: 420000, tz: 1 },
          { img: HOME, t: 'Chalet con piscina', d: '240 m² · 5 hab. · 690.000 €', h: 5, p: 690000, tz: 1 },
          { img: HOME1, t: 'Estudio reformado', d: '38 m² · 1 hab. · 149.000 €', h: 1, p: 149000, tz: 0 },
        ],
      },
      {
        k: 'chat',
        cap: 'Tu agente responde a los interesados al momento',
        av: 'IC',
        name: 'Inmobiliaria Castillo',
        intro: [
          ['sys', 'Domingo · 22:10'],
          ['u', 'Hola, ¿sigue disponible el piso de 3 habitaciones del centro?'],
          ['a', '¡Hola! Sí, sigue disponible: 95 m², tercer piso con ascensor y 85 € de comunidad. ¿Lo buscas para vivir o para invertir?'],
          ['u', 'Para vivir, somos una pareja con un niño'],
          ['a', 'Perfecto, encaja bien: tiene colegio a cinco minutos. ¿Te gustaría verlo esta semana?'],
          ['sys', 'Interesado: para vivir · familia'],
        ],
        extra: [
          [
            '¿Admite mascotas?',
            [['a', 'El propietario acepta mascotas pequeñas. Si tienes un perro grande, lo consulto con él y te digo.']],
          ],
          [
            '¿Necesito la hipoteca aprobada para verlo?',
            [['a', 'No hace falta para visitarlo. Si quieres, te ponemos en contacto con un asesor hipotecario de confianza.']],
          ],
          [
            'Quiero hacer una oferta',
            [
              ['a', 'Las ofertas las lleva Laura directamente. Le paso tus datos y te llama mañana a primera hora.'],
              ['sys', 'Oferta pasada a Laura'],
            ],
          ],
        ],
      },
      {
        k: 'booking',
        cap: 'Visitas agendadas sin llamadas',
        title: 'Agendar visita',
        sub: 'Piso de 3 hab. · Centro · con Laura',
        rows: [
          { l: 'Día', o: ['Jueves', 'Viernes', 'Sábado'], d: 0 },
          { l: 'Hora', o: ['10:00', '12:00', '18:00', '19:30'], d: 2 },
        ],
        btn: 'Confirmar visita',
        done: 'Visita confirmada',
        lines: ['Ubicación enviada por WhatsApp', 'Laura te recordará la visita el mismo día.'],
      },
      {
        k: 'booking',
        cap: 'Página para propietarios que quieren vender',
        title: '¿Quieres vender?',
        sub: 'Inmobiliaria Castillo · valoración en persona',
        rows: [
          { l: 'Tipo de vivienda', o: ['Piso', 'Casa', 'Local'], d: 0 },
          { l: 'Habitaciones', o: ['1', '2', '3', '4+'], d: 2 },
          { l: '¿Cuándo te llamamos?', o: ['Mañana', 'Tarde'], d: 1 },
        ],
        btn: 'Quiero que me llaméis',
        done: 'Solicitud recibida',
        lines: ['Laura te llama hoy', 'La valoración la hacemos siempre en persona, en tu casa.'],
      },
      {
        k: 'inbox',
        cap: 'Todos los contactos en un solo sitio',
        title: 'Contactos de hoy',
        sub: 'Inmobiliaria Castillo · bandeja común',
        items: [
          { n: 'Andrea P.', s: 'w', x: 'Pregunta por el piso del centro. Para vivir, familia.', e: 'Visita el jueves a las 18:00' },
          { n: 'Sergio M.', s: 'p', x: 'Interesado en el ático con terraza desde un portal.', e: 'El agente le ha enviado los datos' },
          { n: 'Carmen R.', s: 'web', x: 'Quiere vender una casa de 4 habitaciones.', e: 'Laura la llama esta tarde' },
          { n: 'Luis G.', s: 'w', x: 'Quiere hacer una oferta por el piso del centro.', e: 'Pasado a Laura' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Despachos — «Asesoría Romero»
   * ------------------------------------------------------------------ */
  despachos: {
    label: 'Demostración con un despacho de ejemplo',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'Así podría verse la web de tu despacho en el móvil',
        img: GEN,
        name: 'Asesoría Romero',
        title: 'Fiscal, laboral y jurídico, sin rodeos',
        btn: 'Pedir primera consulta',
        pills: ['Autónomos', 'Empresas', 'Particulares'],
        sec: 'Áreas',
        rows: [
          ['Fiscal y contable', 'Impuestos, renta, contabilidad'],
          ['Laboral', 'Nóminas, contratos, despidos'],
        ],
        fab: 'Pedir primera consulta',
      },
      {
        k: 'booking',
        cap: 'Primera consulta sin llamadas perdidas',
        title: 'Primera consulta',
        sub: 'Asesoría Romero · te lleva 30 segundos',
        rows: [
          { l: '¿Para quién es?', o: ['Particular', 'Autónomo', 'Empresa'], d: 1 },
          { l: '¿Sobre qué?', o: ['Renta', 'Laboral', 'Herencia', 'Otro'], d: 0 },
          { l: '¿Cuándo?', o: ['Mañana 10:00', 'Jueves 17:00', 'Viernes 9:30'], d: 1 },
        ],
        btn: 'Reservar consulta',
        done: 'Consulta reservada',
        lines: ['Te enviamos qué documentos traer', 'Javier llegará a la reunión sabiendo de qué va.'],
      },
      {
        k: 'chat',
        cap: 'Tu agente contesta lo de siempre',
        av: 'AR',
        name: 'Asesoría Romero',
        intro: [
          ['sys', 'Lunes · 8:05'],
          ['u', 'Buenas, soy autónomo. ¿Cuándo hay que presentar el IVA del último trimestre?'],
          ['a', '¡Hola! El del cuarto trimestre se presenta del 1 al 30 de enero. Si quieres, te avisamos unos días antes y te decimos qué facturas necesitamos.'],
          ['u', 'Sí, avisadme'],
          ['a', 'Hecho. Te escribimos el 15 de enero con la lista de lo que nos tienes que enviar.'],
          ['sys', 'Aviso programado'],
        ],
        extra: [
          [
            '¿Qué necesito para la renta?',
            [['a', 'Tu DNI, los datos fiscales de Hacienda y los justificantes de deducciones, como alquiler, donativos o planes de pensiones. Te mando la lista completa por aquí.']],
          ],
          [
            '¿Abrís por la tarde?',
            [['a', 'Sí, de lunes a jueves de 16:00 a 19:00. Los viernes, solo por la mañana.']],
          ],
          [
            'Me han despedido, ¿qué hago?',
            [
              ['a', 'Siento lo que estás pasando. Eso lo tiene que ver un abogado del despacho con tu caso. Te he reservado una llamada con Javier para hoy a las 17:00.'],
              ['sys', 'Pasado a un profesional'],
            ],
          ],
        ],
      },
      {
        k: 'docs',
        cap: 'El agente pide los papeles que faltan',
        title: 'Expedientes',
        sub: 'Asesoría Romero · Renta',
        client: 'Renta · Marta Gil',
        items: [
          ['DNI', true, 'el DNI', false],
          ['Datos fiscales', true, 'los datos fiscales', true],
          ['Recibos del alquiler', false, 'los recibos del alquiler', true],
          ['Certificado del plan de pensiones', false, 'el certificado del plan de pensiones', false],
        ],
        msg: {
          one: 'Hola, Marta. Para terminar tu renta solo nos falta {d}. Puedes enviarlo por aquí o subirlo de forma segura en este enlace.',
          many: 'Hola, Marta. Para terminar tu renta solo nos faltan {d}. Puedes enviarlos por aquí o subirlos de forma segura en este enlace.',
        },
      },
      {
        k: 'map',
        cap: 'Tu ficha cuando buscan asesor cerca',
        q: 'asesoría para autónomos cerca',
        img: GEN,
        name: 'Asesoría Romero',
        sub: 'Asesoría fiscal y laboral · Abogados',
        open: 'Cierra a las 19:00',
        acts: ['Consulta', 'Web', 'Cómo llegar'],
      },
      {
        k: 'rules',
        cap: 'Confidencialidad: tú pones las normas',
        title: 'Normas del agente',
        sub: 'Asesoría Romero · lo decide el despacho',
        items: [
          ['Responder dudas generales', true, false, 'Plazos, horarios, documentación'],
          ['Pedir documentación pendiente', true, false, 'Por WhatsApp o email'],
          ['Agendar primeras consultas', true, false, 'Con la agenda del despacho'],
          ['Opinar sobre casos concretos', false, true, 'Nunca: siempre pasa a un profesional'],
          ['Usar conversaciones para otros fines', false, true, 'Nunca'],
        ],
        foot: 'Datos en servidores de la UE, con acceso solo para tu equipo',
      },
    ],
  },
  /* ---------------------------------------------------------------------
   * Tiendas — «Moda Robles»
   * ------------------------------------------------------------------ */
  tiendas: {
    label: 'Demostración con una tienda de ejemplo',
    time: '10:15',
    scenes: [
      {
        k: 'build',
        cap: 'Así podría verse tu tienda online en el móvil',
        img: SHOP,
        name: 'Moda Robles',
        title: 'Ropa con oficio, elegida una a una',
        btn: 'Ver colección',
        pills: ['Envío en 24-48 h', 'Recogida en tienda'],
        sec: 'Novedades',
        rows: [
          ['Abrigo de lana camel', 'Tallas S a XL', SHOP1],
          ['Bufanda de cuadros', 'Lana merino', SHOP4],
        ],
        fab: 'Ver colección',
      },
      {
        k: 'booking',
        cap: 'Comprar en pocos toques',
        title: 'Abrigo de lana camel',
        sub: 'Moda Robles · compra rápida',
        rows: [
          { l: 'Talla', o: ['S', 'M', 'L', 'XL'], d: 1 },
          { l: 'Color', o: ['Camel', 'Negro'], d: 0 },
          { l: 'Entrega', o: ['A domicilio', 'Recoger en tienda'], d: 0 },
        ],
        btn: 'Comprar con Bizum o tarjeta',
        done: 'Pedido confirmado',
        lines: ['Confirmación enviada por email', 'Te avisamos cuando salga el envío.'],
      },
      {
        k: 'chat',
        cap: 'Tu agente responde dónde está cada pedido',
        av: 'MR',
        name: 'Moda Robles',
        intro: [
          ['sys', 'Sábado · 23:40'],
          ['u', 'Hola, ¿dónde está mi pedido? Lo hice el jueves'],
          ['a', '¡Hola, Nuria! Tu pedido 4821 salió ayer y llega el lunes antes de las 14:00. Te dejo aquí el enlace de seguimiento.'],
          ['u', 'Genial, gracias'],
          ['a', '¡A ti! Si la talla no te queda bien, tienes 30 días para cambiarla sin coste.'],
          ['sys', 'Consulta resuelta con los datos del pedido'],
        ],
        extra: [
          [
            '¿Puedo cambiar la talla?',
            [['a', 'Claro. Dime qué talla necesitas y te preparo la etiqueta de cambio. Cuando recibamos la prenda, te enviamos la nueva.']],
          ],
          [
            '¿Tenéis el abrigo en negro en la tienda?',
            [['a', 'Sí, en la tienda quedan tallas M y L en negro. Si quieres, te lo apartamos hasta mañana.']],
          ],
          [
            'Me llegó con una mancha',
            [
              ['a', 'Vaya, lo siento mucho. Mándame una foto y se lo paso a Elena, que se encarga personalmente de estos casos hoy mismo.'],
              ['sys', 'Pasado a Elena'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'Avisos de pedido sin escribir uno a uno',
        time: '10:15',
        date: 'lunes, 21 de diciembre',
        from: 'Moda Robles',
        msg: '¡Hola, Nuria! Tu pedido 4821 llega hoy antes de las 14:00. ¿Estarás en casa?',
        ok: 'Sí, estaré',
        chg: 'Cambiar entrega',
        altL: 'Elige otra opción:',
        alt: ['Mañana por la tarde', 'Recoger en tienda'],
        okText: 'Perfecto. El repartidor tiene tus datos y te avisa al llegar.',
        movedText: 'Hecho: {h}. Te mandamos la confirmación por WhatsApp.',
      },
      {
        k: 'map',
        cap: 'Tu ficha cuando buscan tienda cerca',
        q: 'tienda de ropa de mujer cerca',
        img: SHOP,
        name: 'Moda Robles',
        sub: 'Tienda de ropa · Centro',
        open: 'Cierra a las 20:30',
        acts: ['Tienda online', 'Llamar', 'Cómo llegar'],
      },
      {
        k: 'inbox',
        cap: 'Todos los mensajes en un solo sitio',
        title: 'Mensajes de hoy',
        sub: 'Moda Robles · bandeja común',
        tabs: [
          ['Todos', ''],
          ['WhatsApp', 'w'],
          ['Instagram', 'ig'],
          ['Email', 'm'],
        ],
        items: [
          { n: 'Nuria S.', s: 'w', x: 'Pregunta por su pedido 4821.', e: 'Resuelto por el agente' },
          { n: 'Paula G.', s: 'ig', x: '¿El abrigo camel abriga bien en invierno?', e: 'Respondido con la ficha del producto' },
          { n: 'Marcos D.', s: 'm', x: 'Su pedido llegó con una mancha.', e: 'Pasado a Elena' },
          { n: 'Irene L.', s: 'w', x: 'Quiere cambiar una talla M por una L.', e: 'Etiqueta de cambio enviada' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Industria — «Talleres Medina»
   * ------------------------------------------------------------------ */
  industria: {
    label: 'Demostración con una empresa de ejemplo',
    time: '7:45',
    scenes: [
      {
        k: 'build',
        cap: 'Así podría verse la web de tu empresa en el móvil',
        img: IND,
        name: 'Talleres Medina',
        title: 'Calderería y mecanizado',
        btn: 'Pedir presupuesto',
        pills: ['Acero e inox', 'Series cortas'],
        sec: 'Qué hacemos',
        rows: [
          ['Calderería y soldadura', 'Estructuras y depósitos'],
          ['Mecanizado CNC', 'Piezas desde un plano', IND1],
        ],
        fab: 'Pedir presupuesto',
      },
      {
        k: 'booking',
        cap: 'Peticiones de presupuesto completas a la primera',
        title: 'Pedir presupuesto',
        sub: 'Talleres Medina · plano.pdf adjunto',
        rows: [
          { l: 'Proceso', o: ['Mecanizado', 'Soldadura', 'Corte láser'], d: 0 },
          { l: 'Material', o: ['Acero', 'Inoxidable', 'Aluminio'], d: 1 },
          { l: 'Cantidad', o: ['1-10', '10-100', 'Más de 100'], d: 1 },
        ],
        btn: 'Enviar petición',
        done: 'Petición recibida',
        lines: ['Carlos revisa el plano', 'Te enviamos el presupuesto por email cuando esté listo.'],
      },
      {
        k: 'chat',
        cap: 'Tu agente atiende a clientes y proveedores',
        av: 'TM',
        name: 'Talleres Medina',
        intro: [
          ['sys', 'Miércoles · 7:45'],
          ['u', 'Buenos días, ¿cómo va el pedido 2318 de los soportes?'],
          ['a', 'Buenos días. El pedido 2318 está en soldadura y la fecha de entrega sigue siendo el viernes. Te aviso en cuanto salga del taller.'],
          ['u', 'Perfecto, ¿me mandáis el certificado del material?'],
          ['a', 'Te lo acabo de enviar por email: certificado 3.1 del acero del pedido 2318.'],
          ['sys', 'Certificado enviado'],
        ],
        extra: [
          [
            '¿Me podéis hacer 50 piezas más?',
            [
              ['a', 'Los precios y plazos de un pedido nuevo los confirma Carlos. Le paso tu petición y te escribe hoy.'],
              ['sys', 'Pasado a Carlos'],
            ],
          ],
          [
            '¿A qué hora puedo pasar a recoger?',
            [['a', 'Puedes pasar de lunes a viernes de 7:00 a 15:00. Pregunta en el muelle de carga por tu número de pedido.']],
          ],
          [
            'Necesito adelantar la entrega',
            [
              ['a', 'Un cambio de plazo lo tiene que valorar el jefe de taller. Se lo paso a Pedro con tu petición y te llama esta mañana.'],
              ['sys', 'Pasado a Pedro'],
            ],
          ],
        ],
      },
      {
        k: 'parte',
        cap: 'Partes de trabajo dictados desde el móvil',
        title: 'Parte de trabajo',
        sub: 'Talleres Medina · nota de voz de Iker',
        voice: 'Hoy he soldado los soportes del pedido 2318, cuatro horas. He gastado dos paquetes de electrodos. La plegadora hace un ruido raro, que la miren.',
        fields: [
          ['Pedido', '2318 · Soportes'],
          ['Horas', '4 h'],
          ['Material', 'Electrodos ×2'],
          ['Operario', 'Iker'],
          ['Incidencia', 'Plegadora con ruido · avisar a mantenimiento'],
        ],
        btn: 'Validar parte',
        okText: 'Parte validado por Pedro. Pasa a facturación.',
      },
      {
        k: 'map',
        cap: 'Tu ficha cuando buscan proveedor',
        q: 'calderería a medida cerca',
        img: IND,
        name: 'Talleres Medina',
        sub: 'Calderería y mecanizado · Polígono industrial',
        open: 'Cierra a las 15:00',
        acts: ['Presupuesto', 'Web', 'Cómo llegar'],
      },
      {
        k: 'report',
        cap: 'El agente prepara el resumen, tú lo revisas',
        title: 'Resumen semanal',
        sub: 'Preparado por el agente · lunes 8:00',
        kpis: [
          ['Pedidos en curso', '14', false],
          ['Entregas esta semana', '6', false],
          ['Con riesgo de retraso', '2', true],
        ],
        riskL: 'Con riesgo de retraso',
        risk: ['Pedido 2302 · falta material del proveedor', 'Pedido 2311 · plegadora en revisión'],
        btn: 'Enviar al equipo',
        okText: 'Enviado al equipo por Ana.',
      },
    ],
  },
};
