/**
 * Diccionario de copy multiidioma + configuración centralizada.
 *
 * Todo el texto traducible se modela como { es, en?, eu? }. Cada componente
 * resuelve el idioma de la página con `t(valor, lang)` (ver `i18n.ts`) y
 * renderiza ya la cadena correcta en el HTML: no hay intercambio en cliente.
 *
 * PLACEHOLDERS centralizados aquí (cambiar en un solo sitio):
 *  - BRAND ............ nombre del estudio
 *  - CONTACT.email .... email de contacto (mailto)
 *  - CONTACT.social ... redes
 */

/**
 * Cadena traducible. El tipo vive en `i18n.ts` (junto a `t()` y a la lista de
 * idiomas) y se re-exporta aquí porque es de donde lo importa el resto del sitio.
 */
import type { Bi } from './i18n.ts';
export type { Bi };

/** Marca — único sitio donde vive el nombre del estudio. */
export const BRAND = 'arianet';

/**
 * Dominio canónico, sin barra final. Debe coincidir con `site` en
 * astro.config.mjs: de ahí salen las URL absolutas del JSON-LD y del sitemap.
 * (arianet.es hace 301 aquí; el dominio a efectos de Google es éste.)
 */
export const SITE_URL = 'https://arianet.eu';

/** Año (estático en build). Para una landing estática es suficiente. */
export const YEAR = 2026;

/** Contacto y redes (las redes aún no se renderizan en el Footer). */
export const CONTACT = {
  email: 'hola@arianet.eu',
  social: {
    instagram: '#',
    linkedin: '#',
  },
};

/**
 * NAP (Name / Address / Phone) — mismos datos que el aviso legal.
 *
 * Alimenta el JSON-LD `ProfessionalService` y el footer. Google cruza este NAP
 * con el del perfil de empresa y con el de cualquier directorio donde aparezcas:
 * si no coinciden EXACTAMENTE (abreviaturas incluidas), resta en el pack local.
 * Por eso vive en un único sitio y se renderiza desde aquí en todas partes.
 *
 * `telephone` va en E.164 (+34…) para el JSON-LD y los enlaces tel:, y
 * `telephoneDisplay` es cómo se lee en pantalla. Tiene que ser EXACTAMENTE el
 * mismo número que el del perfil de empresa de Google: es uno de los datos que
 * se cruzan para confirmar que la web y la ficha son el mismo negocio.
 */
export const BUSINESS = {
  legalName: 'Arianet WebStudio SL',
  vatId: 'B93796357',
  street: 'C/ María Juncal Labandibar 9, 1.º dcha',
  postalCode: '20305',
  city: 'Irún',
  region: 'Gipuzkoa',
  country: 'ES',
  telephone: '+34689775689',
  telephoneDisplay: '689 77 56 89',
  founded: '2026',
  /* Centro del municipio: precisión suficiente para el emparejado geográfico
     (la ubicación fina la aporta el perfil de empresa, no el schema). */
  geo: { lat: 43.3376, lng: -1.7889 },
};

/**
 * WhatsApp del estudio (botón flotante y enlaces de /empezar y contacto). El
 * número es `BUSINESS.telephone`. `prefill` es el mensaje que el visitante se
 * encuentra ya escrito al abrir el chat; `notice` avisa de que primero
 * contesta el asistente automático.
 */
export const WHATSAPP: { label: Bi; notice: Bi; prefill: Bi } = {
  label: {
    es: 'Escríbenos por WhatsApp',
    en: 'Message us on WhatsApp',
    eu: 'Idatzi iezaguzu WhatsApp bidez',
  },
  notice: {
    es: 'Te atiende primero nuestro asistente automático',
    en: 'Our automatic assistant replies first',
    eu: 'Lehenik gure laguntzaile automatikoak erantzungo dizu',
  },
  prefill: {
    es: 'Hola, vengo de arianet.eu',
    en: "Hi, I'm coming from arianet.eu",
    eu: 'Kaixo, arianet.eu webgunetik nator',
  },
};

/**
 * Zonas donde trabajamos — enlazadas desde la sección "Dónde trabajamos".
 *
 * Sólo las tres primeras tienen landing propia (`href`): son las búsquedas con
 * volumen real. El resto son municipios de la comarca que aparecen como texto
 * para cubrir long-tail sin inflar el sitio con páginas casi vacías, que Google
 * penaliza como doorway pages.
 */
export const AREAS_INTRO = {
  label: { es: '(ZONA / 06)', en: '(AREA / 06)', eu: '(EREMUA / 06)' },
  h2: { es: 'DÓNDE TRABAJAMOS', en: 'WHERE WE WORK', eu: 'NON EGITEN DUGU LAN' },
  para: {
    es: 'Somos un estudio de Irún y trabajamos en remoto: con Gipuzkoa, que es nuestra casa, y con toda España.',
    en: 'We are a studio from Irún and we work remotely: with Gipuzkoa, which is home, and with the whole of Spain.',
    eu: 'Irungo estudio bat gara eta urrunetik egiten dugu lan: Gipuzkoarekin, gure etxea baita, eta Espainia osoarekin.',
  },
};

export const areas: { num: string; name: string; href: string | null; desc: Bi }[] = [
  {
    num: '01',
    name: 'Irún',
    href: '/diseno-web-irun/',
    desc: {
      es: 'Nuestra base. Comercios, hostelería y pymes del Bidasoa, la zona que mejor conocemos.',
      en: 'Our home base. Shops, restaurants and small businesses in the Bidasoa area — the ground we know best.',
      eu: 'Gure oinarria. Bidasoako dendak, ostalaritza eta ETEak, ondoen ezagutzen dugun eremua.',
    },
  },
  {
    num: '02',
    name: 'Donostia · San Sebastián',
    href: '/diseno-web-san-sebastian/',
    desc: {
      es: 'Comercio, hostelería, estudios y profesionales de Donostia y su comarca.',
      en: 'Shops, restaurants, studios and professionals in Donostia and its surroundings.',
      eu: 'Donostiako eta eskualdeko dendak, ostalaritza, estudioak eta profesionalak.',
    },
  },
  {
    num: '03',
    name: 'Gipuzkoa',
    href: '/paginas-web-gipuzkoa/',
    desc: {
      es: 'Toda la provincia: Errenteria, Oiartzun, Pasaia, Lezo, Hernani, Tolosa, Eibar.',
      en: 'The whole province: Errenteria, Oiartzun, Pasaia, Lezo, Hernani, Tolosa, Eibar.',
      eu: 'Probintzia osoa: Errenteria, Oiartzun, Pasaia, Lezo, Hernani, Tolosa, Eibar.',
    },
  },
  {
    num: '04',
    name: 'Hondarribia',
    href: '/diseno-web-hondarribia/',
    desc: {
      es: 'Restaurantes, hoteles y comercio del casco histórico y la Marina.',
      en: 'Restaurants, hotels and shops in the old town and the Marina.',
      eu: 'Alde zaharreko eta Marinako jatetxeak, hotelak eta dendak.',
    },
  },
  {
    num: '05',
    name: 'Resto de España',
    href: null,
    desc: {
      es: 'Trabajamos igual estés donde estés: todo por videollamada, email y WhatsApp.',
      en: 'We work the same wherever you are: all over video call, email and WhatsApp.',
      eu: 'Berdin egiten dugu lan non zauden ere: dena bideo-deiz, emailez eta WhatsAppez.',
    },
  },
];

/** Barra meta del hero. */
/**
 * Título y descripción de respaldo, para cualquier página que no pase los
 * suyos. Van por idioma porque un `<title>` en castellano dentro de /en/ tira
 * por tierra la razón de publicar el idioma.
 *
 * El castellano lleva la ciudad delante a propósito: es la primera línea que
 * lee Google y sin ella no competimos por ninguna búsqueda local. El inglés no
 * la necesita — quien busca en inglés no busca "Irún", busca el servicio.
 */
/** Descripción del negocio para el JSON-LD (`ProfessionalService`). */
export const BUSINESS_DESCRIPTION: Bi = {
  es: 'Estudio de diseño web y agentes de IA con sede en Irún (Gipuzkoa). Páginas web a medida, tiendas online y agentes de IA que atienden a clientes y automatizan el trabajo repetitivo, para empresas de toda España.',
  en: 'Web design and AI agents studio based in Irún, Basque Country (Spain). Custom websites, online stores and AI agents that look after customers and automate repetitive work, for businesses across Spain.',
  eu: 'Web diseinu eta IA agenteen estudioa, Irunen (Gipuzkoa). Neurrira egindako web orriak, online dendak eta bezeroak artatu eta lan errepikakorra automatizatzen duten IA agenteak, Espainia osoko enpresentzat.',
}

/** Nombre del catálogo de servicios del JSON-LD. */
export const OFFER_CATALOG: Bi = {
  es: 'Servicios de diseño y desarrollo web',
  en: 'Web design and development services',
  eu: 'Web diseinu eta garapen zerbitzuak',
};

export const SEO_DEFAULT: { title: Bi; description: Bi; imageAlt: Bi } = {
  title: {
    es: 'Diseño web y agentes de IA para empresas | arianet',
    en: 'Websites and AI agents for businesses | arianet',
    eu: 'Web diseinua eta IA agenteak enpresentzat | arianet',
  },
  description: {
    es: 'Diseñamos páginas web a medida y creamos agentes de IA que atienden a tus clientes y hacen el trabajo repetitivo. Para empresas de toda España.',
    en: 'Custom websites and AI agents that look after your customers and handle the repetitive work. For businesses across Spain.',
    eu: 'Neurrira egindako web orriak diseinatzen ditugu, eta zure bezeroak artatu eta lan errepikakorra egiten duten IA agenteak sortzen ditugu. Espainia osoko enpresentzat.',
  },
  imageAlt: {
    es: `${BRAND} — estudio digital`,
    en: `${BRAND} — digital studio`,
    eu: `${BRAND} — estudio digitala`,
  },
};

export const META = {
  studio: {
    es: 'DISEÑO Y PROGRAMACIÓN WEB',
    en: 'WEB DESIGN & DEVELOPMENT',
    eu: 'WEB DISEINUA ETA PROGRAMAZIOA',
  },
  tagline: { es: 'IRÚN · GIPUZKOA', en: 'IRÚN · GIPUZKOA / SPAIN', eu: 'IRUN · GIPUZKOA' },
  est: { es: 'EST. 2026', en: 'EST. 2026', eu: 'EST. 2026' },
};

/** Navegación. */
export const NAV = {
  links: [
    { href: '#servicios', label: { es: 'SERVICIOS', en: 'SERVICES', eu: 'ZERBITZUAK' } },
    { href: '#proyectos', label: { es: 'QUÉ INCLUYE', en: 'WHAT YOU GET', eu: 'ZER SARTZEN DEN' } },
    { href: '#proceso', label: { es: 'PROCESO', en: 'PROCESS', eu: 'PROZESUA' } },
    { href: '#faq', label: { es: 'FAQ', en: 'FAQ', eu: 'FAQ' } },
  ],
  cta: { es: 'HABLEMOS →', en: "LET'S TALK →", eu: 'HITZ EGIN DEZAGUN →' },
  /** `aria-label` del logotipo y primer nivel de las migas del JSON-LD. */
  home: { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
  menu: { es: 'MENÚ', en: 'MENU', eu: 'MENUA' },
  close: { es: 'CERRAR', en: 'CLOSE', eu: 'ITXI' },
  language: { es: 'IDIOMA', en: 'LANGUAGE', eu: 'HIZKUNTZA' },
  menuToggle: {
    open: { es: 'Abrir menú', en: 'Open menu', eu: 'Menua ireki' },
    close: { es: 'Cerrar menú', en: 'Close menu', eu: 'Menua itxi' },
  },
};

/** Índice del hero (columna izquierda). */
export const heroIndex: { num: string; slug: string; label: Bi }[] = [
  { num: '01', slug: 'branding', label: { es: 'BRANDING', en: 'BRANDING', eu: 'BRANDINGA' } },
  { num: '02', slug: 'diseno-web', label: { es: 'WEB', en: 'WEB', eu: 'WEB' } },
  { num: '03', slug: 'tiendas-online', label: { es: 'E-COMMERCE', en: 'E-COMMERCE', eu: 'E-COMMERCE' } },
  { num: '04', slug: 'ux-ui', label: { es: 'UX / UI', en: 'UX / UI', eu: 'UX / UI' } },
  { num: '05', slug: 'apps-moviles', label: { es: 'MOBILE', en: 'MOBILE', eu: 'MUGIKORRA' } },
  { num: '06', slug: 'seo', label: { es: 'SEO', en: 'SEO', eu: 'SEO' } },
];

/** Marquee. */
export const marquee: Bi[] = [
  { es: 'Branding', en: 'Branding', eu: 'Brandinga' },
  { es: 'Diseño Web', en: 'Web Design', eu: 'Web Diseinua' },
  { es: 'E-Commerce', en: 'E-Commerce', eu: 'E-Commerce' },
  { es: 'UX/UI', en: 'UX/UI', eu: 'UX/UI' },
  { es: 'Apps Móviles', en: 'Mobile Apps', eu: 'Mugikorreko Appak' },
  { es: 'SEO', en: 'SEO', eu: 'SEO' },
  { es: 'Landing Pages', en: 'Landing Pages', eu: 'Landing Orriak' },
  { es: 'Mantenimiento', en: 'Maintenance', eu: 'Mantentze-lanak' },
];

/** Servicios. */
export const SERVICIOS_INTRO = {
  label: { es: '(SERVICIOS / 01)', en: '(SERVICES / 01)', eu: '(ZERBITZUAK / 01)' },
  h2: { es: 'LO QUE HACEMOS', en: 'WHAT WE DO', eu: 'ZER EGITEN DUGUN' },
  para: {
    es: 'Un solo equipo, de principio a fin — del primer boceto al día del lanzamiento.',
    en: 'One team, end to end — from the first sketch to launch day.',
    eu: 'Talde bakarra, hasieratik amaierara — lehen zirriborrotik abiarazteko egunera arte.',
  },
};

/**
 * `seo` es lo que va al <title> y la <meta description> de cada
 * /servicios/[slug]; `title`/`desc` son el texto visible de la tarjeta.
 *
 * Se separan a propósito: el title debe leerse como la búsqueda que hace el
 * cliente ("diseño de páginas web a medida"), no como el nombre interno del
 * servicio. Objetivo: title ≤ 60 caracteres y description 140-160, que es lo
 * que Google muestra sin recortar.
 */
export const services: {
  num: string;
  slug: string;
  title: Bi;
  desc: Bi;
  seo: { title: Bi; description: Bi };
}[] = [
  {
    num: '01',
    slug: 'agentes-ia',
    title: {
      es: 'Agentes de IA y automatización',
      en: 'AI agents & automation',
      eu: 'IA agenteak eta automatizazioa',
    },
    desc: {
      es: 'Asistentes que atienden a tus clientes y hacen el trabajo repetitivo por ti.',
      en: 'Assistants that look after your customers and do the repetitive work for you.',
      eu: 'Zure bezeroak artatzen dituzten eta lan errepikakorra zure ordez egiten duten laguntzaileak.',
    },
    seo: {
      title: {
        es: 'Agentes de IA para empresas | Automatización',
        en: 'AI agents for businesses | Automation',
        eu: 'IA agenteak enpresentzat | Automatizazioa',
      },
      description: {
        es: 'Creamos agentes de IA que contestan a tus clientes por WhatsApp o en tu web, reservan citas y automatizan emails, presupuestos e informes. Para empresas de toda España.',
        en: 'We build AI agents that answer your customers on WhatsApp or your website, book appointments and automate emails, quotes and reports. For businesses across Spain.',
        eu: 'Zure bezeroei WhatsAppen edo zure webean erantzuten dieten, hitzorduak hartzen dituzten eta emailak, aurrekontuak eta txostenak automatizatzen dituzten IA agenteak sortzen ditugu. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '02',
    slug: 'branding',
    title: {
      es: 'Branding e identidad',
      en: 'Branding & identity',
      eu: 'Brandinga eta identitatea',
    },
    desc: {
      es: 'Logo, paleta y un sistema visual que hace que te recuerden.',
      en: 'Logo, palette and a visual system that makes you memorable.',
      eu: 'Logoa, paleta eta gogoan hartuko zaituzten sistema bisual bat.',
    },
    seo: {
      title: {
        es: 'Diseño de logos e identidad de marca para empresas',
        en: 'Logo design and brand identity for businesses',
        eu: 'Logo eta marka-identitatearen diseinua enpresentzat',
      },
      description: {
        es:
          'Diseño de logotipos e identidad de marca: logo, paleta, tipografías, tono de voz y una guía para usarlo todo igual. Para empresas de toda España.',
        en:
          'Logo and brand identity design: logo, colour palette, typography, tone of voice and a guide to use it all consistently. For businesses across Spain.',
          eu: 'Logotipoen eta marka-identitatearen diseinua: logoa, paleta, tipografiak, ahots-tonua eta dena berdin erabiltzeko gida. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '03',
    slug: 'diseno-web',
    title: { es: 'Diseño de páginas web', en: 'Web design', eu: 'Web orrien diseinua' },
    desc: {
      es: 'Diseños a medida pensados para tu negocio, nunca plantillas.',
      en: 'Custom designs built for your business — never templates.',
      eu: 'Zure negoziorako pentsatutako neurrirako diseinuak, inoiz ez txantiloiak.',
    },
    /* Sin ciudad en el title, a diferencia de la home: esta página explica el
       servicio ("a medida, sin plantillas") y la home se queda la consulta
       local. Dos páginas casi idénticas se restan la una a la otra. */
    seo: {
      title: {
        es: 'Diseño de páginas web a medida, sin plantillas',
        en: 'Custom web design and development, never templates',
        eu: 'Neurrira egindako web orrien diseinua, txantiloirik gabe',
      },
      description: {
        es:
          'Diseñamos y programamos tu web desde cero, adaptada a tu negocio: responsive, ligera y con SEO técnico desde el primer día. Para empresas de toda España.',
        en:
          'We design and build your website from scratch, tailored to your business: responsive, lightweight and with technical SEO from day one. For businesses across Spain.',
          eu: 'Zure weba hutsetik diseinatu eta programatzen dugu, zure negoziora egokituta: responsive, arina eta SEO teknikoarekin lehen egunetik. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '04',
    slug: 'tiendas-online',
    title: { es: 'Tiendas online', en: 'Online stores', eu: 'Online dendak' },
    desc: {
      es: 'E-commerce rápido y fácil de gestionar que convierte.',
      en: 'Fast, easy-to-manage e-commerce that converts.',
      eu: 'Kudeatzen erraza eta azkarra den e-commerce bat, saltzen duena.',
    },
    seo: {
      title: {
        es: 'Crear tienda online a medida | E-commerce',
        en: 'Online store development | E-commerce',
        eu: 'Neurrira egindako online denda | E-commerce',
      },
      description: {
        es:
          'Creamos tu tienda online: catálogo, carrito, pagos seguros y un panel para gestionarla tú. Diseño a medida para comercios de toda España.',
        en:
          'We build your online store: catalogue, cart, secure payments and a panel you manage yourself. Custom-designed for shops across Spain.',
          eu: 'Zure online denda sortzen dugu: katalogoa, saskia, ordainketa seguruak eta zuk kudeatzeko panela. Neurrira diseinatua, Espainia osoko dendentzat.',
      },
    },
  },
  {
    num: '05',
    slug: 'landing-pages',
    title: { es: 'Landing pages', en: 'Landing pages', eu: 'Landing orriak' },
    desc: {
      es: 'Páginas de campaña con un único objetivo: convertir.',
      en: 'Campaign pages with one single goal: converting.',
      eu: 'Helburu bakarreko kanpaina-orriak: bihurtzea.',
    },
    seo: {
      title: {
        es: 'Landing pages para campañas y lanzamientos',
        en: 'Landing pages for campaigns and launches',
        eu: 'Kanpaina eta abiarazteetarako landing orriak',
      },
      description: {
        es:
          'Páginas de campaña con un único objetivo: titular claro, una sola llamada a la acción y analítica para medir qué funciona. Para empresas de toda España.',
        en:
          'Campaign pages with a single goal: a clear headline, one call to action and analytics to measure what works. For businesses across Spain.',
          eu: 'Helburu bakarreko kanpaina-orriak: titular argia, ekintzarako dei bakarra eta zerk funtzionatzen duen neurtzeko analitika. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '06',
    slug: 'ux-ui',
    title: { es: 'UX / UI de apps', en: 'App UX / UI', eu: 'Appen UX / UI' },
    desc: {
      es: 'Interfaces claras para aplicaciones web y móviles.',
      en: 'Clear interfaces for web and mobile apps.',
      eu: 'Interfaze argiak web eta mugikorreko aplikazioetarako.',
    },
    seo: {
      title: {
        es: 'Diseño UX/UI de apps y aplicaciones web | arianet',
        en: 'UX/UI design for apps and web applications',
        eu: 'Appen eta web aplikazioen UX/UI diseinua | arianet',
      },
      description: {
        es:
          'Diseño de interfaces para aplicaciones web y móviles: flujos, sistema de diseño y prototipos navegables antes de programar. Para empresas de toda España.',
        en:
          'Interface design for web and mobile applications: user flows, design system and clickable prototypes before any code is written. For businesses across Spain.',
          eu: 'Web eta mugikorreko aplikazioetarako interfazeen diseinua: fluxuak, diseinu-sistema eta prototipo nabigagarriak programatu aurretik. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '07',
    slug: 'apps-moviles',
    title: { es: 'Aplicaciones móviles', en: 'Mobile apps', eu: 'Mugikorreko aplikazioak' },
    desc: {
      es: 'Apps para iPhone y Android, del diseño a la publicación.',
      en: 'Apps for iPhone and Android, from design to release.',
      eu: 'iPhone eta Androiderako appak, diseinutik argitalpenera.',
    },
    /* Va justo detrás de UX/UI y con title distinto a propósito: aquel cubre
       "diseño de interfaces de apps" y éste "desarrollo de apps nativas". Con
       titles parecidos competirían entre sí por la misma búsqueda. */
    seo: {
      title: {
        es: 'Desarrollo de apps para iOS y Android | arianet',
        en: 'iOS and Android app development',
        eu: 'iOS eta Androiderako appen garapena | arianet',
      },
      description: {
        es:
          'Desarrollo de aplicaciones móviles para iOS y Android: diseño, programación y publicación en App Store y Google Play. Para empresas de toda España.',
        en:
          'Mobile app development for iOS and Android: design, build and publishing on the App Store and Google Play. For businesses across Spain.',
          eu: 'iOS eta Androiderako mugikorreko aplikazioen garapena: diseinua, programazioa eta App Store eta Google Play-n argitaratzea. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '08',
    slug: 'seo',
    title: { es: 'SEO y posicionamiento', en: 'SEO', eu: 'SEOa eta posizionamendua' },
    desc: {
      es: 'Optimización técnica y de contenido para que te encuentren.',
      en: 'Technical and content optimization so people find you.',
      eu: 'Optimizazio teknikoa eta edukiarena, aurki zaitzaten.',
    },
    seo: {
      title: {
        es: 'Posicionamiento SEO para empresas | SEO técnico y local',
        en: 'SEO for businesses | Technical and local SEO',
        eu: 'SEO posizionamendua enpresentzat | SEO teknikoa eta tokikoa',
      },
      description: {
        es:
          'SEO técnico, de contenido y local: trabajamos lo que Google lee de tu web y te enseñamos cada mes cómo se mide. Para empresas de toda España.',
        en:
          'Technical, content and local SEO: we work on what Google reads on your website and show you every month how it is measured. For businesses across Spain.',
          eu: 'SEO teknikoa, edukiarena eta tokikoa: Googlek zure webean irakurtzen duena lantzen dugu eta hilero erakusten dizugu nola neurtzen den. Espainia osoko enpresentzat.',
      },
    },
  },
  {
    num: '09',
    slug: 'mantenimiento',
    title: { es: 'Mantenimiento web', en: 'Maintenance', eu: 'Web mantentze-lanak' },
    desc: {
      es: 'Actualizaciones, seguridad y soporte continuo.',
      en: 'Updates, security and ongoing support.',
      eu: 'Eguneratzeak, segurtasuna eta etengabeko laguntza.',
    },
    seo: {
      title: {
        es: 'Mantenimiento de páginas web para empresas',
        en: 'Website maintenance and support for businesses',
        eu: 'Web orrien mantentze-lanak enpresentzat',
      },
      description: {
        es:
          'Mantenimiento web mensual: actualizaciones, seguridad, copias de seguridad y soporte real de las personas que hicieron tu web. Para empresas de toda España.',
        en:
          'Monthly website maintenance: updates, security, backups and real support from the people who built your site. For businesses across Spain.',
          eu: 'Hileroko web mantentze-lanak: eguneratzeak, segurtasuna, segurtasun-kopiak eta zure weba egin zutenen benetako laguntza. Espainia osoko enpresentzat.',
      },
    },
  },
];

/**
 * Marco común de las páginas de servicio: servicios relacionados, preguntas
 * frecuentes y cierre. Las preguntas salen también en el JSON-LD (FAQPage),
 * así que cada una tiene que verse en la página.
 */
export type ServicePage = {
  /** Slugs de los dos o tres servicios que se ofrecen al final. */
  related: string[];
  faqs?: { q: Bi; a: Bi }[];
  closing?: { title: Bi; text: Bi };
};

export const servicePages: Record<string, ServicePage> = {
  // EU: revisar
  'agentes-ia': {
    related: ['diseno-web', 'tiendas-online', 'mantenimiento'],
    faqs: [
      {
        q: {
          es: '¿Qué es exactamente un agente de IA?',
          en: 'What exactly is an AI agent?',
          eu: 'Zer da zehazki IA agente bat?',
        },
        a: {
          es: 'Es un asistente que trabaja con la información y las reglas de tu negocio. A diferencia de un chatbot de respuestas fijas, entiende lo que le escriben y puede hacer tareas: apuntar una cita, preparar un borrador u ordenar el correo.',
          en: 'It’s an assistant that works with your business’s information and rules. Unlike a chatbot with fixed answers, it understands what people write and can carry out tasks: book an appointment, prepare a draft or sort the inbox.',
          eu: 'Zure negozioaren informazioarekin eta arauekin lan egiten duen laguntzailea da. Erantzun finkoak dituen chatbot batek ez bezala, idazten diotena ulertzen du eta zereginak egin ditzake: hitzordu bat apuntatu, zirriborro bat prestatu edo posta ordenatu.',
        },
      },
      {
        q: { es: '¿Puede equivocarse?', en: 'Can it get things wrong?', eu: 'Oker egon daiteke?' },
        a: {
          es: 'Sí, como cualquier herramienta. Por eso lo limitamos a lo que sabe, le hacemos decir «no lo sé» cuando no tiene el dato y dejamos las decisiones delicadas pendientes de tu visto bueno.',
          en: 'Yes, like any tool. That’s why we limit it to what it knows, make it say “I don’t know” when it doesn’t have the information, and leave sensitive decisions waiting for your approval.',
          eu: 'Bai, edozein tresna bezala. Horregatik, dakienera mugatzen dugu, daturik ez duenean «ez dakit» esanarazten diogu, eta erabaki delikatuak zure oniritziaren zain uzten ditugu.',
        },
      },
      {
        q: {
          es: '¿Mis clientes sabrán que hablan con una IA?',
          en: 'Will my customers know they’re talking to an AI?',
          eu: 'Jakingo al dute nire bezeroek IA batekin ari direla hizketan?',
        },
        a: {
          es: 'Sí. El agente se presenta como asistente automático y ofrece pasar la conversación a una persona cuando hace falta.',
          en: 'Yes. The agent introduces itself as an automated assistant and offers to hand the conversation over to a person when needed.',
          eu: 'Bai. Agenteak laguntzaile automatiko gisa aurkezten du bere burua, eta behar denean elkarrizketa pertsona bati pasatzea eskaintzen du.',
        },
      },
      {
        q: {
          es: '¿Con qué programas se conecta?',
          en: 'Which software does it connect to?',
          eu: 'Zein programarekin konektatzen da?',
        },
        a: {
          es: 'Con los habituales de calendario, correo, hojas de cálculo y CRM, y con WhatsApp, tu web o Instagram. Si usas un programa propio, miramos si se puede conectar antes de proponerte nada.',
          en: 'The usual calendar, email, spreadsheet and CRM tools, plus WhatsApp, your website or Instagram. If you use software of your own, we check whether it can be connected before we propose anything.',
          eu: 'Egutegi, posta, kalkulu-orri eta CRMko ohiko programekin, eta WhatsAppekin, zure webarekin edo Instagramekin. Programa propio bat erabiltzen baduzu, konekta daitekeen begiratzen dugu ezer proposatu aurretik.',
        },
      },
      {
        q: {
          es: '¿Sustituye a una persona de mi equipo?',
          en: 'Does it replace someone on my team?',
          eu: 'Nire taldeko pertsona bat ordezkatzen du?',
        },
        a: {
          es: 'No es la idea. Se encarga de lo repetitivo para que tu equipo dedique el tiempo a lo que necesita criterio: atender bien, decidir y hacer el trabajo.',
          en: 'That’s not the idea. It takes care of the repetitive work so your team can spend its time on what needs judgement: looking after people well, making decisions and doing the job.',
          eu: 'Ez da hori asmoa. Lan errepikakorraz arduratzen da, zure taldeak irizpidea behar duenari eskain diezaion denbora: arreta ona emateari, erabakitzeari eta lana egiteari.',
        },
      },
      {
        q: {
          es: '¿Y si quiero cambiar algo o dejar de usarlo?',
          en: 'What if I want to change something or stop using it?',
          eu: 'Eta zerbait aldatu edo erabiltzeari utzi nahi badiot?',
        },
        a: {
          es: 'Las reglas se pueden cambiar en cualquier momento, y puedes pararlo cuando quieras. Tus datos y las conversaciones siguen siendo tuyos.',
          en: 'The rules can be changed at any time, and you can switch it off whenever you like. Your data and the conversations are still yours.',
          eu: 'Arauak edozein unetan alda daitezke, eta nahi duzunean geldi dezakezu. Zure datuek eta elkarrizketek zureak izaten jarraitzen dute.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Qué tarea te gustaría no volver a hacer a mano?',
        en: 'Which task would you like never to do by hand again?',
        eu: 'Zein zeregin ez zenuke berriro eskuz egin nahi?',
      },
      text: {
        es: 'Cuéntanoslo y te decimos por dónde empezaríamos.',
        en: 'Tell us and we’ll let you know where we would start.',
        eu: 'Kontaiguzu, eta nondik hasiko ginatekeen esango dizugu.',
      },
    },
  },
  // EU: revisar
  branding: {
    related: ['diseno-web', 'landing-pages'],
    faqs: [
      {
        q: {
          es: 'Ya tengo logo. ¿Hay que empezar de cero?',
          en: 'I already have a logo. Do we have to start from scratch?',
          eu: 'Badut logoa. Hutsetik hasi behar da?',
        },
        a: {
          es: 'No siempre. A veces basta con ordenarlo: redibujarlo bien, fijar colores y letra y escribir las reglas. Te decimos con franqueza qué haríamos.',
          en: 'Not always. Sometimes it is enough to tidy it up: redraw it properly, fix the colours and type and write down the rules. We tell you frankly what we would do.',
          eu: 'Ez beti. Batzuetan nahikoa da txukuntzea: ondo birmarraztea, koloreak eta letra finkatzea eta arauak idaztea. Argi esango dizugu zer egingo genukeen.',
        },
      },
      {
        q: {
          es: '¿Cuántas propuestas veré?',
          en: 'How many proposals will I see?',
          eu: 'Zenbat proposamen ikusiko ditut?',
        },
        a: {
          es: 'Varias propuestas distintas. Después afinamos contigo la que elijas, con las rondas de cambios que acordemos al empezar.',
          en: 'Several different proposals. Then we refine the one you choose with you, with the rounds of changes we agree at the start.',
          eu: 'Hainbat proposamen desberdin. Ondoren, aukeratzen duzuna zurekin fintzen dugu, hasieran adostutako aldaketa-txandekin.',
        },
      },
      {
        q: { es: '¿De quién es el logo?', en: 'Who owns the logo?', eu: 'Norena da logoa?' },
        a: {
          es: 'Tuyo. Al terminar te entregamos los archivos originales y los derechos para usarlo.',
          en: 'You do. When we finish we hand over the original files and the rights to use it.',
          eu: 'Zurea. Amaitzean, jatorrizko fitxategiak eta erabiltzeko eskubideak ematen dizkizugu.',
        },
      },
      {
        q: { es: '¿Qué archivos recibo?', en: 'Which files do I get?', eu: 'Zein fitxategi jasoko ditut?' },
        a: {
          es: 'Vectoriales para imprenta, versiones para pantalla y redes, la paleta con sus códigos y la mini guía en PDF.',
          en: 'Vector files for print, versions for screen and social media, the palette with its codes and the mini guide as a PDF.',
          eu: 'Inprentarako fitxategi bektorialak, pantailarako eta sareetarako bertsioak, paleta bere kodeekin eta gida laburra PDFan.',
        },
      },
      {
        q: { es: '¿Registráis la marca?', en: 'Do you register the trade mark?', eu: 'Marka erregistratzen duzue?' },
        a: {
          es: 'No somos agentes de la propiedad industrial. Te orientamos sobre cómo registrarla y te recomendamos hacerlo antes de imprimir nada.',
          en: 'We are not trade mark attorneys. We point you to how to register it and recommend doing so before printing anything.',
          eu: 'Ez gara jabetza industrialeko agenteak. Nola erregistratu azalduko dizugu, eta ezer inprimatu aurretik egitea gomendatzen dizugu.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Cómo quieres que te recuerden?',
        en: 'How do you want to be remembered?',
        eu: 'Nola nahi duzu gogoan har zaitzaten?',
      },
      text: {
        es: 'Cuéntanos qué hace distinto a tu negocio y te proponemos por dónde empezar.',
        en: 'Tell us what makes your business different and we will suggest where to start.',
        eu: 'Kontaiguzu zerk egiten duen desberdin zure negozioa, eta nondik hasi proposatuko dizugu.',
      },
    },
  },
  // EU: revisar
  'diseno-web': {
    related: ['branding', 'seo', 'mantenimiento'],
    faqs: [
      {
        q: { es: '¿Usáis plantillas?', en: 'Do you use templates?', eu: 'Txantiloiak erabiltzen dituzue?' },
        a: {
          es: 'No. Cada web se diseña y se programa para el negocio. Por eso pesa poco y no se parece a la de al lado.',
          en: 'No. Each website is designed and coded for the business. That’s why it’s light and doesn’t look like the one next door.',
          eu: 'Ez. Web bakoitza negoziorako diseinatzen eta programatzen da. Horregatik pisu gutxi du eta ez du ondokoaren antzik.',
        },
      },
      {
        q: {
          es: '¿La web la hace una IA?',
          en: 'Is the website made by an AI?',
          eu: 'IA batek egiten du weba?',
        },
        a: {
          es: 'No. La diseñamos y la programamos nosotros. Usamos herramientas, como cualquier estudio, pero las decisiones de diseño y lo que se publica lo revisa una persona.',
          en: 'No. We design and code it ourselves. We use tools, like any studio, but the design decisions and what gets published are reviewed by a person.',
          eu: 'Ez. Guk diseinatzen eta programatzen dugu. Tresnak erabiltzen ditugu, edozein estudiok bezala, baina diseinuko erabakiak eta argitaratzen dena pertsona batek berrikusten ditu.',
        },
      },
      {
        q: {
          es: '¿Podré cambiar yo los textos y las fotos?',
          en: 'Will I be able to change the text and photos myself?',
          eu: 'Testuak eta argazkiak nik aldatu ahal izango ditut?',
        },
        a: {
          es: 'Depende de lo que necesites. Si vas a cambiar contenido a menudo, te montamos un panel para hacerlo tú. Si son cambios puntuales, suele ser más cómodo pedírnoslos.',
          en: 'It depends on what you need. If you’re going to change content often, we set up a panel so you can do it yourself. If it’s the occasional change, it’s usually easier to ask us.',
          eu: 'Behar duzunaren araberakoa da. Edukia maiz aldatuko baduzu, panel bat jartzen dizugu zeuk egin dezazun. Noizbehinkako aldaketak badira, erosoagoa izaten da guri eskatzea.',
        },
      },
      {
        q: {
          es: '¿Qué pasa con el dominio y el alojamiento?',
          en: 'What about the domain and hosting?',
          eu: 'Zer gertatzen da domeinuarekin eta ostatatzearekin?',
        },
        a: {
          es: 'Te ayudamos a registrar el dominio a tu nombre y nos ocupamos del alojamiento. El dominio es siempre tuyo.',
          en: 'We help you register the domain in your name and we take care of the hosting. The domain is always yours.',
          eu: 'Domeinua zure izenean erregistratzen laguntzen dizugu, eta ostatatzeaz gu arduratzen gara. Domeinua beti da zurea.',
        },
      },
      {
        q: {
          es: 'Ya tengo una web. ¿Hay que empezar de cero?',
          en: 'I already have a website. Do we have to start from scratch?',
          eu: 'Badut web bat. Zerotik hasi behar da?',
        },
        a: {
          es: 'Aprovechamos lo que sirve: textos, fotos y las direcciones que ya conoce Google. El diseño y el código se hacen nuevos.',
          en: 'We reuse what works: text, photos and the addresses Google already knows. The design and the code are made new.',
          eu: 'Balio duena aprobetxatzen dugu: testuak, argazkiak eta Googlek dagoeneko ezagutzen dituen helbideak. Diseinua eta kodea berriak egiten dira.',
        },
      },
      {
        q: {
          es: '¿Con la web nueva saldré en Google?',
          en: 'Will the new website get me on Google?',
          eu: 'Web berriarekin Googlen agertuko naiz?',
        },
        a: {
          es: 'La web sale preparada para que Google la lea bien: estructura, velocidad y datos estructurados. La posición depende también del contenido, de la competencia y del tiempo, y eso se trabaja con SEO.',
          en: 'The website is built so Google can read it properly: structure, speed and structured data. Your position also depends on the content, the competition and time, and that is what SEO work is for.',
          eu: 'Weba Googlek ondo irakurtzeko prestatuta ateratzen da: egitura, abiadura eta datu egituratuak. Posizioa edukiaren, lehiaren eta denboraren araberakoa ere bada, eta hori SEOarekin lantzen da.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Empezamos por el plano?',
        en: 'Shall we start with the blueprint?',
        eu: 'Planotik hasiko gara?',
      },
      text: {
        es: 'Cuéntanos tu negocio y te enseñamos cómo lo plantearíamos.',
        en: 'Tell us about your business and we’ll show you how we would approach it.',
        eu: 'Kontaiguzu zure negozioa, eta nola planteatuko genukeen erakutsiko dizugu.',
      },
    },
  },
  // EU: revisar
  'tiendas-online': {
    related: ['diseno-web', 'seo', 'mantenimiento'],
    faqs: [
      {
        q: { es: '¿Cómo se adapta la tienda a lo que vendo?', en: 'How is the shop adapted to what I sell?', eu: 'Nola egokitzen da denda saltzen dudanera?' },
        a: {
          es: 'Adaptamos la tienda a tu catálogo y a las formas de pago y envío que necesites. Te explicamos cómo la plantearíamos antes de empezar.',
          en: 'We adapt the shop to your catalogue and to the payment and shipping options you need. We explain how we would approach it before we start.',
          eu: 'Denda zure katalogora eta behar dituzun ordainketa- eta bidalketa-moduetara egokitzen dugu. Hasi aurretik azaltzen dizugu nola planteatuko genukeen.',
        },
      },
      {
        q: { es: '¿Podré gestionarla yo sin saber de informática?', en: 'Will I be able to run it without technical knowledge?', eu: 'Informatikaz jakin gabe kudeatu ahal izango dut?' },
        a: {
          es: 'Sí. El panel está pensado para el día a día: productos, precios, stock y pedidos. Te enseñamos a usarlo con tus propios productos y nos tienes para las dudas.',
          en: 'Yes. The panel is made for day-to-day work: products, prices, stock and orders. We show you how to use it with your own products and we are here for questions.',
          eu: 'Bai. Panela egunerokorako pentsatuta dago: produktuak, prezioak, stocka eta eskaerak. Zure produktuekin erabiltzen erakusten dizugu, eta zalantzetarako hemen gaituzu.',
        },
      },
      {
        q: { es: '¿Quién guarda los datos de las tarjetas?', en: 'Who stores the card details?', eu: 'Nork gordetzen ditu txartelen datuak?' },
        a: {
          es: 'La pasarela de pago, que está certificada para eso. Tu tienda no los ve ni los guarda.',
          en: 'The payment gateway, which is certified to do so. Your shop never sees or stores them.',
          eu: 'Ordainketa-pasabideak, horretarako ziurtatuta baitago. Zure dendak ez ditu ikusten, ezta gordetzen ere.',
        },
      },
      {
        q: { es: 'Ya vendo en una tienda física. ¿Se puede conectar el stock?', en: 'I already sell in a physical shop. Can stock be connected?', eu: 'Denda fisiko batean saltzen dut jada. Stocka lotu daiteke?' },
        a: {
          es: 'Muchas veces sí, según el programa que uses en el local. Lo miramos antes de proponerte nada, para no prometer una conexión que luego no se pueda hacer.',
          en: 'Often yes, depending on the software you use in store. We check before proposing anything, so we never promise a connection that cannot be built.',
          eu: 'Askotan bai, lokalean erabiltzen duzun programaren arabera. Ezer proposatu aurretik begiratzen dugu, gero egin ezin den lotura bat ez agintzeko.',
        },
      },
      {
        q: { es: '¿Y cuando la tienda esté abierta?', en: 'And once the shop is open?', eu: 'Eta denda irekita dagoenean?' },
        a: {
          es: 'Puedes llevarla tú con el panel. Si quieres, nos ocupamos del mantenimiento: actualizaciones, copias de seguridad y cambios.',
          en: 'You can run it yourself with the panel. If you like, we take care of maintenance: updates, backups and changes.',
          eu: 'Zuk zeuk kudea dezakezu panelarekin. Nahi baduzu, mantentze-lanez arduratzen gara: eguneratzeak, segurtasun-kopiak eta aldaketak.',
        },
      },
    ],
    closing: {
      title: { es: '¿Qué te gustaría vender online?', en: 'What would you like to sell online?', eu: 'Zer saldu nahi zenuke online?' },
      text: {
        es: 'Cuéntanos tu catálogo y te decimos cómo lo plantearíamos.',
        en: 'Tell us about your catalogue and we will explain how we would approach it.',
        eu: 'Kontaiguzu zure katalogoa eta nola planteatuko genukeen esango dizugu.',
      },
    },
  },
  // EU: revisar
  'landing-pages': {
    related: ['diseno-web', 'seo', 'branding'],
    faqs: [
      {
        q: {
          es: '¿Qué diferencia hay entre una landing y una web?',
          en: 'What is the difference between a landing page and a website?',
          eu: 'Zer alde dago landing orri baten eta web baten artean?',
        },
        a: {
          es: 'La web presenta todo tu negocio y deja elegir por dónde seguir. La landing habla de una sola cosa y propone una sola acción: no tiene menú ni enlaces que saquen de ella.',
          en: 'A website presents your whole business and lets people choose where to go next. A landing page is about one thing and proposes one action: it has no menu and no links leading away.',
          eu: 'Webak zure negozio osoa aurkezten du eta nondik jarraitu aukeratzen uzten du. Landing orriak gauza bakarraz hitz egiten du eta ekintza bakarra proposatzen du: ez du menurik, ezta handik ateratzen duen estekarik ere.',
        },
      },
      {
        q: {
          es: '¿Necesito tener ya una web?',
          en: 'Do I need to have a website already?',
          eu: 'Weba lehendik eduki behar al dut?',
        },
        a: {
          es: 'No. Una landing puede funcionar sola, con su propia dirección. Si ya tienes web, la hacemos con el mismo diseño para que se note que es la misma marca.',
          en: 'No. A landing page can work on its own, at its own address. If you already have a website, we build it in the same design so it is clearly the same brand.',
          eu: 'Ez. Landing orri batek bakarrik funtziona dezake, bere helbidearekin. Weba baduzu, diseinu berarekin egiten dugu, marka bera dela nabari dadin.',
        },
      },
      {
        q: {
          es: '¿Sirve si no hago anuncios?',
          en: 'Is it any use if I don’t run ads?',
          eu: 'Balio al du iragarkirik egiten ez badut?',
        },
        a: {
          es: 'Sí. A una landing se llega también desde un email, un código QR en un cartel, una publicación en redes o un enlace por WhatsApp. Lo que importa es que quien llegue venga a por eso.',
          en: 'Yes. People also reach a landing page from an email, a QR code on a poster, a social post or a WhatsApp link. What matters is that whoever arrives has come for that.',
          eu: 'Bai. Landing orri batera email batetik, kartel bateko QR kode batetik, sareetako argitalpen batetik edo WhatsAppeko esteka batetik ere iristen da. Garrantzitsuena da iristen dena horren bila etortzea.',
        },
      },
      {
        q: {
          es: '¿Cuánto se tarda en tenerla?',
          en: 'How long does it take?',
          eu: 'Zenbat denbora behar da prest edukitzeko?',
        },
        a: {
          es: 'Es un trabajo corto: una sola página. El plazo depende sobre todo de tener claro el objetivo y de disponer de los textos y las fotos; te damos una fecha cuando lo vemos contigo.',
          en: 'It is a short job: a single page. The timing depends mostly on having a clear goal and on having the copy and photos ready; we give you a date once we have looked at it with you.',
          eu: 'Lan laburra da: orri bakarra. Epea batez ere helburua argi edukitzearen eta testuak eta argazkiak eskura izatearen araberakoa da; zurekin ikusten dugunean ematen dizugu data.',
        },
      },
      {
        q: {
          es: '¿Me garantizáis resultados?',
          en: 'Do you guarantee results?',
          eu: 'Emaitzak bermatzen al dizkidazue?',
        },
        a: {
          es: 'No, y desconfía de quien lo haga. Depende de la oferta, del público y de los anuncios. Lo que sí hacemos es dejarla clara, ligera y medida, para que se vea qué funciona y qué hay que cambiar.',
          en: 'No, and be wary of anyone who does. It depends on the offer, the audience and the ads. What we do is make it clear, lightweight and measured, so you can see what works and what needs changing.',
          eu: 'Ez, eta ez fidatu hori egiten duenaz. Eskaintzaren, publikoaren eta iragarkien araberakoa da. Guk egiten duguna da orria argi, arin eta neurtuta uztea, zerk funtzionatzen duen eta zer aldatu behar den ikusteko.',
        },
      },
      {
        q: {
          es: '¿A dónde llegan los contactos?',
          en: 'Where do the enquiries go?',
          eu: 'Nora iristen dira kontaktuak?',
        },
        a: {
          es: 'A donde te venga mejor: tu correo, una hoja de cálculo o tu programa de clientes. Y el formulario pide el consentimiento como exige la normativa de protección de datos.',
          en: 'Wherever suits you best: your email, a spreadsheet or your customer software. And the form asks for consent as data protection rules require.',
          eu: 'Zuri ondoen datorkizun tokira: zure emailera, kalkulu-orri batera edo zure bezeroen programara. Eta formularioak baimena eskatzen du, datuak babesteko araudiak eskatzen duen bezala.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Qué quieres que haga quien llegue?',
        en: 'What do you want visitors to do?',
        eu: 'Zer nahi duzu iristen denak egitea?',
      },
      text: {
        es: 'Cuéntanos la campaña y te proponemos la página.',
        en: 'Tell us about the campaign and we will propose the page.',
        eu: 'Kontaiguzu kanpaina eta orria proposatuko dizugu.',
      },
    },
  },
  'ux-ui': {
    related: ['apps-moviles', 'diseno-web'],
    // EU: revisar
    faqs: [
      {
        q: {
          es: '¿Diseñáis también si la app la programa otro equipo?',
          en: 'Do you design even if another team builds the app?',
          eu: 'Appa beste talde batek programatzen badu ere diseinatzen duzue?',
        },
        a: {
          es: 'Sí. Entregamos los diseños y el prototipo, y resolvemos las dudas de tu equipo mientras programa. Si prefieres que la desarrollemos nosotros, también podemos.',
          en: 'Yes. We hand over the designs and the prototype, and answer your team’s questions while they build. If you would rather we developed it, we can do that too.',
          eu: 'Bai. Diseinuak eta prototipoa entregatzen ditugu, eta zure taldearen zalantzak argitzen ditugu programatzen duen bitartean. Guk garatzea nahiago baduzu, hori ere egin dezakegu.',
        },
      },
      {
        q: {
          es: '¿Podéis rediseñar una app que ya está en uso?',
          en: 'Can you redesign an app that is already in use?',
          eu: 'Erabiltzen ari den app bat birdiseina dezakezue?',
        },
        a: {
          es: 'Sí. Empezamos por ver cómo se usa hoy y qué tareas dan problemas. Se puede cambiar por partes, pantalla a pantalla, para no obligar a nadie a aprenderlo todo de golpe.',
          en: 'Yes. We start by looking at how it is used today and which tasks cause trouble. It can be changed in stages, screen by screen, so nobody has to relearn everything at once.',
          eu: 'Bai. Gaur nola erabiltzen den eta zein zereginek ematen dituzten arazoak ikusten hasten gara. Zatika alda daiteke, pantailaz pantaila, inor dena kolpetik ikastera ez behartzeko.',
        },
      },
      {
        q: {
          es: '¿Cómo trabajáis el diseño y con qué me quedo?',
          en: 'How do you work on the design, and what do I keep?',
          eu: 'Nola lantzen duzue diseinua, eta zer geratzen zait niri?',
        },
        a: {
          es: 'Diseñamos las pantallas y las probamos como prototipo navegable antes de programar nada. Al terminar, los diseños son tuyos: te los entregamos completos.',
          en: 'We design the screens and test them as a clickable prototype before any code is written. When we finish, the designs are yours: we hand them over in full.',
          eu: 'Pantailak diseinatzen ditugu, eta prototipo nabigagarri gisa probatzen ditugu ezer programatu aurretik. Amaitzean, diseinuak zureak dira: osorik ematen dizkizugu.',
        },
      },
      {
        q: {
          es: '¿Cómo se revisa el diseño?',
          en: 'How is the design reviewed?',
          eu: 'Nola berrikusten da diseinua?',
        },
        a: {
          es: 'Revisamos el diseño contigo y con quien vaya a usarlo, sobre el prototipo. Anotamos dónde surgen dudas y lo corregimos antes de programar.',
          en: 'We review the design with you and with whoever is going to use it, on the prototype. We note where doubts come up and fix them before anything is built.',
          eu: 'Diseinua zurekin eta erabiliko duenarekin berrikusten dugu, prototipoaren gainean. Zalantzak non sortzen diren idatzi eta programatu aurretik zuzentzen dugu.',
        },
      },
      {
        q: {
          es: '¿Tenéis en cuenta la accesibilidad?',
          en: 'Do you take accessibility into account?',
          eu: 'Irisgarritasuna kontuan hartzen duzue?',
        },
        a: {
          es: 'Sí, desde el principio: contraste suficiente, tamaños de toque cómodos, orden de lectura y uso con teclado y lector de pantalla. Es mucho más fácil diseñarlo así que corregirlo después.',
          en: 'Yes, from the start: sufficient contrast, comfortable touch targets, reading order, and use with a keyboard and a screen reader. It is far easier to design it that way than to fix it later.',
          eu: 'Bai, hasieratik: kontraste nahikoa, ukitzeko tamaina erosoak, irakurketa-ordena eta teklatuarekin eta pantaila-irakurgailuarekin erabiltzea. Askoz errazagoa da horrela diseinatzea gero zuzentzea baino.',
        },
      },
      {
        q: {
          es: '¿Cuánto tarda?',
          en: 'How long does it take?',
          eu: 'Zenbat denbora behar da?',
        },
        a: {
          es: 'Depende del número de pantallas y de cuántas rondas de revisión hagan falta. Tras la primera conversación te damos un calendario por fases, con qué se entrega en cada una.',
          en: 'It depends on the number of screens and how many rounds of review are needed. After the first conversation we give you a schedule in phases, with what is delivered in each one.',
          eu: 'Pantaila kopuruaren eta behar diren berrikuspen-txanden araberakoa da. Lehen elkarrizketaren ondoren faseka antolatutako egutegi bat ematen dizugu, bakoitzean zer entregatzen den adierazita.',
        },
      },
    ],
    // EU: revisar
    closing: {
      title: {
        es: '¿Ordenamos tu aplicación?',
        en: 'Shall we sort out your application?',
        eu: 'Zure aplikazioa ordenatuko dugu?',
      },
      text: {
        es: 'Cuéntanos qué hace y quién la usa, y te decimos por dónde empezaríamos.',
        en: 'Tell us what it does and who uses it, and we will tell you where we would start.',
        eu: 'Kontaiguzu zer egiten duen eta nork erabiltzen duen, eta nondik hasiko ginatekeen esango dizugu.',
      },
    },
  },
  // EU: revisar
  'apps-moviles': {
    related: ['ux-ui', 'agentes-ia'],
    faqs: [
      {
        q: {
          es: '¿Hacéis la app para iOS y Android a la vez?',
          en: 'Do you build the app for iOS and Android at the same time?',
          eu: 'Appa iOS eta Androiderako batera egiten al duzue?',
        },
        a: {
          es: 'Sí. Hacemos la app para iPhone y Android, y salen a la vez o una detrás de otra según lo que acordemos en el plan.',
          en: 'Yes. We build the app for iPhone and Android, and they are released together or one after the other, depending on what we agree in the plan.',
          eu: 'Bai. Appa iPhone eta Androiderako egiten dugu, eta batera edo bata bestearen atzetik ateratzen dira, planean adosten dugunaren arabera.',
        },
      },
      {
        q: {
          es: '¿Cuánto se tarda en hacer una app?',
          en: 'How long does it take to build an app?',
          eu: 'Zenbat denbora behar da app bat egiteko?',
        },
        a: {
          es: 'Depende de lo que haga. El plazo te lo damos por escrito antes de empezar; la revisión de las tiendas no depende de nosotros.',
          en: 'It depends on what it does. We give you the timeline in writing before we start; the stores’ review is not in our hands.',
          eu: 'Egiten duenaren araberakoa da. Epea idatziz ematen dizugu hasi aurretik; denden berrikuspena ez dago gure esku.',
        },
      },
      {
        q: {
          es: '¿De quién es la app?',
          en: 'Who owns the app?',
          eu: 'Norena da appa?',
        },
        a: {
          es: 'Tuya. Se publica con tus cuentas de desarrollador de Apple y Google, que te ayudamos a abrir, y el código queda a tu nombre al terminar.',
          en: 'You do. It is published under your own Apple and Google developer accounts, which we help you open, and the code is yours once we finish.',
          eu: 'Zurea. Zure Apple eta Googleko garatzaile-kontuekin argitaratzen da, eta guk laguntzen dizugu horiek irekitzen; amaitzean, kodea zure izenean geratzen da.',
        },
      },
      {
        q: {
          es: '¿Pueden rechazarla Apple o Google?',
          en: 'Can Apple or Google reject it?',
          eu: 'Applek edo Googlek atzera bota al dezakete?',
        },
        a: {
          es: 'Sí. Cada tienda revisa las apps con sus normas y puede pedir cambios. Preparamos el envío para cumplirlas y, si piden algo, lo corregimos y la volvemos a enviar. No podemos garantizar la aprobación ni el plazo.',
          en: 'Yes. Each store reviews apps against its own rules and may ask for changes. We prepare the submission to meet them and, if they ask for something, we fix it and resubmit. We cannot guarantee approval or how long it takes.',
          eu: 'Bai. Denda bakoitzak bere arauekin berrikusten ditu appak, eta aldaketak eska ditzake. Bidalketa arau horiek betetzeko prestatzen dugu eta, zerbait eskatzen badute, zuzendu eta berriro bidaltzen dugu. Ezin dugu onarpena ez epea bermatu.',
        },
      },
      {
        q: {
          es: '¿Qué pasa después de publicarla?',
          en: 'What happens after it is published?',
          eu: 'Zer gertatzen da argitaratu ondoren?',
        },
        a: {
          es: 'Una app necesita mantenimiento: los sistemas cambian cada año y hay que adaptarla. Te explicamos qué supone antes de empezar, para que no sea una sorpresa.',
          en: 'An app needs maintenance: the systems change every year and it has to be adapted. We explain what that involves before we start, so it does not come as a surprise.',
          eu: 'App batek mantentzea behar du: sistemak urtero aldatzen dira eta egokitu egin behar da. Hasi aurretik azaltzen dizugu horrek zer dakarren, ezustekorik izan ez dadin.',
        },
      },
      {
        q: {
          es: 'Ya tengo una web. ¿Se puede aprovechar?',
          en: 'I already have a website. Can it be reused?',
          eu: 'Badut web bat. Aprobetxa al daiteke?',
        },
        a: {
          es: 'Sí. Los contenidos, los usuarios y los pedidos pueden ser los mismos: la app y la web leen de la misma base de datos.',
          en: 'Yes. The content, users and orders can be the same: the app and the website read from the same database.',
          eu: 'Bai. Edukiak, erabiltzaileak eta eskaerak berdinak izan daitezke: appak eta webak datu-base beretik irakurtzen dute.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Tienes una app en la cabeza?',
        en: 'Got an app in mind?',
        eu: 'App bat duzu buruan?',
      },
      text: {
        es: 'Cuéntanos la idea y te decimos si es una app, una web o las dos cosas.',
        en: 'Tell us the idea and we will tell you whether it is an app, a website or both.',
        eu: 'Kontaiguzu ideia eta esango dizugu app bat, web bat edo biak diren.',
      },
    },
  },
  // EU: revisar
  seo: {
    related: ['diseno-web', 'landing-pages', 'mantenimiento'],
    faqs: [
      {
        q: { es: '¿Cuánto tarda en notarse?', en: 'How long before it shows?', eu: 'Zenbat denbora behar da nabaritzeko?' },
        a: {
          es: 'No hay una fecha. Depende de cómo esté tu web, de la competencia y de lo que busque tu cliente. Los cambios técnicos se leen antes; el contenido tarda más. Te lo explicamos con tu caso antes de empezar.',
          en: 'There is no set date. It depends on the state of your website, the competition and what your customers search for. Technical changes are picked up sooner; content takes longer. We explain it with your case before we start.',
          eu: 'Ez dago data jakinik. Zure weba nola dagoen, lehia eta zure bezeroak zer bilatzen duen dira gakoak. Aldaketa teknikoak lehenago irakurtzen dira; edukiak gehiago behar du. Zure kasuarekin azaltzen dizugu hasi aurretik.',
        },
      },
      {
        q: { es: '¿Podéis garantizarme el primer puesto?', en: 'Can you guarantee me first place?', eu: 'Lehen postua berma diezadakezue?' },
        a: {
          es: 'No. Nadie puede: el orden lo decide Google. Lo que hacemos es trabajar lo que sí depende de la web y enseñarte cómo evoluciona.',
          en: 'No. Nobody can: Google decides the order. What we do is work on what does depend on the website and show you how it evolves.',
          eu: 'Ez. Inork ezin du: ordena Googlek erabakitzen du. Guk webaren esku dagoena lantzen dugu, eta nola aldatzen den erakusten dizugu.',
        },
      },
      {
        q: { es: '¿Qué diferencia hay entre SEO y anuncios?', en: 'What is the difference between SEO and ads?', eu: 'Zer alde dago SEOaren eta iragarkien artean?' },
        a: {
          es: 'Los anuncios se pagan y dejan de salir cuando dejas de pagar. El SEO trabaja los resultados que no son anuncios. Se pueden combinar.',
          en: 'Ads are paid for and stop showing when you stop paying. SEO works on the results that are not ads. The two can be combined.',
          eu: 'Iragarkiak ordaindu egiten dira, eta ordaintzeari uzten diozunean desagertzen dira. SEOak iragarki ez diren emaitzak lantzen ditu. Biak konbina daitezke.',
        },
      },
      {
        q: { es: 'Mi web no la hicisteis vosotros. ¿Podéis trabajarla?', en: 'You did not build my website. Can you work on it?', eu: 'Nire weba ez zenuten zuek egin. Landu dezakezue?' },
        a: {
          es: 'Lo primero es revisarla. Hay webs en las que se puede trabajar tal cual y otras en las que la base lo impide. Te decimos cuál es tu caso antes de proponerte nada.',
          en: 'The first step is to review it. Some websites can be worked on as they are; in others the foundations get in the way. We tell you which is your case before proposing anything.',
          eu: 'Lehenik, berrikusi egin behar da. Web batzuk dauden bezala landu daitezke; beste batzuetan oinarriak eragozten du. Zure kasua zein den esaten dizugu ezer proposatu aurretik.',
        },
      },
      {
        q: { es: '¿Tengo que escribir yo los textos?', en: 'Do I have to write the copy myself?', eu: 'Nik idatzi behar ditut testuak?' },
        a: {
          es: 'Nadie conoce tu negocio como tú, así que necesitamos que nos lo cuentes. Con eso preparamos los textos y tú los revisas antes de publicarlos.',
          en: 'Nobody knows your business as you do, so we need you to tell us about it. From that we prepare the copy and you review it before it is published.',
          eu: 'Inork ez du zure negozioa zuk bezala ezagutzen; beraz, kontatu egin behar diguzu. Horrekin testuak prestatzen ditugu, eta zuk berrikusten dituzu argitaratu aurretik.',
        },
      },
      {
        q: { es: 'Solo trabajo en mi ciudad. ¿Me sirve?', en: 'I only work in my own town. Is it for me?', eu: 'Nire hirian bakarrik egiten dut lan. Balio dit?' },
        a: {
          es: 'Sí. Es el caso del SEO local: importa tu ficha de empresa en el mapa y que tu web deje claro dónde estás y a quién atiendes.',
          en: 'Yes. That is what local SEO is for: what matters is your business profile on the map and a website that makes clear where you are and who you serve.',
          eu: 'Bai. Hori da tokiko SEOaren kasua: mapako zure enpresa-fitxak du garrantzia, eta zure webak argi uzteak non zauden eta nor artatzen duzun.',
        },
      },
    ],
    closing: {
      title: {
        es: '¿Sabes cómo te ve Google ahora?',
        en: 'Do you know how Google sees you today?',
        eu: 'Badakizu Googlek nola ikusten zaituen orain?',
      },
      text: {
        es: 'Cuéntanos tu web y te decimos por dónde empezaríamos.',
        en: 'Tell us about your website and we’ll let you know where we would start.',
        eu: 'Kontaiguzu zure weba, eta nondik hasiko ginatekeen esango dizugu.',
      },
    },
  },
  // EU: revisar
  mantenimiento: {
    related: ['diseno-web', 'seo', 'agentes-ia'],
    faqs: [
      {
        q: { es: '¿Qué incluye el mantenimiento?', en: 'What does maintenance include?', eu: 'Zer sartzen da mantentze-lanetan?' },
        a: {
          es: 'Actualizaciones, copias de seguridad y cambios. Qué incluye exactamente en tu caso y los plazos te los damos por escrito antes de empezar.',
          en: 'Updates, backups and changes. Exactly what it includes in your case, and the timescales, we give you in writing before we start.',
          eu: 'Eguneratzeak, segurtasun-kopiak eta aldaketak. Zure kasuan zehazki zer sartzen den eta epeak idatziz ematen dizkizugu hasi aurretik.',
        },
      },
      {
        q: {
          es: '¿Por qué hay que actualizar una web que ya funciona?',
          en: 'Why update a website that already works?',
          eu: 'Zergatik eguneratu behar da jada funtzionatzen duen web bat?',
        },
        a: {
          es: 'Porque lo que la hace funcionar va publicando correcciones, muchas de seguridad. Una web sin actualizar sigue viéndose igual, pero cada vez es más fácil que falle o que alguien entre donde no debe.',
          en: 'Because the software it runs on keeps releasing fixes, many of them for security. A website left without updates looks the same, but it becomes easier and easier for it to fail or for someone to get in where they should not.',
          eu: 'Funtzionarazten duen softwareak zuzenketak argitaratzen dituelako, asko segurtasunekoak. Eguneratu gabeko web batek itxura bera du, baina gero eta errazagoa da huts egitea edo norbait behar ez duen lekuan sartzea.',
        },
      },
      {
        q: { es: '¿Qué pasa si algo se rompe?', en: 'What happens if something breaks?', eu: 'Zer gertatzen da zerbait hausten bada?' },
        a: {
          es: 'Para eso están las copias: se hace una cada día y se puede recuperar la versión anterior. No podemos prometer que nunca falle nada; sí que haya una vuelta atrás.',
          en: 'That is what the backups are for: one is made every day and the previous version can be brought back. We cannot promise that nothing will ever fail; we can make sure there is a way back.',
          eu: 'Horretarako daude kopiak: egunero bat egiten da, eta aurreko bertsioa berreskura daiteke. Ezin dugu agindu inoiz ezer ez dela hutsik egingo; bai, ordea, atzera egiteko bidea egongo dela.',
        },
      },
      {
        q: { es: '¿Cómo pido un cambio?', en: 'How do I ask for a change?', eu: 'Nola eskatzen dut aldaketa bat?' },
        a: {
          es: 'Nos escribes por WhatsApp o por correo y nos dices qué hay que cambiar. Lo hacemos nosotros, sin que tengas que entrar en ningún panel.',
          en: 'You write to us by WhatsApp or by email and tell us what needs changing. We do it, without you having to log in to any panel.',
          eu: 'WhatsAppez edo posta elektronikoz idazten diguzu, eta zer aldatu behar den esaten diguzu. Guk egiten dugu, zuk inongo paneletan sartu beharrik gabe.',
        },
      },
      {
        q: {
          es: '¿De quién es el dominio y dónde se aloja la web?',
          en: 'Who owns the domain and where is the website hosted?',
          eu: 'Norena da domeinua, eta non ostatatzen da weba?',
        },
        a: {
          es: 'El dominio es siempre tuyo. Del alojamiento nos ocupamos nosotros.',
          en: 'The domain is always yours. We take care of the hosting.',
          eu: 'Domeinua beti zurea da. Ostatatzeaz gu arduratzen gara.',
        },
      },
      {
        q: {
          es: '¿Mantenéis webs que no habéis hecho vosotros?',
          en: 'Do you maintain websites you did not build?',
          eu: 'Zuek egin ez dituzuen webak mantentzen dituzue?',
        },
        a: {
          es: 'Depende de cómo esté hecha. La miramos primero y te decimos con franqueza si podemos hacernos cargo de ella.',
          en: 'It depends on how it is built. We look at it first and tell you frankly whether we can take it on.',
          eu: 'Nola eginda dagoen, horren araberakoa da. Lehenik begiratu egiten dugu, eta zintzoki esaten dizugu gure gain har dezakegun.',
        },
      },
    ],
    closing: {
      title: { es: '¿Cómo está tu web hoy?', en: 'How is your website doing today?', eu: 'Nola dago zure weba gaur?' },
      text: {
        es: 'Cuéntanos qué web tienes y qué te preocupa de ella, y te decimos por dónde empezaríamos.',
        en: 'Tell us what website you have and what worries you about it, and we will tell you where we would start.',
        eu: 'Kontaiguzu zer web duzun eta zerk kezkatzen zaituen, eta nondik hasiko ginatekeen esango dizugu.',
      },
    },
  },
};

/**
 * Página «Agentes de IA y automatización». Los negocios y las personas de las
 * demos son ficticios y van rotulados como «Ejemplo».
 */
export const SVC_AGENTS = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Un día de trabajo,', en: 'A working day,', eu: 'Lanegun bat,' },
      { es: 'sin lo repetitivo', en: 'without the repetitive work', eu: 'lan errepikakorrik gabe' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos agentes de IA que atienden a tus clientes y preparan el trabajo repetitivo con tus datos y tus reglas. Tú decides qué hacen solos y qué te dejan para revisar.',
      en: 'We design AI agents that look after your customers and prepare the repetitive work using your data and your rules. You decide what they do on their own and what they leave for you to review.',
      eu: 'Zure bezeroei erantzuten dieten eta lan errepikakorra zure datuekin eta zure arauekin prestatzen duten IA agenteak diseinatzen ditugu. Zuk erabakitzen duzu zer egiten duten beren kabuz eta zer uzten dizuten berrikusteko.',
    } as Bi,
    cta: {
      es: 'Cuéntanos qué te quita tiempo',
      en: 'Tell us what eats up your time',
      eu: 'Kontaiguzu zerk kentzen dizun denbora',
    } as Bi,
    hint: {
      es: 'Baja y mira un día de ejemplo',
      en: 'Scroll down to see a sample day',
      eu: 'Jaitsi eta ikusi adibideko egun bat',
    } as Bi,
    demoLabel: {
      es: 'Demostración: un chat de ejemplo y el panel del negocio',
      en: 'Demo: a sample chat and the business dashboard',
      eu: 'Erakustaldia: adibideko txat bat eta negozioaren panela',
    } as Bi,
  },
  // EU: revisar
  chat: {
    name: 'Reformas Castaño',
    status: { es: 'Agente de IA · en línea', en: 'AI agent · online', eu: 'IA agentea · konektatuta' } as Bi,
    /** `task` es la tarea del panel que aparece tras ese mensaje. */
    msgs: [
      {
        who: 'u',
        text: {
          es: 'Hola, quiero reformar el baño. ¿Podéis venir a verlo?',
          en: 'Hi, I’d like to redo my bathroom. Could you come and take a look?',
          eu: 'Kaixo, komuna berritu nahi dut. Etor zaitezkete ikustera?',
        },
      },
      {
        who: 'a',
        text: {
          es: 'Hola. Claro. ¿Te va bien el jueves a las 17:00 para la visita?',
          en: 'Hi. Of course. Would Thursday at 17:00 suit you for the visit?',
          eu: 'Kaixo. Bai, noski. Ostegunean 17:00etan ondo datorkizu bisita egiteko?',
        },
      },
      {
        who: 'u',
        text: {
          es: 'Sí, perfecto. Soy Lucía.',
          en: 'Yes, perfect. I’m Lucía.',
          eu: 'Bai, primeran. Lucía naiz.',
        },
      },
      {
        who: 'a',
        text: {
          es: 'Apuntado, Lucía: jueves a las 17:00. Después de la visita te preparamos el presupuesto.',
          en: 'Booked, Lucía: Thursday at 17:00. After the visit we’ll prepare your quote.',
          eu: 'Apuntatuta, Lucía: osteguna, 17:00etan. Bisitaren ondoren aurrekontua prestatuko dizugu.',
        },
        task: 0,
      },
    ] as { who: 'u' | 'a'; text: Bi; task?: number }[],
    panelTitle: { es: 'Panel del negocio', en: 'Business dashboard', eu: 'Negozioaren panela' } as Bi,
    panelSub: { es: 'Lo que ha pasado hoy', en: 'What happened today', eu: 'Gaur gertatutakoa' } as Bi,
    tasks: [
      {
        title: { es: 'Visita apuntada', en: 'Visit booked', eu: 'Bisita apuntatuta' },
        detail: { es: 'Lucía · jueves 17:00', en: 'Lucía · Thursday 17:00', eu: 'Lucía · osteguna 17:00' },
        tag: { es: 'Hecho', en: 'Done', eu: 'Eginda' },
        kind: 'ok',
      },
      {
        title: { es: 'Presupuesto de baño', en: 'Bathroom quote', eu: 'Komunaren aurrekontua' },
        detail: {
          es: 'Borrador con lo que ha contado Lucía',
          en: 'Draft based on what Lucía said',
          eu: 'Zirriborroa, Lucíak kontatutakoarekin',
        },
        tag: {
          es: 'Pendiente de tu visto bueno',
          en: 'Awaiting your approval',
          eu: 'Zure oniritziaren zain',
        },
        kind: 'wait',
      },
      {
        title: { es: 'Recordatorio de la visita', en: 'Visit reminder', eu: 'Bisitaren gogorarazpena' },
        detail: {
          es: 'Se enviará el miércoles por la tarde',
          en: 'Will be sent on Wednesday afternoon',
          eu: 'Asteazken arratsaldean bidaliko da',
        },
        tag: { es: 'Programado', en: 'Scheduled', eu: 'Programatuta' },
        kind: 'soon',
      },
    ] as { title: Bi; detail: Bi; tag: Bi; kind: 'ok' | 'wait' | 'soon' }[],
  },
  // EU: revisar
  day: {
    kicker: { es: 'El día del agente', en: 'The agent’s day', eu: 'Agentearen eguna' } as Bi,
    h2: {
      es: 'Mientras tú trabajas, él adelanta',
      en: 'While you work, it gets ahead',
      eu: 'Zu lanean ari zaren bitartean, hark lana aurreratzen du',
    } as Bi,
    intro: {
      es: 'Un día de ejemplo en un negocio ficticio. A cada hora, una tarea que hoy se hace a mano.',
      en: 'A sample day at a fictional business. At each hour, a task that is done by hand today.',
      eu: 'Adibideko egun bat fikziozko negozio batean. Ordu bakoitzean, gaur egun eskuz egiten den zeregin bat.',
    } as Bi,
    scenes: [
      {
        time: '08:00',
        title: { es: 'El correo, ordenado', en: 'The inbox, sorted', eu: 'Posta, ordenatuta' },
        body: {
          es: 'Antes de que llegues, el agente ha leído los emails de la noche y los ha ordenado por prioridad. Lo urgente arriba, la publicidad aparte.',
          en: 'Before you arrive, the agent has read the overnight emails and sorted them by priority. Urgent ones at the top, advertising to one side.',
          eu: 'Zu iritsi aurretik, agenteak gaueko emailak irakurri eta lehentasunaren arabera ordenatu ditu. Premiazkoa goian, publizitatea aparte.',
        },
      },
      {
        time: '11:30',
        title: { es: 'Un presupuesto en borrador', en: 'A draft quote', eu: 'Aurrekontu bat zirriborroan' },
        body: {
          es: 'Con los datos del cliente y tus tarifas prepara el presupuesto. No lo envía: te lo deja listo para que lo revises y decidas tú.',
          en: 'Using the customer’s details and your rates, it prepares the quote. It doesn’t send it: it leaves it ready for you to review and decide.',
          eu: 'Bezeroaren datuekin eta zure tarifekin aurrekontua prestatzen du. Ez du bidaltzen: prest uzten dizu, zuk berrikusi eta erabaki dezazun.',
        },
      },
      {
        time: '16:00',
        title: {
          es: 'Una cita en el calendario',
          en: 'An appointment in the calendar',
          eu: 'Hitzordu bat egutegian',
        },
        body: {
          es: 'Un cliente pide visita desde la web. El agente mira tu agenda, propone un hueco libre y lo apunta. Al cliente le llega la confirmación.',
          en: 'A customer asks for a visit through the website. The agent checks your diary, suggests a free slot and books it. The customer receives the confirmation.',
          eu: 'Bezero batek bisita eskatu du webetik. Agenteak zure agenda begiratu, tarte libre bat proposatu eta apuntatu egiten du. Bezeroari baieztapena iristen zaio.',
        },
      },
      {
        time: '23:40',
        title: { es: 'Un WhatsApp a deshoras', en: 'A WhatsApp out of hours', eu: 'WhatsApp bat ezorduan' },
        body: {
          es: 'Alguien escribe de noche. El agente responde con tu información, y lo que no sabe o no le toca te lo deja anotado para mañana.',
          en: 'Someone writes at night. The agent replies using your information, and anything it doesn’t know or isn’t its job is noted down for you for the morning.',
          eu: 'Norbaitek gauez idatzi du. Agenteak zure informazioarekin erantzuten du, eta ez dakiena edo ez dagokiona biharko apuntatuta uzten dizu.',
        },
      },
    ] as { time: string; title: Bi; body: Bi }[],
    mail: {
      title: { es: 'Bandeja de entrada', en: 'Inbox', eu: 'Sarrerako ontzia' } as Bi,
      items: [
        {
          from: 'Gestoría Lozano',
          subj: {
            es: 'Falta una firma antes del viernes',
            en: 'Signature needed before Friday',
            eu: 'Sinadura bat falta da ostirala baino lehen',
          },
          tag: { es: 'Urgente', en: 'Urgent', eu: 'Premiazkoa' },
          kind: 'hi',
        },
        {
          from: 'Marina Ortega',
          subj: {
            es: '¿Podéis pasar a medir esta semana?',
            en: 'Could you come and measure up this week?',
            eu: 'Aste honetan neurriak hartzera etor zaitezkete?',
          },
          tag: { es: 'Cliente', en: 'Customer', eu: 'Bezeroa' },
          kind: 'mid',
        },
        {
          from: 'Suministros Vera',
          subj: { es: 'Catálogo de otoño', en: 'Autumn catalogue', eu: 'Udazkeneko katalogoa' },
          tag: { es: 'Puede esperar', en: 'Can wait', eu: 'Itxaron dezake' },
          kind: 'lo',
        },
      ] as { from: string; subj: Bi; tag: Bi; kind: 'hi' | 'mid' | 'lo' }[],
    },
    quote: {
      title: {
        es: 'Presupuesto · reforma de baño',
        en: 'Quote · bathroom renovation',
        eu: 'Aurrekontua · komuna berritzea',
      } as Bi,
      client: { es: 'Para Lucía Román', en: 'For Lucía Román', eu: 'Lucía Románentzat' } as Bi,
      lines: [
        { es: 'Alicatado y suelo', en: 'Wall and floor tiling', eu: 'Azulejuak eta zorua' },
        { es: 'Fontanería', en: 'Plumbing', eu: 'Iturgintza' },
        { es: 'Mampara', en: 'Shower screen', eu: 'Dutxako manpara' },
      ] as Bi[],
      tag: {
        es: 'Borrador · pendiente de tu visto bueno',
        en: 'Draft · awaiting your approval',
        eu: 'Zirriborroa · zure oniritziaren zain',
      } as Bi,
      review: { es: 'Revisar', en: 'Review', eu: 'Berrikusi' } as Bi,
    },
    cal: {
      title: { es: 'Esta semana', en: 'This week', eu: 'Aste honetan' } as Bi,
      days: [
        { es: 'Lun', en: 'Mon', eu: 'Al' },
        { es: 'Mar', en: 'Tue', eu: 'Ar' },
        { es: 'Mié', en: 'Wed', eu: 'Az' },
        { es: 'Jue', en: 'Thu', eu: 'Og' },
        { es: 'Vie', en: 'Fri', eu: 'Or' },
      ] as Bi[],
      busy: { es: 'Obra', en: 'On site', eu: 'Obra' } as Bi,
      booked: {
        es: 'Visita · Lucía · 17:00',
        en: 'Visit · Lucía · 17:00',
        eu: 'Bisita · Lucía · 17:00',
      } as Bi,
      isNew: { es: 'Nueva', en: 'New', eu: 'Berria' } as Bi,
    },
    night: {
      msgs: [
        {
          who: 'u',
          text: {
            es: '¿Trabajáis en Albacete capital?',
            en: 'Do you work in Albacete city?',
            eu: 'Albacete hirian lan egiten duzue?',
          },
        },
        {
          who: 'a',
          text: {
            es: 'Sí, en Albacete y alrededores. ¿Te llamamos mañana por la mañana?',
            en: 'Yes, in Albacete and the surrounding area. Shall we call you tomorrow morning?',
            eu: 'Bai, Albaceten eta inguruetan. Bihar goizean deituko dizugu?',
          },
        },
        {
          who: 'u',
          text: {
            es: 'Vale, a partir de las 10.',
            en: 'OK, from 10 onwards.',
            eu: 'Ados, 10etatik aurrera.',
          },
        },
      ] as { who: 'u' | 'a'; text: Bi }[],
      note: {
        es: 'Anotado para ti: llamar mañana a partir de las 10',
        en: 'Noted for you: call tomorrow from 10 onwards',
        eu: 'Zuretzat apuntatuta: bihar deitu, 10etatik aurrera',
      } as Bi,
    },
  },
  // EU: revisar
  limits: {
    kicker: { es: 'Tú pones el límite', en: 'You set the limit', eu: 'Muga zuk jartzen duzu' } as Bi,
    h2: {
      es: 'Qué hace solo, qué te pregunta y qué no hace nunca',
      en: 'What it does on its own, what it asks you about and what it never does',
      eu: 'Zer egiten duen bere kabuz, zer galdetzen dizun eta zer ez duen inoiz egiten',
    } as Bi,
    intro: {
      es: 'Antes de activarlo decidimos contigo dónde va cada tarea. Pulsa una para cambiarla de columna.',
      en: 'Before switching it on, we decide with you where each task goes. Tap one to move it to another column.',
      eu: 'Aktibatu aurretik, zeregin bakoitza non doan erabakitzen dugu zurekin. Sakatu bat zutabez aldatzeko.',
    } as Bi,
    cols: [
      { es: 'Lo hace solo', en: 'Does it alone', eu: 'Bere kabuz egiten du' },
      { es: 'Te pregunta antes', en: 'Asks you first', eu: 'Aurretik galdetzen dizu' },
      { es: 'Nunca lo hace', en: 'Never does it', eu: 'Ez du inoiz egiten' },
    ] as [Bi, Bi, Bi],
    /** `col` es la columna en la que empieza la tarea. */
    tasks: [
      {
        text: {
          es: 'Responder horarios y dirección',
          en: 'Give opening hours and address',
          eu: 'Ordutegia eta helbidea eman',
        },
        col: 0,
      },
      { text: { es: 'Apuntar una cita', en: 'Book an appointment', eu: 'Hitzordu bat apuntatu' }, col: 0 },
      { text: { es: 'Enviar un presupuesto', en: 'Send a quote', eu: 'Aurrekontu bat bidali' }, col: 1 },
      { text: { es: 'Contestar una reseña', en: 'Reply to a review', eu: 'Iritzi bati erantzun' }, col: 1 },
      { text: { es: 'Hacer un descuento', en: 'Give a discount', eu: 'Deskontu bat egin' }, col: 2 },
      { text: { es: 'Dar un diagnóstico', en: 'Give a diagnosis', eu: 'Diagnostiko bat eman' }, col: 2 },
    ] as { text: Bi; col: 0 | 1 | 2 }[],
    /** Aviso al mover una tarea: `{t}` es la tarea y `{c}` la columna. */
    moved: { es: '«{t}» pasa a «{c}»', en: '“{t}” moves to “{c}”', eu: '«{t}»: orain «{c}» zutabean' } as Bi,
    empty: { es: 'Nada por ahora', en: 'Nothing for now', eu: 'Oraingoz ezer ez' } as Bi,
  },
  // EU: revisar
  tools: {
    kicker: {
      es: 'Conectado a tus herramientas',
      en: 'Connected to your tools',
      eu: 'Zure tresnekin konektatuta',
    } as Bi,
    h2: {
      es: 'Trabaja donde ya trabajas tú',
      en: 'It works where you already work',
      eu: 'Zuk lehendik lan egiten duzun tokian lan egiten du',
    } as Bi,
    intro: {
      es: 'No tienes que cambiar de programas. El agente se conecta a los que ya usas y solo ve lo que necesita para su tarea.',
      en: 'You don’t have to switch software. The agent connects to the tools you already use and only sees what it needs for its task.',
      eu: 'Ez duzu programaz aldatu beharrik. Agentea lehendik erabiltzen dituzunekin konektatzen da, eta bere zereginerako behar duena bakarrik ikusten du.',
    } as Bi,
    agent: { es: 'Tu agente', en: 'Your agent', eu: 'Zure agentea' } as Bi,
    items: [
      {
        name: { es: 'Calendario', en: 'Calendar', eu: 'Egutegia' },
        desc: {
          es: 'Mira huecos y apunta citas',
          en: 'Checks free slots and books appointments',
          eu: 'Tarte libreak begiratu eta hitzorduak apuntatzen ditu',
        },
        icon: 'cal',
      },
      {
        name: { es: 'Correo', en: 'Email', eu: 'Posta' },
        desc: {
          es: 'Ordena y prepara respuestas',
          en: 'Sorts mail and drafts replies',
          eu: 'Posta ordenatu eta erantzunak prestatzen ditu',
        },
        icon: 'mail',
      },
      {
        name: { es: 'Hojas de cálculo', en: 'Spreadsheets', eu: 'Kalkulu-orriak' },
        desc: {
          es: 'Lee tarifas y anota datos',
          en: 'Reads rates and records data',
          eu: 'Tarifak irakurri eta datuak jasotzen ditu',
        },
        icon: 'sheet',
      },
      {
        name: { es: 'CRM', en: 'CRM', eu: 'CRM' },
        desc: {
          es: 'Guarda cada contacto en su ficha',
          en: 'Saves each contact in its own record',
          eu: 'Kontaktu bakoitza bere fitxan gordetzen du',
        },
        icon: 'crm',
      },
    ] as { name: Bi; desc: Bi; icon: 'cal' | 'mail' | 'sheet' | 'crm' }[],
  },
  // EU: revisar
  steps: {
    kicker: { es: 'Cómo lo montamos', en: 'How we set it up', eu: 'Nola muntatzen dugun' } as Bi,
    h2: {
      es: 'Cuatro pasos, contigo en todos',
      en: 'Four steps, with you in every one',
      eu: 'Lau urrats, eta zu guztietan',
    } as Bi,
    items: [
      {
        title: {
          es: 'Nos cuentas qué te quita tiempo',
          en: 'You tell us what eats up your time',
          eu: 'Zerk kentzen dizun denbora kontatzen diguzu',
        },
        desc: {
          es: 'Una conversación para entender tu día: qué se repite, qué se te escapa y qué preferirías no hacer tú.',
          en: 'A conversation to understand your day: what repeats, what slips through and what you’d rather not do yourself.',
          eu: 'Elkarrizketa bat zure eguna ulertzeko: zer errepikatzen den, zerk ihes egiten dizun eta zer nahiago zenukeen zuk ez egin.',
        },
      },
      {
        title: { es: 'Diseñamos las reglas', en: 'We design the rules', eu: 'Arauak diseinatzen ditugu' },
        desc: {
          es: 'Escribimos qué sabe el agente, cómo habla, qué puede hacer solo y cuándo tiene que avisarte.',
          en: 'We write down what the agent knows, how it speaks, what it can do on its own and when it has to let you know.',
          eu: 'Idatziz jasotzen dugu agenteak zer dakien, nola hitz egiten duen, zer egin dezakeen bere kabuz eta noiz abisatu behar dizun.',
        },
      },
      {
        title: { es: 'Lo probamos contigo', en: 'We test it with you', eu: 'Zurekin probatzen dugu' },
        desc: {
          es: 'Antes de que hable con un cliente lo pones a prueba tú, con casos reales, y corregimos lo que no encaje.',
          en: 'Before it talks to a customer, you put it to the test yourself with real cases, and we fix whatever doesn’t fit.',
          eu: 'Bezero batekin hitz egin aurretik, zuk zeuk jartzen duzu proban, benetako kasuekin, eta egokitzen ez dena zuzentzen dugu.',
        },
      },
      {
        title: {
          es: 'Lo activamos y lo ajustamos',
          en: 'We switch it on and fine-tune it',
          eu: 'Aktibatu eta doitu egiten dugu',
        },
        desc: {
          es: 'Empieza con pocas tareas. Revisamos contigo sus conversaciones y lo afinamos con el uso.',
          en: 'It starts with a few tasks. We review its conversations with you and refine it as it is used.',
          eu: 'Zeregin gutxirekin hasten da. Haren elkarrizketak zurekin berrikusten ditugu, eta erabiliaren erabiliaz fintzen dugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  data: {
    kicker: { es: 'Tus datos', en: 'Your data', eu: 'Zure datuak' } as Bi,
    h2: {
      es: 'Sabes qué ve y qué hace',
      en: 'You know what it sees and what it does',
      eu: 'Badakizu zer ikusten duen eta zer egiten duen',
    } as Bi,
    items: [
      {
        title: { es: 'Dónde se guardan', en: 'Where it is stored', eu: 'Non gordetzen diren' },
        desc: {
          es: 'Cuidamos qué datos usa el agente y dónde se guardan. Solo los necesarios para su tarea.',
          en: 'We take care over which data the agent uses and where it is stored. Only what it needs for its task.',
          eu: 'Agenteak zer datu erabiltzen dituen eta non gordetzen diren zaintzen dugu. Bere zereginerako beharrezkoak bakarrik.',
        },
      },
      {
        title: { es: 'Quién los ve', en: 'Who sees it', eu: 'Nork ikusten dituen' },
        desc: {
          es: 'Tú y las personas de tu equipo que tú decidas. No usamos los datos de tus clientes para nada más.',
          en: 'You and the people on your team you choose. We don’t use your customers’ data for anything else.',
          eu: 'Zuk eta zuk erabakitzen dituzun zure taldeko pertsonek. Ez ditugu zure bezeroen datuak beste ezertarako erabiltzen.',
        },
      },
      {
        title: {
          es: 'Siempre puedes revisarlo',
          en: 'You can always review it',
          eu: 'Beti berrikus dezakezu',
        },
        desc: {
          es: 'Cada conversación y cada acción quedan registradas. Puedes leerlas, corregir al agente o pararlo cuando quieras.',
          en: 'Every conversation and every action is logged. You can read them, correct the agent or switch it off whenever you like.',
          eu: 'Elkarrizketa eta ekintza bakoitza erregistratuta geratzen da. Irakur ditzakezu, agentea zuzen dezakezu edo nahi duzunean geldi dezakezu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  try: {
    kicker: { es: 'Pruébalo de verdad', en: 'Try it for real', eu: 'Probatu benetan' } as Bi,
    h2: { es: 'Escribe a nuestro agente', en: 'Message our agent', eu: 'Idatzi gure agenteari' } as Bi,
    text: {
      es: 'Todo lo de arriba son ejemplos. Esto no: en nuestro WhatsApp te contesta primero nuestro propio agente. Pregúntale lo que quieras sobre el estudio; cuando hace falta, pasa la conversación a una persona.',
      en: 'Everything above is an example. This isn’t: on our WhatsApp, our own agent answers you first. Ask it anything you like about the studio; when needed, it hands the conversation over to a person.',
      eu: 'Goiko guztia adibideak dira. Hau ez: gure WhatsAppean gure agenteak berak erantzuten dizu lehenik. Galdetu nahi duzuna estudioari buruz; behar denean, elkarrizketa pertsona bati pasatzen dio.',
    } as Bi,
    real: { es: 'Demo real', en: 'Real demo', eu: 'Benetako demoa' } as Bi,
  },
};

/**
 * Página «Diseño de páginas web». La web de ejemplo («Salón Alba», ficticio)
 * tiene sus textos en los tres idiomas con independencia del idioma de la
 * página: el selector de idiomas de la demo los recorre.
 */
export const SVC_WEB = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Del plano', en: 'From the blueprint', eu: 'Planotik' },
      { es: 'a la web terminada', en: 'to the finished website', eu: 'amaitutako webera' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos y programamos tu web desde cero, sin plantillas. Primero el plano, después el diseño y al final una web ligera, que se ve bien en cualquier pantalla.',
      en: 'We design and code your website from scratch, with no templates. First the blueprint, then the design, and finally a lightweight website that looks good on any screen.',
      eu: 'Zure weba zerotik diseinatzen eta programatzen dugu, txantiloirik gabe. Lehenik planoa, gero diseinua, eta azkenik web arin bat, edozein pantailatan ondo ikusten dena.',
    } as Bi,
    cta: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Hasi proiektu bat' } as Bi,
    hint: {
      es: 'Baja y mira cómo el boceto se convierte en web',
      en: 'Scroll down and watch the sketch become a website',
      eu: 'Jaitsi eta ikusi bozetoa nola bihurtzen den web',
    } as Bi,
    sketch: { es: 'Boceto', en: 'Sketch', eu: 'Bozetoa' } as Bi,
    done: { es: 'Web terminada', en: 'Finished website', eu: 'Web amaitua' } as Bi,
    demoLabel: {
      es: 'Demostración: del boceto a la web de un negocio de ejemplo',
      en: 'Demo: from sketch to website for a sample business',
      eu: 'Erakustaldia: bozetotik adibideko negozio baten webera',
    } as Bi,
  },
  /** Web de ejemplo. Aquí `es`, `eu` y `en` son las tres versiones de la demo. */
  site: {
    name: 'Salón Alba',
    nav: [
      { es: 'Servicios', eu: 'Zerbitzuak', en: 'Services' },
      { es: 'Equipo', eu: 'Taldea', en: 'Team' },
      { es: 'Reservar', eu: 'Erreserbatu', en: 'Book' },
    ],
    tag: { es: 'Peluquería en Valencia', eu: 'Ile-apaindegia Valentzian', en: 'Hair salon in Valencia' },
    title: { es: 'Tu pelo, en buenas manos', eu: 'Zure ilea, esku onetan', en: 'Your hair, in good hands' },
    cta: { es: 'Pedir cita', eu: 'Hitzordua eskatu', en: 'Book a visit' },
    cards: [
      { es: 'Corte', eu: 'Mozketa', en: 'Cut' },
      { es: 'Color', eu: 'Kolorea', en: 'Colour' },
      { es: 'Peinados', eu: 'Orrazkerak', en: 'Styling' },
    ],
    foot: {
      es: 'Abierto de martes a sábado',
      eu: 'Asteartetik larunbatera irekita',
      en: 'Open Tuesday to Saturday',
    },
  },
  // EU: revisar
  layers: {
    kicker: { es: 'Cada capa', en: 'Each layer', eu: 'Geruza bakoitza' } as Bi,
    h2: {
      es: 'Una web son cinco trabajos, uno encima de otro',
      en: 'A website is five jobs, one on top of another',
      eu: 'Web bat bost lan dira, bata bestearen gainean',
    } as Bi,
    intro: {
      es: 'Lo que ves es solo la capa de arriba. Debajo hay decisiones que hacen que la web se entienda, pese poco y Google la lea bien.',
      en: 'What you see is only the top layer. Underneath are decisions that make the website easy to understand, light and easy for Google to read.',
      eu: 'Ikusten duzuna goiko geruza baino ez da. Azpian erabakiak daude, weba erraz ulertzea, arina izatea eta Googlek ondo irakurtzea eragiten dutenak.',
    } as Bi,
    items: [
      {
        title: { es: 'Estructura', en: 'Structure', eu: 'Egitura' },
        desc: {
          es: 'Qué páginas hay y en qué orden se cuenta cada cosa. Lo decidimos antes de dibujar nada, para que quien llega encuentre lo que busca sin pensar.',
          en: 'Which pages there are and in what order each thing is told. We decide this before drawing anything, so whoever arrives finds what they are looking for without having to think.',
          eu: 'Zer orri dauden eta gauza bakoitza zer ordenatan kontatzen den. Ezer marraztu aurretik erabakitzen dugu, iristen denak bilatzen duena pentsatu beharrik gabe aurki dezan.',
        },
      },
      {
        title: { es: 'Textos', en: 'Text', eu: 'Testuak' },
        desc: {
          es: 'Titulares claros y frases cortas, escritos para tus clientes. Si no tienes textos, los escribimos contigo.',
          en: 'Clear headlines and short sentences, written for your customers. If you have no text, we write it with you.',
          eu: 'Izenburu argiak eta esaldi laburrak, zure bezeroentzat idatziak. Testurik ez baduzu, zurekin batera idazten ditugu.',
        },
      },
      {
        title: { es: 'Imágenes', en: 'Images', eu: 'Irudiak' },
        desc: {
          es: 'Fotos y gráficos que enseñan tu trabajo, recortados y comprimidos para cada pantalla.',
          en: 'Photos and graphics that show your work, cropped and compressed for each screen.',
          eu: 'Zure lana erakusten duten argazkiak eta grafikoak, pantaila bakoitzerako moztuak eta konprimituak.',
        },
      },
      {
        title: { es: 'Velocidad', en: 'Speed', eu: 'Abiadura' },
        desc: {
          es: 'Código propio y ligero, sin plantillas ni complementos que sobran. La página pesa poco y se abre bien también con mala cobertura.',
          en: 'Our own lightweight code, with no templates or unnecessary plugins. The page is light and opens well even with poor signal.',
          eu: 'Kode propioa eta arina, txantiloirik eta soberako gehigarririk gabe. Orriak pisu gutxi du eta ondo irekitzen da estaldura txarra dagoenean ere.',
        },
      },
      {
        title: { es: 'SEO', en: 'SEO', eu: 'SEO' },
        desc: {
          es: 'Títulos, descripciones, encabezados y datos estructurados en su sitio desde el primer día, para que Google entienda de qué va cada página.',
          en: 'Titles, descriptions, headings and structured data in place from day one, so Google understands what each page is about.',
          eu: 'Izenburuak, deskribapenak, goiburuak eta datu egituratuak bere lekuan lehen egunetik, Googlek orri bakoitza zeri buruzkoa den uler dezan.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  responsive: {
    kicker: { es: 'Responsive en directo', en: 'Responsive, live', eu: 'Responsive zuzenean' } as Bi,
    h2: {
      es: 'La misma web en cada pantalla',
      en: 'The same website on every screen',
      eu: 'Web bera pantaila guztietan',
    } as Bi,
    intro: {
      es: 'No son tres webs: es una sola que se recoloca. Cambia de dispositivo y mira cómo se mueven los bloques.',
      en: 'It isn’t three websites: it’s one that rearranges itself. Switch device and watch the blocks move.',
      eu: 'Ez dira hiru web: bakarra da, eta berrantolatu egiten da. Aldatu gailua eta ikusi nola mugitzen diren blokeak.',
    } as Bi,
    group: { es: 'Dispositivo', en: 'Device', eu: 'Gailua' } as Bi,
    devices: [
      { es: 'Ordenador', en: 'Desktop', eu: 'Ordenagailua' },
      { es: 'Tablet', en: 'Tablet', eu: 'Tableta' },
      { es: 'Móvil', en: 'Mobile', eu: 'Mugikorra' },
    ] as [Bi, Bi, Bi],
  },
  // EU: revisar
  langs: {
    kicker: { es: 'Varios idiomas', en: 'Several languages', eu: 'Hainbat hizkuntza' } as Bi,
    h2: {
      es: 'En castellano, euskera, inglés o los que necesites',
      en: 'In Spanish, Basque, English or whichever you need',
      eu: 'Gaztelaniaz, euskaraz, ingelesez edo behar dituzun hizkuntzetan',
    } as Bi,
    intro: {
      es: 'Cada idioma tiene su propia dirección y sus propios textos, para que Google enseñe a cada persona la versión que le corresponde. Cambia el idioma de la web de ejemplo.',
      en: 'Each language has its own address and its own text, so Google shows each person the version meant for them. Change the language of the sample website.',
      eu: 'Hizkuntza bakoitzak bere helbidea eta bere testuak ditu, Googlek pertsona bakoitzari dagokion bertsioa erakuts diezaion. Aldatu adibideko webaren hizkuntza.',
    } as Bi,
    group: {
      es: 'Idioma de la web de ejemplo',
      en: 'Language of the sample website',
      eu: 'Adibideko webaren hizkuntza',
    } as Bi,
    note: {
      es: 'Cada idioma se revisa antes de publicarse.',
      en: 'Each language is reviewed before it is published.',
      eu: 'Hizkuntza bakoitza argitaratu aurretik berrikusten da.',
    } as Bi,
  },
  // EU: revisar
  process: {
    kicker: { es: 'Proceso', en: 'Process', eu: 'Prozesua' } as Bi,
    h2: { es: 'Cómo trabajamos', en: 'How we work', eu: 'Nola lan egiten dugun' } as Bi,
    items: [
      {
        title: { es: 'Escuchamos', en: 'We listen', eu: 'Entzun egiten dugu' },
        desc: {
          es: 'Nos cuentas qué haces, a quién vendes y para qué quieres la web.',
          en: 'You tell us what you do, who you sell to and what you want the website for.',
          eu: 'Zer egiten duzun, nori saltzen diozun eta weba zertarako nahi duzun kontatzen diguzu.',
        },
      },
      {
        title: { es: 'El plano', en: 'The blueprint', eu: 'Planoa' },
        desc: {
          es: 'Te enseñamos la estructura y los textos principales antes de diseñar.',
          en: 'We show you the structure and the main text before designing.',
          eu: 'Egitura eta testu nagusiak erakusten dizkizugu diseinatu aurretik.',
        },
      },
      {
        title: { es: 'El diseño', en: 'The design', eu: 'Diseinua' },
        desc: {
          es: 'Diseñamos las páginas con tu marca y lo ajustamos contigo.',
          en: 'We design the pages with your brand and adjust it with you.',
          eu: 'Orriak zure markarekin diseinatzen ditugu, eta zurekin doitzen dugu.',
        },
      },
      {
        title: {
          es: 'Programación y lanzamiento',
          en: 'Coding and launch',
          eu: 'Programazioa eta abiaraztea',
        },
        desc: {
          es: 'La programamos, la probamos en móviles y ordenadores y la publicamos.',
          en: 'We code it, test it on phones and computers, and publish it.',
          eu: 'Programatu, mugikorretan eta ordenagailuetan probatu eta argitaratu egiten dugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  need: {
    h2: { es: 'Qué necesitamos de ti', en: 'What we need from you', eu: 'Zer behar dugun zuregandik' } as Bi,
    items: [
      {
        es: 'Un rato para contarnos tu negocio',
        en: 'A little time to tell us about your business',
        eu: 'Tarte bat zure negozioa guri kontatzeko',
      },
      {
        es: 'Tu logo y tus colores, si los tienes',
        en: 'Your logo and colours, if you have them',
        eu: 'Zure logoa eta zure koloreak, badituzu',
      },
      {
        es: 'Fotos de tu trabajo, las que tengas',
        en: 'Photos of your work, whichever you have',
        eu: 'Zure lanaren argazkiak, dituzunak',
      },
      {
        es: 'Una persona que decida y nos responda',
        en: 'One person who decides and replies to us',
        eu: 'Erabaki eta erantzungo digun pertsona bat',
      },
    ] as Bi[],
    note: {
      es: 'Si te falta algo de esto, también es parte del trabajo: lo resolvemos por el camino.',
      en: 'If any of this is missing, that’s part of the job too: we sort it out along the way.',
      eu: 'Hauetakoren bat falta bazaizu, hori ere lanaren parte da: bidean konpontzen dugu.',
    } as Bi,
  },
};

/** Contenido de las páginas de detalle de cada servicio (/servicios/[slug]). */
/**
 * Página «Branding e identidad». La marca de ejemplo («Panadería Olmo») es
 * ficticia y va rotulada como «Ejemplo»; su nombre no se traduce.
 */
export const SVC_BRAND = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Tu marca,', en: 'Your brand,', eu: 'Zure marka,' },
      { es: 'pieza a pieza', en: 'piece by piece', eu: 'piezaz pieza' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos tu logo, tus colores, tu tipografía y tu tono de voz, y te lo entregamos listo para usar en la web, en el local y en el papel.',
      en: 'We design your logo, your colours, your typography and your tone of voice, and hand it over ready to use on your website, in your premises and on paper.',
      eu: 'Zure logoa, zure koloreak, zure tipografia eta zure ahots-tonua diseinatzen ditugu, eta webean, lokalean eta paperean erabiltzeko prest ematen dizkizugu.',
    } as Bi,
    hint: {
      es: 'Baja y mira cómo se arma la marca de una panadería de ejemplo',
      en: 'Scroll down and watch the brand of a sample bakery come together',
      eu: 'Jaitsi eta ikusi nola osatzen den adibidezko okindegi baten marka',
    } as Bi,
    demoLabel: {
      es: 'Demostración: la marca de una panadería de ejemplo se arma por pasos',
      en: 'Demo: the brand of a sample bakery comes together step by step',
      eu: 'Erakustaldia: adibidezko okindegi baten marka urratsez urrats osatzen da',
    } as Bi,
    stages: [
      { es: 'Forma', en: 'Shape', eu: 'Forma' },
      { es: 'Tipografía', en: 'Typography', eu: 'Tipografia' },
      { es: 'Color', en: 'Colour', eu: 'Kolorea' },
    ] as [Bi, Bi, Bi],
  },
  // EU: revisar
  palette: {
    label: { es: 'Prueba otra paleta', en: 'Try another palette', eu: 'Probatu beste paleta bat' } as Bi,
    group: {
      es: 'Paleta de la marca de ejemplo',
      en: 'Palette of the sample brand',
      eu: 'Adibidezko markaren paleta',
    } as Bi,
    names: [
      { es: 'Horno', en: 'Oven', eu: 'Labea' },
      { es: 'Trigo', en: 'Wheat', eu: 'Garia' },
      { es: 'Olmo', en: 'Elm', eu: 'Zumarra' },
      { es: 'Noche', en: 'Night', eu: 'Gaua' },
      { es: 'Fresa', en: 'Berry', eu: 'Marrubia' },
    ] as Bi[],
  },
  // EU: revisar
  everywhere: {
    kicker: { es: 'Tu marca en todas partes', en: 'Your brand everywhere', eu: 'Zure marka leku guztietan' } as Bi,
    h2: {
      es: 'El mismo logo, del toldo a la factura',
      en: 'The same logo, from the awning to the invoice',
      eu: 'Logo bera, olanatik fakturara',
    } as Bi,
    intro: {
      es: 'Una marca funciona cuando se reconoce igual en un cartel de tres metros y en un sello de dos centímetros. La diseñamos pensando en dónde va a vivir.',
      en: 'A brand works when it is recognised just the same on a three-metre sign and on a two-centimetre stamp. We design it with the places it will live in mind.',
      eu: 'Marka batek funtzionatzen du hiru metroko kartel batean eta bi zentimetroko zigilu batean berdin ezagutzen denean. Non biziko den pentsatuz diseinatzen dugu.',
    } as Bi,
    group: {
      es: 'Aplicaciones de la marca de ejemplo',
      en: 'Uses of the sample brand',
      eu: 'Adibidezko markaren aplikazioak',
    } as Bi,
    items: [
      { es: 'Tarjeta', en: 'Business card', eu: 'Txartela' },
      { es: 'Toldo', en: 'Awning', eu: 'Olana' },
      { es: 'Perfil de Instagram', en: 'Instagram profile', eu: 'Instagrameko profila' },
      { es: 'Factura', en: 'Invoice', eu: 'Faktura' },
      { es: 'Furgoneta', en: 'Van', eu: 'Furgoneta' },
    ] as Bi[],
    tagline: { es: 'Pan de cada día', en: 'Daily bread', eu: 'Eguneroko ogia' } as Bi,
    invoice: { es: 'Factura', en: 'Invoice', eu: 'Faktura' } as Bi,
    follow: { es: 'Seguir', en: 'Follow', eu: 'Jarraitu' } as Bi,
    pause: { es: 'Pausar', en: 'Pause', eu: 'Pausatu' } as Bi,
    play: { es: 'Reanudar', en: 'Resume', eu: 'Jarraitu' } as Bi,
    prev: { es: 'Anterior', en: 'Previous', eu: 'Aurrekoa' } as Bi,
    next: { es: 'Siguiente', en: 'Next', eu: 'Hurrengoa' } as Bi,
  },
  // EU: revisar
  tone: {
    kicker: { es: 'El tono de voz', en: 'Tone of voice', eu: 'Ahots-tonua' } as Bi,
    h2: {
      es: 'El mismo aviso, dicho de dos maneras',
      en: 'The same notice, said in two ways',
      eu: 'Ohar bera, bi modutan esanda',
    } as Bi,
    intro: {
      es: 'La marca también es cómo escribes. Definimos contigo un tono y te dejamos ejemplos para que cualquiera de tu equipo escriba igual.',
      en: 'Your brand is also how you write. We define a tone with you and leave you examples so anyone on your team writes the same way.',
      eu: 'Marka idazteko modua ere bada. Zurekin tonu bat zehazten dugu, eta adibideak uzten dizkizugu, zure taldeko edonork berdin idatz dezan.',
    } as Bi,
    group: { es: 'Tono del mensaje', en: 'Tone of the message', eu: 'Mezuaren tonua' } as Bi,
    context: { es: 'Cartel de vacaciones', en: 'Holiday notice', eu: 'Oporretako kartela' } as Bi,
    options: [
      {
        name: { es: 'Cercano', en: 'Friendly', eu: 'Hurbila' },
        text: {
          es: '¡Nos vamos de vacaciones! Volvemos el 2 de septiembre con el horno encendido. Guárdanos un hueco.',
          en: 'We’re off on holiday! Back on 2 September with the oven on. Save us a spot.',
          eu: 'Oporretan goaz! Irailaren 2an itzuliko gara, labea piztuta. Gorde iezaguzu tarte bat.',
        },
      },
      {
        name: { es: 'Sobrio', en: 'Formal', eu: 'Soila' },
        text: {
          es: 'Cerramos por vacaciones del 12 de agosto al 1 de septiembre. Volveremos a atenderle el día 2.',
          en: 'We will be closed for holidays from 12 August to 1 September. We reopen on 2 September.',
          eu: 'Oporrengatik itxita egongo gara abuztuaren 12tik irailaren 1era. Irailaren 2an irekiko dugu berriro.',
        },
      },
    ] as { name: Bi; text: Bi }[],
  },
  // EU: revisar
  kit: {
    kicker: { es: 'El kit que te llevas', en: 'The kit you take away', eu: 'Eramango duzun kita' } as Bi,
    h2: {
      es: 'Todo lo que necesitas para usarla bien',
      en: 'Everything you need to use it well',
      eu: 'Ondo erabiltzeko behar duzun guztia',
    } as Bi,
    intro: {
      es: 'No te entregamos solo un dibujo. Te llevas los archivos y las reglas para que la marca se use igual la uses tú, la imprenta o quien te lleve las redes.',
      en: 'We don’t just hand over a drawing. You get the files and the rules so the brand is used the same way by you, by the printer or by whoever runs your social media.',
      eu: 'Ez dizugu marrazki bat bakarrik ematen. Fitxategiak eta arauak eramaten dituzu, marka berdin erabil dadin zuk, inprentak edo zure sareak daramatzanak erabili.',
    } as Bi,
    items: [
      {
        title: { es: 'Logo y variantes', en: 'Logo and variants', eu: 'Logoa eta aldaerak' },
        desc: {
          es: 'En positivo, en negativo y a una tinta, en los formatos que piden la imprenta y la web.',
          en: 'Positive, negative and single-colour, in the formats printers and websites ask for.',
          eu: 'Positiboan, negatiboan eta tinta bakarrean, inprentak eta webak eskatzen dituzten formatuetan.',
        },
      },
      {
        title: { es: 'Paleta', en: 'Palette', eu: 'Paleta' },
        desc: {
          es: 'Los colores con sus códigos para pantalla y para imprenta, y cuáles combinan entre sí.',
          en: 'The colours with their codes for screen and for print, and which ones go together.',
          eu: 'Koloreak, pantailarako eta inprentarako kodeekin, eta zein konbinatzen diren elkarrekin.',
        },
      },
      {
        title: { es: 'Tipografías', en: 'Typefaces', eu: 'Tipografiak' },
        desc: {
          es: 'Una para titulares y otra para texto, con las licencias claras.',
          en: 'One for headlines and one for body text, with the licences made clear.',
          eu: 'Bat titularretarako eta beste bat testurako, lizentziak argi dituztela.',
        },
      },
      {
        title: { es: 'Mini guía', en: 'Mini guide', eu: 'Gida laburra' },
        desc: {
          es: 'Unas pocas páginas con lo que sí y lo que no: tamaños mínimos, márgenes y ejemplos.',
          en: 'A few pages with the dos and don’ts: minimum sizes, margins and examples.',
          eu: 'Orrialde gutxi batzuk, zer bai eta zer ez azalduz: gutxieneko tamainak, marjinak eta adibideak.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    variants: [
      { es: 'Positivo', en: 'Positive', eu: 'Positiboa' },
      { es: 'Negativo', en: 'Negative', eu: 'Negatiboa' },
      { es: 'Una tinta', en: 'One colour', eu: 'Tinta bakarra' },
    ] as [Bi, Bi, Bi],
    headline: { es: 'Titulares', en: 'Headlines', eu: 'Titularrak' } as Bi,
    body: { es: 'Texto', en: 'Body text', eu: 'Testua' } as Bi,
    yes: { es: 'Sí', en: 'Do', eu: 'Bai' } as Bi,
    no: { es: 'No', en: 'Don’t', eu: 'Ez' } as Bi,
  },
  // EU: revisar
  when: {
    kicker: { es: 'Cuándo hace falta', en: 'When you need it', eu: 'Noiz behar den' } as Bi,
    h2: {
      es: 'Tres momentos en los que una marca se queda corta',
      en: 'Three moments when a brand falls short',
      eu: 'Marka bat motz geratzen den hiru une',
    } as Bi,
    items: [
      {
        title: { es: 'Empiezas de cero', en: 'You are starting out', eu: 'Hutsetik hasten zara' },
        desc: {
          es: 'Abres un negocio y necesitas nombre visible, rótulo, tarjetas y web. Hacerlo todo con una misma idea desde el primer día te evita rehacerlo después.',
          en: 'You are opening a business and need a visible name, a sign, cards and a website. Doing it all around one idea from day one saves you redoing it later.',
          eu: 'Negozio bat irekitzen duzu, eta izen ikusgarria, errotulua, txartelak eta webgunea behar dituzu. Lehen egunetik dena ideia beraren inguruan egiteak geroago berregitea saihesten dizu.',
        },
      },
      {
        title: { es: 'Has crecido a trozos', en: 'You grew in bits and pieces', eu: 'Zatika hazi zara' },
        desc: {
          es: 'El logo lo hizo un conocido, la web otra persona y el cartel la imprenta. Cada pieza va por su lado y el conjunto no parece el mismo negocio.',
          en: 'A friend made the logo, someone else the website and the printer the sign. Each piece goes its own way and together they don’t look like the same business.',
          eu: 'Logoa ezagun batek egin zuen, webgunea beste norbaitek eta kartela inprentak. Pieza bakoitza bere aldetik doa, eta multzoak ez du negozio bera ematen.',
        },
      },
      {
        title: { es: 'Has cambiado', en: 'You have changed', eu: 'Aldatu egin zara' },
        desc: {
          es: 'Ofreces otra cosa, hay relevo en el negocio o te diriges a otro público, y la imagen de siempre cuenta una historia que ya no es la tuya.',
          en: 'You offer something different, the business has changed hands or you speak to a new audience, and the old image tells a story that is no longer yours.',
          eu: 'Beste zerbait eskaintzen duzu, negozioan erreleboa egon da edo beste publiko bati zuzentzen zatzaizkio, eta betiko irudiak jada zurea ez den istorio bat kontatzen du.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  process: {
    kicker: { es: 'Proceso', en: 'Process', eu: 'Prozesua' } as Bi,
    h2: {
      es: 'De la primera charla a los archivos finales',
      en: 'From the first chat to the final files',
      eu: 'Lehen solasalditik azken fitxategietara',
    } as Bi,
    items: [
      {
        title: { es: 'Escuchar', en: 'Listen', eu: 'Entzun' },
        desc: {
          es: 'Nos cuentas qué haces, a quién te diriges y qué marcas te gustan y cuáles no.',
          en: 'You tell us what you do, who you are talking to and which brands you like and which you don’t.',
          eu: 'Zer egiten duzun, nori zuzentzen zatzaizkion eta zein marka gustatzen zaizkizun eta zein ez kontatzen diguzu.',
        },
      },
      {
        title: { es: 'Varias propuestas', en: 'Several proposals', eu: 'Hainbat proposamen' },
        desc: {
          es: 'Te enseñamos varias propuestas distintas, aplicadas a casos de tu negocio y no solo el logo suelto.',
          en: 'We show you several different proposals, applied to situations from your business and not just the logo on its own.',
          eu: 'Hainbat proposamen desberdin erakusten dizkizugu, zure negozioko kasuetan aplikatuta eta ez logoa soilik.',
        },
      },
      {
        title: { es: 'Afinar', en: 'Refine', eu: 'Findu' },
        desc: {
          es: 'Eliges una y la trabajamos contigo hasta que encaja: formas, color, letra y tono.',
          en: 'You choose one and we work on it with you until it fits: shapes, colour, type and tone.',
          eu: 'Bat aukeratzen duzu, eta zurekin lantzen dugu egokitu arte: formak, kolorea, letra eta tonua.',
        },
      },
      {
        title: { es: 'Entregar', en: 'Deliver', eu: 'Entregatu' },
        desc: {
          es: 'Recibes el kit completo y te explicamos cómo usarlo.',
          en: 'You receive the complete kit and we explain how to use it.',
          eu: 'Kit osoa jasotzen duzu, eta nola erabili azaltzen dizugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
};

/**
 * Página «Tiendas online». La tienda («Alfar Montiel»), la clienta y el pedido
 * de las demos son ficticios y van rotulados como «Ejemplo». El precio que se
 * ve es el del producto de la demo, no el de nuestro trabajo.
 */
export const SVC_SHOP = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Sigue un pedido', en: 'Follow an order', eu: 'Jarraitu eskaera bati' },
      { es: 'de principio a\u00a0fin', en: 'from start to\u00a0finish', eu: 'hasieratik amaierara' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos y programamos tu tienda online a medida: catálogo, cesta, pagos, envíos y un panel para que la lleves tú. Aquí abajo puedes ver qué pasa desde que alguien pulsa «Añadir» hasta que el paquete sale.',
      en: 'We design and build your online shop to fit your business: catalogue, basket, payments, shipping and a panel so you can run it yourself. Below you can see what happens from the moment someone presses “Add” until the parcel leaves.',
      eu: 'Zure online denda neurrira diseinatu eta programatzen dugu: katalogoa, saskia, ordainketak, bidalketak eta zuk zeuk kudeatzeko panela. Behean ikus dezakezu zer gertatzen den norbaitek «Gehitu» sakatzen duenetik paketea atera arte.',
    } as Bi,
    cta: { es: 'Cuéntanos qué vendes', en: 'Tell us what you sell', eu: 'Kontaiguzu zer saltzen duzun' } as Bi,
    hint: {
      es: 'Añade la taza a la cesta y baja para seguir el pedido',
      en: 'Add the mug to the basket and scroll to follow the order',
      eu: 'Gehitu katilua saskira eta jaitsi eskaerari jarraitzeko',
    } as Bi,
    demoLabel: {
      es: 'Demostración: ficha de producto de una tienda de ejemplo',
      en: 'Demo: product page of a sample shop',
      eu: 'Erakustaldia: adibideko denda baten produktu-fitxa',
    } as Bi,
  },
  // EU: revisar
  product: {
    shop: 'Alfar Montiel',
    shopTag: { es: 'Cerámica hecha a mano', en: 'Handmade ceramics', eu: 'Eskuz egindako zeramika' } as Bi,
    name: { es: 'Taza de gres Brisa', en: 'Brisa stoneware mug', eu: 'Brisa gres-katilua' } as Bi,
    desc: {
      es: 'Torneada a mano · 30 cl · apta para lavavajillas',
      en: 'Hand-thrown · 30 cl · dishwasher safe',
      eu: 'Eskuz tornuan egina · 30 cl · ontzi-garbigailurako egokia',
    } as Bi,
    /** Precio y existencias del producto de la demo. */
    price: 18,
    stock: 12,
    add: { es: 'Añadir a la cesta', en: 'Add to basket', eu: 'Gehitu saskira' } as Bi,
    added: { es: 'Añadida', en: 'Added', eu: 'Gehituta' } as Bi,
    basket: { es: 'Cesta', en: 'Basket', eu: 'Saskia' } as Bi,
    /** Aviso para lectores de pantalla: `{n}` es el número de unidades. */
    inBasket: {
      es: '{n} en la cesta',
      en: '{n} in the basket',
      eu: '{n} saskian',
    } as Bi,
    inStock: { es: 'En stock', en: 'In stock', eu: 'Stockean' } as Bi,
    /** Quedan pocas: `{n}` unidades. */
    low: { es: 'Quedan {n}', en: 'Only {n} left', eu: '{n} geratzen dira' } as Bi,
    out: { es: 'Agotada', en: 'Sold out', eu: 'Agortuta' } as Bi,
  },
  // EU: revisar
  journey: {
    kicker: { es: 'El recorrido del pedido', en: 'The order’s journey', eu: 'Eskaeraren ibilbidea' } as Bi,
    h2: {
      es: 'Cinco paradas entre el clic y el paquete',
      en: 'Five stops between the click and the parcel',
      eu: 'Bost geldialdi kliketik paketera',
    } as Bi,
    intro: {
      es: 'Un pedido de ejemplo en una tienda ficticia. Cada parada es una pieza que diseñamos y conectamos con la siguiente, para que no tengas que copiar nada a mano.',
      en: 'A sample order in a fictional shop. Each stop is a piece we design and connect to the next one, so you never have to copy anything by hand.',
      eu: 'Adibideko eskaera bat, fikziozko denda batean. Geldialdi bakoitza guk diseinatu eta hurrengoarekin lotzen dugun pieza bat da, ezer eskuz kopiatu behar ez dezazun.',
    } as Bi,
    stops: [
      {
        title: { es: 'La cesta', en: 'The basket', eu: 'Saskia' },
        body: {
          es: 'El cliente ve qué lleva, cuánto cuesta el envío y cuándo llega, antes de dar ningún dato.',
          en: 'The customer sees what they are buying, what shipping costs and when it arrives, before giving any details.',
          eu: 'Bezeroak zer daraman, bidalketak zenbat balio duen eta noiz iritsiko den ikusten du, daturik eman aurretik.',
        },
      },
      {
        title: { es: 'El pago', en: 'The payment', eu: 'Ordainketa' },
        body: {
          es: 'Paga con el método que ya usa. El cobro lo hace una pasarela de pago: los datos de la tarjeta no pasan por tu tienda.',
          en: 'They pay with the method they already use. A payment gateway takes the payment: card details never go through your shop.',
          eu: 'Lehendik erabiltzen duen moduan ordaintzen du. Kobrantza ordainketa-pasabide batek egiten du: txartelaren datuak ez dira zure dendatik pasatzen.',
        },
      },
      {
        title: { es: 'El email de confirmación', en: 'The confirmation email', eu: 'Baieztapen-emaila' },
        body: {
          es: 'Al momento le llega un email con tu marca, el resumen del pedido y la factura.',
          en: 'Straight away they get an email with your branding, the order summary and the invoice.',
          eu: 'Berehala email bat jasotzen du zure markarekin, eskaeraren laburpenarekin eta fakturarekin.',
        },
      },
      {
        title: { es: 'Tu panel', en: 'Your panel', eu: 'Zure panela' },
        body: {
          es: 'A ti te aparece «Nuevo pedido» en el panel y el stock baja solo. Si quieres, también te avisa por email.',
          en: '“New order” shows up in your panel and stock goes down on its own. It can also email you if you want.',
          eu: 'Zuri «Eskaera berria» agertzen zaizu panelean eta stocka bere kabuz jaisten da. Nahi baduzu, emailez ere abisatzen dizu.',
        },
      },
      {
        title: { es: 'La etiqueta de envío', en: 'The shipping label', eu: 'Bidalketa-etiketa' },
        body: {
          es: 'La etiqueta sale con los datos del pedido, lista para imprimir y pegar. El cliente recibe el enlace de seguimiento.',
          en: 'The label comes out with the order details, ready to print and stick on. The customer gets the tracking link.',
          eu: 'Etiketa eskaeraren datuekin ateratzen da, inprimatzeko eta itsasteko prest. Bezeroak jarraipen-esteka jasotzen du.',
        },
      },
    ] as { title: Bi; body: Bi }[],
    ui: {
      customer: 'Elena Marín',
      city: 'Cáceres',
      order: { es: 'Pedido n.º 1042', en: 'Order no. 1042', eu: '1042 zk.ko eskaera' } as Bi,
      qty: { es: '1 unidad', en: '1 item', eu: 'Unitate 1' } as Bi,
      shipping: { es: 'Envío', en: 'Shipping', eu: 'Bidalketa' } as Bi,
      shippingWhen: { es: 'Llega en 2 o 3 días', en: 'Arrives in 2–3 days', eu: '2 edo 3 egunetan iritsiko da' } as Bi,
      total: { es: 'Total', en: 'Total', eu: 'Guztira' } as Bi,
      pay: { es: 'Pagar', en: 'Pay', eu: 'Ordaindu' } as Bi,
      card: { es: 'Tarjeta', en: 'Card', eu: 'Txartela' } as Bi,
      secure: { es: 'Pago seguro', en: 'Secure payment', eu: 'Ordainketa segurua' } as Bi,
      paid: { es: 'Pago aceptado', en: 'Payment accepted', eu: 'Ordainketa onartuta' } as Bi,
      mailSubject: {
        es: 'Gracias, Elena. Hemos recibido tu pedido',
        en: 'Thank you, Elena. We have received your order',
        eu: 'Eskerrik asko, Elena. Zure eskaera jaso dugu',
      } as Bi,
      mailBody: {
        es: 'Lo preparamos hoy. Te escribiremos cuando salga.',
        en: 'We will pack it today and write to you when it ships.',
        eu: 'Gaur prestatuko dugu. Ateratzen denean idatziko dizugu.',
      } as Bi,
      invoice: { es: 'Factura adjunta', en: 'Invoice attached', eu: 'Faktura erantsita' } as Bi,
      panel: { es: 'Pedidos', en: 'Orders', eu: 'Eskaerak' } as Bi,
      newOrder: { es: 'Nuevo pedido', en: 'New order', eu: 'Eskaera berria' } as Bi,
      stock: { es: 'Stock', en: 'Stock', eu: 'Stocka' } as Bi,
      label: { es: 'Etiqueta de envío', en: 'Shipping label', eu: 'Bidalketa-etiketa' } as Bi,
      to: { es: 'Para', en: 'To', eu: 'Norentzat' } as Bi,
      pickup: { es: 'Recogida: mañana', en: 'Pick-up: tomorrow', eu: 'Jasotzea: bihar' } as Bi,
    },
  },
  // EU: revisar
  admin: {
    kicker: { es: 'Tú mandas en tu tienda', en: 'You run your shop', eu: 'Zure dendan zuk agintzen duzu' } as Bi,
    h2: {
      es: 'Cambia un precio y míralo en la tienda',
      en: 'Change a price and see it in the shop',
      eu: 'Aldatu prezio bat eta ikusi dendan',
    } as Bi,
    intro: {
      es: 'El panel es tuyo: añades productos, cambias precios y stock, y ves los pedidos sin escribirnos. Pruébalo: toca el precio o las unidades y mira la ficha de al lado.',
      en: 'The panel is yours: you add products, change prices and stock, and see orders without writing to us. Try it: change the price or the units and watch the product page next to it.',
      eu: 'Panela zurea da: produktuak gehitzen dituzu, prezioak eta stocka aldatzen dituzu eta eskaerak ikusten dituzu, guri idatzi gabe. Probatu: aldatu prezioa edo unitateak eta begiratu ondoko fitxari.',
    } as Bi,
    panelTitle: { es: 'Panel de gestión', en: 'Admin panel', eu: 'Kudeaketa-panela' } as Bi,
    price: { es: 'Precio (€)', en: 'Price (€)', eu: 'Prezioa (€)' } as Bi,
    stock: { es: 'Unidades en stock', en: 'Units in stock', eu: 'Stockeko unitateak' } as Bi,
    less: { es: 'Bajar', en: 'Decrease', eu: 'Jaitsi' } as Bi,
    more: { es: 'Subir', en: 'Increase', eu: 'Igo' } as Bi,
    saved: { es: 'Guardado. Ya se ve en la tienda', en: 'Saved. It is live in the shop', eu: 'Gordeta. Dendan ikusten da jada' } as Bi,
    storeTitle: { es: 'Así lo ve tu cliente', en: 'What your customer sees', eu: 'Horrela ikusten du zure bezeroak' } as Bi,
  },
  // EU: revisar
  pay: {
    kicker: { es: 'Pagos y envíos', en: 'Payments and shipping', eu: 'Ordainketak eta bidalketak' } as Bi,
    h2: {
      es: 'Que cada uno pague como ya paga',
      en: 'Let everyone pay the way they already do',
      eu: 'Bakoitzak lehendik ordaintzen duen moduan ordain dezala',
    } as Bi,
    intro: {
      es: 'Adaptamos la tienda a las formas de pago y envío que necesites. El cobro pasa por una pasarela de pago y el coste del envío se calcula en la cesta.',
      en: 'We adapt the shop to the payment and shipping options you need. Payment goes through a payment gateway and the shipping cost is worked out in the basket.',
      eu: 'Denda behar dituzun ordainketa- eta bidalketa-moduetara egokitzen dugu. Kobrantza ordainketa-pasabide batetik igarotzen da, eta bidalketaren kostua saskian kalkulatzen da.',
    } as Bi,
    /** Rótulos del pago de la demo. */
    methods: [
      { es: 'Tarjeta', en: 'Card', eu: 'Txartela' },
      { es: 'Pago con el móvil', en: 'Pay by phone', eu: 'Mugikorrarekin ordaindu' },
    ] as Bi[],
    ship: [
      {
        title: { es: 'Tarifas por peso y zona', en: 'Rates by weight and zone', eu: 'Tarifak pisuaren eta eremuaren arabera' },
        desc: {
          es: 'El coste del envío se calcula en la cesta, sin sorpresas al final.',
          en: 'The shipping cost is worked out in the basket, with no surprises at the end.',
          eu: 'Bidalketaren kostua saskian kalkulatzen da, amaieran ezustekorik gabe.',
        },
      },
      {
        title: { es: 'Tu agencia de transporte', en: 'Your courier', eu: 'Zure garraio-agentzia' },
        desc: {
          es: 'Trabajamos con la que ya uses, o te ayudamos a elegir una.',
          en: 'We work with the one you already use, or help you choose one.',
          eu: 'Lehendik erabiltzen duzunarekin lan egiten dugu, edo bat aukeratzen laguntzen dizugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  hidden: {
    kicker: { es: 'Lo que no se ve', en: 'What you don’t see', eu: 'Ikusten ez dena' } as Bi,
    h2: {
      es: 'El trabajo que hay detrás del botón de comprar',
      en: 'The work behind the buy button',
      eu: 'Erosteko botoiaren atzean dagoen lana',
    } as Bi,
    intro: {
      es: 'Una tienda es bastante más que un escaparate. Esto también lo dejamos resuelto antes de abrir.',
      en: 'A shop is a lot more than a shop window. We sort all of this out too before opening.',
      eu: 'Denda bat erakusleiho bat baino askoz gehiago da. Hau ere konponduta uzten dugu ireki aurretik.',
    } as Bi,
    items: [
      {
        title: { es: 'Impuestos', en: 'Taxes', eu: 'Zergak' },
        desc: {
          es: 'El IVA de cada producto, bien calculado y desglosado en la factura.',
          en: 'VAT on each product, correctly calculated and itemised on the invoice.',
          eu: 'Produktu bakoitzaren BEZa, ondo kalkulatuta eta fakturan xehatuta.',
        },
      },
      {
        title: { es: 'Textos legales', en: 'Legal texts', eu: 'Lege-testuak' },
        desc: {
          es: 'Condiciones de venta, privacidad y cookies, en su sitio y enlazados donde toca.',
          en: 'Terms of sale, privacy and cookies, in place and linked where they should be.',
          eu: 'Salmenta-baldintzak, pribatutasuna eta cookieak, bere lekuan eta dagokion tokian estekatuta.',
        },
      },
      {
        title: { es: 'Devoluciones', en: 'Returns', eu: 'Itzulketak' },
        desc: {
          es: 'Un proceso claro para el cliente y un aviso para ti cuando alguien la pide.',
          en: 'A clear process for the customer and a notice for you when someone asks for one.',
          eu: 'Prozesu argia bezeroarentzat eta abisu bat zuretzat norbaitek eskatzen duenean.',
        },
      },
      {
        title: { es: 'Avisos de stock', en: 'Stock alerts', eu: 'Stock-abisuak' },
        desc: {
          es: 'Te avisa cuando un producto está a punto de agotarse y deja de venderlo si no queda.',
          en: 'It tells you when a product is about to run out and stops selling it when none are left.',
          eu: 'Produktu bat agortzear dagoenean abisatzen dizu, eta ez du saltzen bat ere geratzen ez bada.',
        },
      },
      {
        title: { es: 'Emails de cada paso', en: 'Emails at every step', eu: 'Urrats bakoitzeko emailak' },
        desc: {
          es: 'Pedido recibido, enviado y entregado, escritos con tu tono.',
          en: 'Order received, shipped and delivered, written in your tone.',
          eu: 'Eskaera jasota, bidalita eta entregatuta, zure tonuan idatzita.',
        },
      },
      {
        title: { es: 'Copias de seguridad', en: 'Backups', eu: 'Segurtasun-kopiak' },
        desc: {
          es: 'Productos, pedidos y clientes se copian cada día.',
          en: 'Products, orders and customers are backed up every day.',
          eu: 'Produktuak, eskaerak eta bezeroak egunero kopiatzen dira.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  steps: {
    kicker: { es: 'Cómo la montamos', en: 'How we build it', eu: 'Nola muntatzen dugun' } as Bi,
    h2: { es: 'De tu catálogo a la tienda abierta', en: 'From your catalogue to an open shop', eu: 'Zure katalogotik denda irekira' } as Bi,
    items: [
      {
        title: { es: 'Tu catálogo', en: 'Your catalogue', eu: 'Zure katalogoa' },
        desc: {
          es: 'Vemos qué vendes, cómo lo envías y cómo cobras hoy.',
          en: 'We look at what you sell, how you ship it and how you get paid today.',
          eu: 'Zer saltzen duzun, nola bidaltzen duzun eta gaur nola kobratzen duzun ikusten dugu.',
        },
      },
      {
        title: { es: 'Diseño a medida', en: 'Custom design', eu: 'Neurrirako diseinua' },
        desc: {
          es: 'Diseñamos la tienda con tu marca: portada, categorías, ficha y cesta.',
          en: 'We design the shop with your brand: home page, categories, product page and basket.',
          eu: 'Denda zure markarekin diseinatzen dugu: azala, kategoriak, fitxa eta saskia.',
        },
      },
      {
        title: { es: 'Pagos, envíos y pruebas', en: 'Payments, shipping and testing', eu: 'Ordainketak, bidalketak eta probak' },
        desc: {
          es: 'Conectamos todo y hacemos pedidos de prueba contigo, de principio a fin.',
          en: 'We connect everything and place test orders with you, from start to finish.',
          eu: 'Dena lotzen dugu eta probako eskaerak egiten ditugu zurekin, hasieratik amaierara.',
        },
      },
      {
        title: { es: 'Abrimos y te enseñamos', en: 'We open and show you how', eu: 'Ireki eta erakutsi egiten dizugu' },
        desc: {
          es: 'Publicamos la tienda y te enseñamos a usar el panel con tus propios productos.',
          en: 'We publish the shop and show you how to use the panel with your own products.',
          eu: 'Denda argitaratzen dugu eta panela zure produktuekin erabiltzen erakusten dizugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
};

/**
 * Página «Landing pages». El negocio de las demos («Pilates Arenal») es
 * ficticio y va rotulado como «Ejemplo». Ninguna demo enseña cifras: se
 * explica cómo se mide, no qué se va a conseguir.
 */
export const SVC_LANDING = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Una página,', en: 'One page,', eu: 'Orri bat,' },
      { es: 'un objetivo', en: 'one goal', eu: 'helburu bat' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos landing pages para campañas, lanzamientos y eventos: una sola página, sin menús ni salidas, pensada para que quien llega haga una cosa. Y con la medición preparada para saber qué pasa.',
      en: 'We design landing pages for campaigns, launches and events: a single page, with no menus and no exits, built so that whoever arrives does one thing. And with measurement set up so you know what happens.',
      eu: 'Landing orriak diseinatzen ditugu kanpaina, aurkezpen eta ekitaldietarako: orri bakarra, menurik eta irteerarik gabe, iristen denak gauza bakarra egin dezan pentsatua. Eta neurketa prest, zer gertatzen den jakiteko.',
    } as Bi,
    cta: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' } as Bi,
    hint: {
      es: 'Baja y mira cómo se quita el ruido',
      en: 'Scroll down and watch the noise go',
      eu: 'Jaitsi eta ikusi zarata nola kentzen den',
    } as Bi,
    demoLabel: {
      es: 'Demostración: una web de ejemplo que se queda solo con el titular y el botón',
      en: 'Demo: a sample website stripped down to its headline and button',
      eu: 'Erakustaldia: adibideko web bat, titularra eta botoia bakarrik geratzen zaizkiola',
    } as Bi,
    /** Contador bajo la demo: `{n}` son los elementos que aún distraen. */
    some: {
      es: '{n} cosas compiten con el botón',
      en: '{n} things competing with the button',
      eu: '{n} gauza botoiarekin lehian',
    } as Bi,
    none: {
      es: 'Solo queda una cosa que hacer',
      en: 'Only one thing left to do',
      eu: 'Gauza bakarra geratzen da egiteko',
    } as Bi,
  },
  // EU: revisar
  mock: {
    name: 'Pilates Arenal',
    tag: { es: 'Apertura en Zaragoza', en: 'Opening in Zaragoza', eu: 'Irekiera Zaragozan' } as Bi,
    title: {
      es: 'Tu primera clase de pilates, esta semana',
      en: 'Your first pilates class, this week',
      eu: 'Zure lehen pilates-klasea, aste honetan',
    } as Bi,
    button: { es: 'Reservar mi clase', en: 'Book my class', eu: 'Nire klasea erreserbatu' } as Bi,
    /** Lo que sobra en una landing: cada elemento cae por separado. */
    noise: [
      { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
      { es: 'Clases', en: 'Classes', eu: 'Klaseak' },
      { es: 'Horarios', en: 'Timetable', eu: 'Ordutegia' },
      { es: 'Blog', en: 'Blog', eu: 'Bloga' },
      { es: 'Tienda', en: 'Shop', eu: 'Denda' },
      { es: 'Síguenos en redes', en: 'Follow us on social media', eu: 'Jarraitu gaitzazu sareetan' },
      { es: 'Últimas noticias', en: 'Latest news', eu: 'Azken berriak' },
      { es: 'Galería de fotos', en: 'Photo gallery', eu: 'Argazki-galeria' },
      { es: 'Suscríbete al boletín', en: 'Subscribe to the newsletter', eu: 'Harpidetu buletinera' },
      { es: 'Otros centros', en: 'Other studios', eu: 'Beste zentroak' },
      { es: 'Trabaja con nosotros', en: 'Work with us', eu: 'Egin lan gurekin' },
      { es: 'Descarga la app', en: 'Download the app', eu: 'Deskargatu appa' },
    ] as Bi[],
  },
  // EU: revisar
  anatomy: {
    kicker: { es: 'Anatomía de una landing', en: 'Anatomy of a landing page', eu: 'Landing orri baten anatomia' } as Bi,
    h2: {
      es: 'Cuatro piezas, en este orden',
      en: 'Four parts, in this order',
      eu: 'Lau pieza, ordena honetan',
    } as Bi,
    intro: {
      es: 'Una landing se lee de arriba abajo, como una conversación. Cada bloque responde a lo que la persona se está preguntando en ese momento.',
      en: 'A landing page is read from top to bottom, like a conversation. Each block answers what the person is wondering at that moment.',
      eu: 'Landing orri bat goitik behera irakurtzen da, elkarrizketa bat bezala. Bloke bakoitzak pertsonak une horretan duen galderari erantzuten dio.',
    } as Bi,
    items: [
      {
        title: { es: 'El titular', en: 'The headline', eu: 'Titularra' },
        desc: {
          es: 'Dice qué ofreces y para quién, con las mismas palabras del anuncio que ha traído a esa persona. Si tiene que pensar dónde está, se va.',
          en: 'It says what you offer and who it is for, in the same words as the ad that brought that person here. If they have to work out where they are, they leave.',
          eu: 'Zer eskaintzen duzun eta norentzat esaten du, pertsona hori ekarri duen iragarkiaren hitz berberekin. Non dagoen pentsatu behar badu, joan egiten da.',
        },
      },
      {
        title: { es: 'La prueba', en: 'The proof', eu: 'Froga' },
        desc: {
          es: 'Datos concretos que se pueden comprobar: qué incluye, cómo es, quién lo hace. Hechos de tu negocio, no adjetivos.',
          en: 'Specific details that can be checked: what is included, what it is like, who does it. Facts about your business, not adjectives.',
          eu: 'Egiazta daitezkeen datu zehatzak: zer sartzen den, nolakoa den, nork egiten duen. Zure negozioaren egitateak, ez adjektiboak.',
        },
      },
      {
        title: { es: 'La respuesta a la duda', en: 'The answer to the doubt', eu: 'Zalantzaren erantzuna' },
        desc: {
          es: 'Siempre hay una pregunta que frena: «¿y si no es para mí?». La página la contesta antes de que haga falta escribir para preguntarla.',
          en: 'There is always one question holding people back: “what if it’s not for me?” The page answers it before anyone has to write in and ask.',
          eu: 'Beti dago galdera bat jendea geldiarazten duena: «eta niretzat ez bada?». Orriak erantzuten dio, galdetzeko idatzi behar izan aurretik.',
        },
      },
      {
        title: { es: 'La llamada a la acción', en: 'The call to action', eu: 'Ekintzarako deia' },
        desc: {
          es: 'Un solo botón y un formulario corto, con los campos imprescindibles. El contacto te llega al momento, a donde tú nos digas.',
          en: 'One button and a short form, with only the essential fields. The enquiry reaches you straight away, wherever you tell us.',
          eu: 'Botoi bakarra eta formulario labur bat, ezinbesteko eremuekin. Kontaktua berehala iristen zaizu, zuk esaten diguzun tokira.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    proof: [
      { es: 'Grupos de seis personas', en: 'Groups of six', eu: 'Sei laguneko taldeak' },
      { es: 'Monitoras tituladas', en: 'Qualified instructors', eu: 'Monitore tituludunak' },
      { es: 'Material incluido', en: 'Equipment included', eu: 'Materiala barne' },
    ] as Bi[],
    doubtQ: {
      es: '¿Y si nunca he hecho pilates?',
      en: 'What if I’ve never done pilates?',
      eu: 'Eta inoiz pilatesik egin ez badut?',
    } as Bi,
    doubtA: {
      es: 'La primera clase es de iniciación.',
      en: 'The first class is for beginners.',
      eu: 'Lehen klasea hastapenekoa da.',
    } as Bi,
    fields: [
      { es: 'Nombre', en: 'Name', eu: 'Izena' },
      { es: 'Teléfono', en: 'Phone', eu: 'Telefonoa' },
    ] as Bi[],
  },
  // EU: revisar
  uses: {
    kicker: { es: 'Para qué se usa', en: 'What it is for', eu: 'Zertarako erabiltzen den' } as Bi,
    h2: {
      es: 'Cuando quieres que pase una cosa concreta',
      en: 'When you want one specific thing to happen',
      eu: 'Gauza zehatz bat gertatzea nahi duzunean',
    } as Bi,
    items: [
      {
        title: { es: 'Campaña', en: 'Campaign', eu: 'Kanpaina' },
        desc: {
          es: 'Anuncios en buscadores o en redes que llevan a una página que habla solo de eso, no a la portada de tu web.',
          en: 'Search or social ads that lead to a page about that one thing only, not to your homepage.',
          eu: 'Bilatzaileetako edo sareetako iragarkiak, horretaz bakarrik hitz egiten duen orri batera daramatenak, ez zure webaren hasierara.',
        },
      },
      {
        title: { es: 'Lanzamiento', en: 'Launch', eu: 'Aurkezpena' },
        desc: {
          es: 'Un producto, un servicio o un local nuevo, con su propia página mientras dura la novedad.',
          en: 'A new product, service or premises, with its own page for as long as it is news.',
          eu: 'Produktu, zerbitzu edo lokal berri bat, bere orriarekin, berritasunak dirauen bitartean.',
        },
      },
      {
        title: { es: 'Evento', en: 'Event', eu: 'Ekitaldia' },
        desc: {
          es: 'Fecha, lugar, programa e inscripción en un solo sitio, fácil de compartir por WhatsApp o con un código QR.',
          en: 'Date, place, programme and sign-up in one place, easy to share on WhatsApp or with a QR code.',
          eu: 'Data, lekua, egitaraua eta izen-ematea toki bakarrean, WhatsApp bidez edo QR kode batekin erraz partekatzeko.',
        },
      },
      {
        title: { es: 'Captación', en: 'Lead capture', eu: 'Kontaktuak biltzea' },
        desc: {
          es: 'Una guía, una visita o una primera consulta a cambio de un contacto, con el consentimiento bien pedido.',
          en: 'A guide, a visit or a first consultation in exchange for contact details, with consent properly requested.',
          eu: 'Gida bat, bisita bat edo lehen kontsulta bat kontaktu baten truke, baimena behar bezala eskatuta.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  measure: {
    kicker: { es: 'Cómo se mide', en: 'How it is measured', eu: 'Nola neurtzen den' } as Bi,
    h2: {
      es: 'Del anuncio al formulario, paso a paso',
      en: 'From the ad to the form, step by step',
      eu: 'Iragarkitik formulariora, urratsez urrats',
    } as Bi,
    intro: {
      es: 'Dejamos la medición montada desde el primer día. En cada parada se sabe cuánta gente llega y cuánta sigue, y así se ve dónde hay que mejorar.',
      en: 'We set up measurement from day one. At each stop you know how many people arrive and how many carry on, so you can see where to improve.',
      eu: 'Neurketa lehen egunetik muntatuta uzten dugu. Geltoki bakoitzean jakiten da zenbat jende iristen den eta zenbatek jarraitzen duen, eta horrela ikusten da non hobetu behar den.',
    } as Bi,
    stops: [
      {
        title: { es: 'El anuncio', en: 'The ad', eu: 'Iragarkia' },
        desc: {
          es: 'Cuántas personas lo ven y cuántas lo pulsan.',
          en: 'How many people see it and how many click it.',
          eu: 'Zenbat pertsonak ikusten duten eta zenbatek sakatzen duten.',
        },
      },
      {
        title: { es: 'La llegada', en: 'The arrival', eu: 'Iritsiera' },
        desc: {
          es: 'Cuántas llegan a la página y desde dónde.',
          en: 'How many reach the page and where from.',
          eu: 'Zenbat iristen diren orrira eta nondik.',
        },
      },
      {
        title: { es: 'La lectura', en: 'The read', eu: 'Irakurketa' },
        desc: {
          es: 'Hasta dónde bajan y en qué bloque se quedan.',
          en: 'How far they scroll and which block they stop at.',
          eu: 'Noraino jaisten diren eta zein bloketan gelditzen diren.',
        },
      },
      {
        title: { es: 'El botón', en: 'The button', eu: 'Botoia' },
        desc: {
          es: 'Cuántas lo pulsan y empiezan el formulario.',
          en: 'How many press it and start the form.',
          eu: 'Zenbatek sakatzen duten eta formularioa hasten duten.',
        },
      },
      {
        title: { es: 'El formulario', en: 'The form', eu: 'Formularioa' },
        desc: {
          es: 'Cuántas lo envían. El contacto te llega al momento.',
          en: 'How many send it. The enquiry reaches you straight away.',
          eu: 'Zenbatek bidaltzen duten. Kontaktua berehala iristen zaizu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    note: {
      es: 'La analítica respeta el aviso de cookies: solo mide con consentimiento cuando la herramienta lo exige.',
      en: 'Analytics respects the cookie notice: it only measures with consent when the tool requires it.',
      eu: 'Analitikak cookie-oharra errespetatzen du: tresnak hala eskatzen duenean, baimenarekin bakarrik neurtzen du.',
    } as Bi,
  },
  // EU: revisar
  process: {
    kicker: { es: 'Proceso', en: 'Process', eu: 'Prozesua' } as Bi,
    h2: { es: 'Cómo la hacemos', en: 'How we build it', eu: 'Nola egiten dugun' } as Bi,
    items: [
      {
        title: { es: 'El objetivo', en: 'The goal', eu: 'Helburua' },
        desc: {
          es: 'Decidimos contigo la única cosa que tiene que hacer quien llegue, y a quién le hablamos.',
          en: 'We decide with you the one thing a visitor has to do, and who we are talking to.',
          eu: 'Zurekin erabakitzen dugu iristen denak egin behar duen gauza bakarra, eta nori ari garen hizketan.',
        },
      },
      {
        title: { es: 'El texto', en: 'The copy', eu: 'Testua' },
        desc: {
          es: 'Escribimos el titular, la prueba y las respuestas antes de diseñar. El diseño sale del texto, no al revés.',
          en: 'We write the headline, the proof and the answers before designing. The design comes from the copy, not the other way round.',
          eu: 'Titularra, froga eta erantzunak diseinatu aurretik idazten ditugu. Diseinua testutik ateratzen da, ez alderantziz.',
        },
      },
      {
        title: { es: 'Diseño y montaje', en: 'Design and build', eu: 'Diseinua eta muntaketa' },
        desc: {
          es: 'La diseñamos con tu marca y la programamos ligera, pensada primero para el móvil.',
          en: 'We design it with your brand and build it lightweight, mobile first.',
          eu: 'Zure markarekin diseinatzen dugu eta arin programatzen dugu, lehenik mugikorrerako pentsatuta.',
        },
      },
      {
        title: { es: 'Medir y ajustar', en: 'Measure and adjust', eu: 'Neurtu eta doitu' },
        desc: {
          es: 'Con la campaña en marcha miramos los datos contigo y cambiamos lo que haga falta.',
          en: 'With the campaign running we look at the data with you and change whatever is needed.',
          eu: 'Kanpaina martxan dela, datuak zurekin begiratzen ditugu eta behar dena aldatzen dugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
};

/**
 * Página «UX / UI de apps». La app de las demos («Pádel Ribera») y las
 * personas que aparecen son ficticias y van rotuladas como «Ejemplo».
 */
export const SVC_UX = {
  /** Nombre de la app de ejemplo: no se traduce. */
  app: 'Pádel Ribera',
  // EU: revisar
  hero: {
    h1: [
      { es: 'Del caos', en: 'From chaos', eu: 'Kaosetik' },
      { es: 'al flujo', en: 'to flow', eu: 'fluxura' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos la interfaz de tu aplicación antes de programarla: qué pantallas hay, en qué orden y qué se toca en cada una. Lo pruebas en un prototipo antes de que se programe nada.',
      en: 'We design your application’s interface before it is built: which screens there are, in what order and what you tap on each one. You try it in a prototype before anything is built.',
      eu: 'Zure aplikazioaren interfazea programatu aurretik diseinatzen dugu: zer pantaila dauden, zein ordenatan eta bakoitzean zer ukitzen den. Prototipo batean probatzen duzu, ezer programatu aurretik.',
    } as Bi,
    hint: {
      es: 'Baja y mira cómo se ordena el mapa de pantallas',
      en: 'Scroll down and watch the screen map sort itself out',
      eu: 'Jaitsi eta ikusi pantailen mapa nola ordenatzen den',
    } as Bi,
    demoLabel: {
      es: 'Demostración: el mapa de pantallas de una app de ejemplo que se ordena en un flujo',
      en: 'Demo: the screen map of a sample app sorting itself into a flow',
      eu: 'Erakustaldia: adibideko app baten pantailen mapa, fluxu batean ordenatzen',
    } as Bi,
    mapTitle: { es: 'Mapa de pantallas', en: 'Screen map', eu: 'Pantailen mapa' } as Bi,
    before: {
      es: 'Antes: desde cada pantalla se llega a cualquier otra',
      en: 'Before: every screen leads to every other screen',
      eu: 'Lehen: pantaila bakoitzetik beste edozeinetara iristen da',
    } as Bi,
    after: {
      es: 'Después: un solo camino, seis pasos',
      en: 'After: a single path, six steps',
      eu: 'Orain: bide bakarra, sei urrats',
    } as Bi,
    nodes: [
      { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
      { es: 'Elegir pista', en: 'Choose a court', eu: 'Pista aukeratu' },
      { es: 'Elegir hora', en: 'Choose a time', eu: 'Ordua aukeratu' },
      { es: 'Resumen', en: 'Summary', eu: 'Laburpena' },
      { es: 'Pago', en: 'Payment', eu: 'Ordainketa' },
      { es: 'Confirmación', en: 'Confirmation', eu: 'Berrespena' },
    ] as Bi[],
  },
  // EU: revisar
  proto: {
    kicker: { es: 'Prototipo navegable', en: 'Clickable prototype', eu: 'Prototipo nabigagarria' } as Bi,
    h2: { es: 'Tócalo antes de que exista', en: 'Try it before it exists', eu: 'Ukitu existitu aurretik' } as Bi,
    intro: {
      es: 'Antes de escribir código montamos un prototipo que se usa como la app de verdad. Este es de ejemplo: reserva una pista en tres toques.',
      en: 'Before any code is written we build a prototype you use just like the real app. This one is an example: book a court in three taps.',
      eu: 'Koderik idatzi aurretik, benetako appa bezala erabiltzen den prototipo bat muntatzen dugu. Hau adibide bat da: erreserbatu pista bat hiru ukitutan.',
    } as Bi,
    label: {
      es: 'Prototipo de ejemplo: reserva de pista en tres pantallas',
      en: 'Sample prototype: booking a court in three screens',
      eu: 'Adibideko prototipoa: pista-erreserba hiru pantailatan',
    } as Bi,
    /** `{n}` es la pantalla en la que se está. */
    status: { es: 'Pantalla {n} de 3', en: 'Screen {n} of 3', eu: '3 pantailatik {n}.a' } as Bi,
    home: {
      name: { es: 'Inicio', en: 'Home', eu: 'Hasiera' } as Bi,
      hello: { es: 'Hola, Marta', en: 'Hello, Marta', eu: 'Kaixo, Marta' } as Bi,
      empty: {
        es: 'No tienes pistas reservadas',
        en: 'You have no courts booked',
        eu: 'Ez duzu pistarik erreserbatuta',
      } as Bi,
      next: { es: 'Tu próxima pista', en: 'Your next court', eu: 'Zure hurrengo pista' } as Bi,
      cta: { es: 'Reservar pista', en: 'Book a court', eu: 'Pista erreserbatu' } as Bi,
    },
    slots: {
      name: { es: 'Elegir hora', en: 'Choose a time', eu: 'Ordua aukeratu' } as Bi,
      title: { es: '¿A qué hora?', en: 'What time?', eu: 'Zer ordutan?' } as Bi,
      day: { es: 'Hoy · Pista 3', en: 'Today · Court 3', eu: 'Gaur · 3. pista' } as Bi,
      free: { es: 'Libre', en: 'Free', eu: 'Libre' } as Bi,
    },
    done: {
      name: { es: 'Confirmación', en: 'Confirmation', eu: 'Berrespena' } as Bi,
      title: { es: 'Pista reservada', en: 'Court booked', eu: 'Pista erreserbatuta' } as Bi,
      /** `{h}` es la hora elegida. */
      detail: {
        es: 'Pista 3 · hoy a las {h}',
        en: 'Court 3 · today at {h}',
        eu: '3. pista · gaur {h}etan',
      } as Bi,
      back: { es: 'Volver al inicio', en: 'Back to home', eu: 'Itzuli hasierara' } as Bi,
    },
    notes: [
      {
        title: { es: 'Una acción principal', en: 'One main action', eu: 'Ekintza nagusi bat' },
        desc: {
          es: 'La pantalla de inicio tiene un botón que destaca. Lo demás espera.',
          en: 'The home screen has one button that stands out. Everything else waits.',
          eu: 'Hasierako pantailak nabarmentzen den botoi bat du. Gainerakoak itxaron egiten du.',
        },
      },
      {
        title: { es: 'Opciones a la vista', en: 'Options in plain sight', eu: 'Aukerak begi-bistan' },
        desc: {
          es: 'Las horas libres se eligen con un toque, sin desplegables ni teclado.',
          en: 'Free slots are chosen with one tap, with no drop-downs and no keyboard.',
          eu: 'Ordu libreak ukitu batez aukeratzen dira, zabalgarririk eta teklaturik gabe.',
        },
      },
      {
        title: { es: 'Confirmación clara', en: 'A clear confirmation', eu: 'Berrespen argia' },
        desc: {
          es: 'Al terminar, la app dice qué has reservado y cómo volver.',
          en: 'At the end, the app says what you have booked and how to go back.',
          eu: 'Amaitzean, appak esaten du zer erreserbatu duzun eta nola itzuli.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    after: {
      es: 'Con un prototipo así revisamos el diseño contigo y con quien vaya a usarlo. Corregir aquí es rápido; con la app ya programada, mucho más lento.',
      en: 'With a prototype like this we review the design with you and with whoever is going to use it. Fixing things here is quick; once the app is built, far slower.',
      eu: 'Horrelako prototipo batekin diseinua zurekin eta erabiliko duenarekin berrikusten dugu. Hemen zuzentzea azkarra da; appa programatuta dagoenean, askoz motelagoa.',
    } as Bi,
  },
  // EU: revisar
  compare: {
    kicker: { es: 'Antes y después', en: 'Before and after', eu: 'Lehen eta orain' } as Bi,
    h2: {
      es: 'La misma pantalla, con menos ruido',
      en: 'The same screen, with less noise',
      eu: 'Pantaila bera, zarata gutxiagorekin',
    } as Bi,
    intro: {
      es: 'Si tu aplicación ya existe, la rediseñamos sin cambiar lo que hace. Arrastra la barra, o usa las flechas del teclado, para comparar.',
      en: 'If your application already exists, we redesign it without changing what it does. Drag the bar, or use the arrow keys, to compare.',
      eu: 'Zure aplikazioa lehendik badago, egiten duena aldatu gabe birdiseinatzen dugu. Arrastatu barra, edo erabili teklatuko geziak, alderatzeko.',
    } as Bi,
    range: {
      es: 'Comparar la pantalla de antes con la rediseñada',
      en: 'Compare the old screen with the redesigned one',
      eu: 'Alderatu lehengo pantaila birdiseinatuarekin',
    } as Bi,
    before: { es: 'Antes', en: 'Before', eu: 'Lehen' } as Bi,
    after: { es: 'Después', en: 'After', eu: 'Orain' } as Bi,
    old: {
      nav: [
        { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
        { es: 'Pistas', en: 'Courts', eu: 'Pistak' },
        { es: 'Clases', en: 'Lessons', eu: 'Eskolak' },
        { es: 'Torneos', en: 'Tournaments', eu: 'Txapelketak' },
        { es: 'Tienda', en: 'Shop', eu: 'Denda' },
        { es: 'Perfil', en: 'Profile', eu: 'Profila' },
      ] as Bi[],
      banner: {
        es: 'Torneo de verano: ¡inscríbete ya!',
        en: 'Summer tournament: sign up now!',
        eu: 'Udako txapelketa: eman izena orain!',
      } as Bi,
      tiles: [
        { es: 'Reservar', en: 'Book', eu: 'Erreserbatu' },
        { es: 'Ver pistas', en: 'See courts', eu: 'Pistak ikusi' },
        { es: 'Mis reservas', en: 'My bookings', eu: 'Nire erreserbak' },
        { es: 'Clases', en: 'Lessons', eu: 'Eskolak' },
        { es: 'Ranking', en: 'Ranking', eu: 'Rankinga' },
        { es: 'Tienda', en: 'Shop', eu: 'Denda' },
        { es: 'Ajustes', en: 'Settings', eu: 'Ezarpenak' },
        { es: 'Ayuda', en: 'Help', eu: 'Laguntza' },
      ] as Bi[],
      update: {
        es: 'Descarga la nueva versión',
        en: 'Download the new version',
        eu: 'Deskargatu bertsio berria',
      } as Bi,
      foot: {
        es: 'Síguenos en redes · Invita a un amigo · Valóranos',
        en: 'Follow us · Invite a friend · Rate us',
        eu: 'Jarraitu sareetan · Gonbidatu lagun bat · Baloratu gaitzazu',
      } as Bi,
    },
    fresh: {
      booked: { es: 'Hoy 19:30 · Pista 3', en: 'Today 19:30 · Court 3', eu: 'Gaur 19:30 · 3. pista' } as Bi,
      links: [
        { es: 'Mis reservas', en: 'My bookings', eu: 'Nire erreserbak' },
        { es: 'Clases', en: 'Lessons', eu: 'Eskolak' },
      ] as Bi[],
    },
    points: [
      {
        title: { es: 'Una jerarquía', en: 'A hierarchy', eu: 'Hierarkia bat' },
        desc: {
          es: 'Ocho botones iguales pasan a ser uno principal y dos secundarios.',
          en: 'Eight identical buttons become one main button and two secondary ones.',
          eu: 'Zortzi botoi berdin zirenak botoi nagusi bat eta bigarren mailako bi bihurtzen dira.',
        },
      },
      {
        title: { es: 'Menos texto, más grande', en: 'Less text, larger', eu: 'Testu gutxiago, handiagoa' },
        desc: {
          es: 'Lo que queda se lee de un vistazo y se toca con el pulgar.',
          en: 'What is left reads at a glance and sits under your thumb.',
          eu: 'Geratzen dena begirada batez irakurtzen da eta erpuruarekin ukitzen da.',
        },
      },
      {
        title: { es: 'Lo mismo por debajo', en: 'The same underneath', eu: 'Azpian, gauza bera' },
        desc: {
          es: 'Las funciones siguen ahí, ordenadas en el menú. No se pierde nada.',
          en: 'The features are still there, tidied into the menu. Nothing is lost.',
          eu: 'Funtzioek hor jarraitzen dute, menuan ordenatuta. Ez da ezer galtzen.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  system: {
    kicker: { es: 'Sistema de diseño', en: 'Design system', eu: 'Diseinu-sistema' } as Bi,
    h2: { es: 'Un botón, despiezado', en: 'One button, taken apart', eu: 'Botoi bat, piezaka' } as Bi,
    intro: {
      es: 'Cada pieza de la interfaz se define una vez: color, tipografía, forma y estados. Así todas las pantallas se parecen entre sí y quien programa no tiene que adivinar nada.',
      en: 'Every piece of the interface is defined once: colour, typography, shape and states. That way all the screens look alike and whoever builds it never has to guess.',
      eu: 'Interfazearen pieza bakoitza behin definitzen da: kolorea, tipografia, forma eta egoerak. Horrela pantaila guztiek elkarren antza dute, eta programatzen duenak ez du ezer asmatu behar.',
    } as Bi,
    dark: { es: 'Tema oscuro', en: 'Dark theme', eu: 'Gai iluna' } as Bi,
    colours: {
      title: { es: 'Colores', en: 'Colours', eu: 'Koloreak' } as Bi,
      names: [
        { es: 'Fondo', en: 'Background', eu: 'Hondoa' },
        { es: 'Texto', en: 'Text', eu: 'Testua' },
        { es: 'Foco', en: 'Focus', eu: 'Fokua' },
      ] as Bi[],
    },
    type: {
      title: { es: 'Tipografía', en: 'Typography', eu: 'Tipografia' } as Bi,
      spec: { es: 'Inter · seminegrita · 16 px', en: 'Inter · semibold · 16 px', eu: 'Inter · erdi-lodia · 16 px' } as Bi,
    },
    shape: {
      title: { es: 'Forma', en: 'Shape', eu: 'Forma' } as Bi,
      spec: {
        es: 'Radio 12 px · relleno 14 × 22 px',
        en: 'Radius 12 px · padding 14 × 22 px',
        eu: 'Erradioa 12 px · betegarria 14 × 22 px',
      } as Bi,
    },
    states: {
      title: { es: 'Estados', en: 'States', eu: 'Egoerak' } as Bi,
      names: [
        { es: 'Normal', en: 'Default', eu: 'Arrunta' },
        { es: 'Con foco', en: 'Focused', eu: 'Fokuarekin' },
        { es: 'Pulsado', en: 'Pressed', eu: 'Sakatuta' },
        { es: 'Desactivado', en: 'Disabled', eu: 'Desgaituta' },
      ] as Bi[],
    },
    note: {
      es: 'Con el tema claro y el oscuro definidos desde el principio, pasar de uno a otro es cambiar unas variables, no rehacer pantallas.',
      en: 'With light and dark themes defined from the start, switching between them means changing a few variables, not redoing screens.',
      eu: 'Gai argia eta iluna hasieratik definituta, batetik bestera pasatzea aldagai batzuk aldatzea da, ez pantailak berriz egitea.',
    } as Bi,
  },
  // EU: revisar
  process: {
    kicker: { es: 'Proceso', en: 'Process', eu: 'Prozesua' } as Bi,
    h2: {
      es: 'Seis pasos, del problema a la entrega',
      en: 'Six steps, from problem to handover',
      eu: 'Sei urrats, arazotik entregara',
    } as Bi,
    items: [
      {
        title: { es: 'Investigar', en: 'Research', eu: 'Ikertu' },
        desc: {
          es: 'Hablamos contigo y con quien usa la app. Miramos qué hacen hoy y dónde se atascan.',
          en: 'We talk to you and to the people who use the app. We look at what they do today and where they get stuck.',
          eu: 'Zurekin eta appa erabiltzen dutenekin hitz egiten dugu. Gaur zer egiten duten eta non trabatzen diren begiratzen dugu.',
        },
      },
      {
        title: { es: 'Flujos', en: 'Flows', eu: 'Fluxuak' },
        desc: {
          es: 'Dibujamos el camino de cada tarea y quitamos los pasos que sobran.',
          en: 'We draw the path for each task and remove the steps that are not needed.',
          eu: 'Zeregin bakoitzaren bidea marrazten dugu eta soberan dauden urratsak kentzen ditugu.',
        },
      },
      {
        title: { es: 'Wireframes', en: 'Wireframes', eu: 'Wireframeak' },
        desc: {
          es: 'Pantallas en blanco y negro, sin diseño, para acordar qué va en cada una.',
          en: 'Black-and-white screens, with no styling, to agree what goes on each one.',
          eu: 'Zuri-beltzeko pantailak, diseinurik gabe, bakoitzean zer doan adosteko.',
        },
      },
      {
        title: { es: 'Prototipo', en: 'Prototype', eu: 'Prototipoa' },
        desc: {
          es: 'Le damos el aspecto final y lo hacemos navegable.',
          en: 'We give it its final look and make it clickable.',
          eu: 'Azken itxura ematen diogu eta nabigagarri egiten dugu.',
        },
      },
      {
        title: { es: 'Revisión', en: 'Review', eu: 'Berrikuspena' },
        desc: {
          es: 'Revisamos el diseño contigo y con quien vaya a usarlo, y corregimos lo que haga falta.',
          en: 'We review the design with you and with whoever is going to use it, and fix what needs fixing.',
          eu: 'Diseinua zurekin eta erabiliko duenarekin berrikusten dugu, eta behar dena zuzentzen dugu.',
        },
      },
      {
        title: { es: 'Entrega a desarrollo', en: 'Handover to development', eu: 'Garapenari entregatzea' },
        desc: {
          es: 'Te entregamos los diseños y el prototipo. Si lo programamos nosotros, seguimos sin traspaso.',
          en: 'We hand over the designs and the prototype. If we build it ourselves, we carry on with no handover.',
          eu: 'Diseinuak eta prototipoa entregatzen dizkizugu. Guk programatzen badugu, eskualdatzerik gabe jarraitzen dugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
};

/**
 * Página «Aplicaciones móviles». La app «Ribera», el club y la usuaria son
 * ficticios y van rotulados como «Ejemplo».
 */
export const SVC_APPS = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Del icono', en: 'From the icon', eu: 'Ikonotik' },
      { es: 'a la tienda', en: 'to the store', eu: 'dendara' },
    ] as [Bi, Bi],
    lead: {
      es: 'Diseñamos y programamos apps para iOS y Android, y las publicamos en las tiendas de Apple y Google. Nos encargamos de todo el camino, y antes de empezar te decimos por escrito qué se hace y cuándo.',
      en: 'We design and build apps for iOS and Android, and publish them on the Apple and Google stores. We handle the whole journey, and before we start we tell you in writing what gets done and when.',
      eu: 'iOS eta Androiderako appak diseinatu eta programatzen ditugu, eta Apple eta Googleren dendetan argitaratzen ditugu. Bide osoaz arduratzen gara, eta hasi aurretik idatziz esaten dizugu zer egingo den eta noiz.',
    } as Bi,
    cta: { es: 'Cuéntanos tu app', en: 'Tell us about your app', eu: 'Kontaiguzu zure appa' } as Bi,
    hint: {
      es: 'Baja: el icono cae en el móvil y la app se abre',
      en: 'Scroll down: the icon drops onto the phone and the app opens',
      eu: 'Jaitsi: ikonoa mugikorrera erortzen da eta appa ireki egiten da',
    } as Bi,
    demoLabel: {
      es: 'Demostración: el icono de una app de ejemplo cae en la pantalla de inicio de un móvil y la app se abre',
      en: 'Demo: the icon of a sample app drops onto a phone’s home screen and the app opens',
      eu: 'Erakustaldia: adibideko app baten ikonoa mugikor baten hasierako pantailara erortzen da eta appa ireki egiten da',
    } as Bi,
    /** Las tres fases de la pieza, bajo el móvil. */
    stages: [
      { es: 'El móvil', en: 'The phone', eu: 'Mugikorra' },
      { es: 'El icono', en: 'The icon', eu: 'Ikonoa' },
      { es: 'La app', en: 'The app', eu: 'Appa' },
    ] as Bi[],
  },

  // EU: revisar
  /** Textos de la app de ejemplo: un club de pádel donde se reserva pista. */
  app: {
    name: 'Ribera',
    club: { es: 'Club de pádel', en: 'Padel club', eu: 'Padel kluba' } as Bi,
    hello: { es: 'Hola, Marta', en: 'Hi, Marta', eu: 'Kaixo, Marta' } as Bi,
    next: { es: 'Tu próxima pista', en: 'Your next court', eu: 'Zure hurrengo pista' } as Bi,
    slot: { es: 'Hoy · 18:00 · Pista 2', en: 'Today · 18:00 · Court 2', eu: 'Gaur · 18:00 · 2. pista' } as Bi,
    free: { es: 'Pistas libres', en: 'Free courts', eu: 'Pista libreak' } as Bi,
    court: { es: 'Pista', en: 'Court', eu: 'pista' } as Bi,
    book: { es: 'Reservar pista', en: 'Book a court', eu: 'Pista erreserbatu' } as Bi,
    tabs: [
      { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
      { es: 'Reservas', en: 'Bookings', eu: 'Erreserbak' },
      { es: 'Perfil', en: 'Profile', eu: 'Profila' },
    ] as Bi[],
  },

  // EU: revisar
  os: {
    kicker: { es: 'iOS y Android', en: 'iOS and Android', eu: 'iOS eta Android' } as Bi,
    h2: {
      es: 'La misma app, a la manera de cada sistema',
      en: 'The same app, each system’s way',
      eu: 'App bera, sistema bakoitzaren erara',
    } as Bi,
    intro: {
      es: 'Un iPhone y un Android no se manejan igual. Adaptamos la app a cada uno para que se comporte como espera quien lo usa a diario. Cambia de uno a otro y fíjate en qué se mueve.',
      en: 'An iPhone and an Android phone are not used the same way. We adapt the app to each one so it behaves the way its everyday users expect. Switch between the two and watch what moves.',
      eu: 'iPhone bat eta Android bat ez dira berdin erabiltzen. Appa bakoitzera egokitzen dugu, egunero erabiltzen duenak espero duen bezala joka dezan. Aldatu batetik bestera eta erreparatu zer mugitzen den.',
    } as Bi,
    label: {
      es: 'Sistema de la app de ejemplo',
      en: 'System of the sample app',
      eu: 'Adibideko apparen sistema',
    } as Bi,
    diffs: [
      {
        title: { es: 'El menú', en: 'The menu', eu: 'Menua' },
        ios: {
          es: 'Pestañas abajo, con icono y texto.',
          en: 'Tabs at the bottom, with icon and label.',
          eu: 'Fitxak behean, ikonoarekin eta testuarekin.',
        },
        android: {
          es: 'Barra inferior con la pestaña activa marcada en una píldora.',
          en: 'A bottom bar with the active tab marked by a pill.',
          eu: 'Beheko barra, fitxa aktiboa pilula batekin markatuta.',
        },
      },
      {
        title: { es: 'La acción principal', en: 'The main action', eu: 'Ekintza nagusia' },
        ios: {
          es: 'Un botón ancho dentro de la pantalla.',
          en: 'A wide button within the screen.',
          eu: 'Botoi zabal bat pantailaren barruan.',
        },
        android: {
          es: 'Un botón flotante en la esquina, siempre a mano.',
          en: 'A floating button in the corner, always within reach.',
          eu: 'Botoi flotatzaile bat izkinan, beti eskura.',
        },
      },
      {
        title: { es: 'Volver atrás', en: 'Going back', eu: 'Atzera egitea' },
        ios: {
          es: 'Deslizando desde el borde izquierdo o con la flecha de arriba.',
          en: 'By swiping from the left edge or with the arrow at the top.',
          eu: 'Ezkerreko ertzetik irristatuz edo goiko geziarekin.',
        },
        android: {
          es: 'Con el gesto o el botón «atrás» del propio sistema.',
          en: 'With the system’s own back gesture or button.',
          eu: 'Sistemaren beraren «atzera» keinuarekin edo botoiarekin.',
        },
      },
      {
        title: { es: 'Los avisos', en: 'Notifications', eu: 'Abisuak' },
        ios: {
          es: 'La app pide permiso la primera vez, con la ventana del sistema.',
          en: 'The app asks for permission the first time, in the system’s own dialogue.',
          eu: 'Appak baimena eskatzen du lehen aldian, sistemaren leihoarekin.',
        },
        android: {
          es: 'Se agrupan por tipos que el usuario puede silenciar uno a uno.',
          en: 'They are grouped into types the user can mute one by one.',
          eu: 'Motaka multzokatzen dira, eta erabiltzaileak banan-banan isilarazi ditzake.',
        },
      },
    ] as { title: Bi; ios: Bi; android: Bi }[],
    note: {
      es: 'Lo que no cambia: tu marca, tus contenidos y los datos, que son los mismos en los dos.',
      en: 'What does not change: your brand, your content and the data, which are the same on both.',
      eu: 'Aldatzen ez dena: zure marka, zure edukiak eta datuak, bietan berdinak baitira.',
    } as Bi,
  },

  // EU: revisar
  inside: {
    kicker: { es: 'Lo que va dentro', en: 'What goes inside', eu: 'Barruan doana' } as Bi,
    h2: {
      es: 'Lo que hace que una app sea una app',
      en: 'What makes an app an app',
      eu: 'App bat app egiten duena',
    } as Bi,
    intro: {
      es: 'Una app usa el teléfono entero, no solo la pantalla. Estas son las piezas que más se piden; ponemos las que tu negocio necesite, no todas por si acaso.',
      en: 'An app uses the whole phone, not just the screen. These are the parts people ask for most; we include the ones your business needs, not all of them just in case.',
      eu: 'App batek telefono osoa erabiltzen du, ez pantaila bakarrik. Hauek dira gehien eskatzen diren piezak; zure negozioak behar dituenak jartzen ditugu, ez denak badaezpada.',
    } as Bi,
    items: [
      {
        key: 'notif',
        title: { es: 'Notificaciones', en: 'Notifications', eu: 'Jakinarazpenak' },
        desc: {
          es: 'Avisos que llegan aunque la app esté cerrada: una cita, un pedido listo, un cambio de horario.',
          en: 'Alerts that arrive even when the app is closed: an appointment, an order that is ready, a change of hours.',
          eu: 'Appa itxita egon arren iristen diren abisuak: hitzordu bat, prest dagoen eskaera bat, ordutegi-aldaketa bat.',
        },
        ui: { es: 'Tu pista es en 1 hora', en: 'Your court is in 1 hour', eu: 'Zure pista ordubete barru da' },
      },
      {
        key: 'pay',
        title: { es: 'Pagos', en: 'Payments', eu: 'Ordainketak' },
        desc: {
          es: 'Cobro dentro de la app con los métodos del propio móvil, sin teclear la tarjeta cada vez.',
          en: 'Payment inside the app using the phone’s own methods, without typing the card in every time.',
          eu: 'Apparen barruko kobrantza, mugikorraren beraren metodoekin, aldi bakoitzean txartela idatzi gabe.',
        },
        ui: { es: 'Pago hecho', en: 'Payment made', eu: 'Ordainketa eginda' },
      },
      {
        key: 'map',
        title: { es: 'Mapa', en: 'Map', eu: 'Mapa' },
        desc: {
          es: 'Ubicación, rutas y lo que hay cerca, con el GPS del teléfono y el permiso del usuario.',
          en: 'Location, routes and what is nearby, using the phone’s GPS and the user’s permission.',
          eu: 'Kokapena, ibilbideak eta gertu dagoena, telefonoaren GPSarekin eta erabiltzailearen baimenarekin.',
        },
        ui: { es: 'A 350 m', en: '350 m away', eu: '350 m-ra' },
      },
      {
        key: 'cam',
        title: { es: 'Cámara', en: 'Camera', eu: 'Kamera' },
        desc: {
          es: 'Fotos, documentos o códigos QR leídos desde la propia app.',
          en: 'Photos, documents or QR codes read from within the app itself.',
          eu: 'Argazkiak, dokumentuak edo QR kodeak, appetik bertatik irakurrita.',
        },
        ui: { es: 'Código leído', en: 'Code read', eu: 'Kodea irakurrita' },
      },
      {
        key: 'off',
        title: { es: 'Modo sin conexión', en: 'Offline mode', eu: 'Konexiorik gabeko modua' },
        desc: {
          es: 'Lo importante se consulta sin cobertura, y lo que se haga se envía al volver la red.',
          en: 'The essentials can be viewed with no signal, and anything done is sent once the network is back.',
          eu: 'Garrantzitsuena estaldurarik gabe kontsulta daiteke, eta egindakoa sarea itzultzean bidaltzen da.',
        },
        ui: { es: 'Guardado · se enviará luego', en: 'Saved · will send later', eu: 'Gordeta · gero bidaliko da' },
      },
    ] as { key: string; title: Bi; desc: Bi; ui: Bi }[],
  },

  // EU: revisar
  road: {
    kicker: { es: 'El camino a la tienda', en: 'The road to the store', eu: 'Dendarako bidea' } as Bi,
    h2: {
      es: 'De la idea a publicada, en siete pasos',
      en: 'From idea to published, in seven steps',
      eu: 'Ideiatik argitaratzera, zazpi urratsetan',
    } as Bi,
    intro: {
      es: 'Hacer una app es un proyecto largo. Por eso va en orden, con una persona que te lo cuenta en cada paso y nada empezado sin tu visto bueno.',
      en: 'Building an app is a long project. That is why it runs in order, with one person keeping you informed at every step and nothing started without your approval.',
      eu: 'App bat egitea proiektu luzea da. Horregatik doa ordenan, urrats bakoitzean azaltzen dizun pertsona batekin eta zure oniritzirik gabe ezer hasi gabe.',
    } as Bi,
    stops: [
      {
        title: { es: 'Idea', en: 'Idea', eu: 'Ideia' },
        desc: {
          es: 'Nos cuentas qué problema resuelve y para quién. Si con una web basta, te lo decimos aquí.',
          en: 'You tell us what problem it solves and for whom. If a website is enough, this is where we say so.',
          eu: 'Zer arazo konpontzen duen eta norentzat kontatzen diguzu. Web batekin nahikoa bada, hemen esaten dizugu.',
        },
      },
      {
        title: { es: 'Plan y presupuesto cerrado', en: 'Plan and fixed quote', eu: 'Plana eta aurrekontu itxia' },
        desc: {
          es: 'Definimos qué hace la primera versión y te lo damos por escrito, con su plazo, antes de empezar.',
          en: 'We define what the first version does and give it to you in writing, with its timeline, before we start.',
          eu: 'Lehen bertsioak zer egiten duen zehazten dugu eta idatziz ematen dizugu, bere epearekin, hasi aurretik.',
        },
      },
      {
        title: { es: 'Diseño', en: 'Design', eu: 'Diseinua' },
        desc: {
          es: 'Dibujamos las pantallas y un prototipo que puedes tocar en tu móvil.',
          en: 'We draw the screens and a prototype you can tap through on your own phone.',
          eu: 'Pantailak marrazten ditugu, eta zure mugikorrean uki dezakezun prototipo bat.',
        },
      },
      {
        title: { es: 'Desarrollo', en: 'Development', eu: 'Garapena' },
        desc: {
          es: 'Programamos la app para iPhone y Android.',
          en: 'We build the app for iPhone and Android.',
          eu: 'Appa iPhone eta Androiderako programatzen dugu.',
        },
      },
      {
        title: { es: 'Pruebas', en: 'Testing', eu: 'Probak' },
        desc: {
          es: 'La probamos en teléfonos reales y corregimos lo que falle.',
          en: 'We test it on real phones and fix whatever fails.',
          eu: 'Benetako telefonoetan probatzen dugu, eta huts egiten duena zuzentzen dugu.',
        },
      },
      {
        title: {
          es: 'Revisión de Apple y Google',
          en: 'Apple and Google review',
          eu: 'Apple eta Googleren berrikuspena',
        },
        desc: {
          es: 'Preparamos las fichas, las capturas y los textos legales, y la enviamos. Cada tienda decide si la aprueba y cuánto tarda.',
          en: 'We prepare the listings, screenshots and legal texts, and submit it. Each store decides whether to approve it and how long that takes.',
          eu: 'Fitxak, pantaila-argazkiak eta lege-testuak prestatzen ditugu, eta bidali egiten dugu. Denda bakoitzak erabakitzen du onartzen duen eta zenbat behar duen.',
        },
      },
      {
        title: { es: 'Publicada', en: 'Published', eu: 'Argitaratuta' },
        desc: {
          es: 'Ya se puede descargar. A partir de aquí vienen las actualizaciones y las mejoras.',
          en: 'It can now be downloaded. From here on come the updates and improvements.',
          eu: 'Dagoeneko deskarga daiteke. Hemendik aurrera eguneratzeak eta hobekuntzak datoz.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    /** Rótulo de la ficha de tienda de ejemplo que cierra el camino. */
    store: { es: 'Disponible en las tiendas', en: 'Available on the stores', eu: 'Dendetan eskuragarri' } as Bi,
    get: { es: 'Obtener', en: 'Get', eu: 'Lortu' } as Bi,
  },

  // EU: revisar
  fit: {
    kicker: { es: 'Antes de empezar', en: 'Before you start', eu: 'Hasi aurretik' } as Bi,
    h2: {
      es: '¿De verdad necesitas una app?',
      en: 'Do you really need an app?',
      eu: 'Benetan behar al duzu app bat?',
    } as Bi,
    intro: {
      es: 'Una app lleva más trabajo de hacer y de mantener que una web. Preferimos decírtelo antes de empezar.',
      en: 'An app takes more work to build and to maintain than a website. We would rather tell you before we start.',
      eu: 'App batek web batek baino lan gehiago eskatzen du egiteko eta mantentzeko. Nahiago dugu hasi aurretik esan.',
    } as Bi,
    items: [
      {
        title: { es: 'Tiene sentido una app', en: 'An app makes sense', eu: 'App batek zentzua du' },
        desc: {
          es: 'Si tus clientes la van a abrir a menudo, o si necesitas avisos, cámara, GPS o que funcione sin cobertura.',
          en: 'If your customers will open it often, or if you need alerts, the camera, GPS or for it to work with no signal.',
          eu: 'Zure bezeroek maiz irekiko badute, edo abisuak, kamera, GPSa edo estaldurarik gabe ibiltzea behar baduzu.',
        },
      },
      {
        title: { es: 'Te basta una web', en: 'A website is enough', eu: 'Web batekin nahikoa duzu' },
        desc: {
          es: 'Si es para informar, recibir contactos o vender de vez en cuando. Una buena web se abre en cualquier móvil sin instalar nada.',
          en: 'If it is to inform, receive enquiries or sell now and then. A good website opens on any phone with nothing to install.',
          eu: 'Informatzeko, kontaktuak jasotzeko edo noizean behin saltzeko bada. Web on bat edozein mugikorretan irekitzen da, ezer instalatu gabe.',
        },
      },
      {
        title: { es: 'El punto intermedio', en: 'The middle ground', eu: 'Erdibidea' },
        desc: {
          es: 'Una web que se añade a la pantalla de inicio y se comporta casi como una app. Menos trabajo y una sola versión que mantener.',
          en: 'A website that can be added to the home screen and behaves almost like an app. Less work and a single version to maintain.',
          eu: 'Hasierako pantailara gehitzen den eta ia app batek bezala jokatzen duen web bat. Lan gutxiago eta mantendu beharreko bertsio bakarra.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
};

/** Página «SEO y posicionamiento» (components/servicios/Seo.astro). */
export const SVC_SEO = {
  // EU: revisar
  hero: {
    h1: [
      { es: 'Cómo te ve', en: 'How Google', eu: 'Nola ikusten zaituen' },
      { es: 'Google', en: 'sees you', eu: 'Googlek' },
    ] as [Bi, Bi],
    lead: {
      es: 'Google no ve tu web como la ves tú: lee su código. Trabajamos lo que lee, desde los títulos y los textos hasta la estructura y la velocidad, para que entienda qué ofreces y a quién.',
      en: 'Google does not see your website the way you do: it reads its code. We work on what it reads, from titles and copy to structure and speed, so it understands what you offer and to whom.',
      eu: 'Googlek ez du zure weba zuk bezala ikusten: haren kodea irakurtzen du. Irakurtzen duena lantzen dugu, izenburuetatik eta testuetatik egiturara eta abiadurara, zer eskaintzen duzun eta nori ulertu dezan.',
    } as Bi,
    cta: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' } as Bi,
    hint: {
      es: 'Baja y pasa la web de ejemplo por rayos X',
      en: 'Scroll down and X-ray the sample website',
      eu: 'Jaitsi eta pasatu adibideko weba X izpietatik',
    } as Bi,
    demoLabel: {
      es: 'Demostración: una web de ejemplo y, debajo, lo que Google lee en ella',
      en: 'Demo: a sample website and, underneath, what Google reads in it',
      eu: 'Erakustaldia: adibideko web bat eta, azpian, Googlek bertan irakurtzen duena',
    } as Bi,
    human: { es: 'Así la ve una persona', en: 'How a person sees it', eu: 'Horrela ikusten du pertsona batek' } as Bi,
    robot: { es: 'Así la lee Google', en: 'How Google reads it', eu: 'Horrela irakurtzen du Googlek' } as Bi,
    /** Lo que deja ver el escáner, en el orden en que aparece. */
    reads: [
      { es: 'Título', en: 'Title', eu: 'Izenburua' },
      { es: 'Descripción', en: 'Description', eu: 'Deskribapena' },
      { es: 'Encabezados', en: 'Headings', eu: 'Goiburuak' },
      { es: 'Textos alternativos', en: 'Alt text', eu: 'Testu alternatiboak' },
      { es: 'Datos estructurados', en: 'Structured data', eu: 'Datu egituratuak' },
      { es: 'Velocidad', en: 'Speed', eu: 'Abiadura' },
    ] as Bi[],
  },
  // EU: revisar
  /** Negocio ficticio de las demos. */
  mock: {
    name: 'Fisioterapia Llorente',
    url: 'fisiollorente.example',
    nav: [
      { es: 'Inicio', en: 'Home', eu: 'Hasiera' },
      { es: 'Tratamientos', en: 'Treatments', eu: 'Tratamenduak' },
      { es: 'Equipo', en: 'Team', eu: 'Taldea' },
      { es: 'Contacto', en: 'Contact', eu: 'Kontaktua' },
    ] as Bi[],
    h1: { es: 'Fisioterapia en Valladolid', en: 'Physiotherapy in Valladolid', eu: 'Fisioterapia Valladoliden' } as Bi,
    sub: {
      es: 'Tratamos el dolor de espalda, las lesiones deportivas y el suelo pélvico.',
      en: 'We treat back pain, sports injuries and the pelvic floor.',
      eu: 'Bizkarreko mina, kirol-lesioak eta zoru pelbikoa tratatzen ditugu.',
    } as Bi,
    button: { es: 'Pedir cita', en: 'Book a visit', eu: 'Hitzordua eskatu' } as Bi,
    services: [
      { es: 'Dolor de espalda', en: 'Back pain', eu: 'Bizkarreko mina' },
      { es: 'Lesiones deportivas', en: 'Sports injuries', eu: 'Kirol-lesioak' },
      { es: 'Suelo pélvico', en: 'Pelvic floor', eu: 'Zoru pelbikoa' },
    ] as Bi[],
    address: 'Calle del Olmo 14 · Valladolid',
    hours: {
      es: 'Lunes a viernes, de 9:00 a 20:00',
      en: 'Monday to Friday, 9:00 to 20:00',
      eu: 'Astelehenetik ostiralera, 9:00etatik 20:00etara',
    } as Bi,
    title: {
      es: 'Fisioterapia en Valladolid | Fisioterapia Llorente',
      en: 'Physiotherapy in Valladolid | Fisioterapia Llorente',
      eu: 'Fisioterapia Valladoliden | Fisioterapia Llorente',
    } as Bi,
    description: {
      es: 'Fisioterapeutas en Valladolid. Dolor de espalda, lesiones deportivas y suelo pélvico. Pide cita.',
      en: 'Physiotherapists in Valladolid. Back pain, sports injuries and pelvic floor. Book a visit.',
      eu: 'Fisioterapeutak Valladoliden. Bizkarreko mina, kirol-lesioak eta zoru pelbikoa. Eskatu hitzordua.',
    } as Bi,
    alt: {
      es: 'Sala de tratamiento con una camilla',
      en: 'Treatment room with a couch',
      eu: 'Tratamendu-gela, ohatila batekin',
    } as Bi,
    kind: { es: 'Fisioterapeuta', en: 'Physiotherapist', eu: 'Fisioterapeuta' } as Bi,
    speed: { es: 'velocidad', en: 'speed', eu: 'abiadura' } as Bi,
    light: { es: 'Página ligera', en: 'Lightweight page', eu: 'Orri arina' } as Bi,
    open: { es: 'Abierto · Cierra a las 20:00', en: 'Open · Closes at 20:00', eu: 'Irekita · 20:00etan ixten du' } as Bi,
    actions: [
      { es: 'Cómo llegar', en: 'Directions', eu: 'Nola iritsi' },
      { es: 'Llamar', en: 'Call', eu: 'Deitu' },
      { es: 'Sitio web', en: 'Website', eu: 'Webgunea' },
    ] as Bi[],
  },
  // EU: revisar
  result: {
    kicker: { es: 'Anatomía de un resultado', en: 'Anatomy of a result', eu: 'Emaitza baten anatomia' } as Bi,
    h2: {
      es: 'Lo que se lee antes de entrar en tu web',
      en: 'What people read before they visit your site',
      eu: 'Zure webera sartu aurretik irakurtzen dena',
    } as Bi,
    intro: {
      es: 'Antes de visitarte, la gente te lee en la página de resultados. Cada parte sale de algo que se puede trabajar. Pulsa cada una.',
      en: 'Before they visit you, people read you on the results page. Each part comes from something that can be worked on. Select each one.',
      eu: 'Zu bisitatu aurretik, jendeak emaitzen orrian irakurtzen zaitu. Zati bakoitza landu daitekeen zerbaitetik dator. Sakatu bakoitza.',
    } as Bi,
    label: { es: 'Partes del resultado', en: 'Parts of the result', eu: 'Emaitzaren zatiak' } as Bi,
    path: { es: 'tratamientos', en: 'treatments', eu: 'tratamenduak' } as Bi,
    parts: [
      {
        title: { es: 'Nombre y dirección', en: 'Name and address', eu: 'Izena eta helbidea' },
        desc: {
          es: 'El nombre del sitio y la ruta de la página. Una dirección corta y legible dice de qué va antes de pulsar.',
          en: 'The site name and the page path. A short, readable address says what the page is about before anyone clicks.',
          eu: 'Gunearen izena eta orriaren bidea. Helbide labur eta irakurgarri batek orria zertaz den esaten du sakatu aurretik.',
        },
      },
      {
        title: { es: 'Título', en: 'Title', eu: 'Izenburua' },
        desc: {
          es: 'Es lo primero que se lee y lo que se pulsa. Sale del título de la página: uno por página, distinto en cada una.',
          en: 'It is the first thing people read and the thing they click. It comes from the page title: one per page, different on each.',
          eu: 'Irakurtzen den lehen gauza da, eta sakatzen dena. Orriaren izenburutik dator: orri bakoitzeko bat, bakoitzean desberdina.',
        },
      },
      {
        title: { es: 'Descripción', en: 'Description', eu: 'Deskribapena' },
        desc: {
          es: 'El resumen de debajo. Google puede usar la que escribimos o elegir otro fragmento de la página, así que el texto también tiene que estar bien.',
          en: 'The summary underneath. Google may use the one we write or pick another fragment of the page, so the copy itself has to be good too.',
          eu: 'Azpiko laburpena. Googlek guk idatzitakoa erabil dezake, edo orriko beste zati bat aukeratu; beraz, testuak ere ondo egon behar du.',
        },
      },
      {
        title: { es: 'Enlaces del sitio', en: 'Site links', eu: 'Guneko estekak' },
        desc: {
          es: 'Los accesos a otras páginas. Google decide si los muestra; una web con una estructura clara se lo pone fácil.',
          en: 'Shortcuts to other pages. Google decides whether to show them; a website with a clear structure makes that easy.',
          eu: 'Beste orrietarako sarbideak. Googlek erabakitzen du erakutsi ala ez; egitura argia duen web batek erraz jartzen dio.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  local: {
    kicker: { es: 'SEO local', en: 'Local SEO', eu: 'Tokiko SEOa' } as Bi,
    h2: { es: 'Que te encuentren en el mapa', en: 'Being found on the map', eu: 'Mapan aurki zaitzaten' } as Bi,
    intro: {
      es: 'Si atiendes en un sitio, parte de las búsquedas se resuelven en el mapa. Ahí cuenta tu ficha de empresa, y que diga lo mismo que tu web.',
      en: 'If you serve customers at a location, some searches are answered on the map. What counts there is your business profile, and that it says the same as your website.',
      eu: 'Leku jakin batean artatzen baduzu, bilaketa batzuk mapan ebazten dira. Han zure enpresa-fitxak balio du, eta zure webak dioen gauza bera esateak.',
    } as Bi,
    mapLabel: {
      es: 'Mapa de ejemplo con una chincheta y la ficha de empresa',
      en: 'Sample map with a pin and the business profile',
      eu: 'Adibideko mapa, txintxeta batekin eta enpresa-fitxarekin',
    } as Bi,
    points: [
      {
        title: { es: 'Los mismos datos en todas partes', en: 'The same details everywhere', eu: 'Datu berak leku guztietan' },
        desc: {
          es: 'Nombre, dirección, teléfono y horario iguales en la web, en la ficha y en los directorios.',
          en: 'Name, address, phone and opening hours identical on the website, the profile and directories.',
          eu: 'Izena, helbidea, telefonoa eta ordutegia berdinak webean, fitxan eta direktorioetan.',
        },
      },
      {
        title: { es: 'Una ficha completa', en: 'A complete profile', eu: 'Fitxa osoa' },
        desc: {
          es: 'Categoría, servicios, fotos y horario al día. Te explicamos qué rellenar y cómo mantenerla.',
          en: 'Category, services, photos and up-to-date hours. We explain what to fill in and how to keep it current.',
          eu: 'Kategoria, zerbitzuak, argazkiak eta ordutegia egunean. Zer bete eta nola mantendu azaltzen dizugu.',
        },
      },
      {
        title: { es: 'Reseñas de verdad', en: 'Genuine reviews', eu: 'Benetako iritziak' },
        desc: {
          es: 'Las escriben tus clientes, no nosotros. Te contamos cómo pedirlas sin saltarte las normas.',
          en: 'Your customers write them, not us. We tell you how to ask for them without breaking the rules.',
          eu: 'Zure bezeroek idazten dituzte, ez guk. Arauak hautsi gabe nola eskatu kontatzen dizugu.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  content: {
    kicker: { es: 'Contenido', en: 'Content', eu: 'Edukia' } as Bi,
    h2: {
      es: 'De las preguntas de tus clientes a las páginas de tu web',
      en: 'From your customers’ questions to the pages of your site',
      eu: 'Zure bezeroen galderetatik zure webeko orrietara',
    } as Bi,
    intro: {
      es: 'La gente no busca con tus palabras, busca con las suyas. Recogemos las preguntas que te hacen, las agrupamos por tema y cada grupo se convierte en una página que las responde.',
      en: 'People do not search in your words, they search in their own. We collect the questions you are asked, group them by topic, and each group becomes a page that answers them.',
      eu: 'Jendeak ez du zure hitzekin bilatzen, bereekin baizik. Egiten dizkizuten galderak biltzen ditugu, gaika multzokatzen ditugu, eta multzo bakoitza haiei erantzuten dien orri bihurtzen da.',
    } as Bi,
    demoLabel: {
      es: 'Demostración: preguntas de clientes agrupadas en tres páginas',
      en: 'Demo: customer questions grouped into three pages',
      eu: 'Erakustaldia: bezeroen galderak hiru orritan multzokatuta',
    } as Bi,
    page: { es: 'Página', en: 'Page', eu: 'Orria' } as Bi,
    mix: { es: 'Volver a mezclar', en: 'Shuffle again', eu: 'Berriro nahastu' } as Bi,
    group: { es: 'Agrupar', en: 'Group', eu: 'Multzokatu' } as Bi,
    groups: [
      {
        title: { es: 'Dolor de espalda', en: 'Back pain', eu: 'Bizkarreko mina' },
        questions: [
          { es: '¿Qué hago si me duele la espalda al levantarme?', en: 'What do I do if my back hurts when I get up?', eu: 'Zer egin dezaket jaikitzean bizkarra mintzen bazait?' },
          { es: '¿Fisio o médico para una contractura?', en: 'Physio or doctor for a muscle knot?', eu: 'Fisioa ala medikua kontraktura baterako?' },
          { es: '¿Sirve el calor para la lumbalgia?', en: 'Does heat help with lower back pain?', eu: 'Beroak balio du lunbalgiarako?' },
        ],
      },
      {
        title: { es: 'Lesiones deportivas', en: 'Sports injuries', eu: 'Kirol-lesioak' },
        questions: [
          { es: '¿Cuándo puedo volver a correr tras un esguince?', en: 'When can I run again after a sprain?', eu: 'Noiz has naiteke berriro korrika bihurritu baten ondoren?' },
          { es: '¿Tratáis lesiones de pádel?', en: 'Do you treat padel injuries?', eu: 'Padel-lesioak tratatzen dituzue?' },
          { es: '¿Vendaje o reposo?', en: 'Strapping or rest?', eu: 'Bendajea ala atsedena?' },
        ],
      },
      {
        title: { es: 'Primera visita', en: 'First visit', eu: 'Lehen bisita' },
        questions: [
          { es: '¿Hace falta volante del médico?', en: 'Do I need a doctor’s referral?', eu: 'Medikuaren bolantea behar da?' },
          { es: '¿Qué ropa llevo?', en: 'What should I wear?', eu: 'Zer arropa eraman behar dut?' },
          { es: '¿Se puede aparcar cerca?', en: 'Is there parking nearby?', eu: 'Gertu aparka daiteke?' },
        ],
      },
    ] as { title: Bi; questions: Bi[] }[],
  },
  // EU: revisar
  track: {
    kicker: { es: 'Seguimiento', en: 'Tracking', eu: 'Jarraipena' } as Bi,
    h2: { es: 'Qué se mira y cómo se lee', en: 'What we look at and how to read it', eu: 'Zer begiratzen den eta nola irakurtzen den' } as Bi,
    intro: {
      es: 'El SEO no se nota de un día para otro, así que hay que medirlo. Te enseñamos los datos de las herramientas de medición y te explicamos qué significan.',
      en: 'SEO does not show overnight, so it has to be measured. We show you the data from the measurement tools and explain what it means.',
      eu: 'SEOa ez da egun batetik bestera nabaritzen; beraz, neurtu egin behar da. Neurketa-tresnen datuak erakusten dizkizugu, eta zer esan nahi duten azaltzen dizugu.',
    } as Bi,
    report: { es: 'Informe de ejemplo', en: 'Sample report', eu: 'Adibideko txostena' } as Bi,
    series: { es: 'Visitas desde buscadores', en: 'Visits from search', eu: 'Bilatzaileetatik datozen bisitak' } as Bi,
    mark: { es: 'Cambio publicado', en: 'Change published', eu: 'Argitaratutako aldaketa' } as Bi,
    axis: { es: 'Tiempo', en: 'Time', eu: 'Denbora' } as Bi,
    note: {
      es: 'Dibujo de ejemplo, sin datos reales. Las visitas suben y bajan: se mira la tendencia, no un día suelto.',
      en: 'Sample drawing, no real data. Visits go up and down: what matters is the trend, not a single day.',
      eu: 'Adibideko marrazkia, benetako daturik gabe. Bisitak igo eta jaitsi egiten dira: joerari begiratzen zaio, ez egun solte bati.',
    } as Bi,
    items: [
      {
        title: { es: 'Por qué búsquedas apareces', en: 'Which searches you appear for', eu: 'Zein bilaketatan agertzen zaren' },
        desc: {
          es: 'Las palabras con las que la gente llega a verte en los resultados.',
          en: 'The words people use when you show up in the results.',
          eu: 'Jendeak erabiltzen dituen hitzak, emaitzetan agertzen zarenean.',
        },
      },
      {
        title: { es: 'Cuántas veces te pulsan', en: 'How often you get clicked', eu: 'Zenbat aldiz sakatzen zaituzten' },
        desc: {
          es: 'Aparecer no basta: se mira cuánta gente entra.',
          en: 'Appearing is not enough: we look at how many people come in.',
          eu: 'Agertzea ez da nahikoa: zenbat jende sartzen den begiratzen da.',
        },
      },
      {
        title: { es: 'Qué páginas reciben visitas', en: 'Which pages get visits', eu: 'Zein orrik jasotzen dituzten bisitak' },
        desc: {
          es: 'Para saber qué contenido funciona y cuál hay que mejorar.',
          en: 'To know which content works and which needs improving.',
          eu: 'Zein edukik funtzionatzen duen eta zein hobetu behar den jakiteko.',
        },
      },
      {
        title: { es: 'Qué hace quien llega', en: 'What visitors do', eu: 'Zer egiten duen iristen denak' },
        desc: {
          es: 'Si llama, escribe o pide cita. Es lo que le importa al negocio.',
          en: 'Whether they call, write or book. That is what matters to the business.',
          eu: 'Deitzen duen, idazten duen edo hitzordua eskatzen duen. Hori da negozioari axola zaiona.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
  },
  // EU: revisar
  honest: {
    kicker: { es: 'Lo que no hacemos', en: 'What we don’t do', eu: 'Egiten ez duguna' } as Bi,
    h2: { es: 'Sin número uno prometido', en: 'No promised number one', eu: 'Lehen posturik agindu gabe' } as Bi,
    intro: {
      es: 'Nadie controla los resultados de Google. Quien te garantice una posición o un plazo te está vendiendo algo que no depende de él.',
      en: 'Nobody controls Google’s results. Anyone who guarantees you a position or a deadline is selling something that is not theirs to give.',
      eu: 'Inork ez ditu Googleren emaitzak kontrolatzen. Postu bat edo epe bat bermatzen dizunak bere esku ez dagoen zerbait saltzen dizu.',
    } as Bi,
    noTitle: { es: 'Lo que no vas a oírnos', en: 'What you won’t hear from us', eu: 'Guri entzungo ez diguzuna' } as Bi,
    yesTitle: { es: 'Lo que sí hacemos', en: 'What we do', eu: 'Egiten duguna' } as Bi,
    no: [
      { es: 'Prometer el primer puesto', en: 'Promising first place', eu: 'Lehen postua agintzea' },
      { es: 'Dar plazos mágicos', en: 'Giving magic deadlines', eu: 'Epe magikoak ematea' },
      { es: 'Comprar enlaces o usar trucos que Google penaliza', en: 'Buying links or using tricks Google penalises', eu: 'Estekak erostea edo Googlek zigortzen dituen trikimailuak erabiltzea' },
      { es: 'Escribir textos de relleno para robots', en: 'Writing filler copy for robots', eu: 'Robotentzako betegarri-testuak idaztea' },
    ] as Bi[],
    yes: [
      { es: 'Explicarte qué se va a trabajar y por qué', en: 'Explaining what will be worked on and why', eu: 'Zer landuko den eta zergatik azaltzea' },
      { es: 'Dejar la web técnicamente en orden', en: 'Getting the website technically in order', eu: 'Weba teknikoki txukun uztea' },
      { es: 'Escribir contenido útil para quien busca', en: 'Writing content that is useful to the person searching', eu: 'Bilatzen duenarentzat eduki erabilgarria idaztea' },
      { es: 'Enseñarte los datos y decirte qué significan', en: 'Showing you the data and telling you what it means', eu: 'Datuak erakustea eta zer esan nahi duten esatea' },
    ] as Bi[],
  },
};

/**
 * «Mantenimiento web»: la sala de máquinas. El negocio de las demos es
 * ficticio (una clínica veterinaria) y va siempre rotulado como ejemplo.
 */
export const SVC_CARE = {
  /** Nombre y dirección del negocio de las demos. */
  site: { name: 'Clínica Veterinaria Robledo', url: 'clinicarobledo.example' },
  // EU: revisar
  hero: {
    h1: [
      { es: 'La sala de máquinas', en: 'The engine room', eu: 'Zure webaren' },
      { es: 'de tu web', en: 'of your website', eu: 'atzealdea' },
    ] as [Bi, Bi],
    lead: {
      es: 'Una web no se acaba el día que se publica. Nos ocupamos de las actualizaciones, las copias de seguridad y los cambios, para que siga funcionando sin que tengas que estar pendiente.',
      en: 'A website is not finished the day it goes live. We look after the updates, the backups and the changes, so it keeps working without you having to watch over it.',
      eu: 'Web bat ez da argitaratzen den egunean amaitzen. Eguneratzeez, segurtasun-kopiez eta aldaketez arduratzen gara, zu adi egon beharrik gabe funtzionatzen jarrai dezan.',
    } as Bi,
    cta: { es: 'Cuéntanos cómo está tu web', en: 'Tell us how your website is doing', eu: 'Kontaiguzu zure weba nola dagoen' } as Bi,
    hint: {
      es: 'Mira cómo se encienden las luces del panel de ejemplo',
      en: 'Watch the lights come on in the example panel',
      eu: 'Begiratu nola pizten diren adibideko paneleko argiak',
    } as Bi,
    demoLabel: { es: 'Panel de estado de ejemplo', en: 'Example status panel', eu: 'Adibideko egoera-panela' } as Bi,
    title: { es: 'Panel de estado', en: 'Status panel', eu: 'Egoera-panela' } as Bi,
    pulse: { es: 'Pulso de la web', en: 'Website pulse', eu: 'Webaren pultsua' } as Bi,
    lights: [
      {
        label: { es: 'Web en línea', en: 'Website online', eu: 'Weba linean' },
        state: { es: 'Responde', en: 'Responding', eu: 'Erantzuten du' },
      },
      {
        label: { es: 'Certificado SSL', en: 'SSL certificate', eu: 'SSL ziurtagiria' },
        state: { es: 'Válido', en: 'Valid', eu: 'Baliozkoa' },
      },
      {
        label: { es: 'Copia de seguridad', en: 'Backup', eu: 'Segurtasun-kopia' },
        state: { es: 'Hecha a las 03:00', en: 'Done at 03:00', eu: '03:00etan egina' },
      },
      {
        label: { es: 'Actualizaciones', en: 'Updates', eu: 'Eguneratzeak' },
        state: { es: 'Al día', en: 'Up to date', eu: 'Egunean' },
      },
    ] as { label: Bi; state: Bi }[],
    foot: { es: 'Todo en orden', en: 'All in order', eu: 'Dena ondo' } as Bi,
  },
  // EU: revisar
  back: {
    kicker: { es: 'Volver a ayer', en: 'Back to yesterday', eu: 'Atzora itzuli' } as Bi,
    h2: {
      es: 'Si algo se rompe, hay una copia a la que volver',
      en: 'If something breaks, there is a copy to go back to',
      eu: 'Zerbait hausten bada, bada itzultzeko kopia bat',
    } as Bi,
    intro: {
      es: 'Hacemos una copia de seguridad de tu web cada día. Si un cambio sale mal, se recupera la versión anterior. Pruébalo con la web de ejemplo: arrastra el tiempo hacia atrás, o usa las flechas del teclado.',
      en: 'We back up your website every day. If a change goes wrong, the previous version is brought back. Try it with the example website: drag time backwards, or use the arrow keys.',
      eu: 'Zure webaren segurtasun-kopia bat egiten dugu egunero. Aldaketa bat gaizki ateratzen bada, aurreko bertsioa berreskuratzen da. Probatu adibideko webarekin: eraman denbora atzera, edo erabili teklatuko geziak.',
    } as Bi,
    tag: { es: 'Urgencias y consulta diaria', en: 'Emergencies and daily appointments', eu: 'Larrialdiak eta eguneroko kontsulta' } as Bi,
    headline: { es: 'Cuidamos de quien te espera en casa', en: 'We care for whoever is waiting at home', eu: 'Etxean zain duzuna zaintzen dugu' } as Bi,
    btn: { es: 'Pedir cita', en: 'Book an appointment', eu: 'Hitzordua eskatu' } as Bi,
    tiles: [
      { es: 'Vacunas', en: 'Vaccinations', eu: 'Txertoak' },
      { es: 'Cirugía', en: 'Surgery', eu: 'Kirurgia' },
      { es: 'Peluquería', en: 'Grooming', eu: 'Ile-apaindegia' },
    ] as Bi[],
    error: {
      es: 'Error: no se ha podido cargar la página',
      en: 'Error: the page could not be loaded',
      eu: 'Errorea: ezin izan da orria kargatu',
    } as Bi,
    slider: { es: 'Momento del día', en: 'Time of day', eu: 'Eguneko unea' } as Bi,
    stops: [
      { time: '03:00', label: { es: 'Copia de anoche', en: 'Last night’s backup', eu: 'Bart gaueko kopia' } },
      { time: '08:30', label: { es: 'Todo funciona', en: 'Everything works', eu: 'Dena dabil' } },
      { time: '10:15', label: { es: 'Todo funciona', en: 'Everything works', eu: 'Dena dabil' } },
      { time: '11:40', label: { es: 'Un cambio rompe la portada', en: 'A change breaks the home page', eu: 'Aldaketa batek azala hausten du' } },
      { time: '12:05', label: { es: 'Ahora: la web está rota', en: 'Now: the website is broken', eu: 'Orain: weba hautsita dago' } },
    ] as { time: string; label: Bi }[],
    restore: { es: 'Restaurar la copia de anoche', en: 'Restore last night’s backup', eu: 'Berreskuratu bart gaueko kopia' } as Bi,
    restored: {
      es: 'Web restaurada con la copia de anoche',
      en: 'Website restored from last night’s backup',
      eu: 'Weba bart gaueko kopiarekin berreskuratu da',
    } as Bi,
    note: {
      es: 'No podemos prometer que nunca falle nada. Sí que haya una vuelta atrás.',
      en: 'We cannot promise that nothing will ever fail. We can make sure there is a way back.',
      eu: 'Ezin dugu agindu inoiz ezer ez dela hutsik egingo. Bai, ordea, atzera egiteko bidea egongo dela.',
    } as Bi,
  },
  // EU: revisar
  change: {
    kicker: { es: 'Cómo pides un cambio', en: 'How you ask for a change', eu: 'Nola eskatu aldaketa bat' } as Bi,
    h2: {
      es: 'Nos lo escribes y lo cambiamos nosotros',
      en: 'You write to us and we make the change',
      eu: 'Idatzi iezaguzu, eta guk aldatuko dugu',
    } as Bi,
    intro: {
      es: 'No tienes que aprender a manejar ningún programa. Nos dices qué hay que cambiar, por WhatsApp o por correo, y lo dejamos hecho en la web.',
      en: 'You do not have to learn any software. You tell us what needs changing, by WhatsApp or by email, and we get it done on the website.',
      eu: 'Ez duzu programarik erabiltzen ikasi behar. Esaguzu zer aldatu behar den, WhatsAppez edo posta elektronikoz, eta webean eginda utziko dugu.',
    } as Bi,
    msgTitle: { es: 'Tu mensaje', en: 'Your message', eu: 'Zure mezua' } as Bi,
    msg: {
      es: 'Hola. Los sábados de agosto cerramos. ¿Podéis ponerlo en la web?',
      en: 'Hi. We are closed on Saturdays in August. Could you put that on the website?',
      eu: 'Kaixo. Abuztuko larunbatetan itxita egongo gara. Jar dezakezue webean?',
    } as Bi,
    reply: { es: 'Hecho. Ya está cambiado.', en: 'Done. It has been changed.', eu: 'Eginda. Aldatuta dago.' } as Bi,
    webTitle: { es: 'En la web', en: 'On the website', eu: 'Webean' } as Bi,
    hours: { es: 'Horario', en: 'Opening hours', eu: 'Ordutegia' } as Bi,
    rows: [
      {
        day: { es: 'Lunes a viernes', en: 'Monday to Friday', eu: 'Astelehenetik ostiralera' },
        hours: { es: '9:30 – 20:00', en: '9:30 – 20:00', eu: '9:30 – 20:00' },
      },
      {
        day: { es: 'Sábados', en: 'Saturdays', eu: 'Larunbatak' },
        hours: { es: '10:00 – 14:00', en: '10:00 – 14:00', eu: '10:00 – 14:00' },
      },
      {
        day: { es: 'Sábados de agosto', en: 'Saturdays in August', eu: 'Abuztuko larunbatak' },
        hours: { es: 'Cerrado', en: 'Closed', eu: 'Itxita' },
      },
    ] as { day: Bi; hours: Bi }[],
    changed: { es: 'Cambiado', en: 'Changed', eu: 'Aldatuta' } as Bi,
  },
  // EU: revisar
  watch: {
    kicker: { es: 'Qué revisamos', en: 'What we check', eu: 'Zer berrikusten dugun' } as Bi,
    h2: {
      es: 'Lo que tiene que seguir funcionando',
      en: 'What has to keep working',
      eu: 'Funtzionatzen jarraitu behar duena',
    } as Bi,
    intro: {
      es: 'Casi nada de esto se ve desde fuera, hasta que falla. Por eso conviene que alguien lo revise.',
      en: 'Almost none of this is visible from outside, until it fails. That is why someone should check it.',
      eu: 'Honetatik ia ezer ez da kanpotik ikusten, huts egin arte. Horregatik komeni da norbaitek berrikustea.',
    } as Bi,
    items: [
      {
        icon: 'globe',
        title: { es: 'Que la web responda', en: 'That the website responds', eu: 'Webak erantzutea' },
        desc: {
          es: 'Una web caída no avisa: quien entra ve un error y se va a otra.',
          en: 'A website that is down gives no warning: visitors see an error and go elsewhere.',
          eu: 'Eroritako web batek ez du abisatzen: sartzen denak errore bat ikusi eta beste batera joaten da.',
        },
      },
      {
        icon: 'lock',
        title: { es: 'El certificado', en: 'The certificate', eu: 'Ziurtagiria' },
        desc: {
          es: 'Es el candado del navegador. Si caduca, la web aparece como «no segura».',
          en: 'It is the padlock in the browser. If it expires, the website shows as “not secure”.',
          eu: 'Nabigatzaileko giltzarrapoa da. Iraungitzen bada, weba «ez segurua» gisa agertzen da.',
        },
      },
      {
        icon: 'copy',
        title: { es: 'Las copias de seguridad', en: 'The backups', eu: 'Segurtasun-kopiak' },
        desc: {
          es: 'Una copia cada día, para poder volver atrás si algo sale mal.',
          en: 'A copy every day, so there is a way back if something goes wrong.',
          eu: 'Kopia bat egunero, zerbait gaizki ateratzen bada atzera egin ahal izateko.',
        },
      },
      {
        icon: 'update',
        title: { es: 'Las actualizaciones', en: 'The updates', eu: 'Eguneratzeak' },
        desc: {
          es: 'Lo que hace funcionar la web publica correcciones de seguridad. Hay que aplicarlas.',
          en: 'The software a website runs on releases security fixes. They need to be applied.',
          eu: 'Weba dabilen softwareak segurtasun-zuzenketak argitaratzen ditu. Aplikatu egin behar dira.',
        },
      },
      {
        icon: 'form',
        title: { es: 'Los formularios', en: 'The forms', eu: 'Formularioak' },
        desc: {
          es: 'Un formulario que deja de enviar no da error a la vista: simplemente dejan de llegarte contactos.',
          en: 'A form that stops sending shows no visible error: enquiries simply stop arriving.',
          eu: 'Bidaltzeari uzten dion formulario batek ez du errore ikusgarririk ematen: kontaktuak iristeari uzten diote, besterik gabe.',
        },
      },
      {
        icon: 'domain',
        title: { es: 'El dominio', en: 'The domain', eu: 'Domeinua' },
        desc: {
          es: 'Es siempre tuyo. Si no se renueva a tiempo, la web y el correo dejan de funcionar.',
          en: 'It is always yours. If it is not renewed in time, the website and the email stop working.',
          eu: 'Beti zurea da. Garaiz berritzen ez bada, webak eta posta elektronikoak funtzionatzeari uzten diote.',
        },
      },
    ] as { icon: 'globe' | 'lock' | 'copy' | 'update' | 'form' | 'domain'; title: Bi; desc: Bi }[],
  },
  // EU: revisar
  report: {
    kicker: { es: 'El informe', en: 'The report', eu: 'Txostena' } as Bi,
    h2: {
      es: 'Sabes qué se ha hecho en tu web',
      en: 'You know what has been done on your website',
      eu: 'Badakizu zer egin den zure webean',
    } as Bi,
    intro: {
      es: 'El mantenimiento que funciona no se nota, y por eso te lo contamos: un resumen claro de lo que se ha hecho, sin jerga.',
      en: 'Maintenance that works goes unnoticed, which is why we tell you about it: a clear summary of what has been done, without jargon.',
      eu: 'Ondo dabilen mantentze-lana ez da nabaritzen, eta horregatik kontatzen dizugu: egindakoaren laburpen argia, hizkera teknikorik gabe.',
    } as Bi,
    title: { es: 'Informe de mantenimiento', en: 'Maintenance report', eu: 'Mantentze-txostena' } as Bi,
    rows: [
      {
        k: { es: 'Copias de seguridad', en: 'Backups', eu: 'Segurtasun-kopiak' },
        v: { es: 'Hechas todos los días', en: 'Done every day', eu: 'Egunero eginak' },
      },
      {
        k: { es: 'Actualizaciones', en: 'Updates', eu: 'Eguneratzeak' },
        v: { es: 'Aplicadas y comprobadas', en: 'Applied and checked', eu: 'Aplikatuta eta egiaztatuta' },
      },
      {
        k: { es: 'Cambios pedidos', en: 'Changes requested', eu: 'Eskatutako aldaketak' },
        v: { es: 'Horario de agosto, foto del equipo', en: 'August opening hours, team photo', eu: 'Abuztuko ordutegia, taldearen argazkia' },
      },
      {
        k: { es: 'Incidencias', en: 'Incidents', eu: 'Gorabeherak' },
        v: { es: 'Ninguna', en: 'None', eu: 'Bat ere ez' },
      },
    ] as { k: Bi; v: Bi }[],
  },
  // EU: revisar
  includes: {
    kicker: { es: 'Qué incluye', en: 'What it includes', eu: 'Zer sartzen den' } as Bi,
    h2: {
      es: 'Cuatro trabajos que dejas de tener en la cabeza',
      en: 'Four jobs you can stop carrying in your head',
      eu: 'Buruan izateari utziko diozun lau lan',
    } as Bi,
    items: [
      {
        title: { es: 'Actualizaciones', en: 'Updates', eu: 'Eguneratzeak' },
        desc: {
          es: 'Las aplicamos nosotros y comprobamos después que la web sigue funcionando.',
          en: 'We apply them and then check that the website still works.',
          eu: 'Guk aplikatzen ditugu, eta gero webak funtzionatzen jarraitzen duela egiaztatzen dugu.',
        },
      },
      {
        title: { es: 'Copias de seguridad', en: 'Backups', eu: 'Segurtasun-kopiak' },
        desc: {
          es: 'Una cada día. Si hace falta, se recupera la versión anterior.',
          en: 'One every day. If needed, the previous version is brought back.',
          eu: 'Bat egunero. Behar izanez gero, aurreko bertsioa berreskuratzen da.',
        },
      },
      {
        title: { es: 'Cambios', en: 'Changes', eu: 'Aldaketak' },
        desc: {
          es: 'Un horario, una foto, un texto, un servicio nuevo. Nos lo dices y lo hacemos.',
          en: 'Opening hours, a photo, some copy, a new service. You tell us and we do it.',
          eu: 'Ordutegi bat, argazki bat, testu bat, zerbitzu berri bat. Esan, eta egingo dugu.',
        },
      },
      {
        title: { es: 'Alojamiento', en: 'Hosting', eu: 'Ostatatzea' },
        desc: {
          es: 'Nos ocupamos del alojamiento de la web. El dominio es siempre tuyo.',
          en: 'We take care of hosting the website. The domain is always yours.',
          eu: 'Webaren ostatatzeaz arduratzen gara. Domeinua beti zurea da.',
        },
      },
    ] as { title: Bi; desc: Bi }[],
    note: {
      es: 'Qué incluye en tu caso y los plazos te los damos por escrito antes de empezar.',
      en: 'What it includes in your case, and the timescales, we give you in writing before we start.',
      eu: 'Zure kasuan zer sartzen den eta epeak idatziz ematen dizkizugu hasi aurretik.',
    } as Bi,
  },
};

/** Textos de interfaz compartidos por las páginas de detalle de servicio. */
export const SERVICE_PAGE = {
  crumbs: { es: 'Migas de pan', en: 'Breadcrumbs', eu: 'Ogi-apurrak' },
  index: { es: 'Servicios', en: 'Services', eu: 'Zerbitzuak' },
  example: { es: 'Ejemplo', en: 'Example', eu: 'Adibidea' },
  faqTitle: { es: 'Preguntas frecuentes', en: 'Frequently asked questions', eu: 'Ohiko galderak' },
  relatedTitle: { es: 'Servicios relacionados', en: 'Related services', eu: 'Lotutako zerbitzuak' },
  closing: {
    es: '¿Hablamos de tu proyecto?',
    en: "Shall we talk about your project?",
    eu: 'Zure proiektuaz hitz egingo dugu?',
  },
  cta: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' },
};

/** Qué te llevas / deliverables. */
export const PROYECTOS_INTRO = {
  label: { es: '(QUÉ INCLUYE / 02)', en: '(WHAT YOU GET / 02)', eu: '(ZER SARTZEN DEN / 02)' },
  h2: { es: 'QUÉ TE LLEVAS', en: 'WHAT YOU GET', eu: 'ZER ERAMATEN DUZUN' },
  para: {
    es: 'Entregables claros, cero sorpresas — justo lo que acaba en tus manos.',
    en: 'Clear deliverables, zero surprises — exactly what ends up in your hands.',
    eu: 'Entregagai argiak, ezustekorik gabe — zure eskuetara iristen dena, zehazki.',
  },
};

export const packages: { num: string; title: Bi; line: Bi; items: Bi[] }[] = [
  {
    num: '01',
    title: { es: 'Web a medida', en: 'Custom website', eu: 'Neurrirako weba' },
    line: {
      es: 'Tu sitio diseñado desde cero, sin plantillas.',
      en: 'Your site designed from scratch — no templates.',
      eu: 'Zure gunea hutsetik diseinatua, txantiloirik gabe.',
    },
    items: [
      {
        es: 'Diseño único para tu marca',
        en: 'A design unique to your brand',
        eu: 'Zure markarako diseinu bakarra',
      },
      {
        es: '100% responsive (móvil y escritorio)',
        en: '100% responsive (mobile & desktop)',
        eu: '% 100 responsive (mugikorra eta mahaigaina)',
      },
      { es: 'Rápida y optimizada', en: 'Fast and optimized', eu: 'Azkarra eta optimizatua' },
      { es: 'SEO básico incluido', en: 'Basic SEO included', eu: 'Oinarrizko SEOa barne' },
    ],
  },
  {
    num: '02',
    title: { es: 'Tienda online', en: 'Online store', eu: 'Online denda' },
    line: {
      es: 'Lista para empezar a vender desde el día uno.',
      en: 'Ready to start selling from day one.',
      eu: 'Lehen egunetik saltzen hasteko prest.',
    },
    items: [
      { es: 'Catálogo de productos', en: 'Product catalogue', eu: 'Produktuen katalogoa' },
      {
        es: 'Pasarela de pago segura',
        en: 'Secure payment gateway',
        eu: 'Ordainketa-pasabide segurua',
      },
      {
        es: 'Gestión fácil para ti',
        en: 'Easy to manage yourself',
        eu: 'Zuretzat kudeaketa erraza',
      },
      { es: 'Pensada para convertir', en: 'Built to convert', eu: 'Bihurtzeko pentsatua' },
    ],
  },
  {
    num: '03',
    title: { es: 'Branding', en: 'Branding', eu: 'Brandinga' },
    line: {
      es: 'Una identidad que hace que te recuerden.',
      en: 'An identity that makes you memorable.',
      eu: 'Gogoan hartuko zaituzten identitate bat.',
    },
    items: [
      { es: 'Logo y marca', en: 'Logo and wordmark', eu: 'Logoa eta marka' },
      {
        es: 'Paleta de color y tipografías',
        en: 'Colour palette and type',
        eu: 'Kolore-paleta eta tipografiak',
      },
      { es: 'Mini guía de uso', en: 'Mini brand guide', eu: 'Erabilera-gida laburra' },
      { es: 'Coherencia en todo', en: 'Consistency everywhere', eu: 'Koherentzia guztian' },
    ],
  },
  {
    num: '04',
    title: { es: 'Landing / campaña', en: 'Landing / campaign', eu: 'Landing / kanpaina' },
    line: {
      es: 'Una página, un objetivo: convertir.',
      en: 'One page, one goal: convert.',
      eu: 'Orri bat, helburu bat: bihurtzea.',
    },
    items: [
      {
        es: 'Enfocada en un solo objetivo',
        en: 'Focused on a single goal',
        eu: 'Helburu bakarrera bideratua',
      },
      { es: 'Texto persuasivo', en: 'Persuasive copy', eu: 'Testu limurtzailea' },
      { es: 'Lista en pocos días', en: 'Ready in a few days', eu: 'Egun gutxitan prest' },
      {
        es: 'Medible y optimizable',
        en: 'Measurable and optimizable',
        eu: 'Neurgarria eta optimizagarria',
      },
    ],
  },
];

/** Manifiesto (sección oscura). */
export const MANIFIESTO = {
  label: { es: '(MANIFIESTO)', en: '(MANIFESTO)', eu: '(MANIFESTUA)' },
  statement: {
    es: 'No vendemos plantillas. Diseñamos cada píxel a propósito — para que tu marca no se parezca a ninguna otra.',
    en: "We don't sell templates. We design every pixel on purpose — so your brand looks like nobody else's.",
    eu: 'Ez dugu txantiloirik saltzen. Pixel bakoitza asmoz diseinatzen dugu — zure marka beste inorenaren antzekoa izan ez dadin.',
  },
};

/** Proceso. */
export const PROCESO_INTRO = {
  label: { es: '(PROCESO / 03)', en: '(PROCESS / 03)', eu: '(PROZESUA / 03)' },
  h2: { es: 'CÓMO TRABAJAMOS', en: 'HOW WE WORK', eu: 'NOLA EGITEN DUGUN LAN' },
};

export const steps: { num: string; title: Bi; desc: Bi }[] = [
  {
    num: '01',
    title: { es: 'Descubrimiento', en: 'Discovery', eu: 'Deskubritzea' },
    desc: {
      es: 'Entendemos tu negocio, tu público y tus objetivos.',
      en: 'We understand your business, audience and goals.',
      eu: 'Zure negozioa, zure publikoa eta zure helburuak ulertzen ditugu.',
    },
  },
  {
    num: '02',
    title: { es: 'Diseño', en: 'Design', eu: 'Diseinua' },
    desc: {
      es: 'Damos forma a la identidad y a cada pantalla, contigo.',
      en: 'We shape the identity and every screen, with you.',
      eu: 'Identitateari eta pantaila bakoitzari forma ematen diegu, zurekin.',
    },
  },
  {
    num: '03',
    title: { es: 'Desarrollo', en: 'Development', eu: 'Garapena' },
    desc: {
      es: 'Construimos una web rápida, segura y lista para crecer.',
      en: 'We build a fast, secure site ready to grow.',
      eu: 'Web azkar, seguru eta hazteko prest dagoen bat eraikitzen dugu.',
    },
  },
  {
    num: '04',
    title: { es: 'Lanzamiento', en: 'Launch', eu: 'Abiaraztea' },
    desc: {
      es: 'Publicamos, medimos y te acompañamos después.',
      en: 'We publish, measure and support you after.',
      eu: 'Argitaratu, neurtu eta ondoren ere zure ondoan jarraitzen dugu.',
    },
  },
];

/** FAQ. */
export const FAQ_INTRO = {
  label: { es: '(FAQ / 05)', en: '(FAQ / 05)', eu: '(FAQ / 05)' },
  h2: { es: 'PREGUNTAS\nFRECUENTES', en: 'FREQUENTLY\nASKED', eu: 'OHIKO\nGALDERAK' },
  para: {
    es: 'Lo que casi todo el mundo nos pregunta antes de empezar. ¿Te queda otra duda? Escríbenos.',
    en: 'What almost everyone asks before starting. Still have a question? Just write to us.',
    eu: 'Ia guztiek hasi aurretik galdetzen digutena. Beste zalantzarik duzu? Idatzi iezaguzu.',
  },
};

/** Formulario "Empezar proyecto" (/empezar). */
export const EMPEZAR = {
  seo: {
    title: {
      es: 'Cuéntanos tu proyecto: web o agente de IA | arianet',
      en: 'Tell us about your project: website or AI agent | arianet',
      eu: 'Kontatu zure proiektua: weba edo IA agentea | arianet',
    },
    description: {
      es: 'Cuéntanos qué necesitas, una web, una tienda online o un agente de IA, y te respondemos en menos de 24 horas, sin compromiso. Trabajamos con negocios de toda España.',
      en: 'Tell us what you need, a website, an online store or an AI agent, and we will reply within 24 hours, no strings attached. We work with businesses all over Spain.',
      eu: 'Kontatu zer behar duzun, web bat, online denda bat edo IA agente bat, eta 24 ordu baino gutxiagoan erantzungo dizugu, konpromisorik gabe. Espainia osoko negozioekin lan egiten dugu.',
    },
  },
  label: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' },
  h2: {
    es: 'Cuéntanos qué tienes en mente',
    en: 'Tell us what you have in mind',
    eu: 'Kontatu zer duzun buruan',
  },
  para: {
    es: 'Unas pocas preguntas para entender qué necesitas. Sin compromiso: te respondemos en menos de 24 horas y lo diseñamos contigo.',
    en: 'A few questions so we understand what you need. No commitment: we reply within 24 hours and design it with you.',
    eu: 'Galdera gutxi batzuk zer behar duzun ulertzeko. Konpromisorik gabe: 24 ordu baino gutxiagoan erantzuten dizugu eta zurekin batera diseinatzen dugu.',
  },
  back: { es: '← Volver al inicio', en: '← Back to home', eu: '← Hasierara itzuli' },

  step1: {
    num: '01',
    title: { es: 'Tus datos', en: 'Your details', eu: 'Zure datuak' },
    name: { es: 'Nombre', en: 'Name', eu: 'Izena' },
    email: { es: 'Email', en: 'Email', eu: 'Emaila' },
    phone: { es: 'Teléfono (opcional)', en: 'Phone (optional)', eu: 'Telefonoa (aukerakoa)' },
  },
  step2: {
    num: '02',
    title: { es: 'Tu negocio', en: 'Your business', eu: 'Zure negozioa' },
    business: {
      es: '¿Cómo se llama tu negocio?',
      en: "What's your business called?",
      eu: 'Nola du izena zure negozioak?',
    },
    about: {
      es: '¿A qué te dedicas? Cuéntanoslo con tus palabras.',
      en: 'What do you do? Tell us in your own words.',
      eu: 'Zertan zabiltza? Kontatu iezaguzu zure hitzekin.',
    },
    hasSite: {
      es: '¿Ya tienes una web?',
      en: 'Do you already have a website?',
      eu: 'Jada baduzu weba?',
    },
    hasSiteYes: { es: 'Sí', en: 'Yes', eu: 'Bai' },
    hasSiteNo: { es: 'No', en: 'No', eu: 'Ez' },
    currentUrl: {
      es: 'URL de tu web actual (opcional)',
      en: 'Your current website URL (optional)',
      eu: 'Zure oraingo webaren URLa (aukerakoa)',
    },
  },
  step3: {
    num: '03',
    title: { es: 'Qué necesitas', en: 'What you need', eu: 'Zer behar duzun' },
    hint: {
      es: 'Elige lo que más se acerque. Si no lo tienes claro, te aconsejamos nosotros.',
      en: "Pick what's closest. If you're not sure, we'll advise you.",
      eu: 'Aukeratu gertuen dagoena. Argi ez baduzu, guk aholkatuko dizugu.',
    },
    unsure: {
      es: 'No lo tengo claro, aconsejadme',
      en: "I'm not sure, advise me",
      eu: 'Ez daukat argi, aholkatu iezadazue',
    },
  },
  /** Opciones de "Qué necesitas". Sin precios: solo orientan la primera llamada. */
  needs: [
    { slug: 'web', label: { es: 'Una web nueva o renovada', en: 'A new or renewed website', eu: 'Web berri edo berritu bat' } },
    { slug: 'tienda', label: { es: 'Una tienda online', en: 'An online store', eu: 'Online denda bat' } },
    { slug: 'agente', label: { es: 'Un agente de IA', en: 'An AI agent', eu: 'IA agente bat' } },
    { slug: 'web-agente', label: { es: 'Web y agente de IA', en: 'Website and AI agent', eu: 'Weba eta IA agentea' } },
  ],
  step4: {
    num: '04',
    title: { es: 'Algo más', en: 'Anything else', eu: 'Beste zerbait' },
    notes: {
      es: '¿Algo más que debamos saber? Webs que te gusten, plazos, lo que sea.',
      en: 'Anything else we should know? Sites you like, timelines, anything at all.',
      eu: 'Beste zerbait jakin behar dugu? Gustuko webak, epeak, edozer.',
    },
  },
  submit: { es: 'Enviar', en: 'Send', eu: 'Bidali' },
  sending: { es: 'Enviando…', en: 'Sending…', eu: 'Bidaltzen…' },
  required: { es: '* Campo obligatorio', en: '* Required field', eu: '* Nahitaezko eremua' },

  /** Aviso de error si falla el envío (API caída, sin red, etc.). */
  error: {
    es: 'No hemos podido enviar tu solicitud. Comprueba tu conexión e inténtalo de nuevo, o escríbenos directamente.',
    en: "We couldn't send your request. Check your connection and try again, or email us directly.",
    eu: 'Ezin izan dugu zure eskaera bidali. Egiaztatu zure konexioa eta saiatu berriro, edo idatzi iezaguzu zuzenean.',
  },
  errorCta: { es: 'Escribir un email →', en: 'Send an email →', eu: 'Email bat idatzi →' },

  /** Panel final tras enviar. */
  done: {
    title: { es: '¡Gracias! Lo tenemos.', en: 'Thanks! Got it.', eu: 'Eskerrik asko! Jaso dugu.' },
    body: {
      es: 'En breve te llegará un email de confirmación. Te escribiremos en menos de 24 horas para hablar de tu proyecto, sin ningún compromiso.',
      en: "A confirmation email is on its way. We'll write to you within 24 hours to talk about your project, with no commitment at all.",
      eu: 'Laster helduko zaizu berrespen-email bat. 24 ordu baino gutxiagoan idatziko dizugu zure proiektuaz hitz egiteko, inolako konpromisorik gabe.',
    },
    cta: { es: 'Volver al inicio', en: 'Back to home', eu: 'Hasierara itzuli' },
  },
};

/** CTA final. */
export const CTA = {
  label: { es: '(CONTACTO / 07)', en: '(CONTACT / 07)', eu: '(KONTAKTUA / 07)' },
  h2: { es: '¿HABLAMOS?', en: "LET'S TALK?", eu: 'HITZ EGINGO DUGU?' },
  para: {
    es: 'Cuéntanos dónde estás y a dónde quieres llegar. Te respondemos en menos de 24 horas.',
    en: 'Tell us where you are and where you want to go. We reply within 24 hours.',
    eu: 'Kontatu iezaguzu non zauden eta nora iritsi nahi duzun. 24 ordu baino gutxiagoan erantzuten dizugu.',
  },
  ctaStart: { es: 'EMPEZAR PROYECTO →', en: 'START A PROJECT →', eu: 'PROIEKTUA HASI →' },
};

/**
 * Landings locales (/diseno-web-irun, /diseno-web-san-sebastian,
 * /paginas-web-gipuzkoa).
 *
 * Cada una responde a una búsqueda distinta y tiene texto PROPIO: si fueran la
 * misma página con la ciudad cambiada, Google las trata como doorway pages y
 * las descarta (o penaliza). De ahí que cada bloque hable de cosas diferentes —
 * cercanía en Irún, precio y turismo en Donostia, cobertura en Gipuzkoa.
 */
/**
 * Demos interactivas disponibles para las landings por sector (el móvil con
 * escenas de components/SectorDemo.astro). Una página con un valor que no esté
 * en `SECTOR_DEMOS_READY` se pinta sin demo, como una landing normal.
 */
export type SectorDemoId =
  | 'restaurantes'
  | 'clinicas'
  | 'inmobiliarias'
  | 'despachos'
  | 'tiendas'
  | 'industria';

/** Demos que ya tienen escenas. Al implementar una nueva, añadirla aquí. */
export const SECTOR_DEMOS_READY: SectorDemoId[] = [
  'restaurantes',
  'clinicas',
  'inmobiliarias',
  'despachos',
  'tiendas',
  'industria',
];

/**
 * Textos que acompañan a cada demo fuera del móvil: el aviso bajo la cabecera,
 * que invita a bajar, y la nota que aclara que las escenas son un ejemplo.
 */
export const SECTOR_DEMO_TEXT: Partial<Record<SectorDemoId, { hint: Bi; note: Bi }>> = {
  restaurantes: {
    hint: {
      es: 'Baja y míralo funcionando en un restaurante de ejemplo',
      en: 'Scroll down and see it working at a sample restaurant',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko jatetxe batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un restaurante ficticio. La web y el agente de tu restaurante los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your restaurant with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure jatetxearen weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
  clinicas: {
    hint: {
      es: 'Baja y míralo funcionando en una clínica de ejemplo',
      en: 'Scroll down and see it working at a sample clinic',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko klinika batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu clínica los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your clinic with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure klinikaren weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
  inmobiliarias: {
    hint: {
      es: 'Baja y míralo funcionando en una inmobiliaria de ejemplo',
      en: 'Scroll down and see it working at a sample estate agency',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko higiezinen agentzia batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu inmobiliaria los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your agency with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure agentziaren weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
  despachos: {
    hint: {
      es: 'Baja y míralo funcionando en un despacho de ejemplo',
      en: 'Scroll down and see it working at a sample firm',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko bulego batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu despacho los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your firm with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure bulegoaren weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
  tiendas: {
    hint: {
      es: 'Baja y míralo funcionando en una tienda de ejemplo',
      en: 'Scroll down and see it working at a sample shop',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko denda batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu tienda los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your shop with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure dendaren weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
  industria: {
    hint: {
      es: 'Baja y míralo funcionando en una empresa de ejemplo',
      en: 'Scroll down and see it working at a sample company',
      eu: 'Jaitsi eta ikusi nola dabilen adibidezko enpresa batean',
    },
    note: {
      es: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu empresa los diseñamos contigo.',
      en: 'The scenes on this page are an example with a fictional business. We design the website and the agent for your company with you.',
      eu: 'Orri honetako eszenak fikziozko negozio batekin egindako adibide bat dira. zure enpresaren weba eta agentea zurekin batera diseinatzen ditugu.',
    },
  },
};

export type LocalPage = {
  slug: string;
  /** Nombre corto para las migas de pan. Si falta, se usa el H1 entero. */
  label?: string;
  /** Demo interactiva junto a los bloques. Sólo en landings por sector. */
  demo?: SectorDemoId;
  /**
   * Tarjeta del índice de sectores: nombre, foto de public/demo (fichero sin
   * extensión, ancho y alto reales) y una línea con lo que incluye. Sólo en
   * landings por sector; la que no la declare no sale en el índice.
   */
  card?: { name: Bi; photo: [string, number, number]; line: Bi };
  /** Municipio o zona tal cual va al `areaServed` del JSON-LD ('España' en las de sector). */
  area: string;
  /** Bi en las de sector, que están en los tres idiomas; cadena en las locales. */
  seo: { title: Bi | string; description: Bi | string };
  h1: { line1: Bi; line2: Bi };
  intro: Bi;
  blocks: { num: string; title: Bi; body: Bi }[];
  nearbyLabel: Bi;
  nearby: (Bi | string)[];
  faqs: { q: Bi; a: Bi }[];
};

export const localPages: LocalPage[] = [
  {
    slug: 'diseno-web-irun',
    area: 'Irún',
    /* Ojo con la canibalización: la home ya ataca "diseño web Irún". Esta
       landing apunta a la otra consulta grande de la zona —"páginas web Irún" y
       "cuánto cuesta una web en Irún"— con ángulo de precio y comercio local.
       Si las dos llevaran el mismo H1 competirían entre sí y Google elegiría
       una, normalmente la que no te interesa. */
    seo: {
      title: 'Páginas web para negocios de Irún | arianet',
      description:
        'Creamos páginas web, tiendas online y agentes de IA para comercios, hostelería y pymes de Irún. Estudio local en el Bidasoa, diseño a medida y trato directo.',
    },
    h1: {
      line1: { es: 'Páginas web', en: 'Websites', eu: 'Web orriak' },
      line2: { es: 'en Irún', en: 'in Irún', eu: 'Irunen' },
    },
    intro: {
      es: 'Somos de Irún y trabajamos en remoto, sin oficina de cara al público. Eso no nos aleja de ti: significa que no pagas metros cuadrados vacíos y que puedes contratar tu web sin salir de tu negocio.',
      en: 'We are from Irún and we work remotely, with no walk-in office. That does not put distance between us: it means you are not paying for empty square metres, and you can commission your website without leaving your business.',
      eu: 'Irungoak gara eta urrunetik egiten dugu lan, jendaurreko bulegorik gabe. Horrek ez gaitu zugandik urruntzen: metro koadro hutsik ordaintzen ez dituzula esan nahi du, eta zure weba zure negoziotik atera gabe kontrata dezakezula.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Un estudio de aquí', en: 'A studio from here', eu: 'Hemengo estudio bat' },
        body: {
          es: 'Conocemos Irún: sabemos la diferencia entre un comercio del centro y uno de Anaka, y que en verano el cliente que entra por tu puerta puede venir de Hendaya. Eso cambia cómo se plantea una web — qué idiomas, qué horarios, qué se enseña primero. No hace falta vernos para que eso se note.',
          en: "We know Irún: we know the difference between a shop downtown and one in Anaka, and that in summer the customer walking in may be coming from Hendaye. That changes how you plan a website — which languages, which opening hours, what you show first. We don't need to meet for that to show.",
          eu: 'Irun ezagutzen dugu: badakigu zer alde dagoen erdiguneko denda baten eta Anakako baten artean, eta udan zure atetik sartzen den bezeroa Hendaiatik etor daitekeela. Horrek aldatzen du web bat nola planteatzen den — zein hizkuntza, zein ordutegi, zer erakusten den lehenengo. Ez da beharrezkoa elkar ikustea hori nabaritzeko.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Para el comercio del Bidasoa',
          en: 'For Bidasoa businesses',
          eu: 'Bidasoako merkataritzarentzat',
        },
        body: {
          es: 'Tiendas, bares y restaurantes, talleres, clínicas, autónomos y pymes. Si vendes en local, tu web tiene que llevar gente a la puerta; si vendes online, tiene que cobrar sin fricción. Montamos una cosa o la otra, no un folleto bonito que no hace nada.',
          en: 'Shops, bars and restaurants, workshops, clinics, freelancers and small businesses. If you sell locally, your site has to bring people through the door; if you sell online, it has to take payment without friction. We build one or the other — not a pretty brochure that does nothing.',
          eu: 'Dendak, tabernak eta jatetxeak, tailerrak, klinikak, autonomoak eta ETEak. Bertan saltzen baduzu, zure webak jendea aterantz eraman behar du; online saltzen baduzu, marruskadurarik gabe kobratu behar du. Bata edo bestea muntatzen dugu, ez ezer egiten ez duen liburuxka polit bat.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Que te encuentren los de aquí',
          en: 'So local people find you',
          eu: 'Hemengoek aurki zaitzaten',
        },
        body: {
          es: 'De poco sirve salir en Google en Sevilla si tu cliente está a tres calles. Trabajamos el posicionamiento local: ficha de empresa en Google, datos coherentes, contenido escrito para lo que la gente busca de verdad en Irún.',
          en: "Ranking in Seville is no use if your customer is three streets away. We work on local search: your Google business profile, consistent data, and content written for what people actually search for in Irún.",
          eu: 'Ez du askorako balio Sevillan Googlen ateratzeak zure bezeroa hiru kale harago badago. Tokiko posizionamendua lantzen dugu: Googleko enpresa-fitxa, datu koherenteak, jendeak Irunen benetan bilatzen duenerako idatzitako edukia.',
        },
      },
      {
        num: '04',
        title: { es: 'Nos encargamos de todo', en: 'We handle everything', eu: 'Guk eramaten dugu dena' },
        body: {
          es: 'Nada de pagar de golpe y luego arréglatelas. Nos encargamos del alojamiento, el certificado, el mantenimiento y los cambios, para que tú solo te preocupes de tu negocio.',
          en: "No paying upfront and then you're on your own. We take care of hosting, the certificate, maintenance and changes, so you only have to think about your business.",
          eu: 'Ez kolpetik ordaindu eta gero moldatu zaitez. Ostatatzeaz, ziurtagiriaz, mantentze-lanez eta aldaketez arduratzen gara, zu zure negozioaz bakarrik arduratu zaitezen.',
        },
      },
    ],
    nearbyLabel: {
      es: 'También trabajamos en',
      en: 'We also work in',
      eu: 'Hemen ere egiten dugu lan',
    },
    /* Sin Hendaya: es Francia y declarar cobertura allí sería afirmar algo que
       no está confirmado. Se menciona en el bloque 01 como origen de clientes
       que cruzan, que sí es cierto. */
    nearby: ['Hondarribia', 'Lezo', 'Pasaia', 'Errenteria', 'Oiartzun', 'Behobia'],
    faqs: [
      {
        q: {
          es: '¿Hace falta que nos veamos?',
          en: 'Do we need to meet?',
          eu: 'Beharrezkoa da elkar ikustea?',
        },
        a: {
          es: 'No. Trabajamos en remoto de principio a fin: la primera toma de contacto por videollamada, y el resto por email o WhatsApp. Suele salir más ágil para los dos, porque no hay que cuadrar agendas ni cerrar el negocio media hora para una reunión.',
          en: 'No. We work remotely from start to finish: a first video call, and the rest over email or WhatsApp. It usually turns out quicker for both sides — no diaries to align and no closing your shop for half an hour.',
          eu: 'Ez. Urrunetik egiten dugu lan hasieratik amaierara: lehen harremana bideo-deiz, eta gainerakoa emailez edo WhatsAppez. Normalean biontzat arinagoa ateratzen da, ez baita agendarik koadratu behar ezta negozioa ordu erdiz itxi ere bilera baterako.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con comercios pequeños o solo con empresas grandes?',
          en: 'Do you work with small shops or only with large companies?',
          eu: 'Denda txikiekin egiten duzue lan ala enpresa handiekin bakarrik?',
        },
        a: {
          es: 'Sobre todo con negocios pequeños y autónomos: un comercio o un profesional que necesita una web decente y un trato cercano. Adaptamos el proyecto a lo que de verdad necesitas.',
          en: 'Mostly with small businesses and freelancers: a shop or a professional who needs a decent website and a personal service. We shape the project around what you actually need.',
          eu: 'Batez ere negozio txiki eta autonomoekin: web duin bat eta tratu hurbila behar dituen denda edo profesional batekin. Proiektua benetan behar duzunera egokitzen dugu.',
        },
      },
    ],
  },
  {
    slug: 'diseno-web-san-sebastian',
    area: 'Donostia-San Sebastián',
    seo: {
      title: 'Diseño de páginas web en San Sebastián (Donostia) | arianet',
      description:
        'Páginas web a medida, tiendas online y agentes de IA para negocios de Donostia-San Sebastián. Estudio de Irún, a 20 minutos, en castellano y euskera.',
    },
    // Sólo castellano: estas landings no existen en otros idiomas.
    h1: {
      line1: { es: 'Diseño web' },
      line2: { es: 'en San Sebastián' },
    },
    intro: {
      es: 'Diseñamos y programamos páginas web para negocios de Donostia-San Sebastián: bares y restaurantes, comercios, clínicas, despachos y pymes. Somos un estudio de Irún, a veinte minutos, y trabajamos a tu ritmo: tu web la diseñamos contigo por videollamada, email o WhatsApp, sin que tengas que cerrar el negocio para una reunión. Y si prefieres vernos en persona, nos acercamos.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una web hecha para tu negocio, no una plantilla' },
        body: {
          es: 'Cada web empieza por entender cómo funciona tu negocio: quién te compra, qué te preguntan siempre y qué tiene que pasar para que alguien te llame, reserve o compre. Con eso decidimos la estructura, los textos y el diseño. No partimos de una plantilla que se parece a otras mil. El resultado es una web rápida, que se ve bien en el móvil y que dice lo que tu cliente necesita oír, en el orden en que lo necesita.',
        },
      },
      {
        num: '02',
        title: { es: 'Hostelería y comercio en una ciudad turística' },
        body: {
          es: 'En Donostia tu web compite con las plataformas de reservas, los comparadores y las reseñas. Si un turista no encuentra tu carta actualizada, tu horario y un botón claro para reservar, reserva en otro sitio o lo hace a través de una plataforma que te cobra comisión. Preparamos webs de hostelería con la carta siempre al día, alérgenos, fotos que abren el apetito y reserva directa. Para comercios, fichas de producto claras y, si vendes online, una tienda que cobra sin complicaciones.',
        },
      },
      {
        num: '03',
        title: { es: 'En castellano, euskera, francés e inglés' },
        body: {
          es: 'A una web donostiarra entra gente que busca en cuatro idiomas. Montamos la estructura multiidioma desde el primer día, con una dirección propia para cada idioma, para que Google pueda mostrar cada versión a quien la busca. Añadirlo después siempre cuesta más. Los textos en euskera, francés o inglés los preparamos contigo o con un traductor profesional, nunca con un traductor automático sin revisar.',
        },
      },
      {
        num: '04',
        title: { es: 'Que te encuentren en Google y en el mapa' },
        body: {
          es: 'Gran parte de las búsquedas de un negocio de San Sebastián acaban en el mapa de Google y no en la lista de resultados. Dejamos tu web preparada para el posicionamiento desde la base: velocidad, estructura, datos de empresa coherentes con tu ficha de Google y textos escritos para lo que la gente busca de verdad en Donostia. No prometemos el primer puesto en una semana, porque nadie puede hacerlo con honestidad, pero sí una web que Google entiende desde el primer día.',
        },
      },
      {
        num: '05',
        title: { es: 'Un agente de IA que contesta cuando tú no puedes' },
        body: {
          es: 'Si recibes las mismas preguntas una y otra vez por WhatsApp o por la web (horarios, disponibilidad, precios orientativos, cómo llegar), podemos añadir a tu web un agente de IA que las responde con tus datos y tus normas. Tú decides qué contesta solo y qué te deja para revisar. Es opcional y se puede añadir después, cuando la web ya esté funcionando.',
        },
      },
      {
        num: '06',
        title: { es: 'Nos encargamos de todo después' },
        body: {
          es: 'Una web no termina el día que se publica. Nos ocupamos del alojamiento, el certificado de seguridad, las copias, las actualizaciones y los cambios que necesites, para que no tengas que llamar a nadie más ni aprender a tocar nada. Si quieres cambiar una foto, un horario o un texto, nos escribes y lo hacemos.',
        },
      },
    ],
    nearbyLabel: { es: 'También trabajamos en' },
    nearby: [
      'Errenteria',
      'Pasaia',
      'Lasarte-Oria',
      'Hernani',
      'Usurbil',
      'Astigarraga',
      'Zarautz',
      'Tolosa',
    ],
    faqs: [
      {
        q: { es: '¿Cuánto tarda en estar lista una web?' },
        a: {
          es: 'Depende del tamaño, pero una web de negocio suele estar publicada en pocas semanas. Antes de empezar te damos un plan con fases y fechas, para que sepas en todo momento qué viene después.',
        },
      },
      {
        q: { es: '¿Hacéis webs en euskera?' },
        a: {
          es: 'Sí. Montamos la web en los idiomas que necesites: euskera, castellano, francés e inglés. Cada idioma tiene su propia dirección para que Google lo indexe por separado.',
        },
      },
      {
        q: { es: '¿Puedo cambiar yo los textos o las fotos?' },
        a: {
          es: 'Puedes pedírnoslo por WhatsApp o email y lo cambiamos nosotros. Si prefieres hacerlo tú, te preparamos una forma sencilla de editar lo que más cambias, como la carta o los horarios.',
        },
      },
      {
        q: { es: '¿Y si ya tengo web?' },
        a: {
          es: 'Partimos de lo que tienes. Podemos rediseñarla, mejorar su velocidad y su posicionamiento, o añadirle un agente de IA sin empezar de cero. Te decimos con sinceridad qué merece la pena conservar.',
        },
      },
      {
        q: { es: '¿Cómo sé cuánto me va a costar?' },
        a: {
          es: 'Nos cuentas qué necesitas y te preparamos un presupuesto cerrado y por escrito, sin compromiso. Respondemos en menos de 24 horas.',
        },
      },
    ],
  },
  {
    slug: 'diseno-web-hondarribia',
    area: 'Hondarribia',
    /* Enfoque deliberadamente distinto al de Irún: allí el cliente tipo es el
       comercio de barrio; aquí, hostelería y turismo. Si fueran el mismo texto
       con otro topónimo, Google las trataría como doorway pages. */
    seo: {
      title: 'Diseño de páginas web en Hondarribia | arianet',
      description:
        'Páginas web para restaurantes, hoteles y comercios de Hondarribia. Reservas, carta, multiidioma para el visitante y agentes de IA que atienden por WhatsApp.',
    },
    h1: {
      line1: { es: 'Diseño web', en: 'Web design', eu: 'Web diseinua' },
      line2: { es: 'en Hondarribia', en: 'in Hondarribia', eu: 'Hondarribian' },
    },
    intro: {
      es: 'Hondarribia vive del que viene de fuera, y el que viene de fuera te busca en el móvil antes de decidir dónde come o dónde duerme. Si a esa hora tu web no carga o no tiene la carta actualizada, ya has perdido la mesa.',
      en: 'Hondarribia lives off visitors, and visitors look you up on their phone before deciding where to eat or sleep. If at that moment your site is slow or your menu is out of date, the table is already lost.',
      eu: 'Hondarribia kanpotik datorrenetik bizi da, eta kanpotik datorrenak mugikorrean bilatzen zaitu non jan edo non lo egin erabaki aurretik. Ordu horretan zure weba kargatzen ez bada edo karta eguneratuta ez badago, mahaia galduta duzu jada.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Hostelería que se reserva sola',
          en: 'Hospitality that books itself',
          eu: 'Bere kabuz erreserbatzen den ostalaritza',
        },
        body: {
          es: 'Restaurantes, sidrerías, pensiones y casas rurales. Carta actualizable por ti, botón de reserva visible y fotos que abran el apetito — sin depender de una plataforma que te cobra comisión por cada cliente que ya era tuyo.',
          en: 'Restaurants, cider houses, guesthouses and rural lodgings. A menu you update yourself, a visible booking button and photos that whet the appetite — without depending on a platform charging commission on customers who were already yours.',
          eu: 'Jatetxeak, sagardotegiak, ostatuak eta landetxeak. Zuk egunera dezakezun karta, erreserba-botoi ikusgarria eta gogoa pizten duten argazkiak — jada zurea zen bezero bakoitzeko komisioa kobratzen dizun plataforma baten mende egon gabe.',
        },
      },
      {
        num: '02',
        title: {
          es: 'En el idioma del visitante',
          en: "In the visitor's language",
          eu: 'Bisitariaren hizkuntzan',
        },
        body: {
          es: 'Aquí entra francés de Hendaya, turista de crucero y visitante del interior. Montamos la web en castellano, euskera, francés e inglés desde el principio, que sale mucho más barato que añadirlo cuando ya está hecha.',
          en: 'Here you get French visitors from Hendaye, cruise tourists and travellers from inland. We build the site in Spanish, Basque, French and English from the start — far cheaper than bolting it on afterwards.',
          eu: 'Hemen Hendaiako frantsesa, gurutzaldiko turista eta barnealdeko bisitaria sartzen dira. Weba gaztelaniaz, euskaraz, frantsesez eta ingelesez muntatzen dugu hasieratik, eginda dagoenean gehitzea baino askoz merkeagoa baita.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Que te encuentren en el mapa',
          en: 'So they find you on the map',
          eu: 'Mapan aurki zaitzaten',
        },
        body: {
          es: 'Casi nadie busca tu nombre: buscan "dónde comer en Hondarribia" con el móvil en la mano y a doscientos metros de tu puerta. Trabajamos tu ficha de Google y tu web para que aparezcas en ese momento exacto.',
          en: 'Almost nobody searches your name: they search "where to eat in Hondarribia" with their phone in hand, two hundred metres from your door. We work on your Google profile and your site so you show up at that exact moment.',
          eu: 'Ia inork ez du zure izena bilatzen: "non jan Hondarribian" bilatzen dute mugikorra eskuan eta zure atetik berrehun metrora. Zure Googleko fitxa eta zure weba lantzen ditugu une horretan bertan ager zaitezen.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Una web que trabaja todo el año',
          en: 'A website that works all year',
          eu: 'Urte osoan lan egiten duen weba',
        },
        body: {
          es: 'Un negocio con temporada alta y baja necesita una web que trabaje todo el año sin darte trabajo: alojamiento, certificado y mantenimiento incluidos, y un asistente que atiende reservas aunque estés a tope.',
          en: 'A business with high and low seasons needs a website that works all year without making work for you: hosting, certificate and maintenance included, plus an assistant that takes bookings even when you are flat out.',
          eu: 'Denboraldi altua eta baxua dituen negozio batek urte osoan lan egiten duen eta lanik ematen ez dion weba behar du: ostatatzea, ziurtagiria eta mantentze-lanak barne, eta erreserbak hartzen dituen laguntzaile bat, lanez gainezka zaudenean ere.',
        },
      },
    ],
    nearbyLabel: {
      es: 'También trabajamos en',
      en: 'We also work in',
      eu: 'Hemen ere egiten dugu lan',
    },
    nearby: ['Irún', 'Lezo', 'Pasaia', 'Errenteria', 'Oiartzun', 'Donostia'],
    faqs: [
      {
        q: {
          es: '¿Podéis poner la carta del restaurante para que la cambie yo?',
          en: 'Can you set up the menu so I can change it myself?',
          eu: 'Jatetxeko karta jar dezakezue nik neuk aldatzeko?',
        },
        a: {
          es: 'Sí, y es de lo primero que montamos. Cambias platos y precios desde el móvil sin escribirnos ni esperar a nadie — algo esencial cuando la carta se mueve con la temporada o con lo que haya en la lonja.',
          en: 'Yes, and it is one of the first things we set up. You change dishes and prices from your phone without writing to us or waiting for anyone — essential when the menu shifts with the season or with the day’s catch.',
          eu: 'Bai, eta muntatzen dugun lehenetakoa da. Platerak eta prezioak mugikorretik aldatzen dituzu guri idatzi gabe eta inori itxaron gabe — funtsezkoa karta denboraldiaren edo arrandegian dagoenaren arabera mugitzen denean.',
        },
      },
      {
        q: {
          es: '¿Merece la pena una web si ya salgo en las plataformas de reservas?',
          en: 'Is a website worth it if I am already on the booking platforms?',
          eu: 'Merezi du webak erreserba-plataformetan jada agertzen banaiz?',
        },
        a: {
          es: 'Precisamente por eso. En esas plataformas compites en una lista con todos tus vecinos y pagas comisión por cada reserva. Con web propia, quien te busca por tu nombre reserva directamente contigo y esa comisión te la quedas tú.',
          en: 'That is exactly why. On those platforms you compete in a list against all your neighbours and pay commission on every booking. With your own site, whoever searches your name books directly with you and that commission stays with you.',
          eu: 'Horrexegatik hain zuzen. Plataforma horietan zerrenda batean lehiatzen zara zure auzokide guztiekin eta erreserba bakoitzeko komisioa ordaintzen duzu. Web propioarekin, zure izenagatik bilatzen zaituenak zuzenean zurekin erreserbatzen du eta komisio hori zuretzat gelditzen da.',
        },
      },
    ],
  },
  {
    slug: 'paginas-web-gipuzkoa',
    area: 'Gipuzkoa',
    seo: {
      title: 'Páginas web en Gipuzkoa | Diseño y programación',
      description:
        'Diseño y programación de páginas web, tiendas online y agentes de IA en Gipuzkoa. De Irún a Eibar, con diseño a medida y trato directo. Estudio en Irún.',
    },
    h1: {
      line1: { es: 'Páginas web', en: 'Websites', eu: 'Web orriak' },
      line2: { es: 'en Gipuzkoa', en: 'in Gipuzkoa', eu: 'Gipuzkoan' },
    },
    intro: {
      es: 'Diseñamos y programamos páginas web para negocios de toda Gipuzkoa. Somos de Irún y trabajamos en remoto, así que estés en Tolosa, en Eibar o en Zarautz, el proceso es exactamente el mismo.',
      en: 'We design and build websites for businesses across Gipuzkoa. We are from Irún and we work remotely, so whether you are in Tolosa, Eibar or Zarautz, the process is exactly the same.',
      eu: 'Gipuzkoa osoko negozioentzat diseinatzen eta programatzen ditugu web orriak. Irungoak gara eta urrunetik egiten dugu lan, beraz Tolosan, Eibarren edo Zarautzen egon, prozesua zehazki bera da.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'De Irún a Eibar', en: 'From Irún to Eibar', eu: 'Irundik Eibarrera' },
        body: {
          es: 'Trabajamos con negocios de la costa, del Bidasoa, de Donostialdea, del Goierri y del Alto Deba. Al ser todo en remoto, da igual que estés en Irún o en Eibar: el trato es el mismo y no hay desplazamientos que cuadrar.',
          en: 'We work with businesses on the coast, in the Bidasoa, Donostialdea, Goierri and Alto Deba. Since everything is remote, it makes no difference whether you are in Irún or Eibar: same service, and no travel to schedule.',
          eu: 'Kostaldeko, Bidasoako, Donostialdeko, Goierriko eta Debagoieneko negozioekin egiten dugu lan. Dena urrunetik denez, berdin dio Irunen edo Eibarren zauden: tratua bera da eta ez dago joan-etorririk koadratzeko.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Industria, comercio y servicios',
          en: 'Industry, retail and services',
          eu: 'Industria, merkataritza eta zerbitzuak',
        },
        body: {
          es: 'En Gipuzkoa hay mucho taller, mucha empresa industrial y mucho proveedor que factura fuera y sigue con una web de hace quince años. Ese perfil es el que más gana con un rediseño: no necesitas vender online, necesitas que quien te busque por el nombre no piense que has cerrado.',
          en: 'Gipuzkoa is full of workshops, industrial firms and suppliers who invoice abroad and still run a fifteen-year-old website. That profile gains the most from a redesign: you do not need to sell online, you need whoever searches your name not to assume you have shut down.',
          eu: 'Gipuzkoan tailer asko, enpresa industrial asko eta kanpora fakturatzen duen hornitzaile asko dago, oraindik duela hamabost urteko webarekin. Profil horrek irabazten du gehien berdiseinu batekin: ez duzu online saldu behar, izenagatik bilatzen zaituenak itxi duzula pentsa ez dezan behar duzu.',
        },
      },
      {
        num: '03',
        title: { es: 'Todo desde aquí', en: 'All from here', eu: 'Dena hemendik' },
        body: {
          es: 'Diseño, programación, alojamiento y mantenimiento los llevamos nosotros, sin subcontratar. Tu web se aloja en servidores propios en Europa, no en una plantilla alquilada que se rompe cuando el proveedor cambia de opinión.',
          en: 'Design, development, hosting and maintenance are all ours, nothing subcontracted. Your site runs on our own servers in Europe, not on a rented template that breaks when the provider changes its mind.',
          eu: 'Diseinua, programazioa, ostatatzea eta mantentze-lanak guk eramaten ditugu, azpikontratatu gabe. Zure weba Europako gure zerbitzari propioetan ostatatzen da, ez hornitzaileak iritzia aldatzean apurtzen den alokatutako txantiloi batean.',
        },
      },
      {
        num: '04',
        title: { es: 'Plan claro desde el principio', en: 'A clear plan from day one', eu: 'Plan argia hasieratik' },
        body: {
          es: 'Antes de empezar te damos un plan claro, con lo que incluye y los plazos. Sin letra pequeña y sin sorpresas a mitad de proyecto.',
          en: 'Before we start, we give you a clear plan with what is included and the timelines. No fine print and no surprises halfway through.',
          eu: 'Hasi aurretik plan argi bat ematen dizugu, zer sartzen den eta epeak zehaztuta. Letra txikirik gabe eta proiektuaren erdian ezustekorik gabe.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Algunos municipios donde trabajamos',
      en: 'Some of the towns we work in',
      eu: 'Lan egiten dugun udalerri batzuk',
    },
    nearby: [
      'Irún',
      'Donostia-San Sebastián',
      'Errenteria',
      'Hondarribia',
      'Hernani',
      'Tolosa',
      'Zarautz',
      'Eibar',
      'Arrasate',
      'Beasain',
    ],
    faqs: [
      {
        q: {
          es: '¿Trabajáis en remoto o hay que veros?',
          en: 'Do you work remotely, or do we have to meet?',
          eu: 'Urrunetik egiten duzue lan ala elkar ikusi behar dugu?',
        },
        a: {
          es: 'Todo en remoto, de principio a fin. Arrancamos con una videollamada para entender tu negocio y a partir de ahí vamos por email o WhatsApp, enseñándote avances reales. No hay que cuadrar visitas ni cerrar el negocio para atendernos.',
          en: 'Everything remotely, start to finish. We open with a video call to understand your business and carry on over email or WhatsApp, showing you real progress. No visits to schedule and no closing your shop to receive us.',
          eu: 'Dena urrunetik, hasieratik amaierara. Bideo-dei batekin hasten gara zure negozioa ulertzeko eta hortik aurrera emailez edo WhatsAppez jarraitzen dugu, benetako aurrerapenak erakutsiz. Ez dago bisitarik koadratu beharrik ezta negozioa itxi beharrik gu hartzeko.',
        },
      },
      {
        q: {
          es: '¿Y si mi negocio está fuera de Gipuzkoa?',
          en: 'What if my business is outside Gipuzkoa?',
          eu: 'Eta nire negozioa Gipuzkoatik kanpo badago?',
        },
        a: {
          es: 'Ningún problema: trabajamos con toda España exactamente igual. Como todo es en remoto, que estés en Gipuzkoa o en Málaga no cambia el precio, el proceso ni el resultado.',
          en: 'No problem at all: we work with the whole of Spain in exactly the same way. Since everything is remote, being in Gipuzkoa or in Málaga changes neither the price, the process nor the result.',
          eu: 'Inolako arazorik ez: Espainia osoarekin zehazki modu berean egiten dugu lan. Dena urrunetik denez, Gipuzkoan edo Malagan egoteak ez du prezioa, prozesua ezta emaitza ere aldatzen.',
        },
      },
    ],
  },
];

/**
 * Landings por sector (/sectores/<slug>/).
 *
 * Reutilizan el tipo y el layout de las landings locales, pero su ámbito es
 * nacional: `area` es 'España' y el JSON-LD lo declara como país. Están en
 * los tres idiomas (slugs por idioma en `SECTOR_SLUGS`, i18n.ts). Añadir un sector es añadir aquí su entrada: la ruta, el
 * sitemap y el enlace desde la portada (ver `SECTOR_SLUGS` en home.ts) salen
 * de este array.
 */
export const sectorPages: LocalPage[] = [
  {
    slug: 'restaurantes',
    label: 'Restaurantes',
    card: {
      name: { es: 'Restaurantes', en: 'Restaurants', eu: 'Jatetxeak' },
      photo: ['rest-hero', 700, 467],
      line: {
        es: 'Carta al día, reservas directas y un agente de IA que atiende el WhatsApp en pleno servicio.',
        en: 'An up-to-date menu, direct bookings and an AI agent that answers WhatsApp in the middle of service.',
        eu: 'Karta eguneratua, erreserba zuzenak eta zerbitzu betean WhatsAppa artatzen duen IA agentea.',
      },
    },
    demo: 'restaurantes',
    area: 'España',
    seo: {
      title: {
        es: 'Página web y agente de IA para restaurantes | arianet',
        en: 'Website and AI agent for restaurants | arianet',
        eu: 'Weba eta IA agentea jatetxeentzat | arianet',
      },
      description: {
        es: 'Webs para restaurantes con carta, reservas directas y un agente de IA que contesta por WhatsApp. Para restaurantes y bares de toda España.',
        en: 'Restaurant websites with menu, direct bookings and an AI agent that answers on WhatsApp. For restaurants and bars across Spain.',
        eu: 'Jatetxeentzako webak: karta, erreserba zuzenak eta WhatsAppez erantzuten duen IA agentea. Espainia osoko jatetxe eta tabernentzat.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: { es: 'para restaurantes', en: 'for restaurants', eu: 'jatetxeentzat' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para restaurantes y bares de toda España.',
      en: 'We design websites and AI agents for restaurants and bars across Spain.',
      eu: 'Webak eta IA agenteak diseinatzen ditugu Espainia osoko jatetxe eta tabernentzat.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Fotos, carta y reserva a un toque',
          en: 'Photos, menu and booking one tap away',
          eu: 'Argazkiak, karta eta erreserba, ukitu batera',
        },
        body: {
          es: 'Quien busca dónde comer mira tres cosas antes de decidir: fotos, carta y cómo reservar. Si alguna falla, pasa al siguiente. Diseñamos tu web para que esas tres cosas estén a un toque en el móvil: fotos que transmiten cómo es tu cocina, la carta siempre actualizada con precios y alérgenos, y un botón de reserva visible en cada pantalla. Sin PDF que no se lee en el móvil y sin menús escondidos.',
          en: 'Anyone looking for somewhere to eat checks three things before deciding: photos, the menu and how to book. If one of them fails, they move on to the next place. We design your website so those three things are one tap away on a phone: photos that show what your cooking is like, a menu that is always up to date with prices and allergens, and a booking button visible on every screen. No PDFs that can\'t be read on a phone and no hidden menus.',
          eu: 'Non jan bilatzen duenak hiru gauza begiratzen ditu erabaki aurretik: argazkiak, karta eta nola erreserbatu. Batek huts egiten badu, hurrengora joaten da. Zure weba hiru gauza horiek mugikorrean ukitu batera egon daitezen diseinatzen dugu: zure sukaldea nolakoa den erakusten duten argazkiak, karta beti eguneratuta, prezio eta alergenoekin, eta erreserba-botoia pantaila guztietan agerian. Mugikorrean irakurri ezin den PDFrik gabe, eta menu ezkuturik gabe.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Reservas directas, sin comisiones',
          en: 'Direct bookings, no commissions',
          eu: 'Erreserba zuzenak, komisiorik gabe',
        },
        body: {
          es: 'Las plataformas de reservas traen clientes, pero se quedan una parte de cada cubierto y de tus datos. Con una web propia y reserva directa, quien quiera reservar contigo puede hacerlo sin intermediarios. Integramos el sistema de reservas que ya usas o te ayudamos a elegir uno, y lo conectamos con tu web y tu WhatsApp.',
          en: 'Booking platforms bring in customers, but they keep a share of every cover and of your data. With your own website and direct booking, anyone who wants to book with you can do it without intermediaries. We integrate the booking system you already use, or help you choose one, and connect it to your website and your WhatsApp.',
          eu: 'Erreserba-plataformek bezeroak ekartzen dituzte, baina mahaikide bakoitzetik eta zure datuetatik zati bat beretzat hartzen dute. Web propioarekin eta erreserba zuzenarekin, zurekin erreserbatu nahi duenak bitartekaririk gabe egin dezake. Lehendik erabiltzen duzun erreserba-sistema integratzen dugu, edo bat aukeratzen laguntzen dizugu, eta zure webarekin eta WhatsApparekin lotzen dugu.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que atiende el WhatsApp en pleno servicio',
          en: 'An AI agent that handles WhatsApp in the middle of service',
          eu: 'Zerbitzu betean WhatsAppari erantzuten dion IA agentea',
        },
        body: {
          es: 'A las nueve de la noche, con la sala llena, nadie puede contestar el teléfono ni el WhatsApp. Un agente de IA puede hacerlo por ti: confirma reservas, responde si hay mesa para seis el sábado, informa de horarios, alérgenos y aparcamiento, y gestiona peticiones de grupos o eventos. Trabaja con tus datos y tus normas. Lo que no sabe resolver, te lo deja anotado para que lo revises.',
          en: 'At nine in the evening, with the dining room full, nobody can answer the phone or WhatsApp. An AI agent can do it for you: it confirms bookings, answers whether there is a table for six on Saturday, gives information on opening hours, allergens and parking, and handles requests for groups or events. It works with your data and your rules. Whatever it can\'t resolve, it leaves noted down for you to review.',
          eu: 'Gaueko bederatzietan, jangela beteta dagoela, inork ezin dio telefonoari edo WhatsAppari erantzun. IA agente batek egin dezake zure ordez: erreserbak baieztatzen ditu, larunbatean sei lagunentzako mahairik dagoen erantzuten du, ordutegiei, alergenoei eta aparkalekuari buruzko informazioa ematen du, eta taldeen edo ekitaldien eskaerak kudeatzen ditu. Zure datuekin eta zure arauekin lan egiten du. Konpontzen ez dakiena idatzita uzten dizu, zuk berrikus dezazun.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Carta, alérgenos e idiomas al día',
          en: 'Menu, allergens and languages up to date',
          eu: 'Karta, alergenoak eta hizkuntzak egunean',
        },
        body: {
          es: 'Cambias la carta, el menú del día o los platos de temporada, y la web tiene que reflejarlo ese mismo día. Te dejamos una forma sencilla de actualizarla, o lo hacemos nosotros cuando nos escribes. Si recibes turistas, montamos la carta en los idiomas que necesites, con la información de alérgenos que exige la normativa.',
          en: 'You change the menu, the daily set menu or the seasonal dishes, and the website has to reflect it that same day. We give you a simple way to update it, or we do it ourselves when you message us. If you get tourists, we set up the menu in the languages you need, with the allergen information the regulations require.',
          eu: 'Karta, eguneko menua edo sasoiko platerak aldatzen dituzunean, webak egun berean jaso behar du aldaketa. Eguneratzeko modu erraz bat uzten dizugu, edo guk egiten dugu idazten diguzunean. Turistak hartzen badituzu, karta behar dituzun hizkuntzetan prestatzen dugu, araudiak eskatzen duen alergenoen informazioarekin.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren cuando buscan dónde comer',
          en: 'Be found when people look for somewhere to eat',
          eu: 'Non jan bilatzen dutenean, aurki zaitzatela',
        },
        body: {
          es: 'Muchos clientes nuevos buscan dónde comer en Google y Google Maps. Preparamos tu web para el posicionamiento local: datos de empresa coherentes con tu ficha de Google, una página que carga rápido en el móvil y textos que responden a lo que la gente busca en tu zona, como el tipo de cocina, el barrio o si tienes terraza.',
          en: 'Many new customers look for somewhere to eat on Google and Google Maps. We prepare your website for local search: business details consistent with your Google Business Profile, a page that loads fast on a phone and copy that answers what people search for in your area, such as the type of cuisine, the neighborhood or whether you have a terrace.',
          eu: 'Bezero berri askok Googlen eta Google Mapsen bilatzen dute non jan. Zure weba tokiko posizionamendurako prestatzen dugu: zure Googleko fitxarekin bat datozen enpresa-datuak, mugikorrean azkar kargatzen den orria eta jendeak zure inguruan bilatzen duenari erantzuten dioten testuak, hala nola sukaldaritza mota, auzoa edo terraza duzun.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Reseñas atendidas sin perder tiempo',
          en: 'Reviews answered without losing time',
          eu: 'Iritziei erantzutea, denborarik galdu gabe',
        },
        body: {
          es: 'Responder a las reseñas cuida tu imagen, pero pocas veces hay tiempo. El agente puede preparar respuestas a las reseñas nuevas con el tono de tu casa, para que tú solo las revises y las publiques. Tú siempre tienes la última palabra.',
          en: 'Replying to reviews looks after your image, but there is rarely time. The agent can draft replies to new reviews in your house tone, so you only have to check and publish them. You always have the last word.',
          eu: 'Iritziei erantzuteak zure irudia zaintzen du, baina gutxitan izaten da astirik. Agenteak iritzi berrientzako erantzunak presta ditzake zure etxeko tonuarekin, zuk berrikusi eta argitaratu besterik egin behar ez dezazun. Azken hitza beti zurea da.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      { es: 'Reservas por WhatsApp', en: 'Bookings via WhatsApp', eu: 'Erreserbak WhatsAppez' },
      { es: 'Mesas para grupos', en: 'Tables for groups', eu: 'Taldeentzako mahaiak' },
      {
        es: 'Horarios y cómo llegar',
        en: 'Opening hours and directions',
        eu: 'Ordutegiak eta nola iritsi',
      },
      { es: 'Alérgenos', en: 'Allergens', eu: 'Alergenoak' },
      { es: 'Pedidos para llevar', en: 'Takeaway orders', eu: 'Eramateko eskaerak' },
      { es: 'Respuestas a reseñas', en: 'Replies to reviews', eu: 'Iritziei erantzunak' },
    ],
    faqs: [
      {
        q: {
          es: '¿El agente sustituye a mi personal?',
          en: 'Does the agent replace my staff?',
          eu: 'Agenteak nire langileak ordezkatzen ditu?',
        },
        a: {
          es: 'No. Se encarga de las preguntas repetitivas y de las reservas sencillas para que tu equipo pueda atender a quien está en la sala. Las peticiones especiales o dudosas te las deja para que decidas tú.',
          en: 'No. It takes care of repetitive questions and simple bookings so your team can look after the people in the dining room. Special or doubtful requests are left for you to decide.',
          eu: 'Ez. Galdera errepikakorrez eta erreserba errazez arduratzen da, zure taldeak jangelan dagoenari arreta eman diezaion. Eskaera bereziak edo zalantzazkoak zuri uzten dizkizu, zuk erabaki dezazun.',
        },
      },
      {
        q: {
          es: '¿Funciona con mi WhatsApp actual?',
          en: 'Does it work with my current WhatsApp?',
          eu: 'Nire oraingo WhatsApparekin badabil?',
        },
        a: {
          es: 'Se conecta a través de WhatsApp Business. Te explicamos qué opción encaja con tu negocio y nos encargamos de la configuración.',
          en: 'It connects through WhatsApp Business. We explain which option fits your business and take care of the setup.',
          eu: 'WhatsApp Businessen bidez konektatzen da. Zure negozioari zein aukera egokitzen zaion azaltzen dizugu, eta konfigurazioaz gu arduratzen gara.',
        },
      },
      {
        q: {
          es: '¿Y si el agente no sabe algo?',
          en: 'What if the agent doesn\'t know something?',
          eu: 'Eta agenteak zerbait ez badaki?',
        },
        a: {
          es: 'Responde que lo consultará con el restaurante y te avisa. Tú decides qué temas puede contestar solo y cuáles no, y puedes cambiarlo cuando quieras.',
          en: 'It replies that it will check with the restaurant and lets you know. You decide which topics it can answer on its own and which it can\'t, and you can change that whenever you like.',
          eu: 'Jatetxeari galdetuko diola erantzuten du, eta abisatzen dizu. Zuk erabakitzen duzu zein gairi erantzun diezaiekeen bere kabuz eta zeini ez, eta nahi duzunean alda dezakezu.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con restaurantes fuera del País Vasco?',
          en: 'Do you work with restaurants outside the Basque Country?',
          eu: 'Euskaditik kanpoko jatetxeekin lan egiten duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con restaurantes de toda España. Todo se lleva por videollamada, email y WhatsApp, sin que tengas que desplazarte.',
          en: 'Yes. We work remotely with restaurants across Spain. Everything is handled by video call, email and WhatsApp, with no need for you to travel.',
          eu: 'Bai. Urrunetik lan egiten dugu Espainia osoko jatetxeekin. Dena bideo-deiz, posta elektronikoz eta WhatsAppez egiten da, zuk inora joan beharrik gabe.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la web y añadir el agente después?',
          en: 'Can I start with just the website and add the agent later?',
          eu: 'Webarekin bakarrik hasi eta agentea geroago gehi dezaket?',
        },
        a: {
          es: 'Sí. Muchos negocios empiezan con la web y añaden el agente cuando ven dónde se les va el tiempo. Lo preparamos todo para que el paso sea sencillo.',
          en: 'Yes. Many businesses start with the website and add the agent once they see where their time goes. We set everything up so that step is simple.',
          eu: 'Bai. Negozio askok webarekin hasi eta agentea gero gehitzen dute, denbora non joaten zaien ikusten dutenean. Dena prestatzen dugu urrats hori erraza izan dadin.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu restaurante y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. Tell us how your restaurant works and we will prepare a fixed quote in writing, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Zure jatetxeak nola funtzionatzen duen kontatzen diguzu, eta aurrekontu itxia prestatzen dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
  {
    slug: 'clinicas',
    label: 'Clínicas',
    card: {
      name: { es: 'Clínicas', en: 'Clinics', eu: 'Klinikak' },
      photo: ['clin-hero', 700, 468],
      line: {
        es: 'Cita online, recordatorios y un agente de IA que atiende el WhatsApp mientras estás en consulta.',
        en: 'Online booking, reminders and an AI agent that answers WhatsApp while you are with patients.',
        eu: 'Online hitzordua, oroigarriak eta kontsultan zauden bitartean WhatsAppa artatzen duen IA agentea.',
      },
    },
    demo: 'clinicas',
    area: 'España',
    seo: {
      title: {
        es: 'Página web y agente de IA para clínicas | arianet',
        en: 'Website and AI agent for clinics | arianet',
        eu: 'Weba eta IA agentea klinikentzat | arianet',
      },
      description: {
        es: 'Webs para clínicas dentales, de fisioterapia y estética con cita online, recordatorios y un agente de IA que atiende el WhatsApp. Para toda España.',
        en: 'Websites for dental, physiotherapy and aesthetic clinics with online booking, reminders and an AI agent that answers WhatsApp. For clinics across Spain.',
        eu: 'Hortz-, fisioterapia- eta estetika-klinikentzako webak: online hitzordua, oroigarriak eta WhatsAppari erantzuten dion IA agentea. Espainia osorako.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: { es: 'para clínicas', en: 'for clinics', eu: 'klinikentzat' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para clínicas dentales, de fisioterapia y de estética de toda España.',
      en: 'We design websites and AI agents for dental, physiotherapy and aesthetic clinics across Spain.',
      eu: 'Webak eta IA agenteak diseinatzen ditugu Espainia osoko hortz-, fisioterapia- eta estetika-klinikentzat.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Una web que transmite confianza',
          en: 'A website that inspires trust',
          eu: 'Konfiantza ematen duen weba',
        },
        body: {
          es: 'Antes de pedir cita, un paciente quiere saber quién le va a atender, qué tratamientos ofreces y cómo es la clínica por dentro. Diseñamos tu web para responder a eso en pocos segundos: fotos reales del equipo y de las instalaciones, cada tratamiento explicado con palabras sencillas y un botón para pedir cita siempre a mano. Nada de textos genéricos que podrían ser de cualquier clínica.',
          en: 'Before booking an appointment, a patient wants to know who will be treating them, which treatments you offer and what the clinic looks like inside. We design your website to answer that in a few seconds: real photos of the team and the premises, each treatment explained in plain words and a booking button always within reach. No generic copy that could belong to any clinic.',
          eu: 'Hitzordua eskatu aurretik, pazienteak jakin nahi du nork artatuko duen, zer tratamendu eskaintzen dituzun eta klinika barrutik nolakoa den. Zure weba horri segundo gutxitan erantzuteko diseinatzen dugu: taldearen eta instalazioen benetako argazkiak, tratamendu bakoitza hitz errazekin azalduta eta hitzordua eskatzeko botoia beti eskura. Edozein klinikarena izan litezkeen testu generikorik ez.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Cita online a cualquier hora',
          en: 'Online booking at any time',
          eu: 'Online hitzordua edozein ordutan',
        },
        body: {
          es: 'Mucha gente busca clínica por la noche o el fin de semana, cuando nadie puede coger el teléfono. Con la cita online, el paciente elige tratamiento, día y hora desde el móvil y recibe la confirmación al momento. Conectamos la web con la agenda o el programa de gestión que ya usas, o te ayudamos a elegir uno, para que no tengas que apuntar nada dos veces.',
          en: 'Many people look for a clinic at night or at the weekend, when nobody can pick up the phone. With online booking, the patient chooses the treatment, day and time from their phone and gets the confirmation straight away. We connect the website to the calendar or management software you already use, or help you choose one, so you never have to write anything down twice.',
          eu: 'Jende askok gauez edo asteburuan bilatzen du klinika, inork telefonoa hartu ezin duenean. Online hitzorduarekin, pazienteak tratamendua, eguna eta ordua mugikorretik aukeratzen ditu, eta berrespena berehala jasotzen du. Weba lehendik erabiltzen duzun agendarekin edo kudeaketa-programarekin lotzen dugu, edo bat aukeratzen laguntzen dizugu, ezer bi aldiz apuntatu behar izan ez dezazun.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que atiende el WhatsApp mientras estás en consulta',
          en: 'An AI agent that answers WhatsApp while you are with a patient',
          eu: 'Kontsultan zauden bitartean WhatsAppari erantzuten dion IA agentea',
        },
        body: {
          es: 'Con las manos ocupadas no se puede contestar el WhatsApp. Un agente de IA puede hacerlo por ti: da citas y las cambia, explica qué incluye una primera visita, responde si trabajas con una aseguradora y cuenta cómo llegar. Nunca da diagnósticos ni consejo médico. Si alguien tiene dolor o una urgencia, avisa a tu equipo para que le llame.',
          en: 'You cannot answer WhatsApp with your hands busy. An AI agent can do it for you: it books and changes appointments, explains what a first visit includes, answers whether you work with a given insurer and tells people how to get there. It never gives diagnoses or medical advice. If someone is in pain or has an emergency, it alerts your team so they can call them.',
          eu: 'Eskuak lanpetuta dituzula ezin zaio WhatsAppari erantzun. IA agente batek zure ordez egin dezake: hitzorduak eman eta aldatzen ditu, lehen bisitak zer hartzen duen azaltzen du, aseguru-etxe jakin batekin lan egiten duzun erantzuten du eta nola iritsi esaten du. Ez du inoiz diagnostikorik edo aholku medikorik ematen. Norbaitek mina edo larrialdi bat badu, zure taldeari abisatzen dio, dei diezaion.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Recordatorios para que nadie olvide su cita',
          en: 'Reminders so nobody forgets their appointment',
          eu: 'Oroigarriak, inork hitzordua ahaztu ez dezan',
        },
        body: {
          es: 'Una cita olvidada es una hora perdida. El sistema envía un recordatorio por WhatsApp el día antes, y el paciente puede confirmar o pedir otro hueco con un toque. Si alguien cancela, la hora vuelve a quedar libre en la agenda para otro paciente, sin que tengas que hacer llamadas.',
          en: 'A forgotten appointment is a lost hour. The system sends a WhatsApp reminder the day before, and the patient can confirm or ask for another slot with one tap. If someone cancels, the slot becomes free again in the calendar for another patient, without you having to make any calls.',
          eu: 'Ahaztutako hitzordu bat galdutako ordu bat da. Sistemak oroigarri bat bidaltzen du WhatsApp bidez bezperan, eta pazienteak ukitu batekin berretsi dezake edo beste tarte bat eskatu. Norbaitek hitzordua bertan behera uzten badu, ordua berriro libre geratzen da agendan beste paziente batentzat, zuk deirik egin behar izan gabe.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren en tu ciudad y en tu barrio',
          en: 'Be found in your city and your neighbourhood',
          eu: 'Aurki zaitzatela zure hirian eta zure auzoan',
        },
        body: {
          es: 'Quien busca dentista, fisio o clínica estética casi siempre busca cerca de casa. Preparamos tu web para el posicionamiento local: datos coherentes con tu ficha de Google, una página para cada tratamiento importante y textos que responden a lo que la gente busca de verdad, como el tratamiento, el barrio o si abres por la tarde.',
          en: 'People looking for a dentist, a physio or an aesthetic clinic almost always search close to home. We prepare your website for local search: details consistent with your Google Business Profile, a page for each important treatment and copy that answers what people really search for, such as the treatment, the neighbourhood or whether you open in the afternoon.',
          eu: 'Dentista, fisioterapeuta edo estetika-klinika bilatzen duenak ia beti etxetik gertu bilatzen du. Zure weba tokiko posizionamendurako prestatzen dugu: Googleko zure fitxarekin bat datozen datuak, tratamendu garrantzitsu bakoitzarentzat orri bat eta jendeak benetan bilatzen duenari erantzuten dioten testuak, hala nola tratamendua, auzoa edo arratsaldez irekitzen duzun.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Datos de salud protegidos y trato humano',
          en: 'Protected health data and a human touch',
          eu: 'Osasun-datuak babestuta eta tratu gizatiarra',
        },
        body: {
          es: 'En una clínica, la privacidad no es opcional. Configuramos la web y el agente para cumplir la normativa de protección de datos, con la información guardada en servidores europeos y sin pedir más datos de los necesarios. Tú decides qué puede contestar el agente y qué pasa siempre a una persona de tu equipo.',
          en: 'In a clinic, privacy is not optional. We set up the website and the agent to comply with data protection rules, with the information stored on European servers and without asking for more data than necessary. You decide what the agent can answer and what always goes to a person on your team.',
          eu: 'Klinika batean, pribatutasuna ez da aukerakoa. Weba eta agentea datuak babesteko araudia betetzeko konfiguratzen ditugu, informazioa Europako zerbitzarietan gordeta eta behar baino datu gehiago eskatu gabe. Zuk erabakitzen duzu agenteak zer erantzun dezakeen eta zer pasatzen den beti zure taldeko pertsona batengana.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      {
        es: 'Dar y cambiar citas',
        en: 'Book and change appointments',
        eu: 'Hitzorduak eman eta aldatu',
      },
      {
        es: 'Recordatorios por WhatsApp',
        en: 'WhatsApp reminders',
        eu: 'WhatsApp bidezko oroigarriak',
      },
      { es: 'Primera visita', en: 'First visit', eu: 'Lehen bisita' },
      { es: 'Aseguradoras', en: 'Insurers', eu: 'Aseguru-etxeak' },
      { es: 'Urgencias al equipo', en: 'Emergencies to the team', eu: 'Larrialdiak taldeari' },
      { es: 'Cómo llegar', en: 'How to get there', eu: 'Nola iritsi' },
    ],
    faqs: [
      {
        q: {
          es: '¿El agente puede dar consejos médicos?',
          en: 'Can the agent give medical advice?',
          eu: 'Agenteak aholku medikorik eman dezake?',
        },
        a: {
          es: 'No. Responde a lo organizativo: citas, horarios, qué incluye una visita o cómo llegar. Cualquier pregunta sobre síntomas o tratamientos concretos la pasa a tu equipo para que conteste un profesional.',
          en: 'No. It answers organisational questions: appointments, opening hours, what a visit includes or how to get there. Any question about symptoms or specific treatments is passed on to your team so a professional can answer.',
          eu: 'Ez. Antolaketa-kontuei erantzuten die: hitzorduak, ordutegiak, bisita batek zer hartzen duen edo nola iritsi. Sintomei edo tratamendu jakinei buruzko edozein galdera zure taldeari pasatzen dio, profesional batek erantzun dezan.',
        },
      },
      {
        q: {
          es: '¿Se conecta con mi programa de gestión?',
          en: 'Does it connect to my management software?',
          eu: 'Nire kudeaketa-programarekin lotzen da?',
        },
        a: {
          es: 'Depende del programa. Muchos permiten conectar la agenda con la web; si el tuyo no lo permite, te proponemos una alternativa sencilla. Lo revisamos contigo antes de empezar.',
          en: 'It depends on the software. Many let you connect the calendar to the website; if yours does not, we suggest a simple alternative. We check it with you before we start.',
          eu: 'Programaren araberakoa da. Askok agenda webarekin lotzeko aukera ematen dute; zureak ematen ez badu, ordezko aukera erraz bat proposatzen dizugu. Hasi aurretik zurekin batera aztertzen dugu.',
        },
      },
      {
        q: {
          es: '¿Cumple con la protección de datos?',
          en: 'Does it comply with data protection?',
          eu: 'Datuen babesari buruzko araudia betetzen du?',
        },
        a: {
          es: 'Sí. Configuramos la web y el agente para cumplir el RGPD, con servidores en Europa, textos legales adaptados a una clínica y solo los datos imprescindibles para dar la cita.',
          en: 'Yes. We set up the website and the agent to comply with the GDPR, with servers in Europe, legal texts adapted to a clinic and only the data strictly needed to book the appointment.',
          eu: 'Bai. Weba eta agentea DBEO betetzeko konfiguratzen ditugu: zerbitzariak Europan, klinika batentzat egokitutako lege-testuak eta hitzordua emateko ezinbesteko datuak bakarrik.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con clínicas fuera del País Vasco?',
          en: 'Do you work with clinics outside the Basque Country?',
          eu: 'Euskaditik kanpoko klinikekin lan egiten duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con clínicas de toda España. Todo se lleva por videollamada, email y WhatsApp.',
          en: 'Yes. We work remotely with clinics across Spain. Everything is handled by video call, email and WhatsApp.',
          eu: 'Bai. Urrunetik lan egiten dugu Espainia osoko klinikekin. Dena bideo-deiz, posta elektronikoz eta WhatsApp bidez egiten da.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la web?',
          en: 'Can I start with just the website?',
          eu: 'Webarekin bakarrik has naiteke?',
        },
        a: {
          es: 'Sí. Muchas clínicas empiezan con la web y la cita online, y añaden el agente o los recordatorios cuando ven dónde se les va el tiempo.',
          en: 'Yes. Many clinics start with the website and online booking, and add the agent or the reminders once they see where their time goes.',
          eu: 'Bai. Klinika asko webarekin eta online hitzorduarekin hasten dira, eta agentea edo oroigarriak geroago gehitzen dituzte, denbora non joaten zaien ikusten dutenean.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu clínica y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. You tell us how your clinic works and we prepare a fixed quote in writing, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Zure klinikak nola funtzionatzen duen kontatzen diguzu, eta aurrekontu itxi bat prestatzen dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
  {
    slug: 'inmobiliarias',
    label: 'Inmobiliarias',
    card: {
      name: { es: 'Inmobiliarias', en: 'Real estate', eu: 'Higiezinak' },
      photo: ['home-hero', 700, 464],
      line: {
        es: 'Fichas de vivienda, buscador con filtros y un agente de IA que responde a los interesados y agenda visitas.',
        en: 'Property pages, a search with filters and an AI agent that replies to enquiries and books viewings.',
        eu: 'Etxebizitzen fitxak, iragazkidun bilatzailea eta interesdunei erantzun eta bisitak antolatzen dituen IA agentea.',
      },
    },
    demo: 'inmobiliarias',
    area: 'España',
    seo: {
      title: {
        es: 'Página web y agente de IA para inmobiliarias | arianet',
        en: 'Website and AI agent for estate agencies | arianet',
        eu: 'Weba eta IA agentea higiezinen agentzientzat | arianet',
      },
      description: {
        es: 'Webs para inmobiliarias con buscador de viviendas, visitas agendadas y un agente de IA que responde a los interesados por WhatsApp. Para toda España.',
        en: 'Websites for estate agencies with property search, viewing booking and an AI agent that replies to enquiries on WhatsApp. Across Spain.',
        eu: 'Higiezinen agentzientzako webak: etxebizitza-bilatzailea, bisitak hitzartzea eta interesdunei WhatsAppez erantzuten dien IA agentea. Espainia osorako.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: {
        es: 'para inmobiliarias',
        en: 'for estate agencies',
        eu: 'higiezinen agentzientzat',
      },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para inmobiliarias y agencias de toda España.',
      en: 'We design websites and AI agents for estate agencies and property firms across Spain.',
      eu: 'Webak eta IA agenteak diseinatzen ditugu Espainia osoko higiezinen agentzia eta bulegoentzat.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Una web que enseña bien cada vivienda',
          en: 'A website that shows each property well',
          eu: 'Etxebizitza bakoitza ondo erakusten duen weba',
        },
        body: {
          es: 'Quien busca casa decide en segundos si un anuncio merece una visita. Diseñamos tu web para que cada vivienda luzca: fotos grandes, los datos importantes a la vista (metros, habitaciones, planta, gastos), la ubicación en el mapa y un botón claro para pedir información. Tu marca, no la de un portal.',
          en: 'People looking for a home decide in seconds whether a listing is worth a viewing. We design your website so every property looks its best: large photos, the key details in plain sight (size, bedrooms, floor, running costs), the location on the map and a clear button to ask for information. Your brand, not a portal’s.',
          eu: 'Etxe bila dabilenak segundo gutxitan erabakitzen du iragarki batek bisita merezi duen. Zure weba etxebizitza bakoitza nabarmentzeko diseinatzen dugu: argazki handiak, datu garrantzitsuak begi-bistan (metroak, logelak, solairua, gastuak), kokapena mapan eta informazioa eskatzeko botoi argia. Zure marka, ez atari batena.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Un buscador que filtra de verdad',
          en: 'A search that really filters',
          eu: 'Benetan iragazten duen bilatzailea',
        },
        body: {
          es: 'Zona, precio, habitaciones, terraza, garaje. El buscador de tu web tiene que responder como el cliente piensa, y hacerlo rápido en el móvil. Además, quien no encuentra lo que busca puede dejar sus preferencias y recibir un aviso cuando entre una vivienda que encaja.',
          en: 'Area, price, bedrooms, terrace, garage. The search on your website has to respond the way clients think, and do it fast on a phone. And anyone who doesn’t find what they are looking for can leave their preferences and get an alert when a matching property comes in.',
          eu: 'Zona, prezioa, logelak, terraza, garajea. Zure webeko bilatzaileak bezeroak pentsatzen duen bezala erantzun behar du, eta azkar ibili behar du mugikorrean. Gainera, bilatzen duena aurkitzen ez duenak bere lehentasunak utz ditzake, eta abisua jasoko du bat datorren etxebizitza bat sartzen denean.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que responde a los interesados al momento',
          en: 'An AI agent that replies to enquiries right away',
          eu: 'Interesdunei berehala erantzuten dien IA agentea',
        },
        body: {
          es: 'Un interesado que pregunta por un piso a las diez de la noche y no recibe respuesta hasta el día siguiente probablemente ya haya escrito a otras agencias. Un agente de IA le contesta al momento con los datos de la vivienda: si sigue disponible, los gastos, si admite mascotas. Y le hace las preguntas que tú harías para saber si es un comprador serio. Las ofertas y las negociaciones siempre pasan a tu equipo.',
          en: 'Someone who asks about a flat at ten at night and gets no reply until the next day has probably already written to other agencies. An AI agent answers right away with the property details: whether it is still available, the running costs, whether pets are allowed. And it asks the questions you would ask to find out if they are a serious buyer. Offers and negotiations always go to your team.',
          eu: 'Gaueko hamarretan pisu bati buruz galdetu eta hurrengo egunera arte erantzunik jasotzen ez duen interesdunak beste agentzia batzuei idatziko zien ordurako, seguruenik. IA agente batek berehala erantzuten dio etxebizitzaren datuekin: oraindik eskuragarri dagoen, gastuak, maskotak onartzen diren. Eta zuk egingo zenizkiokeen galderak egiten dizkio, erosle serioa den jakiteko. Eskaintzak eta negoziazioak zure taldearen esku geratzen dira beti.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Visitas agendadas sin llamadas de ida y vuelta',
          en: 'Viewings booked without calls back and forth',
          eu: 'Bisitak hitzartuta, joan-etorriko deirik gabe',
        },
        body: {
          es: 'Cuadrar una visita puede costar cinco llamadas. El agente ofrece los huecos libres de la agenda de tu comercial, confirma la visita, envía la ubicación y recuerda la cita el mismo día. Tu equipo llega a cada visita sabiendo qué busca esa persona.',
          en: 'Arranging a viewing can take five phone calls. The agent offers the free slots in your salesperson’s diary, confirms the viewing, sends the location and sends a reminder on the day. Your team arrives at each viewing knowing what that person is looking for.',
          eu: 'Bisita bat lotzeko bost dei behar izan daitezke. Agenteak zure komertzialaren agendako tarte libreak eskaintzen ditu, bisita berresten du, kokapena bidaltzen du eta egunean bertan hitzordua gogorarazten du. Zure taldea bisita bakoitzera pertsona horrek zer bilatzen duen jakinda iristen da.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren quienes quieren vender',
          en: 'Be found by people who want to sell',
          eu: 'Saldu nahi dutenek aurki zaitzatela',
        },
        body: {
          es: 'Para tener viviendas que vender, los propietarios tienen que encontrarte. Preparamos tu web para el posicionamiento local en las zonas donde trabajas y añadimos una página para propietarios con un formulario sencillo para pedir valoración. La valoración la hace siempre tu equipo, en persona. La web solo les pone fácil contactar contigo.',
          en: 'To have properties to sell, owners need to find you. We prepare your website for local search in the areas where you work and add a page for owners with a simple form to request a valuation. The valuation is always done by your team, in person. The website just makes it easy for them to contact you.',
          eu: 'Saltzeko etxebizitzak izateko, jabeek aurkitu egin behar zaituzte. Zure weba lan egiten duzun zonetako tokiko posizionamendurako prestatzen dugu, eta jabeentzako orri bat gehitzen dugu, balorazioa eskatzeko formulario erraz batekin. Balorazioa zure taldeak egiten du beti, aurrez aurre. Webak zurekin harremanetan jartzea erraztu besterik ez die egiten.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Todos los contactos en un solo sitio',
          en: 'All your contacts in one place',
          eu: 'Kontaktu guztiak leku bakarrean',
        },
        body: {
          es: 'Los interesados llegan por la web, por WhatsApp, por los portales y por teléfono. Reunimos los contactos en un mismo sitio, con su origen y lo que han preguntado, para que nadie se quede sin respuesta. Cuando los portales que usas lo permiten, conectamos también sus avisos.',
          en: 'Enquiries come in through the website, WhatsApp, the portals and the phone. We bring the contacts together in one place, with where they came from and what they asked, so nobody is left without a reply. When the portals you use allow it, we connect their alerts too.',
          eu: 'Interesdunak webetik, WhatsAppetik, atarietatik eta telefonoz iristen dira. Kontaktuak leku berean biltzen ditugu, nondik datozen eta zer galdetu duten adierazita, inor erantzunik gabe gera ez dadin. Erabiltzen dituzun atariek aukera ematen dutenean, haien abisuak ere konektatzen ditugu.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      { es: 'Responder por WhatsApp', en: 'Reply on WhatsApp', eu: 'WhatsAppez erantzun' },
      {
        es: 'Datos de cada vivienda',
        en: 'Details of each property',
        eu: 'Etxebizitza bakoitzaren datuak',
      },
      { es: 'Filtrar interesados', en: 'Screen enquiries', eu: 'Interesdunak iragazi' },
      { es: 'Agendar visitas', en: 'Book viewings', eu: 'Bisitak hitzartu' },
      { es: 'Recordatorios de visita', en: 'Viewing reminders', eu: 'Bisiten gogorarazpenak' },
      { es: 'Captar propietarios', en: 'Attract owners', eu: 'Jabeak erakarri' },
    ],
    faqs: [
      {
        q: {
          es: '¿El agente negocia precios u ofertas?',
          en: 'Does the agent negotiate prices or offers?',
          eu: 'Agenteak prezioak edo eskaintzak negoziatzen ditu?',
        },
        a: {
          es: 'No. Informa de los datos de la vivienda y agenda visitas. Las ofertas, contraofertas y cualquier negociación pasan siempre a tu equipo.',
          en: 'No. It gives the property details and books viewings. Offers, counter-offers and any negotiation always go to your team.',
          eu: 'Ez. Etxebizitzaren datuen berri ematen du eta bisitak hitzartzen ditu. Eskaintzak, kontraeskaintzak eta edozein negoziazio zure taldearen esku geratzen dira beti.',
        },
      },
      {
        q: {
          es: '¿Puedo seguir publicando en los portales?',
          en: 'Can I keep listing on the portals?',
          eu: 'Atarietan argitaratzen jarrai dezaket?',
        },
        a: {
          es: 'Sí. Tu web no sustituye a los portales: te da un sitio propio con tu marca, donde los contactos son tuyos. Si tu programa inmobiliario lo permite, sincronizamos las viviendas para no publicarlas dos veces.',
          en: 'Yes. Your website doesn’t replace the portals: it gives you a site of your own, with your brand, where the contacts are yours. If your estate agency software allows it, we sync the properties so you don’t have to publish them twice.',
          eu: 'Bai. Zure webak ez ditu atariak ordezkatzen: zure marka duen gune propioa ematen dizu, eta han kontaktuak zureak dira. Zure higiezinen programak aukera ematen badu, etxebizitzak sinkronizatzen ditugu, bi aldiz argitaratu behar ez izateko.',
        },
      },
      {
        q: {
          es: '¿Se conecta con mi programa inmobiliario?',
          en: 'Does it connect with my estate agency software?',
          eu: 'Nire higiezinen programarekin konektatzen da?',
        },
        a: {
          es: 'Muchos programas permiten exportar las viviendas a una web. Revisamos el tuyo antes de empezar y te decimos qué se puede automatizar.',
          en: 'Many programs let you export properties to a website. We check yours before we start and tell you what can be automated.',
          eu: 'Programa askok etxebizitzak web batera esportatzeko aukera ematen dute. Hasi aurretik zurea aztertzen dugu, eta zer automatiza daitekeen esaten dizugu.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con inmobiliarias fuera del País Vasco?',
          en: 'Do you work with estate agencies outside the Basque Country?',
          eu: 'Euskaditik kanpoko higiezinen agentziekin lan egiten duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con agencias de toda España, por videollamada, email y WhatsApp.',
          en: 'Yes. We work remotely with agencies across Spain, by video call, email and WhatsApp.',
          eu: 'Bai. Urrunetik lan egiten dugu Espainia osoko agentziekin, bideo-deiz, emailez eta WhatsAppez.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la web?',
          en: 'Can I start with just the website?',
          eu: 'Webarekin bakarrik has naiteke?',
        },
        a: {
          es: 'Sí. Puedes empezar con la web y el buscador, y añadir el agente cuando veas cuántos mensajes se quedan sin contestar.',
          en: 'Yes. You can start with the website and the search, and add the agent once you see how many messages go unanswered.',
          eu: 'Bai. Webarekin eta bilatzailearekin has zaitezke, eta agentea gehitu erantzunik gabe zenbat mezu geratzen diren ikusten duzunean.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu agencia y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. Tell us how your agency works and we will prepare a fixed quote in writing, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Zure agentziak nola lan egiten duen kontatzen diguzu, eta aurrekontu itxia prestatzen dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
  {
    slug: 'despachos',
    label: 'Despachos',
    card: {
      name: { es: 'Despachos', en: 'Firms', eu: 'Bulegoak' },
      photo: ['gen-hero', 800, 534],
      line: {
        es: 'Primera consulta, documentación y plazos, con un agente de IA que contesta las preguntas de siempre.',
        en: 'First consultations, paperwork and deadlines, with an AI agent that answers the usual questions.',
        eu: 'Lehen kontsulta, dokumentazioa eta epeak, betiko galderei erantzuten dien IA agente batekin.',
      },
    },
    demo: 'despachos',
    area: 'España',
    seo: {
      title: {
        es: 'Página web y agente de IA para asesorías y despachos | arianet',
        en: 'Website and AI agent for advisory and law firms | arianet',
        eu: 'Weba eta IA agentea aholkularitza eta bulegoentzat | arianet',
      },
      description: {
        es: 'Webs para asesorías, gestorías y despachos de abogados con primera consulta online, recogida de documentos y un agente de IA que atiende lo de siempre. Toda España.',
        en: 'Websites for advisory, accountancy and law firms with online first consultation, document collection and an AI agent for routine questions. Across Spain.',
        eu: 'Aholkularitza, gestoria eta abokatu-bulegoentzako webak: lehen kontsulta online, dokumentu-bilketa eta ohiko galderei erantzuten dien IA agentea. Espainia osoan.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: { es: 'para despachos', en: 'for professional firms', eu: 'bulegoentzat' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para asesorías, gestorías y despachos de abogados de toda España.',
      en: 'We design websites and AI agents for advisory firms, accountancies and law firms across Spain.',
      eu: 'Espainia osoko aholkularitza, gestoria eta abokatu-bulegoentzako webak eta IA agenteak diseinatzen ditugu.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Una web que da confianza antes de la primera llamada',
          en: 'A website that builds trust before the first call',
          eu: 'Lehen deiaren aurretik konfiantza ematen duen weba',
        },
        body: {
          es: 'Nadie elige asesor o abogado a la ligera. Tu web tiene que dejar claro qué haces, para quién y cómo trabajas: áreas explicadas sin jerga, el equipo con nombre y cara, y una forma sencilla de pedir una primera consulta. Una web seria y cuidada dice mucho de cómo vas a llevar los asuntos de tu cliente.',
          en: 'Nobody chooses an adviser or a lawyer lightly. Your website has to make clear what you do, who for and how you work: practice areas explained without jargon, the team with names and faces, and a simple way to request a first consultation. A serious, well-kept website says a lot about how you will handle your client\'s affairs.',
          eu: 'Inork ez du aholkularia edo abokatua arinkeriaz aukeratzen. Zure webak argi utzi behar du zer egiten duzun, norentzat eta nola lan egiten duzun: arloak hizkera teknikorik gabe azalduta, taldea izenarekin eta aurpegiarekin, eta lehen kontsulta eskatzeko modu erraz bat. Web serio eta zaindu batek asko esaten du zure bezeroaren gaiak nola eramango dituzun.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Primera consulta sin llamadas perdidas',
          en: 'First consultations without missed calls',
          eu: 'Lehen kontsulta, galdutako deirik gabe',
        },
        body: {
          es: 'Un formulario guiado pregunta lo justo: si es particular, autónomo o empresa, de qué tema se trata y cuándo le viene bien. El cliente elige hueco en tu agenda y recibe la confirmación con la lista de lo que tiene que traer. Tú llegas a la reunión sabiendo de qué va.',
          en: 'A guided form asks only what is needed: whether they are an individual, self-employed or a company, what the matter is about and when suits them. The client picks a slot in your calendar and gets a confirmation with the list of what to bring. You arrive at the meeting knowing what it is about.',
          eu: 'Formulario gidatu batek behar-beharrezkoa galdetzen du: partikularra, autonomoa edo enpresa den, zer gairi buruz den eta noiz datorkion ondo. Bezeroak zure agendan tartea aukeratzen du eta baieztapena jasotzen du, ekarri behar duenaren zerrendarekin. Zu bilerara zertaz den jakinda iristen zara.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que contesta lo de siempre',
          en: 'An AI agent that answers the usual questions',
          eu: 'Betiko galderei erantzuten dien IA agentea',
        },
        body: {
          es: 'Horarios, plazos generales, qué documentos hacen falta para la renta, cómo enviar una factura. Un agente de IA responde a esas preguntas repetidas por WhatsApp o por la web, con tus datos y tus normas. No da asesoramiento sobre casos concretos: cuando una consulta lo necesita, la pasa a la persona adecuada del despacho y lo deja anotado.',
          en: 'Opening hours, general deadlines, which documents are needed for the income tax return, how to send an invoice. An AI agent answers those repeated questions on WhatsApp or on the website, with your information and your rules. It does not give advice on specific cases: when a query needs it, it passes it on to the right person at the firm and leaves a note.',
          eu: 'Ordutegiak, epe orokorrak, errenta-aitorpenerako zer dokumentu behar diren, faktura bat nola bidali. IA agente batek behin eta berriz egiten diren galdera horiei erantzuten die WhatsApp bidez edo webean, zure datuekin eta zure arauekin. Ez du kasu zehatzei buruzko aholkurik ematen: kontsulta batek hori behar duenean, bulegoko pertsona egokiari pasatzen dio eta idatziz jasota uzten du.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Documentación y plazos sin perseguir a nadie',
          en: 'Documents and deadlines without chasing anyone',
          eu: 'Dokumentazioa eta epeak, inoren atzetik ibili gabe',
        },
        body: {
          es: 'Buena parte del trabajo de un despacho es esperar papeles. El agente sabe qué documentos faltan en cada expediente, se los pide al cliente por WhatsApp o email, le recuerda los plazos y le permite enviarlos de forma segura. Tú solo revisas cuando todo está completo.',
          en: 'A good part of a firm\'s work is waiting for paperwork. The agent knows which documents are missing in each file, asks the client for them by WhatsApp or email, reminds them of the deadlines and lets them send everything securely. You only review once everything is complete.',
          eu: 'Bulego baten lanaren zati handi bat paperen zain egotea da. Agenteak badaki espediente bakoitzean zer dokumentu falta diren, bezeroari WhatsApp edo email bidez eskatzen dizkio, epeak gogorarazten dizkio eta modu seguruan bidaltzeko aukera ematen dio. Zuk dena osatuta dagoenean bakarrik berrikusten duzu.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren cuando buscan asesor o abogado',
          en: 'Be found when people look for an adviser or a lawyer',
          eu: 'Aholkulari edo abokatu bila dabiltzanek aurki zaitzatela',
        },
        body: {
          es: 'Quien busca asesoría o abogado suele buscar por tema y por ciudad: "asesoría para autónomos en Valencia", "abogado laboralista cerca". Preparamos tu web para el posicionamiento local, con una página para cada área que trabajas y textos que responden a esas búsquedas, coherentes con tu ficha de Google.',
          en: 'People looking for an advisory firm or a lawyer usually search by topic and by city: “advisory firm for the self-employed in Valencia”, “employment lawyer near me”. We prepare your website for local search, with a page for each area you work in and copy that answers those searches, consistent with your Google listing.',
          eu: 'Aholkularitza edo abokatu bila dabilenak gaiaren eta hiriaren arabera bilatu ohi du: «autonomoentzako aholkularitza Valentzian», «lan-arloko abokatua hurbil». Zure weba tokiko posizionamendurako prestatzen dugu, lantzen duzun arlo bakoitzerako orri batekin eta bilaketa horiei erantzuten dieten eta zure Googleko fitxarekin bat datozen testuekin.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Confidencialidad desde el diseño',
          en: 'Confidentiality by design',
          eu: 'Konfidentzialtasuna diseinutik bertatik',
        },
        body: {
          es: 'La información de tus clientes está protegida por el secreto profesional y por la normativa de protección de datos. Configuramos la web y el agente para respetarlo: servidores en Europa, acceso solo para quien lo necesita y ninguna conversación usada para otros fines. Tú decides qué puede contestar el agente y qué no.',
          en: 'Your clients\' information is protected by professional secrecy and by data protection law. We set up the website and the agent to respect that: servers in Europe, access only for those who need it and no conversation used for other purposes. You decide what the agent can answer and what it cannot.',
          eu: 'Zure bezeroen informazioa sekretu profesionalak eta datuak babesteko araudiak babesten dute. Weba eta agentea hori errespetatzeko konfiguratzen ditugu: zerbitzariak Europan, sarbidea behar duenarentzat bakarrik, eta elkarrizketa bakar bat ere ez beste helburu batzuetarako erabilita. Zuk erabakitzen duzu agenteak zer erantzun dezakeen eta zer ez.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      {
        es: 'Responder dudas frecuentes',
        en: 'Answer frequent questions',
        eu: 'Ohiko zalantzei erantzun',
      },
      { es: 'Pedir documentación', en: 'Request documents', eu: 'Dokumentazioa eskatu' },
      { es: 'Avisar de plazos', en: 'Send deadline reminders', eu: 'Epeak gogorarazi' },
      { es: 'Agendar consultas', en: 'Book consultations', eu: 'Kontsultetarako hitzordua eman' },
      {
        es: 'Derivar al profesional',
        en: 'Hand over to a professional',
        eu: 'Profesionalarengana bideratu',
      },
      { es: 'Recibir facturas', en: 'Receive invoices', eu: 'Fakturak jaso' },
    ],
    faqs: [
      {
        q: {
          es: '¿El agente da asesoramiento legal o fiscal?',
          en: 'Does the agent give legal or tax advice?',
          eu: 'Agenteak aholku juridikorik edo fiskalik ematen al du?',
        },
        a: {
          es: 'No. Responde a dudas generales y organizativas. Cualquier consulta sobre un caso concreto la pasa a un profesional del despacho.',
          en: 'No. It answers general and organisational questions. Any query about a specific case is passed on to a professional at the firm.',
          eu: 'Ez. Zalantza orokorrei eta antolaketari buruzkoei erantzuten die. Kasu zehatz bati buruzko edozein kontsulta bulegoko profesional bati pasatzen dio.',
        },
      },
      {
        q: {
          es: '¿Es seguro enviar documentos por la web?',
          en: 'Is it safe to send documents through the website?',
          eu: 'Segurua al da dokumentuak webaren bidez bidaltzea?',
        },
        a: {
          es: 'Sí. Los documentos se envían por una conexión cifrada y se guardan en servidores europeos, con acceso solo para tu equipo.',
          en: 'Yes. Documents are sent over an encrypted connection and stored on European servers, with access only for your team.',
          eu: 'Bai. Dokumentuak konexio zifratu baten bidez bidaltzen dira eta Europako zerbitzarietan gordetzen dira, eta zure taldeak bakarrik du sarbidea.',
        },
      },
      {
        q: {
          es: '¿Funciona para asesorías y para abogados?',
          en: 'Does it work for both advisory firms and lawyers?',
          eu: 'Balio al du aholkularitzentzat eta abokatuentzat?',
        },
        a: {
          es: 'Sí. La estructura es la misma: explicar bien tus áreas, facilitar la primera consulta y quitarte trabajo repetitivo. Lo adaptamos a cómo trabaja tu despacho.',
          en: 'Yes. The structure is the same: explain your areas well, make the first consultation easy and take repetitive work off your hands. We adapt it to how your firm works.',
          eu: 'Bai. Egitura bera da: zure arloak ondo azaltzea, lehen kontsulta erraztea eta lan errepikakorra zuri kentzea. Zure bulegoak lan egiteko duen modura egokitzen dugu.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con despachos fuera del País Vasco?',
          en: 'Do you work with firms outside the Basque Country?',
          eu: 'Euskaditik kanpoko bulegoekin lan egiten al duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con despachos de toda España, por videollamada, email y WhatsApp.',
          en: 'Yes. We work remotely with firms across Spain, by video call, email and WhatsApp.',
          eu: 'Bai. Urrutitik lan egiten dugu Espainia osoko bulegoekin, bideo-deiz, emailez eta WhatsApp bidez.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la web?',
          en: 'Can I start with just the website?',
          eu: 'Webarekin bakarrik has naiteke?',
        },
        a: {
          es: 'Sí. Muchos despachos empiezan con la web y la primera consulta online, y añaden el agente cuando ven cuánto tiempo se les va en lo repetitivo.',
          en: 'Yes. Many firms start with the website and the online first consultation, and add the agent when they see how much time goes on repetitive tasks.',
          eu: 'Bai. Bulego asko webarekin eta online lehen kontsultarekin hasten dira, eta agentea gehitzen dute lan errepikakorretan zenbat denbora joaten zaien ikusten dutenean.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu despacho y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. Tell us how your firm works and we will prepare a fixed, written quote, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Kontaiguzu zure bulegoak nola lan egiten duen eta aurrekontu itxia prestatuko dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
  {
    slug: 'tiendas',
    label: 'Tiendas',
    card: {
      name: { es: 'Tiendas', en: 'Shops', eu: 'Dendak' },
      photo: ['shop-hero-crop', 580, 295],
      line: {
        es: 'Tienda online con tu estilo, compra en pocos toques y un agente de IA que responde por los pedidos.',
        en: 'An online shop in your style, checkout in a few taps and an AI agent that answers order questions.',
        eu: 'Online denda zure estiloan, erosketa ukitu gutxitan eta eskaerei buruzko galderei erantzuten dien IA agentea.',
      },
    },
    demo: 'tiendas',
    area: 'España',
    seo: {
      title: {
        es: 'Tienda online y agente de IA para comercios | arianet',
        en: 'Online shop and AI agent for retailers | arianet',
        eu: 'Online denda eta IA agentea saltokientzat | arianet',
      },
      description: {
        es: 'Tiendas online para comercios con compra sencilla en el móvil, avisos de pedido y un agente de IA que responde dónde está cada pedido. Para toda España.',
        en: 'Online shops with easy buying on mobile, order updates and an AI agent that answers where each order is. For shops across Spain.',
        eu: 'Online dendak saltokientzat: erosketa erraza mugikorrean, eskaeren abisuak eta eskaera bakoitza non dagoen erantzuten duen IA agentea. Espainia osorako.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: { es: 'para tiendas', en: 'for shops', eu: 'dendentzat' },
    },
    intro: {
      es: 'Diseñamos tiendas online y agentes de IA para comercios de toda España.',
      en: 'We design online shops and AI agents for shops across Spain.',
      eu: 'Online dendak eta IA agenteak diseinatzen ditugu Espainia osoko dendentzat.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Una tienda online con tu estilo',
          en: 'An online shop with your own style',
          eu: 'Zure estiloko online denda',
        },
        body: {
          es: 'Tu tienda física tiene una personalidad, y la online tiene que tenerla también. Diseñamos tu tienda con fotos grandes, fichas de producto claras (tallas, materiales, cuidados, plazos de envío) y una navegación pensada para el móvil, que es donde se hace la mayoría de las compras. Nada de plantillas que se parecen a otras mil tiendas.',
          en: 'Your physical shop has a personality, and your online one should have it too. We design your shop with large photos, clear product pages (sizes, materials, care, delivery times) and navigation built for mobile, which is where most purchases are made. No templates that look like a thousand other shops.',
          eu: 'Zure denda fisikoak nortasun bat du, eta online dendak ere izan behar du. Zure denda argazki handiekin, produktu-fitxa argiekin (neurriak, materialak, zaintza, bidalketa-epeak) eta mugikorrerako pentsatutako nabigazioarekin diseinatzen dugu, erosketa gehienak mugikorrean egiten baitira. Beste mila dendaren antza duten txantiloirik ez.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Comprar en pocos toques',
          en: 'Buying in just a few taps',
          eu: 'Ukitu gutxitan erosi',
        },
        body: {
          es: 'Cada paso de más en el proceso de compra es una oportunidad de que el cliente lo deje para luego. Preparamos una compra corta y clara: elegir talla o variante, pagar con tarjeta, Bizum u otros métodos habituales, y elegir entre envío a casa o recogida en tienda. Sin registros obligatorios ni formularios eternos.',
          en: 'Every extra step in the buying process is a chance for the customer to leave it for later. We set up a short, clear checkout: choose a size or variant, pay by card, Bizum or other common methods, and choose between home delivery and in-store pickup. No mandatory sign-ups or endless forms.',
          eu: 'Erosketa-prozesuan soberan dagoen urrats bakoitza bezeroak geroko uzteko aukera bat da. Erosketa labur eta argia prestatzen dugu: neurria edo aldaera aukeratu, txartelarekin, Bizumekin edo ohiko beste moduren batekin ordaindu, eta etxera bidaltzea edo dendan jasotzea aukeratu. Nahitaezko erregistrorik eta amaigabeko formulariorik gabe.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que responde "¿dónde está mi pedido?"',
          en: 'An AI agent that answers “Where is my order?”',
          eu: '«Non dago nire eskaera?» galderari erantzuten dion IA agentea',
        },
        body: {
          es: 'Buena parte de los mensajes de una tienda online son siempre los mismos: dónde está mi pedido, cómo cambio una talla, cómo hago una devolución. Un agente de IA responde a esas preguntas por WhatsApp, por la web o por Instagram, con los datos reales de cada pedido y siguiendo tu política de cambios y devoluciones. Los casos especiales los pasa a tu equipo.',
          en: 'A good share of an online shop\'s messages are always the same: where is my order, how do I change a size, how do I make a return. An AI agent answers those questions on WhatsApp, on the website or on Instagram, using the real data of each order and following your exchange and returns policy. It passes the special cases on to your team.',
          eu: 'Online denda baten mezu asko beti berdinak dira: non dago nire eskaera, nola aldatu neurria, nola egin itzulketa bat. IA agente batek galdera horiei erantzuten die WhatsApp bidez, webean edo Instagram bidez, eskaera bakoitzaren benetako datuekin eta zure aldaketa- eta itzulketa-politikari jarraituz. Kasu bereziak zure taldeari pasatzen dizkio.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Avisos de pedido sin escribir uno a uno',
          en: 'Order updates without writing them one by one',
          eu: 'Eskaeren abisuak, banan-banan idatzi gabe',
        },
        body: {
          es: 'El cliente quiere saber qué pasa con su compra sin tener que preguntarlo. El sistema avisa automáticamente cuando el pedido se confirma, cuando sale y cuando está a punto de llegar, con el enlace de seguimiento. Si el cliente necesita cambiar la dirección o la entrega, puede pedirlo desde el mismo mensaje.',
          en: 'Customers want to know what is happening with their purchase without having to ask. The system notifies them automatically when the order is confirmed, when it ships and when it is about to arrive, with the tracking link. If the customer needs to change the address or the delivery, they can ask from the same message.',
          eu: 'Bezeroak bere erosketarekin zer gertatzen den jakin nahi du, galdetu beharrik gabe. Sistemak automatikoki abisatzen du eskaera baieztatzen denean, ateratzen denean eta iristear dagoenean, jarraipen-estekarekin. Bezeroak helbidea edo entrega aldatu behar badu, mezu beretik eska dezake.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren en Google y en el mapa',
          en: 'Be found on Google and on the map',
          eu: 'Googlen eta mapan aurki zaitzatela',
        },
        body: {
          es: 'Si tienes tienda física, mucha gente te busca cerca antes de ir. Si vendes online, te buscan por producto. Preparamos tu web para las dos cosas: datos de la tienda coherentes con tu ficha de Google, una página rápida en el móvil y fichas de producto escritas para lo que la gente busca de verdad.',
          en: 'If you have a physical shop, many people look for you nearby before they go. If you sell online, they search by product. We prepare your website for both: shop details consistent with your Google listing, a page that is fast on mobile and product pages written for what people actually search for.',
          eu: 'Denda fisikoa baduzu, jende askok inguruan bilatzen zaitu joan aurretik. Online saltzen baduzu, produktuaren arabera bilatzen zaituzte. Zure weba bi gauzetarako prestatzen dugu: Googleko zure fitxarekin bat datozen dendaren datuak, mugikorrean azkar dabilen orria eta jendeak benetan bilatzen duenerako idatzitako produktu-fitxak.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Todos los mensajes en un solo sitio',
          en: 'All your messages in one place',
          eu: 'Mezu guztiak leku bakarrean',
        },
        body: {
          es: 'Los clientes escriben por la web, por WhatsApp, por Instagram y por email. Reunimos esas conversaciones en un mismo sitio, con el pedido de cada cliente al lado, para que nadie se quede sin respuesta y tu equipo vea de un vistazo qué ha contestado el agente y qué le toca revisar.',
          en: 'Customers write through the website, WhatsApp, Instagram and email. We bring those conversations together in one place, with each customer\'s order alongside, so that nobody is left without a reply and your team can see at a glance what the agent has answered and what they need to review.',
          eu: 'Bezeroek webetik, WhatsAppetik, Instagrametik eta emailez idazten dute. Elkarrizketa horiek leku berean biltzen ditugu, bezero bakoitzaren eskaera ondoan dutela, inor erantzunik gabe gera ez dadin eta zure taldeak begirada batean ikus dezan agenteak zer erantzun duen eta zer berrikusi behar duen.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      { es: 'Estado del pedido', en: 'Order status', eu: 'Eskaeraren egoera' },
      { es: 'Cambios de talla', en: 'Size exchanges', eu: 'Neurri-aldaketak' },
      { es: 'Devoluciones', en: 'Returns', eu: 'Itzulketak' },
      { es: 'Avisos de envío', en: 'Shipping updates', eu: 'Bidalketa-abisuak' },
      { es: 'Stock y tallas', en: 'Stock and sizes', eu: 'Stocka eta neurriak' },
      { es: 'Recogida en tienda', en: 'In-store pickup', eu: 'Dendan jasotzea' },
    ],
    faqs: [
      {
        q: {
          es: '¿Puedo vender online si ya tengo tienda física?',
          en: 'Can I sell online if I already have a physical shop?',
          eu: 'Online sal dezaket dagoeneko denda fisikoa badut?',
        },
        a: {
          es: 'Sí. Es lo más habitual: la tienda online amplía la física. Puedes ofrecer recogida en tienda y mantener el stock de las dos coordinado.',
          en: 'Yes. It is the most common case: the online shop extends the physical one. You can offer in-store pickup and keep the stock of both in sync.',
          eu: 'Bai. Hori da ohikoena: online dendak denda fisikoa zabaltzen du. Dendan jasotzeko aukera eskain dezakezu, eta bien stocka koordinatuta eduki.',
        },
      },
      {
        q: {
          es: '¿Qué métodos de pago puedo ofrecer?',
          en: 'Which payment methods can I offer?',
          eu: 'Zein ordainketa-modu eskain ditzaket?',
        },
        a: {
          es: 'Los habituales en España: tarjeta, Bizum y otros que pida tu cliente. Te ayudamos a elegir la pasarela de pago y la dejamos configurada.',
          en: 'The usual ones in Spain: card, Bizum and any others your customers ask for. We help you choose the payment gateway and leave it set up.',
          eu: 'Espainian ohikoak direnak: txartela, Bizum eta zure bezeroak eskatzen dituen beste batzuk. Ordainketa-pasabidea aukeratzen laguntzen dizugu, eta konfiguratuta uzten dugu.',
        },
      },
      {
        q: {
          es: '¿El agente puede aceptar devoluciones por su cuenta?',
          en: 'Can the agent accept returns on its own?',
          eu: 'Agenteak bere kabuz onar ditzake itzulketak?',
        },
        a: {
          es: 'Solo las que cumplen la política que tú definas. Cualquier caso fuera de esas normas pasa a tu equipo para que decida una persona.',
          en: 'Only those that meet the policy you define. Any case outside those rules goes to your team so that a person decides.',
          eu: 'Zuk zehazten duzun politika betetzen dutenak bakarrik. Arau horietatik kanpoko edozein kasu zure taldeari pasatzen zaio, pertsona batek erabaki dezan.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con tiendas fuera del País Vasco?',
          en: 'Do you work with shops outside the Basque Country?',
          eu: 'Euskaditik kanpoko dendekin lan egiten duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con comercios de toda España, por videollamada, email y WhatsApp.',
          en: 'Yes. We work remotely with shops across Spain, by video call, email and WhatsApp.',
          eu: 'Bai. Urrunetik lan egiten dugu Espainia osoko dendekin, bideo-deiz, emailez eta WhatsApp bidez.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la tienda online?',
          en: 'Can I start with just the online shop?',
          eu: 'Online dendarekin bakarrik has naiteke?',
        },
        a: {
          es: 'Sí. Muchos comercios empiezan con la tienda y añaden el agente cuando ven cuántos mensajes repetidos reciben.',
          en: 'Yes. Many shops start with the online shop and add the agent when they see how many repeated messages they get.',
          eu: 'Bai. Saltoki asko online dendarekin hasten dira, eta agentea gehitzen dute zenbat mezu errepikatu jasotzen dituzten ikustean.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu tienda y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. You tell us how your shop works and we prepare a fixed quote in writing, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Zure dendak nola funtzionatzen duen kontatzen diguzu, eta aurrekontu itxia prestatzen dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
  {
    slug: 'industria',
    label: 'Industria',
    card: {
      name: { es: 'Industria', en: 'Industry', eu: 'Industria' },
      photo: ['ind-hero', 700, 467],
      line: {
        es: 'Una web que explica lo que fabricas, peticiones de presupuesto completas y un agente de IA para clientes y proveedores.',
        en: 'A website that explains what you make, complete quote requests and an AI agent for customers and suppliers.',
        eu: 'Fabrikatzen duzuna azaltzen duen weba, aurrekontu-eskaera osoak eta bezero eta hornitzaileentzako IA agentea.',
      },
    },
    demo: 'industria',
    area: 'España',
    seo: {
      title: {
        es: 'Página web y agentes de IA para empresas industriales | arianet',
        en: 'Websites and AI agents for industrial companies | arianet',
        eu: 'Webak eta IA agenteak industria-enpresentzat | arianet',
      },
      description: {
        es: 'Webs para talleres y empresas industriales con peticiones de presupuesto completas, partes de trabajo desde el móvil y agentes de IA para el día a día. Toda España.',
        en: 'Websites for workshops and industrial companies with complete quote requests, work reports from a phone and AI agents for day-to-day work. Across Spain.',
        eu: 'Tailer eta industria-enpresentzako webak: aurrekontu-eskaera osoak, lan-parteak mugikorretik eta eguneroko lanerako IA agenteak. Espainia osoan.',
      },
    },
    h1: {
      line1: {
        es: 'Webs y agentes de IA',
        en: 'Websites and AI agents',
        eu: 'Webak eta IA agenteak',
      },
      line2: { es: 'para la industria', en: 'for industry', eu: 'industriarako' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para talleres y empresas industriales de toda España.',
      en: 'We design websites and AI agents for workshops and industrial companies across Spain.',
      eu: 'Webak eta IA agenteak diseinatzen ditugu Espainia osoko tailer eta industria-enpresentzat.',
    },
    blocks: [
      {
        num: '01',
        title: {
          es: 'Una web que explica lo que fabricas',
          en: 'A website that explains what you make',
          eu: 'Fabrikatzen duzuna azaltzen duen weba',
        },
        body: {
          es: 'Un comprador técnico quiere saber rápido si puedes hacer su pieza: procesos, materiales, maquinaria, tamaños, certificaciones y sectores con los que trabajas. Diseñamos tu web para que esa información esté clara y ordenada, con fotos reales del taller y fichas técnicas descargables. Seria, rápida y fácil de enviar a un cliente.',
          en: 'A technical buyer wants to know quickly whether you can make their part: processes, materials, machinery, sizes, certifications and the sectors you work with. We design your website so that this information is clear and well organised, with real photos of the workshop and downloadable data sheets. Serious, fast and easy to send to a customer.',
          eu: 'Erosle teknikoak azkar jakin nahi du bere pieza egin dezakezun: prozesuak, materialak, makineria, neurriak, ziurtagiriak eta zein sektorerekin lan egiten duzun. Zure weba informazio hori argi eta ordenatuta egon dadin diseinatzen dugu, tailerreko benetako argazkiekin eta deskarga daitezkeen fitxa teknikoekin. Serioa, azkarra eta bezero bati bidaltzeko erraza.',
        },
      },
      {
        num: '02',
        title: {
          es: 'Peticiones de presupuesto completas a la primera',
          en: 'Complete quote requests the first time',
          eu: 'Aurrekontu-eskaera osoak lehenengoan',
        },
        body: {
          es: 'Un presupuesto sin datos obliga a llamar y preguntar. Un formulario guiado pide lo necesario desde el principio: proceso, material, cantidad, plazo y el plano adjunto. Tu equipo recibe la petición ordenada y puede preparar el presupuesto sin idas y venidas.',
          en: 'A quote request with no details means you have to call and ask. A guided form asks for what is needed from the start: process, material, quantity, deadline and the drawing attached. Your team receives the request in order and can prepare the quote without back-and-forth.',
          eu: 'Daturik gabeko aurrekontu-eskaera batek deitzera eta galdetzera behartzen du. Formulario gidatu batek hasieratik eskatzen du behar dena: prozesua, materiala, kopurua, epea eta planoa erantsita. Zure taldeak eskaera ordenatuta jasotzen du, eta aurrekontua joan-etorririk gabe presta dezake.',
        },
      },
      {
        num: '03',
        title: {
          es: 'Un agente de IA que atiende a clientes y proveedores',
          en: 'An AI agent that deals with customers and suppliers',
          eu: 'Bezeroei eta hornitzaileei erantzuten dien IA agentea',
        },
        body: {
          es: 'Muchas llamadas al taller son para preguntar cómo va un pedido, cuándo sale o dónde está un certificado. Un agente de IA puede responder a eso por WhatsApp o por email con los datos de tu sistema. Los precios, las condiciones y cualquier cambio en un pedido pasan siempre a una persona de tu equipo.',
          en: 'Many calls to the workshop are to ask how an order is going, when it ships or where a certificate is. An AI agent can answer those by WhatsApp or email using the data in your system. Prices, terms and any change to an order always go to a person on your team.',
          eu: 'Tailerrera egiten diren dei asko eskaera bat nola doan, noiz aterako den edo ziurtagiri bat non dagoen galdetzeko izaten dira. IA agente batek horri erantzun diezaioke WhatsApp bidez edo posta elektronikoz, zure sistemako datuekin. Prezioak, baldintzak eta eskaera baten edozein aldaketa zure taldeko pertsona baten esku geratzen dira beti.',
        },
      },
      {
        num: '04',
        title: {
          es: 'Partes de trabajo desde el móvil',
          en: 'Work reports from a phone',
          eu: 'Lan-parteak mugikorretik',
        },
        body: {
          es: 'Rellenar partes a mano al final del día quita tiempo y se olvidan cosas. El operario dicta o escribe lo que ha hecho desde el móvil, y el agente lo ordena en un parte con horas, materiales e incidencias. El encargado lo revisa y lo valida antes de que pase a facturación.',
          en: 'Filling in reports by hand at the end of the day takes time, and things get forgotten. The operator dictates or types what they have done from their phone, and the agent organises it into a report with hours, materials and incidents. The supervisor reviews and approves it before it goes to invoicing.',
          eu: 'Egunaren amaieran parteak eskuz betetzeak denbora kentzen du, eta gauzak ahaztu egiten dira. Langileak mugikorretik diktatzen edo idazten du egin duena, eta agenteak parte batean ordenatzen du, orduekin, materialekin eta gorabeherekin. Arduradunak berrikusi eta onartu egiten du fakturaziora pasatu aurretik.',
        },
      },
      {
        num: '05',
        title: {
          es: 'Que te encuentren quienes buscan proveedor',
          en: 'Be found by those looking for a supplier',
          eu: 'Hornitzaile bila dabiltzanek aurki zaitzatela',
        },
        body: {
          es: 'Quien busca proveedor industrial suele buscar por proceso, material y zona: "mecanizado CNC", "calderería a medida", "corte láser de acero". Preparamos tu web con una página para cada servicio y textos técnicos que responden a esas búsquedas, coherentes con tu ficha de Google.',
          en: 'People looking for an industrial supplier usually search by process, material and area: “CNC machining”, “custom metal fabrication”, “laser cutting of steel”. We prepare your website with a page for each service and technical texts that answer those searches, consistent with your Google listing.',
          eu: 'Industria-hornitzaile bila dabilenak prozesuaren, materialaren eta eremuaren arabera bilatu ohi du: «CNC mekanizazioa», «neurrira egindako galdaragintza», «altzairuaren laser bidezko ebaketa». Zure weba zerbitzu bakoitzerako orri batekin eta bilaketa horiei erantzuten dieten testu teknikoekin prestatzen dugu, zure Googleko fitxarekin bat etorriz.',
        },
      },
      {
        num: '06',
        title: {
          es: 'Informes internos sin hojas de cálculo',
          en: 'Internal reports without spreadsheets',
          eu: 'Barne-txostenak kalkulu-orririk gabe',
        },
        body: {
          es: 'Cada semana alguien junta datos de pedidos, plazos y horas en una hoja de cálculo. Un agente puede preparar ese resumen por ti a partir de tus datos: pedidos en curso, entregas de la semana, trabajos con riesgo de retraso. Lo revisa el responsable antes de enviarlo al equipo.',
          en: 'Every week someone gathers data on orders, deadlines and hours in a spreadsheet. An agent can prepare that summary for you from your data: orders in progress, the week’s deliveries, jobs at risk of delay. The person in charge reviews it before it is sent to the team.',
          eu: 'Astero norbaitek eskaeren, epeen eta orduen datuak kalkulu-orri batean biltzen ditu. Agente batek laburpen hori zure ordez presta dezake zure datuetatik abiatuta: abian diren eskaerak, asteko entregak, atzeratzeko arriskua duten lanak. Arduradunak berrikusten du taldeari bidali aurretik.',
        },
      },
    ],
    nearbyLabel: {
      es: 'Lo que puede hacer tu agente',
      en: 'What your agent can do',
      eu: 'Zure agenteak egin dezakeena',
    },
    nearby: [
      { es: 'Estado de pedidos', en: 'Order status', eu: 'Eskaeren egoera' },
      { es: 'Peticiones de presupuesto', en: 'Quote requests', eu: 'Aurrekontu-eskaerak' },
      { es: 'Partes de trabajo', en: 'Work reports', eu: 'Lan-parteak' },
      {
        es: 'Certificados y fichas técnicas',
        en: 'Certificates and data sheets',
        eu: 'Ziurtagiriak eta fitxa teknikoak',
      },
      { es: 'Resumen semanal', en: 'Weekly summary', eu: 'Asteko laburpena' },
      { es: 'Avisos de plazos', en: 'Deadline alerts', eu: 'Epeen abisuak' },
    ],
    faqs: [
      {
        q: {
          es: '¿El agente da precios o cambia pedidos?',
          en: 'Does the agent give prices or change orders?',
          eu: 'Agenteak prezioak ematen edo eskaerak aldatzen ditu?',
        },
        a: {
          es: 'No. Informa del estado de los pedidos y de la documentación. Los precios, las condiciones y cualquier cambio los decide siempre tu equipo.',
          en: 'No. It reports on the status of orders and on documentation. Prices, terms and any changes are always decided by your team.',
          eu: 'Ez. Eskaeren egoeraren eta dokumentazioaren berri ematen du. Prezioak, baldintzak eta edozein aldaketa zure taldeak erabakitzen ditu beti.',
        },
      },
      {
        q: {
          es: '¿Se conecta con mi ERP o mi programa de gestión?',
          en: 'Does it connect to my ERP or management software?',
          eu: 'Nire ERParekin edo kudeaketa-programarekin konektatzen da?',
        },
        a: {
          es: 'Depende del programa. Muchos permiten leer pedidos y plazos; si el tuyo no, buscamos una forma sencilla de compartir esos datos. Lo revisamos contigo antes de empezar.',
          en: 'It depends on the software. Many allow orders and deadlines to be read; if yours does not, we look for a simple way to share that data. We go over it with you before we start.',
          eu: 'Programaren araberakoa da. Askok eskaerak eta epeak irakurtzeko aukera ematen dute; zureak ematen ez badu, datu horiek partekatzeko modu erraz bat bilatzen dugu. Hasi aurretik zurekin batera aztertzen dugu.',
        },
      },
      {
        q: {
          es: '¿Mis planos y datos están seguros?',
          en: 'Are my drawings and data safe?',
          eu: 'Nire planoak eta datuak seguru daude?',
        },
        a: {
          es: 'Sí. Los archivos se envían por conexión cifrada y se guardan en servidores europeos, con acceso solo para tu equipo.',
          en: 'Yes. Files are sent over an encrypted connection and stored on European servers, with access only for your team.',
          eu: 'Bai. Fitxategiak konexio zifratu bidez bidaltzen dira eta Europako zerbitzarietan gordetzen dira, eta zure taldeak bakarrik du sarbidea.',
        },
      },
      {
        q: {
          es: '¿Trabajáis con empresas fuera del País Vasco?',
          en: 'Do you work with companies outside the Basque Country?',
          eu: 'Euskaditik kanpoko enpresekin lan egiten duzue?',
        },
        a: {
          es: 'Sí. Trabajamos en remoto con talleres y empresas industriales de toda España, por videollamada, email y WhatsApp.',
          en: 'Yes. We work remotely with workshops and industrial companies across Spain, by video call, email and WhatsApp.',
          eu: 'Bai. Urrutitik lan egiten dugu Espainia osoko tailer eta industria-enpresekin, bideo-dei, posta elektroniko eta WhatsApp bidez.',
        },
      },
      {
        q: {
          es: '¿Puedo empezar solo con la web?',
          en: 'Can I start with just the website?',
          eu: 'Webarekin bakarrik has naiteke?',
        },
        a: {
          es: 'Sí. Muchas empresas empiezan con la web y el formulario de presupuesto, y añaden agentes cuando ven dónde se les va el tiempo.',
          en: 'Yes. Many companies start with the website and the quote form, and add agents once they see where their time goes.',
          eu: 'Bai. Enpresa asko webarekin eta aurrekontu-formularioarekin hasten dira, eta agenteak gehitzen dituzte denbora non joaten zaien ikusten dutenean.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?', en: 'How much does it cost?', eu: 'Zenbat balio du?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu empresa y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
          en: 'It depends on what you need. You tell us how your company works and we prepare a fixed quote in writing, with no obligation.',
          eu: 'Behar duzunaren araberakoa da. Zure enpresak nola lan egiten duen kontatzen diguzu, eta aurrekontu itxia prestatzen dizugu, idatziz eta konpromisorik gabe.',
        },
      },
    ],
  },
];

/** Índice de sectores (/sectores/ y sus equivalentes en euskera e inglés). */
export const SECTORS_INDEX = {
  seo: {
    title: {
      es: 'Webs y agentes de IA por sector | arianet',
      en: 'Websites and AI agents by sector | arianet',
      eu: 'Webak eta IA agenteak sektoreka | arianet',
    },
    description: {
      es: 'Cómo serían la web y el agente de IA de un restaurante, una clínica, una inmobiliaria, un despacho, una tienda o una empresa industrial, con un negocio de ejemplo en cada caso.',
      en: 'What the website and AI agent of a restaurant, a clinic, an estate agency, a firm, a shop or an industrial company could look like, with a sample business for each.',
      eu: 'Jatetxe, klinika, higiezinen agentzia, bulego, denda edo industria-enpresa baten weba eta IA agentea nolakoak izango liratekeen, kasu bakoitzean adibidezko negozio batekin.',
    },
  },
  h1: {
    line1: { es: 'Webs y agentes de IA', en: 'Websites and AI agents', eu: 'Webak eta IA agenteak' },
    line2: { es: 'para tu sector', en: 'for your sector', eu: 'zure sektorerako' },
  },
  intro: {
    es: 'Cada sector tiene su forma de trabajar. En cada página te enseñamos, con un negocio de ejemplo, cómo serían la web y el agente de IA de un negocio como el tuyo.',
    en: 'Every sector works in its own way. Each page shows, with a sample business, what the website and AI agent could look like for a business like yours.',
    eu: 'Sektore bakoitzak bere lan egiteko modua du. Orri bakoitzean, adibidezko negozio batekin, zurea bezalako negozio baten weba eta IA agentea nolakoak izango liratekeen erakusten dizugu.',
  },
  more: { es: 'Ver la página', en: 'See the page', eu: 'Ikusi orria' },
  note: {
    es: 'Las fotos y los negocios de estas páginas son ejemplos ficticios, no clientes.',
    en: 'The photos and businesses on these pages are fictional examples, not clients.',
    eu: 'Orri hauetako argazkiak eta negozioak fikziozko adibideak dira, ez bezeroak.',
  },
  all: { es: 'Todos los sectores', en: 'All sectors', eu: 'Sektore guztiak' },
};

/** Textos de interfaz compartidos por las landings locales y de sector. */
export const LOCAL_PAGE = {
  sectors: { es: 'Sectores', en: 'Sectors', eu: 'Sektoreak' },
  crumbs: { es: 'Migas de pan', en: 'Breadcrumb', eu: 'Ogi-apurrak' },
  goToBlock: { es: 'Ir al bloque', en: 'Go to block', eu: 'Joan blokera' },
  back: { es: '← Volver al inicio', en: '← Back to home', eu: '← Hasierara itzuli' },
  servicesTitle: { es: 'Qué hacemos', en: 'What we do', eu: 'Zer egiten dugun' },
  faqTitle: { es: 'Preguntas frecuentes', en: 'Frequently asked', eu: 'Ohiko galderak' },
  footerStart: { es: 'Empezar proyecto', en: 'Start a project', eu: 'Proiektua hasi' },
  cta: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' },
  ctaNote: {
    es: 'Cuéntanos qué necesitas. Te respondemos en menos de 24 horas, sin compromiso.',
    en: 'Tell us what you need. We reply within 24 hours, no strings attached.',
    eu: 'Kontatu iezaguzu zer behar duzun. 24 ordu baino gutxiagoan erantzuten dizugu, konpromisorik gabe.',
  },
};

/** Página 404. */
export const NOT_FOUND = {
  eyebrow: { es: 'Error 404', en: 'Error 404', eu: '404 errorea' },
  title: { es: 'Página no encontrada', en: 'Page not found', eu: 'Ez da orria aurkitu' },
  message: {
    es: 'La página que buscas no existe o se ha movido de sitio.',
    en: "The page you're looking for doesn't exist or has moved.",
    eu: 'Bilatzen ari zaren orria ez da existitzen edo lekuz aldatu da.',
  },
  cta: { es: 'Volver al inicio', en: 'Back to home', eu: 'Hasierara itzuli' },
  start: { es: 'Empezar un proyecto', en: 'Start a project', eu: 'Proiektu bat hasi' },
};

/** Footer. */
export const FOOTER = {
  studioCol: {
    heading: { es: 'ESTUDIO', en: 'STUDIO', eu: 'ESTUDIOA' },
    links: [
      { href: '#servicios', label: { es: 'Servicios', en: 'Services', eu: 'Zerbitzuak' } },
      { href: '#proyectos', label: { es: 'Qué incluye', en: 'What you get', eu: 'Zer sartzen den' } },
      { href: '#proceso', label: { es: 'Proceso', en: 'Process', eu: 'Prozesua' } },
      { href: '#faq', label: { es: 'FAQ', en: 'FAQ', eu: 'FAQ' } },
    ],
  },
  contactCol: {
    heading: { es: 'CONTACTO', en: 'CONTACT', eu: 'KONTAKTUA' },
    note: { es: 'Respondemos en <24h', en: 'We reply within 24h', eu: 'Erantzuna <24h-tan' },
  },
  /* Columna de zona: repite el NAP en todas las páginas (señal local constante)
     y reparte enlaces internos hacia las landings de ciudad desde cualquier
     punto del sitio, no sólo desde la home. */
  areaCol: {
    heading: { es: 'ZONA', en: 'AREA', eu: 'EREMUA' },
    links: [
      {
        href: '/diseno-web-irun/',
        label: {
          es: 'Diseño web en Irún',
          en: 'Web design in Irún',
          eu: 'Web diseinua Irunen',
        },
      },
      {
        href: '/diseno-web-san-sebastian/',
        label: {
          es: 'Diseño web en San Sebastián',
          en: 'Web design in San Sebastián',
          eu: 'Web diseinua Donostian',
        },
      },
      {
        href: '/diseno-web-hondarribia/',
        label: {
          es: 'Diseño web en Hondarribia',
          en: 'Web design in Hondarribia',
          eu: 'Web diseinua Hondarribian',
        },
      },
      {
        href: '/paginas-web-gipuzkoa/',
        label: {
          es: 'Páginas web en Gipuzkoa',
          en: 'Websites in Gipuzkoa',
          eu: 'Web orriak Gipuzkoan',
        },
      },
    ],
  },
  /* Aquí va el SLUG canónico, no la ruta: los documentos legales existen en
     todos los idiomas y cada uno tiene su propia URL, así que la ruta la
     construye el componente con `legalPath()`. */
  legalCol: {
    heading: { es: 'LEGAL', en: 'LEGAL', eu: 'LEGEZKOA' },
    links: [
      { slug: 'aviso-legal', label: { es: 'Aviso legal', en: 'Legal notice', eu: 'Lege oharra' } },
      { slug: 'privacidad', label: { es: 'Privacidad', en: 'Privacy', eu: 'Pribatutasuna' } },
      { slug: 'cookies', label: { es: 'Cookies', en: 'Cookies', eu: 'Cookieak' } },
      { slug: 'terminos', label: { es: 'Términos', en: 'Terms', eu: 'Baldintzak' } },
    ],
  },
  copyright: {
    es: `© ${YEAR} ${BRAND} ESTUDIO`,
    en: `© ${YEAR} ${BRAND} STUDIO`,
    eu: `© ${YEAR} ${BRAND} ESTUDIOA`,
  },
  /* Ciudad y provincia, sin la calle: al no haber oficina de cara al público,
     publicar el portal no aporta nada al cliente y expone un domicilio. La
     señal local que Google necesita es el municipio, y ése sí se mantiene.
     El domicilio completo sigue en el aviso legal, donde la LSSI lo exige. */
  location: {
    es: `${BUSINESS.city} · ${BUSINESS.region} · España`,
    en: `${BUSINESS.city} · ${BUSINESS.region} · Spain`,
    eu: `${BUSINESS.city} · ${BUSINESS.region} · Espainia`,
  },
};
