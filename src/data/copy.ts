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
 *  - plans[].price .... tarifas vigentes (29 / 59 / 99 / 199 €)
 *  - STRIPE_LINKS ..... Payment Links de Stripe, uno por plan (ver comentario junto al objeto)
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

/**
 * Payment Links de Stripe — PLACEHOLDERS, sustituir por los reales.
 *
 * AHORA MISMO NO SE USA: el botón de suscripción del panel post-envío de
 * /empezar se retiró temporalmente (la contratación se cierra por email tras
 * recibir el formulario). Cuando existan los Payment Links reales, volver a
 * enlazarlo en `empezar.astro` (#pform-stripe-link) y `empezar-form.ts`.
 *
 * Para cada plan, crea en el panel de Stripe (Payment Links → Crear) un enlace
 * de pago para el precio recurrente correspondiente, con:
 *  - Modo suscripción, precio mensual igual al de `plans[].price`.
 *  - Periodo de prueba: 60-90 días (más que suficiente para cualquier plazo de
 *    entrega). El primer cobro no ocurre hasta que el trial termina.
 *  - El día que la web esté en producción: Stripe → Clientes → esa suscripción
 *    → "Finalizar prueba ahora". Se factura automáticamente ese mismo día.
 *  - La alta única (`plans[].alta`) puede cobrarse aparte como "importe único
 *    adicional" en el propio Payment Link, o facturarse a mano — a tu criterio.
 */
export const STRIPE_LINKS: Record<string, string> = {
  esencial: 'https://buy.stripe.com/PENDIENTE_ESENCIAL',
  profesional: 'https://buy.stripe.com/PENDIENTE_PROFESIONAL',
  'tienda-online': 'https://buy.stripe.com/PENDIENTE_TIENDA_ONLINE',
  premium: 'https://buy.stripe.com/PENDIENTE_PREMIUM',
};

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
    { href: '#tarifas', label: { es: 'TARIFAS', en: 'PRICING', eu: 'TARIFAK' } },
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

/** Hero. */
export const HERO = {
  status: {
    es: 'DISPONIBLES PARA PROYECTOS',
    en: 'OPEN FOR NEW PROJECTS',
    eu: 'PROIEKTU BERRIETARAKO PREST',
  },
  whatWeDo: { es: 'QUÉ HACEMOS ↓', en: 'WHAT WE DO ↓', eu: 'ZER EGITEN DUGUN ↓' },
  // El H1 lleva el término por el que queremos que nos encuentren + la ciudad:
  // es la señal on-page con más peso de toda la home. Línea 1 sólida, línea 2
  // outline (el contraste tipográfico del prototipo se mantiene).
  h1: {
    line1: { es: 'DISEÑO WEB', en: 'WEB DESIGN', eu: 'WEB DISEINUA' },
    line2: { es: 'EN IRÚN', en: 'IN IRÚN', eu: 'IRUNEN' },
  },
  // Subtítulo bajo el H1: mete los sinónimos reales de búsqueda ("páginas web",
  // "programación", "tiendas online") y las localidades sin recargar el H1.
  subtitle: {
    es: 'Diseño y programación de páginas web para negocios de Irún, Donostia-San Sebastián y toda Gipuzkoa. En remoto, también para el resto de España.',
    en: 'Web design and development for businesses in Irún, Donostia-San Sebastián and across Gipuzkoa. Remotely, for the rest of Spain too.',
    eu: 'Web orrien diseinua eta programazioa Irungo, Donostiako eta Gipuzkoa osoko negozioentzat. Urrunetik, Espainia osorako ere bai.',
  },
  paragraph: {
    es: 'Construimos las webs que tu competencia va a querer copiar. Branding, páginas web y tiendas online, diseñadas desde cero. Tarifa plana desde 29 €/mes, sin permanencia.',
    en: 'We build the websites your competitors will wish they had. Branding, websites and online stores, designed from scratch. Flat rate from €29/mo, no lock-in.',
    eu: 'Zure lehiakideek kopiatu nahiko dituzten webak eraikitzen ditugu. Brandinga, web orriak eta online dendak, hutsetik diseinatuak. Tarifa laua 29 €/hilabetetik aurrera, iraunkortasunik gabe.',
  },
  ctaStart: { es: 'EMPEZAR PROYECTO →', en: 'START A PROJECT →', eu: 'PROIEKTUA HASI →' },
  ctaPricing: { es: 'VER TARIFAS', en: 'SEE PRICING', eu: 'TARIFAK IKUSI' },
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

/**
 * Trabajo realizado. Sección retirada de la portada (Home.astro) hasta tener
 * proyectos de cliente suficientes; datos, componente e imágenes se conservan.
 */
export const WORK_INTRO = {
  label: { es: '(TRABAJO / 04)', en: '(WORK / 04)', eu: '(LANA / 04)' },
  h2: { es: 'ALGUNOS PROYECTOS', en: 'SOME PROJECTS', eu: 'PROIEKTU BATZUK' },
  para: {
    es: 'Proyectos reales, no maquetas. Muy pronto habrá más.',
    en: "Real projects, not mockups. More coming very soon.",
    eu: 'Benetako proiektuak, ez maketak. Laster gehiago izango dira.',
  },
  swipe: {
    es: 'DESLIZA PARA VER MÁS →',
    en: 'SWIPE TO SEE MORE →',
    eu: 'LERRATU GEHIAGO IKUSTEKO →',
  },
};

export const work: {
  tag: Bi;
  title: string;
  desc: Bi;
  url: string;
  image: string;
}[] = [
  {
    tag: { es: 'TIENDA ONLINE', en: 'ONLINE STORE', eu: 'ONLINE DENDA' },
    title: 'Supermercado Jonathan',
    desc: {
      es: 'Boutique de licores en Irún — recogida en tienda y verificación de edad.',
      en: 'A boutique liquor store in Irún — in-store pickup and age verification.',
      eu: 'Irungo likore boutiquea — dendan jasotzea eta adin-egiaztapena.',
    },
    url: 'https://supermercadojonathan.com',
    image: '/work/supermercado-jonathan.jpg',
  },
  {
    tag: { es: 'APLICACIÓN WEB · UX/UI', en: 'WEB APP · UX/UI', eu: 'WEB APLIKAZIOA · UX/UI' },
    title: 'King of Spain',
    desc: {
      es: 'Portal a medida para un clan de Clash of Clans: login, guerras y estadísticas.',
      en: 'A custom portal for a Clash of Clans clan: login, wars and stats.',
      eu: 'Clash of Clans klan batentzako neurrira egindako ataria: saioa hastea, guduak eta estatistikak.',
    },
    url: 'https://kingofspain.org',
    image: '/work/king-of-spain.jpg',
  },
  {
    tag: { es: 'PROYECTO PROPIO · SEO', en: 'OWN PROJECT · SEO', eu: 'PROIEKTU PROPIOA · SEO' },
    title: 'Mejores Purificadores',
    desc: {
      es: 'Comparativas y guías para posicionar en buscadores. Sin cliente detrás.',
      en: 'Comparisons and guides built to rank in search. No client behind it.',
      eu: 'Konparaketak eta gidak bilatzaileetan kokatzeko. Bezerorik gabe.',
    },
    url: 'https://mejorespurificadores.com',
    image: '/work/mejores-purificadores.jpg',
  },
  {
    tag: {
      es: 'PROYECTO PROPIO · MEDIO DIGITAL',
      en: 'OWN PROJECT · DIGITAL MEDIA',
      eu: 'PROIEKTU PROPIOA · HEDABIDE DIGITALA',
    },
    title: 'Semavor',
    desc: {
      es: 'La economía mundial, cada día: informes de mercado, noticias y newsletter.',
      en: 'The global economy, every day: market reports, news and a newsletter.',
      eu: 'Munduko ekonomia, egunero: merkatuko txostenak, albisteak eta newsletterra.',
    },
    url: 'https://semavor.com',
    image: '/work/semavor.jpg',
  },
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
 * cliente ("diseño de páginas web en Irún"), no como el nombre interno del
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
        es: 'Diseño de logos y branding en Irún, Gipuzkoa',
        en: 'Logo design and brand identity',
        eu: 'Logo eta branding diseinua Irunen, Gipuzkoan',
      },
      description: {
        es:
          'Diseño de logotipos e identidad de marca para negocios de Irún, San Sebastián y Gipuzkoa. Logo, paleta, tipografías y guía de marca. Presupuesto sin compromiso.',
        en:
          'Logo, colour palette, typography and brand guidelines for small businesses. Remote studio based in Irún, Basque Country. Free quote, no strings attached.',
          eu: 'Logotipoen eta marka-identitatearen diseinua Irungo, Donostiako eta Gipuzkoako negozioentzat. Logoa, paleta, tipografiak eta marka-gida. Aurrekontua konpromisorik gabe.',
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
        en: 'Custom web design and development — never templates',
        eu: 'Neurrira egindako web orrien diseinua, txantiloirik gabe',
      },
      description: {
        es:
          'Diseñamos y programamos tu web desde cero, adaptada a tu negocio: responsive, rápida y con SEO técnico desde el primer día. Estudio en Irún, Gipuzkoa.',
        en:
          'We design and build your website from scratch, tailored to your business: responsive, fast and with technical SEO from day one. Remote studio in the Basque Country.',
          eu: 'Zure weba hutsetik diseinatu eta programatzen dugu, zure negoziora egokituta: responsive, azkarra eta SEO teknikoarekin lehen egunetik. Estudioa Irunen, Gipuzkoan.',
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
        es: 'Crear tienda online en Irún y Gipuzkoa | E-commerce',
        en: 'Online store development | E-commerce',
        eu: 'Online denda sortu Irunen eta Gipuzkoan | E-commerce',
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
        es: 'Landing pages para campañas | Irún, Gipuzkoa',
        en: 'Landing pages for campaigns',
        eu: 'Kanpainetarako landing orriak | Irun, Gipuzkoa',
      },
      description: {
        es:
          'Páginas de campaña con un único objetivo: que te contacten. Copy persuasivo, analítica y listas en días. Para negocios de Irún, Donostia y Gipuzkoa.',
        en:
          'Campaign pages with a single goal: getting people to contact you. Persuasive copy, analytics and live in days rather than months.',
          eu: 'Helburu bakarreko kanpaina-orriak: zurekin harremanetan jar daitezen. Testu limurtzailea, analitika eta egun gutxitan prest. Irungo, Donostiako eta Gipuzkoako negozioentzat.',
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
          'Diseño de interfaces para aplicaciones web y móviles: flujos, sistema de diseño y prototipos navegables antes de programar. Estudio en Irún, Gipuzkoa.',
        en:
          'Interface design for web and mobile applications: user flows, design system and clickable prototypes before a single line of code is written.',
          eu: 'Web eta mugikorreko aplikazioetarako interfazeen diseinua: fluxuak, diseinu-sistema eta prototipo nabigagarriak programatu aurretik. Estudioa Irunen, Gipuzkoan.',
      },
    },
  },
  {
    num: '07',
    slug: 'apps-moviles',
    title: { es: 'Aplicaciones móviles', en: 'Mobile apps', eu: 'Mugikorreko aplikazioak' },
    desc: {
      es: 'Apps nativas para iOS y Android, del diseño a la publicación.',
      en: 'Native iOS and Android apps, from design to release.',
      eu: 'iOS eta Androiderako app natiboak, diseinutik argitalpenera.',
    },
    /* Va justo detrás de UX/UI y con title distinto a propósito: aquel cubre
       "diseño de interfaces de apps" y éste "desarrollo de apps nativas". Con
       titles parecidos competirían entre sí por la misma búsqueda. */
    seo: {
      title: {
        es: 'Desarrollo de apps para iOS y Android | arianet',
        en: 'Native iOS and Android app development',
        eu: 'iOS eta Androiderako appen garapena | arianet',
      },
      description: {
        es:
          'Desarrollo de aplicaciones móviles nativas para iOS y Android: diseño, programación y publicación en App Store y Google Play. Estudio en Irún, Gipuzkoa.',
        en:
          'Native mobile app development for iOS and Android: design, build and publishing on the App Store and Google Play.',
          eu: 'iOS eta Androiderako mugikorreko aplikazio natiboen garapena: diseinua, programazioa eta App Store eta Google Play-n argitaratzea. Estudioa Irunen, Gipuzkoan.',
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
        es: 'Posicionamiento SEO en Irún y San Sebastián',
        en: 'SEO and search engine positioning',
        eu: 'SEO posizionamendua Irunen eta Donostian',
      },
      description: {
        es:
          'SEO técnico y de contenido para salir en Google cuando tu cliente te busca. Posicionamiento local para negocios de Irún, Donostia-San Sebastián y Gipuzkoa.',
        en:
          'Technical and content SEO so you show up on Google when your customer is searching. Local positioning for small businesses.',
          eu: 'SEO teknikoa eta edukiarena, zure bezeroak bilatzen zaituenean Googlen agertzeko. Tokiko posizionamendua Irungo, Donostiako eta Gipuzkoako negozioentzat.',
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
        es: 'Mantenimiento de páginas web | Irún, Gipuzkoa',
        en: 'Website maintenance and support',
        eu: 'Web orrien mantentze-lanak | Irun, Gipuzkoa',
      },
      description: {
        es:
          'Mantenimiento web mensual: actualizaciones, seguridad, copias de seguridad y soporte real de las personas que hicieron tu web. Para empresas de toda España.',
        en:
          'Monthly website maintenance: updates, security, backups and real support from the people who built your site.',
          eu: 'Hileroko web mantentze-lanak: eguneratzeak, segurtasuna, segurtasun-kopiak eta zure weba egin zutenen benetako laguntza. Espainia osoko enpresentzat.',
      },
    },
  },
];

/** Contenido de las páginas de detalle de cada servicio (/servicios/[slug]). */
export type ServiceDetail = {
  slug: string;
  intro: Bi;
  bullets: { title: Bi; desc: Bi }[];
  example: { name: string; url: string; image: string } | null;
  exampleNote: Bi;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'agentes-ia',
    intro: {
      es: 'Un agente de IA es un asistente que trabaja con tus datos y tus reglas. Contesta a tus clientes a cualquier hora, reserva citas, prepara presupuestos y se encarga del trabajo repetitivo que hoy te quita horas. Lo diseñamos para tu negocio, y tú decides qué hace solo y qué te deja para revisar.',
      en: 'An AI agent is an assistant that works with your data and your rules. It answers your customers at any hour, books appointments, drafts quotes and takes care of the repetitive work that eats up your day. We design it for your business, and you decide what it does on its own and what it leaves for you to review.',
      eu: 'IA agente bat zure datuekin eta zure arauekin lan egiten duen laguntzailea da. Zure bezeroei edozein ordutan erantzuten die, hitzorduak hartzen ditu, aurrekontuak prestatzen ditu eta gaur egun orduak kentzen dizkizun lan errepikakorraz arduratzen da. Zure negoziorako diseinatzen dugu, eta zuk erabakitzen duzu zer egiten duen bere kabuz eta zer uzten dizun berrikusteko.',
    },
    bullets: [
      {
        title: { es: 'Atención al cliente 24/7', en: '24/7 customer service', eu: 'Bezeroarentzako arreta 24/7' },
        desc: {
          es: 'Por WhatsApp, en tu web o en Instagram: responde dudas, reserva citas y hace seguimiento con tu tono.',
          en: 'On WhatsApp, your website or Instagram: it answers questions, books appointments and follows up in your tone.',
          eu: 'WhatsAppen, zure webean edo Instagramen: zalantzak argitzen ditu, hitzorduak hartzen ditu eta jarraipena egiten du zure tonuarekin.',
        },
      },
      {
        title: { es: 'Trabajo repetitivo, automatizado', en: 'Repetitive work, automated', eu: 'Lan errepikakorra, automatizatuta' },
        desc: {
          es: 'Emails, presupuestos, facturas, agenda e informes, preparados antes de que llegues.',
          en: 'Emails, quotes, invoices, scheduling and reports, ready before you arrive.',
          eu: 'Emailak, aurrekontuak, fakturak, agenda eta txostenak, zu iritsi aurretik prestatuta.',
        },
      },
      {
        title: { es: 'Con tus reglas y bajo control', en: 'Your rules, under your control', eu: 'Zure arauekin eta kontrolpean' },
        desc: {
          es: 'Conectado a tus herramientas, con límites claros y avisos cuando algo necesita tu visto bueno.',
          en: 'Connected to your tools, with clear limits and alerts when something needs your approval.',
          eu: 'Zure tresnei konektatuta, muga argiekin eta zerbaitek zure oniritzia behar duenean abisuekin.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Cada agente se diseña a medida. Cuéntanos qué te quita tiempo y te proponemos por dónde empezar.',
      en: 'Every agent is custom-built. Tell us what eats up your time and we will suggest where to start.',
      eu: 'Agente bakoitza neurrira diseinatzen da. Kontaiguzu zerk kentzen dizun denbora eta nondik hasi proposatuko dizugu.',
    },
  },
  {
    slug: 'branding',
    intro: {
      es: 'Antes de escribir una sola línea de código, definimos quién eres: el logo, los colores, la tipografía y el tono con el que hablas a tus clientes. Todo lo que viene después — la web, las redes, hasta las facturas — parte de aquí.',
      en: "Before writing a single line of code, we define who you are: the logo, the colours, the type and the tone you use with your customers. Everything that comes after — the website, social media, even invoices — starts here.",
      eu: 'Kode-lerro bakar bat idatzi aurretik, nor zaren definitzen dugu: logoa, koloreak, tipografia eta zure bezeroekin erabiltzen duzun tonua. Ondoren datorren guztia — weba, sare sozialak, fakturak ere — hemendik abiatzen da.',
    },
    bullets: [
      {
        title: { es: 'Logo y variantes', en: 'Logo and variants', eu: 'Logoa eta aldaerak' },
        desc: {
          es: 'Tu marca en positivo, en negativo y a una sola tinta, lista para cualquier soporte.',
          en: 'Your mark in positive, negative and single-colour versions, ready for any medium.',
          eu: 'Zure marka positiboan, negatiboan eta tinta bakarrean, edozein euskarritarako prest.',
        },
      },
      {
        title: {
          es: 'Paleta y tipografía',
          en: 'Colour palette and type',
          eu: 'Paleta eta tipografia',
        },
        desc: {
          es: 'Los colores y las fuentes que te van a representar en todas partes, no solo en la web.',
          en: 'The colours and typefaces that represent you everywhere, not just on the website.',
          eu: 'Nonahi ordezkatuko zaituzten koloreak eta letra-tipoak, ez soilik weban.',
        },
      },
      {
        title: { es: 'Mini guía de marca', en: 'Mini brand guide', eu: 'Marka-gida laburra' },
        desc: {
          es: 'Un documento corto con las reglas básicas, para que quien use tu marca no la desvirtúe.',
          en: 'A short document with the basic rules, so anyone using your brand keeps it consistent.',
          eu: 'Oinarrizko arauak biltzen dituen dokumentu labur bat, zure marka erabiltzen duenak desitxura ez dezan.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Aún no tenemos un caso de branding público — si quieres ser el primero, hablamos.',
      en: "We don't have a public branding case yet — if you want to be the first, let's talk.",
      eu: 'Oraindik ez dugu branding kasu publikorik — lehena izan nahi baduzu, hitz egin dezagun.',
    },
  },
  {
    slug: 'diseno-web',
    intro: {
      es: 'Diseñamos cada pantalla pensando en tu negocio real, no en una plantilla genérica. Estructura, jerarquía visual y texto persuasivo — todo colocado con intención.',
      en: 'We design every screen thinking about your actual business, not a generic template. Structure, visual hierarchy and persuasive copy — all placed with intention.',
      eu: 'Pantaila bakoitza zure benetako negozioan pentsatuz diseinatzen dugu, ez txantiloi generiko batean. Egitura, hierarkia bisuala eta testu limurtzailea — dena asmoz jarrita.',
    },
    bullets: [
      {
        title: { es: 'Diseño a medida', en: 'Custom design', eu: 'Neurrirako diseinua' },
        desc: {
          es: 'Cada sección pensada para tu contenido real, no rellenada con texto de relleno.',
          en: 'Every section designed for your real content, not filled with placeholder text.',
          eu: 'Atal bakoitza zure benetako edukirako pentsatua, ez betegarrizko testuz betea.',
        },
      },
      {
        title: { es: '100% responsive', en: '100% responsive', eu: '% 100 responsive' },
        desc: {
          es: 'Se ve bien en el móvil de tu cliente igual que en tu portátil.',
          en: "Looks good on your customer's phone just as well as on your laptop.",
          eu: 'Zure bezeroaren mugikorrean zure ordenagailu eramangarrian bezain ondo ikusten da.',
        },
      },
      {
        title: {
          es: 'SEO técnico desde la base',
          en: 'Technical SEO from day one',
          eu: 'SEO teknikoa oinarritik',
        },
        desc: {
          es: 'Estructura y velocidad pensadas para que Google te encuentre desde el primer día.',
          en: 'Structure and speed built so Google finds you from day one.',
          eu: 'Egitura eta abiadura Googlek lehen egunetik aurki zaitzan pentsatuak.',
        },
      },
    ],
    example: {
      name: 'Supermercado Jonathan',
      url: 'https://supermercadojonathan.com',
      image: '/work/supermercado-jonathan.jpg',
    },
    exampleNote: { es: '', en: '' },
  },
  {
    slug: 'tiendas-online',
    intro: {
      es: 'Catálogo, carrito, pagos y gestión — todo conectado para que puedas vender desde el primer día, sin depender de nosotros para cada cambio de precio.',
      en: 'Catalogue, cart, payments and management — all connected so you can start selling from day one, without depending on us for every price change.',
      eu: 'Katalogoa, saskia, ordainketak eta kudeaketa — dena konektatuta lehen egunetik saltzeko, prezio-aldaketa bakoitzerako gure mende egon gabe.',
    },
    bullets: [
      {
        title: {
          es: 'Catálogo y categorías',
          en: 'Catalogue and categories',
          eu: 'Katalogoa eta kategoriak',
        },
        desc: {
          es: 'Organiza tus productos como tiene sentido para tus clientes, no para una plantilla.',
          en: 'Organise your products the way your customers expect, not the way a template dictates.',
          eu: 'Antolatu zure produktuak zure bezeroentzat zentzuzkoa den moduan, ez txantiloi batentzat.',
        },
      },
      {
        title: {
          es: 'Pasarela de pago segura',
          en: 'Secure payment gateway',
          eu: 'Ordainketa-pasabide segurua',
        },
        desc: {
          es: 'Cobros online con los proveedores habituales, sin que tengas que gestionar tarjetas tú mismo.',
          en: "Online payments with standard providers, without you having to handle card data yourself.",
          eu: 'Online kobrantzak ohiko hornitzaileekin, txartelak zuk zeuk kudeatu beharrik gabe.',
        },
      },
      {
        title: {
          es: 'Panel de gestión propio',
          en: 'Your own admin panel',
          eu: 'Kudeaketa-panel propioa',
        },
        desc: {
          es: 'Añade productos, cambia precios y stock tú mismo, sin escribirnos cada vez.',
          en: 'Add products, change prices and stock yourself, without writing to us every time.',
          eu: 'Gehitu produktuak, aldatu prezioak eta stocka zuk zeuk, aldiro guri idatzi gabe.',
        },
      },
    ],
    example: {
      name: 'Supermercado Jonathan',
      url: 'https://supermercadojonathan.com',
      image: '/work/supermercado-jonathan.jpg',
    },
    exampleNote: { es: '', en: '' },
  },
  {
    slug: 'landing-pages',
    intro: {
      es: 'Una página, un objetivo. Ideal para campañas, lanzamientos o anuncios — lista en días, no en semanas.',
      en: 'One page, one goal. Ideal for campaigns, launches or ads — ready in days, not weeks.',
      eu: 'Orri bat, helburu bat. Kanpainetarako, aurkezpenetarako edo iragarkietarako ezin hobea — egun gutxitan prest, ez asteetan.',
    },
    bullets: [
      {
        title: { es: 'Un solo objetivo', en: 'A single goal', eu: 'Helburu bakarra' },
        desc: {
          es: 'Nada de menús ni enlaces de salida — todo empuja hacia la misma acción.',
          en: 'No menus or exit links — everything pushes toward the same action.',
          eu: 'Menurik eta irteera-estekarik ez — dena ekintza berera bultzatzen du.',
        },
      },
      {
        title: { es: 'Copy persuasivo', en: 'Persuasive copy', eu: 'Testu limurtzailea' },
        desc: {
          es: 'Texto escrito para convertir, no solo para informar.',
          en: 'Copy written to convert, not just to inform.',
          eu: 'Bihurtzeko idatzitako testua, ez soilik informatzeko.',
        },
      },
      {
        title: {
          es: 'Medible desde el día uno',
          en: 'Measurable from day one',
          eu: 'Neurgarria lehen egunetik',
        },
        desc: {
          es: 'Lista para conectar analítica y medir qué funciona de verdad.',
          en: 'Ready to connect analytics and measure what actually works.',
          eu: 'Analitika konektatzeko eta zerk funtzionatzen duen benetan neurtzeko prest.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Aún no tenemos una landing propia que enseñar — muy pronto.',
      en: "We don't have our own landing example to show yet — coming soon.",
      eu: 'Oraindik ez dugu geure landing orririk erakusteko — oso laster.',
    },
  },
  {
    slug: 'ux-ui',
    intro: {
      es: 'Interfaces claras para aplicaciones web y móviles — desde el primer boceto hasta la pantalla final, pensando en cómo la usa alguien de verdad, no en cómo queda en una presentación.',
      en: 'Clear interfaces for web and mobile apps — from the first sketch to the final screen, designed around how someone actually uses it, not how it looks in a slide.',
      eu: 'Interfaze argiak web eta mugikorreko aplikazioetarako — lehen zirriborrotik azken pantailaraino, norbaitek benetan nola erabiltzen duen pentsatuz, ez aurkezpen batean nola gelditzen den.',
    },
    bullets: [
      {
        title: {
          es: 'Flujos de principio a fin',
          en: 'End-to-end flows',
          eu: 'Fluxuak hasieratik amaierara',
        },
        desc: {
          es: 'Cada pantalla resuelve un paso concreto del usuario, sin fricción de más.',
          en: 'Every screen solves one concrete user step, with no extra friction.',
          eu: 'Pantaila bakoitzak erabiltzailearen urrats zehatz bat ebazten du, gehiegizko marruskadurarik gabe.',
        },
      },
      {
        title: {
          es: 'Sistemas de diseño reutilizables',
          en: 'Reusable design systems',
          eu: 'Berrerabil daitezkeen diseinu-sistemak',
        },
        desc: {
          es: 'Componentes consistentes que escalan cuando la aplicación crece.',
          en: 'Consistent components that scale as the application grows.',
          eu: 'Osagai koherenteak, aplikazioa hazten denean eskalatzen direnak.',
        },
      },
      {
        title: {
          es: 'Prototipos navegables',
          en: 'Clickable prototypes',
          eu: 'Prototipo nabigagarriak',
        },
        desc: {
          es: 'Pruebas la aplicación antes de que se escriba una sola línea de código de producción.',
          en: 'You try the app before a single line of production code is written.',
          eu: 'Aplikazioa probatzen duzu produkzioko kode-lerro bakar bat idatzi aurretik.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Aún no tenemos un caso de UX/UI de cliente que enseñar — si quieres ser el primero, hablamos.',
      en: "We don't have a client UX/UI case to show yet — if you want to be the first, let's talk.",
      eu: 'Oraindik ez dugu bezero baten UX/UI kasurik erakusteko — lehena izan nahi baduzu, hitz egin dezagun.',
    },
  },
  {
    slug: 'apps-moviles',
    intro: {
      es: 'Desarrollamos aplicaciones nativas para iOS y Android: el diseño, la programación y la publicación en App Store y Google Play. Cada app se plantea aparte, porque no se parece en nada a la anterior: te damos un plan y un presupuesto por escrito antes de empezar.',
      en: 'We build native apps for iOS and Android: the design, the development and the release on the App Store and Google Play. Each app is scoped separately, because no two are alike: you get a written plan and quote before we start.',
      eu: 'iOS eta Androiderako aplikazio natiboak garatzen ditugu: diseinua, programazioa eta App Store eta Google Play-n argitaratzea. App bakoitza aparte planteatzen da, bata ez baita bestearen antzekoa: hasi aurretik plan bat eta aurrekontu bat ematen dizugu idatziz.',
    },
    bullets: [
      {
        title: {
          es: 'Nativas en las dos plataformas',
          en: 'Native on both platforms',
          eu: 'Natiboak bi plataformetan',
        },
        desc: {
          es: 'iOS y Android desarrolladas en su lenguaje propio, no una web metida dentro de una app.',
          en: 'iOS and Android built in their own languages, not a website wrapped inside an app.',
          eu: 'iOS eta Android bakoitza bere hizkuntzan garatuak, ez app baten barruan sartutako web bat.',
        },
      },
      {
        title: {
          es: 'Del boceto a la tienda',
          en: 'From sketch to store',
          eu: 'Zirriborrotik dendara',
        },
        desc: {
          es: 'Nos encargamos también de las fichas, capturas y del proceso de revisión de Apple y Google.',
          en: 'We also handle store listings, screenshots and the Apple and Google review process.',
          eu: 'Fitxak, pantaila-argazkiak eta Apple eta Googleren berrikuspen-prozesua ere gure gain hartzen ditugu.',
        },
      },
      {
        title: {
          es: 'Presupuesto cerrado antes de empezar',
          en: 'A closed quote before we start',
          eu: 'Aurrekontu itxia hasi aurretik',
        },
        desc: {
          es: 'Analizamos qué necesita la app y te damos un precio y un plazo por escrito, sin sorpresas a mitad.',
          en: 'We analyse what the app needs and give you a written price and timeline, with no surprises halfway.',
          eu: 'Appak zer behar duen aztertzen dugu eta prezioa eta epea idatziz ematen dizkizugu, erdibidean ezustekorik gabe.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Todavía no tenemos una app publicada que enseñar. Preferimos decirlo antes que rellenar esto con capturas de otro.',
      en: "We don't have a published app to show yet. We'd rather say so than fill this with someone else's screenshots.",
      eu: 'Oraindik ez dugu argitaratutako apprik erakusteko. Nahiago dugu hori esan, atal hau beste baten pantaila-argazkiz bete baino.',
    },
  },
  {
    slug: 'seo',
    intro: {
      es: 'De poco sirve una web bonita si nadie la encuentra. Trabajamos la parte técnica y el contenido para que aparezcas cuando tu cliente te busca.',
      en: "A beautiful website is not much use if nobody finds it. We work the technical side and the content so you show up when your customer searches for you.",
      eu: 'Web polit batek ez du ezertarako balio inork aurkitzen ez badu. Alde teknikoa eta edukia lantzen ditugu, zure bezeroak bilatzen zaituenean ager zaitezen.',
    },
    bullets: [
      {
        title: { es: 'SEO técnico', en: 'Technical SEO', eu: 'SEO teknikoa' },
        desc: {
          es: 'Velocidad, estructura y metadatos — la base que Google necesita para entenderte.',
          en: 'Speed, structure and metadata — the foundation Google needs to understand you.',
          eu: 'Abiadura, egitura eta metadatuak — Googlek zu ulertzeko behar duen oinarria.',
        },
      },
      {
        title: {
          es: 'Contenido pensado para buscar',
          en: 'Content built for search',
          eu: 'Bilaketarako pentsatutako edukia',
        },
        desc: {
          es: 'Textos escritos para las preguntas reales que hace tu cliente, no solo para sonar bien.',
          en: 'Copy written for the real questions your customers ask, not just to sound good.',
          eu: 'Zure bezeroak egiten dituen benetako galderetarako idatzitako testuak, ez soilik ondo entzuteko.',
        },
      },
      {
        title: {
          es: 'Seguimiento de posiciones',
          en: 'Ranking tracking',
          eu: 'Posizioen jarraipena',
        },
        desc: {
          es: 'Medimos si subes en Google, no solo si publicamos contenido.',
          en: 'We measure whether you climb in Google, not just whether content gets published.',
          eu: 'Googlen igotzen ari zaren neurtzen dugu, ez soilik edukia argitaratzen dugun.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Aún no tenemos un caso de SEO de cliente que enseñar — si quieres ser el primero, hablamos.',
      en: "We don't have a client SEO case to show yet — if you want to be the first, let's talk.",
      eu: 'Oraindik ez dugu bezero baten SEO kasurik erakusteko — lehena izan nahi baduzu, hitz egin dezagun.',
    },
  },
  {
    slug: 'mantenimiento',
    intro: {
      es: 'Una web no se acaba el día del lanzamiento. Nos encargamos de que siga funcionando, segura y actualizada — para que no tengas que pensar en ello.',
      en: "A website isn't finished on launch day. We make sure it keeps running, secure and up to date — so you don't have to think about it.",
      eu: 'Web bat ez da abiarazteko egunean amaitzen. Guk zaintzen dugu funtzionatzen jarrai dezan, segurua eta eguneratua — zuk horretan pentsatu behar ez izateko.',
    },
    bullets: [
      {
        title: {
          es: 'Actualizaciones y seguridad',
          en: 'Updates and security',
          eu: 'Eguneratzeak eta segurtasuna',
        },
        desc: {
          es: 'Parcheamos y actualizamos por ti, sin que tengas que estar pendiente.',
          en: 'We patch and update on your behalf, without you needing to keep watch.',
          eu: 'Guk adabakitzen eta eguneratzen dugu zure ordez, zu adi egon beharrik gabe.',
        },
      },
      {
        title: { es: 'Copias de seguridad', en: 'Backups', eu: 'Segurtasun-kopiak' },
        desc: {
          es: 'Si algo falla, hay una versión anterior a la que volver.',
          en: 'If something breaks, there is a previous version to fall back to.',
          eu: 'Zerbaitek huts eginez gero, aurreko bertsio batera itzul daiteke.',
        },
      },
      {
        title: { es: 'Soporte real', en: 'Real support', eu: 'Benetako laguntza' },
        desc: {
          es: 'Nos escribes, te respondemos — no un ticket que desaparece en un buzón.',
          en: "You write to us, we reply — not a ticket that disappears into an inbox.",
          eu: 'Zuk idatzi, guk erantzun — ez postontzi batean desagertzen den txartel bat.',
        },
      },
    ],
    example: null,
    exampleNote: {
      es: 'Es un servicio continuo, no un proyecto puntual — por eso no lleva un ejemplo cerrado.',
      en: "It's an ongoing service, not a one-off project — that's why it has no single example.",
      eu: 'Zerbitzu jarraitua da, ez proiektu puntual bat — horregatik ez du adibide itxirik.',
    },
  },
];

/** Textos de interfaz compartidos por las páginas de detalle de servicio. */
export const SERVICE_PAGE = {
  back: { es: '← Volver al inicio', en: '← Back to home', eu: '← Hasierara itzuli' },
  index: { es: 'Servicios', en: 'Services', eu: 'Zerbitzuak' },
  includes: { es: 'Qué incluye', en: "What's included", eu: 'Zer sartzen den' },
  example: { es: 'Ejemplo real', en: 'Real example', eu: 'Benetako adibidea' },
  visitSite: { es: 'Ver sitio →', en: 'Visit site →', eu: 'Gunea ikusi →' },
  cta: {
    es: '¿Hablamos de tu proyecto? →',
    en: "Let's talk about your project →",
    eu: 'Zure proiektuaz hitz egingo dugu? →',
  },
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

export const commitments: { title: Bi; sub: Bi }[] = [
  {
    title: {
      es: 'Revisiones del diseño incluidas',
      en: 'Design revisions included',
      eu: 'Diseinu-berrikuspenak barne',
    },
    sub: {
      es: 'Ajustamos el diseño contigo hasta su aprobación.',
      en: 'We fine-tune the design with you until you approve it.',
      eu: 'Diseinua zurekin batera doitzen dugu, onartu arte.',
    },
  },
  {
    title: { es: 'Entrega rápida', en: 'Fast delivery', eu: 'Entrega azkarra' },
    sub: {
      es: 'Plazos cortos, sin esperas eternas.',
      en: 'Short timelines, no endless waits.',
      eu: 'Epe laburrak, amaigabeko itxaronaldirik gabe.',
    },
  },
  {
    title: { es: 'Sin permanencias', en: 'No lock-ins', eu: 'Iraunkortasunik gabe' },
    sub: {
      es: 'Ni letra pequeña. Cero sorpresas.',
      en: 'No fine print. Zero surprises.',
      eu: 'Letra txikirik ez. Ezustekorik ez.',
    },
  },
  {
    title: { es: 'Dedicación total', en: 'Full dedication', eu: 'Erabateko dedikazioa' },
    sub: {
      es: 'Trato directo y foco en tu proyecto.',
      en: 'Direct contact, focused on your project.',
      eu: 'Harreman zuzena eta zure proiektuan jarritako arreta.',
    },
  },
];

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

/** Tarifas. */
export const TARIFAS_INTRO = {
  label: { es: '(TARIFAS / 04)', en: '(PRICING / 04)', eu: '(TARIFAK / 04)' },
  h2: { es: 'TARIFAS PLANAS', en: 'FLAT-RATE PLANS', eu: 'TARIFA LAUAK' },
  para: {
    es: 'Una cuota fija al mes. Hosting, SSL y mantenimiento — todo dentro. Sin facturas raras.',
    en: 'One fixed fee a month. Hosting, SSL and maintenance — all in. No weird invoices.',
    eu: 'Hileroko kuota finko bat. Hostinga, SSLa eta mantentze-lanak — dena barne. Faktura arrarorik gabe.',
  },
  from: { es: 'DESDE', en: 'FROM', eu: 'HEMENDIK AURRERA' },
  perMonth: { es: '/mes', en: '/mo', eu: '/hil' },
  altaLabel: { es: '+ alta única', en: '+ one-time setup', eu: '+ hasierako kuota' },
  noAlta: { es: 'Sin cuota de alta, siempre', en: 'No setup fee, ever', eu: 'Hasierako kuotarik gabe, beti' },
  altaFreePromo: {
    es: 'Alta gratis por tiempo limitado',
    en: 'Free setup for a limited time',
    eu: 'Hasierako kuota doan, denbora mugatuz',
  },
  changesLabel: { es: 'CAMBIOS INCLUIDOS', en: 'INCLUDED CHANGES', eu: 'ALDAKETAK BARNE' },
  cta: { es: 'EMPEZAR →', en: 'GET STARTED →', eu: 'HASI →' },
  swipe: {
    es: 'DESLIZA PARA VER LOS PLANES →',
    en: 'SWIPE TO SEE THE PLANS →',
    eu: 'LERRATU PLANAK IKUSTEKO →',
  },
  footnote: {
    es: '* Precios sin IVA. Dominio sujeto a disponibilidad y precio, pago único aparte. Alta de puesta en marcha gratis por tiempo limitado. En Tienda online y Premium, gestionar tu catálogo desde tu propio panel no cuenta como cambio; las comisiones de la pasarela de pago las cobra directamente tu proveedor de pago. Sin permanencia — cancela cuando quieras.',
    en: "* Prices exclude VAT. Domain subject to availability and price, one-time payment. Free setup for a limited time. On Online store and Premium, managing your catalogue from your own panel doesn't count as a change; payment gateway fees are charged directly by your payment provider. No lock-in — cancel whenever you want.",
    eu: '* Prezioak BEZ gabe. Domeinua erabilgarritasunaren eta prezioaren mende, ordainketa bakarra aparte. Abian jartzeko hasierako kuota doan, denbora mugatuz. Online denda eta Premium planetan, zure katalogoa zure panelatik kudeatzea ez da aldaketatzat hartzen; ordainketa-pasabidearen komisioak zure ordainketa-hornitzaileak kobratzen ditu zuzenean. Iraunkortasunik gabe — utzi bertan behera nahi duzunean.',
  },
};

export const plans: {
  slug: string;
  name: Bi;
  tag: Bi | null;
  price: string;
  alta: string | null;
  line: Bi;
  items: Bi[];
  changes: Bi;
}[] = [
  {
    slug: 'esencial',
    name: { es: 'Esencial', en: 'Essential', eu: 'Funtsezkoa' },
    tag: null,
    price: '29',
    alta: '49',
    line: {
      es: 'Tu presencia online, lista y sin preocupaciones.',
      en: 'Your online presence, sorted and worry-free.',
      eu: 'Zure online presentzia, prest eta kezkarik gabe.',
    },
    items: [
      { es: 'Web de hasta 5 páginas', en: 'Website up to 5 pages', eu: '5 orrialde arteko weba' },
      { es: 'Hosting + SSL incluidos', en: 'Hosting + SSL included', eu: 'Hostinga + SSLa barne' },
      { es: 'Dominio gestionado*', en: 'Managed domain*', eu: 'Domeinu kudeatua*' },
      {
        es: 'Mantenimiento y actualizaciones',
        en: 'Maintenance & updates',
        eu: 'Mantentze-lanak eta eguneratzeak',
      },
      { es: 'Soporte por email', en: 'Email support', eu: 'Laguntza emailez' },
    ],
    changes: {
      es: 'Hasta 2 cambios de contenido/mes',
      en: 'Up to 2 content changes/mo',
      eu: 'Hilean 2 eduki-aldaketa arte',
    },
  },
  {
    slug: 'profesional',
    name: { es: 'Profesional', en: 'Professional', eu: 'Profesionala' },
    tag: { es: 'POPULAR', en: 'POPULAR', eu: 'POPULARRA' },
    price: '59',
    alta: '79',
    line: {
      es: 'Para negocios que quieren crecer en serio.',
      en: 'For businesses that want to grow for real.',
      eu: 'Benetan hazi nahi duten negozioentzat.',
    },
    items: [
      { es: 'Todo lo de Esencial', en: 'Everything in Essential', eu: 'Funtsezkoaren guztia' },
      { es: 'Hasta 15 páginas', en: 'Up to 15 pages', eu: '15 orrialde arte' },
      { es: 'Blog y formularios', en: 'Blog and forms', eu: 'Bloga eta inprimakiak' },
      {
        es: 'SEO y velocidad optimizados',
        en: 'SEO & speed optimized',
        eu: 'SEOa eta abiadura optimizatuak',
      },
      { es: 'Soporte prioritario', en: 'Priority support', eu: 'Lehentasunezko laguntza' },
    ],
    changes: {
      es: 'Hasta 5 cambios de contenido/mes',
      en: 'Up to 5 content changes/mo',
      eu: 'Hilean 5 eduki-aldaketa arte',
    },
  },
  {
    slug: 'tienda-online',
    name: { es: 'Tienda online', en: 'Online store', eu: 'Online denda' },
    tag: null,
    price: '99',
    alta: '129',
    line: {
      es: 'Vende online con login, carrito y pagos.',
      en: 'Sell online with login, cart and payments.',
      eu: 'Saldu online saioa hasteko aukerarekin, saskiarekin eta ordainketekin.',
    },
    items: [
      {
        es: 'Todo lo de Profesional',
        en: 'Everything in Professional',
        eu: 'Profesionalaren guztia',
      },
      {
        es: 'Carrito y pasarela de pago',
        en: 'Cart & payment gateway',
        eu: 'Saskia eta ordainketa-pasabidea',
      },
      {
        es: 'Login y área de clientes',
        en: 'Login & customer area',
        eu: 'Saioa hastea eta bezeroen gunea',
      },
      {
        es: 'Panel propio para gestionar productos, variantes y stock',
        en: 'Own dashboard for products, variants & stock',
        eu: 'Produktuak, aldaerak eta stocka kudeatzeko panel propioa',
      },
      { es: 'Envíos por peso y zonas', en: 'Shipping by weight & zones', eu: 'Bidalketak pisuaren eta zonen arabera' },
    ],
    changes: {
      es: 'Hasta 5 cambios de contenido/diseño al mes*',
      en: 'Up to 5 content/design changes a month*',
      eu: 'Hilean 5 eduki/diseinu aldaketa arte*',
    },
  },
  {
    slug: 'premium',
    name: { es: 'Premium', en: 'Premium', eu: 'Premium' },
    tag: { es: 'SIN ALTA', en: 'NO SETUP FEE', eu: 'HASIERAKO KUOTARIK EZ' },
    price: '199',
    alta: null,
    line: {
      es: 'Para negocios que se han quedado pequeños en Tienda online.',
      en: 'For businesses that have outgrown Online store.',
      eu: 'Online denda planean txiki geratu diren negozioentzat.',
    },
    items: [
      {
        es: 'Todo lo de Tienda online',
        en: 'Everything in Online store',
        eu: 'Online dendaren guztia',
      },
      {
        es: 'Productos ilimitados en tu panel',
        en: 'Unlimited products in your dashboard',
        eu: 'Produktu mugagabeak zure panelean',
      },
      {
        es: 'Conexión con marketplaces, CRM y email marketing',
        en: 'Connect with marketplaces, CRM & email marketing',
        eu: 'Konexioa marketplace, CRM eta email marketingarekin',
      },
      {
        es: 'Tienda multiidioma y venta internacional',
        en: 'Multilingual store & international sales',
        eu: 'Denda eleaniztuna eta nazioarteko salmenta',
      },
      {
        es: 'Informe mensual de rendimiento',
        en: 'Monthly performance report',
        eu: 'Hileroko errendimendu-txostena',
      },
      {
        es: 'Soporte prioritario por WhatsApp/teléfono',
        en: 'Priority WhatsApp/phone support',
        eu: 'Lehentasunezko laguntza WhatsAppez/telefonoz',
      },
      {
        es: 'Llamada mensual de seguimiento',
        en: 'Monthly check-in call',
        eu: 'Hileroko jarraipen-deia',
      },
    ],
    changes: {
      es: 'Hasta 12 cambios de contenido/diseño al mes',
      en: 'Up to 12 content/design changes a month',
      eu: 'Hilean 12 eduki/diseinu aldaketa arte',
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

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: {
      es: '¿Cuánto tarda un proyecto?',
      en: 'How long does a project take?',
      eu: 'Zenbat denbora behar du proiektu batek?',
    },
    a: {
      es: 'Una landing puede estar lista en pocos días. Una web a medida o una tienda online depende del alcance: lo fijamos por escrito antes de empezar.',
      en: 'A landing page can be ready in a few days. A custom site or online store depends on scope: we put it in writing before starting.',
      eu: 'Landing bat egun gutxitan egon daiteke prest. Neurrirako web bat edo online denda bat irismenaren araberakoa da: idatziz finkatzen dugu hasi aurretik.',
    },
  },
  {
    q: {
      es: '¿Qué incluye la cuota mensual?',
      en: "What's included in the monthly fee?",
      eu: 'Zer sartzen da hileroko kuotan?',
    },
    a: {
      es: 'Hosting, certificado SSL, dominio gestionado, mantenimiento y actualizaciones. Una sola cuota fija, sin facturas sorpresa.',
      en: 'Hosting, SSL certificate, managed domain, maintenance and updates. One fixed fee, no surprise invoices.',
      eu: 'Hostinga, SSL ziurtagiria, domeinu kudeatua, mantentze-lanak eta eguneratzeak. Kuota finko bakarra, ezusteko fakturarik gabe.',
    },
  },
  {
    q: {
      es: '¿Hay algún coste además de la cuota mensual?',
      en: 'Is there any cost besides the monthly fee?',
      eu: 'Hileroko kuotaz gain, beste kosturik badago?',
    },
    a: {
      es: 'Ahora mismo no: la alta de puesta en marcha es gratis en todos los planes, por tiempo limitado en Esencial, Profesional y Tienda online (en Premium no se cobra nunca). Aparte de eso, únicamente el dominio es un pago aparte si lo compramos por ti. Sin sorpresas después.',
      en: 'Not right now: the setup fee is free across all plans — for a limited time on Essential, Professional and Online store (on Premium we never charge it). Beyond that, only the domain is a separate payment if we buy it for you. No surprises after that.',
      eu: 'Momentu honetan ez: hasierako kuota doan dago plan guztietan — denbora mugatuz Funtsezkoan, Profesionalean eta Online dendan (Premiumean ez da inoiz kobratzen). Horretaz aparte, domeinua bakarrik da aparteko ordainketa, guk zure izenean erosten badugu. Ondoren ezustekorik ez.',
    },
  },
  {
    q: { es: '¿Hay permanencia?', en: 'Is there a lock-in?', eu: 'Iraunkortasunik badago?' },
    a: {
      es: 'Ninguna. Sin permanencias ni letra pequeña: puedes cancelar cuando quieras.',
      en: 'None. No lock-ins, no fine print: you can cancel whenever you want.',
      eu: 'Bat ere ez. Iraunkortasunik eta letra txikirik gabe: nahi duzunean utz dezakezu.',
    },
  },
  {
    q: {
      es: '¿Tengo que preocuparme del dominio o la parte técnica?',
      en: 'Do I have to worry about the domain or the technical side?',
      eu: 'Domeinuaz edo alde teknikoaz arduratu behar dut?',
    },
    a: {
      es: 'No, de eso nos encargamos nosotros. Compramos el dominio por ti —es un pago único aparte de la cuota, ya que su precio depende del nombre que elijas— y desarrollamos y mantenemos toda la web en casa. Mientras sigas con tu tarifa plana, tu web está siempre online, actualizada y a punto — y si algún día decides no continuar, la damos de baja sin complicaciones.',
      en: 'No, we take care of all that. We buy the domain for you —a one-time purchase separate from your monthly fee, since its price depends on the name you choose— and we build and maintain the whole site in-house. As long as you keep your flat-rate plan, your website stays online, updated and in shape — and if one day you decide not to continue, we take it down with no hassle.',
      eu: 'Ez, horretaz guk arduratzen gara. Domeinua zure izenean erosten dugu —kuotatik aparteko ordainketa bakarra da, bere prezioa aukeratzen duzun izenaren araberakoa baita— eta web osoa etxean garatu eta mantentzen dugu. Zure tarifa lauarekin jarraitzen duzun bitartean, zure weba beti online, eguneratuta eta prest dago — eta egunen batean jarraitu nahi ez baduzu, konplikaziorik gabe kentzen dugu.',
    },
  },
  {
    q: {
      es: '¿Hacéis cambios después del lanzamiento?',
      en: 'Do you make changes after launch?',
      eu: 'Aldaketarik egiten duzue abiarazi ondoren?',
    },
    a: {
      es: 'Sí. Cada plan incluye un número de cambios de contenido al mes (2 en Esencial, 5 en Profesional y Tienda online, 12 en Premium), y seguimos contigo para que la web crezca con tu negocio.',
      en: 'Yes. Each plan includes a number of monthly content changes (2 on Essential, 5 on Professional and Online store, 12 on Premium), and we stay with you so the site grows with your business.',
      eu: 'Bai. Plan bakoitzak hilean eduki-aldaketa kopuru bat barne hartzen du (2 Funtsezkoan, 5 Profesionalean eta Online dendan, 12 Premiumean), eta zurekin jarraitzen dugu weba zure negozioarekin batera hazteko.',
    },
  },
  {
    q: {
      es: '¿Y si ya tengo web o marca?',
      en: 'What if I already have a site or brand?',
      eu: 'Eta jada weba edo marka badut?',
    },
    a: {
      es: 'Perfecto. Partimos de lo que ya tienes: rediseñamos, migramos o ampliamos sin empezar de cero salvo que tú quieras.',
      en: "Great. We build on what you already have: redesign, migrate or extend — no starting from scratch unless you want to.",
      eu: 'Ezin hobeto. Dagoeneko duzunetik abiatzen gara: berdiseinatu, migratu edo zabaldu egiten dugu, hutsetik hasi gabe, zuk hala nahi ezean.',
    },
  },
  /* Las dos siguientes responden búsquedas locales reales ("cuánto cuesta una
     página web en Irún", "diseñador web cerca de mí") y alimentan el JSON-LD
     FAQPage, que es lo que Google puede desplegar bajo el resultado. */
  {
    q: {
      es: '¿Cuánto cuesta una página web en Irún o San Sebastián?',
      en: 'How much does a website cost in Irún or San Sebastián?',
      eu: 'Zenbat balio du web orri batek Irunen edo Donostian?',
    },
    a: {
      es: 'Con nosotros no pagas 1.500 € de golpe: trabajamos con tarifa plana desde 29 €/mes más un alta única desde 49 €, y ahí dentro va el diseño, el alojamiento, el SSL y el mantenimiento. Una web de comercio o restaurante suele encajar en el plan Esencial o Profesional; una tienda online, en el de 99 €/mes.',
      en: "You don't pay €1,500 upfront: we work on a flat rate from €29/mo plus a one-time setup from €49, and that covers design, hosting, SSL and maintenance. A shop or restaurant site usually fits the Essential or Professional plan; an online store, the €99/mo one.",
      eu: 'Gurekin ez duzu 1.500 € kolpetik ordaintzen: tarifa lauarekin egiten dugu lan, 29 €/hilabetetik aurrera eta 49 €-tik aurrerako hasierako kuota bakar batekin, eta hor barruan doaz diseinua, ostatatzea, SSLa eta mantentze-lanak. Denda edo jatetxe baten webak Funtsezko edo Profesional planean egiten du bat normalean; online denda batek, 99 €/hilabetekoan.',
    },
  },
  {
    q: {
      es: '¿Trabajáis solo con negocios de Irún?',
      en: 'Do you only work with businesses from Irún?',
      eu: 'Irungo negozioekin bakarrik egiten duzue lan?',
    },
    a: {
      es: 'No. Somos de Irún y de ahí viene buena parte de nuestros clientes, pero trabajamos en remoto: con toda Gipuzkoa —Donostia-San Sebastián, Hondarribia, Errenteria, Oiartzun, Pasaia, Lezo, Hernani— y con cualquier punto de España. Todo se lleva por videollamada, email y WhatsApp, sin que tengas que desplazarte a ningún sitio.',
      en: 'No. We are from Irún and a good share of our clients are from here, but we work remotely: across Gipuzkoa —Donostia-San Sebastián, Hondarribia, Errenteria, Oiartzun, Pasaia, Lezo, Hernani— and anywhere in Spain. Everything runs over video call, email and WhatsApp, with no need for you to travel anywhere.',
      eu: 'Ez. Irungoak gara eta gure bezeroen zati handi bat hemengoa da, baina urrunetik egiten dugu lan: Gipuzkoa osoarekin —Donostia, Hondarribia, Errenteria, Oiartzun, Pasaia, Lezo, Hernani— eta Espainiako edozein tokitarekin. Dena bideo-deiz, emailez eta WhatsAppez eramaten da, inora joan beharrik gabe.',
    },
  },
];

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
export const SECTOR_DEMO_TEXT: Partial<Record<SectorDemoId, { hint: string; note: string }>> = {
  restaurantes: {
    hint: 'Baja y míralo funcionando en un restaurante de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un restaurante ficticio. La web y el agente de tu restaurante los diseñamos contigo.',
  },
  clinicas: {
    hint: 'Baja y míralo funcionando en una clínica de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu clínica los diseñamos contigo.',
  },
  inmobiliarias: {
    hint: 'Baja y míralo funcionando en una inmobiliaria de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu inmobiliaria los diseñamos contigo.',
  },
  despachos: {
    hint: 'Baja y míralo funcionando en un despacho de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu despacho los diseñamos contigo.',
  },
  tiendas: {
    hint: 'Baja y míralo funcionando en una tienda de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu tienda los diseñamos contigo.',
  },
  industria: {
    hint: 'Baja y míralo funcionando en una empresa de ejemplo',
    note: 'Las escenas de esta página son un ejemplo con un negocio ficticio. La web y el agente de tu empresa los diseñamos contigo.',
  },
};

export type LocalPage = {
  slug: string;
  /** Nombre corto para las migas de pan. Si falta, se usa el H1 entero. */
  label?: string;
  /** Demo interactiva junto a los bloques. Sólo en landings por sector. */
  demo?: SectorDemoId;
  /** Municipio o zona tal cual va al `areaServed` del JSON-LD ('España' en las de sector). */
  area: string;
  seo: { title: string; description: string };
  h1: { line1: Bi; line2: Bi };
  intro: Bi;
  blocks: { num: string; title: Bi; body: Bi }[];
  nearbyLabel: Bi;
  nearby: string[];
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
 * nacional: `area` es 'España' y el JSON-LD lo declara como país. Existen sólo
 * en castellano. Añadir un sector es añadir aquí su entrada: la ruta, el
 * sitemap y el enlace desde la portada (ver `SECTOR_SLUGS` en home.ts) salen
 * de este array.
 */
export const sectorPages: LocalPage[] = [
  {
    slug: 'restaurantes',
    label: 'Restaurantes',
    demo: 'restaurantes',
    area: 'España',
    seo: {
      title: 'Página web y agente de IA para restaurantes | arianet',
      description:
        'Webs para restaurantes con carta, reservas directas y un agente de IA que contesta por WhatsApp. Para restaurantes y bares de toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para restaurantes' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para restaurantes y bares de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Fotos, carta y reserva a un toque' },
        body: {
          es: 'Quien busca dónde comer mira tres cosas antes de decidir: fotos, carta y cómo reservar. Si alguna falla, pasa al siguiente. Diseñamos tu web para que esas tres cosas estén a un toque en el móvil: fotos que transmiten cómo es tu cocina, la carta siempre actualizada con precios y alérgenos, y un botón de reserva visible en cada pantalla. Sin PDF que no se lee en el móvil y sin menús escondidos.',
        },
      },
      {
        num: '02',
        title: { es: 'Reservas directas, sin comisiones' },
        body: {
          es: 'Las plataformas de reservas traen clientes, pero se quedan una parte de cada cubierto y de tus datos. Con una web propia y reserva directa, quien quiera reservar contigo puede hacerlo sin intermediarios. Integramos el sistema de reservas que ya usas o te ayudamos a elegir uno, y lo conectamos con tu web y tu WhatsApp.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que atiende el WhatsApp en pleno servicio' },
        body: {
          es: 'A las nueve de la noche, con la sala llena, nadie puede contestar el teléfono ni el WhatsApp. Un agente de IA puede hacerlo por ti: confirma reservas, responde si hay mesa para seis el sábado, informa de horarios, alérgenos y aparcamiento, y gestiona peticiones de grupos o eventos. Trabaja con tus datos y tus normas. Lo que no sabe resolver, te lo deja anotado para que lo revises.',
        },
      },
      {
        num: '04',
        title: { es: 'Carta, alérgenos e idiomas al día' },
        body: {
          es: 'Cambias la carta, el menú del día o los platos de temporada, y la web tiene que reflejarlo ese mismo día. Te dejamos una forma sencilla de actualizarla, o lo hacemos nosotros cuando nos escribes. Si recibes turistas, montamos la carta en los idiomas que necesites, con la información de alérgenos que exige la normativa.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren cuando buscan dónde comer' },
        body: {
          es: 'Muchos clientes nuevos buscan dónde comer en Google y Google Maps. Preparamos tu web para el posicionamiento local: datos de empresa coherentes con tu ficha de Google, una página que carga rápido en el móvil y textos que responden a lo que la gente busca en tu zona, como el tipo de cocina, el barrio o si tienes terraza.',
        },
      },
      {
        num: '06',
        title: { es: 'Reseñas atendidas sin perder tiempo' },
        body: {
          es: 'Responder a las reseñas cuida tu imagen, pero pocas veces hay tiempo. El agente puede preparar respuestas a las reseñas nuevas con el tono de tu casa, para que tú solo las revises y las publiques. Tú siempre tienes la última palabra.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Reservas por WhatsApp',
      'Mesas para grupos',
      'Horarios y cómo llegar',
      'Alérgenos',
      'Pedidos para llevar',
      'Respuestas a reseñas',
    ],
    faqs: [
      {
        q: { es: '¿El agente sustituye a mi personal?' },
        a: {
          es: 'No. Se encarga de las preguntas repetitivas y de las reservas sencillas para que tu equipo pueda atender a quien está en la sala. Las peticiones especiales o dudosas te las deja para que decidas tú.',
        },
      },
      {
        q: { es: '¿Funciona con mi WhatsApp actual?' },
        a: {
          es: 'Se conecta a través de WhatsApp Business. Te explicamos qué opción encaja con tu negocio y nos encargamos de la configuración.',
        },
      },
      {
        q: { es: '¿Y si el agente no sabe algo?' },
        a: {
          es: 'Responde que lo consultará con el restaurante y te avisa. Tú decides qué temas puede contestar solo y cuáles no, y puedes cambiarlo cuando quieras.',
        },
      },
      {
        q: { es: '¿Trabajáis con restaurantes fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con restaurantes de toda España. Todo se lleva por videollamada, email y WhatsApp, sin que tengas que desplazarte.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la web y añadir el agente después?' },
        a: {
          es: 'Sí. Muchos negocios empiezan con la web y añaden el agente cuando ven dónde se les va el tiempo. Lo preparamos todo para que el paso sea sencillo.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu restaurante y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
  {
    slug: 'clinicas',
    label: 'Clínicas',
    demo: 'clinicas',
    area: 'España',
    seo: {
      title: 'Página web y agente de IA para clínicas | arianet',
      description:
        'Webs para clínicas dentales, de fisioterapia y estética con cita online, recordatorios y un agente de IA que atiende el WhatsApp. Para toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para clínicas' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para clínicas dentales, de fisioterapia y de estética de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una web que transmite confianza' },
        body: {
          es: 'Antes de pedir cita, un paciente quiere saber quién le va a atender, qué tratamientos ofreces y cómo es la clínica por dentro. Diseñamos tu web para responder a eso en pocos segundos: fotos reales del equipo y de las instalaciones, cada tratamiento explicado con palabras sencillas y un botón para pedir cita siempre a mano. Nada de textos genéricos que podrían ser de cualquier clínica.',
        },
      },
      {
        num: '02',
        title: { es: 'Cita online a cualquier hora' },
        body: {
          es: 'Mucha gente busca clínica por la noche o el fin de semana, cuando nadie puede coger el teléfono. Con la cita online, el paciente elige tratamiento, día y hora desde el móvil y recibe la confirmación al momento. Conectamos la web con la agenda o el programa de gestión que ya usas, o te ayudamos a elegir uno, para que no tengas que apuntar nada dos veces.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que atiende el WhatsApp mientras estás en consulta' },
        body: {
          es: 'Con las manos ocupadas no se puede contestar el WhatsApp. Un agente de IA puede hacerlo por ti: da citas y las cambia, explica qué incluye una primera visita, responde si trabajas con una aseguradora y cuenta cómo llegar. Nunca da diagnósticos ni consejo médico. Si alguien tiene dolor o una urgencia, avisa a tu equipo para que le llame.',
        },
      },
      {
        num: '04',
        title: { es: 'Recordatorios para que nadie olvide su cita' },
        body: {
          es: 'Una cita olvidada es una hora perdida. El sistema envía un recordatorio por WhatsApp el día antes, y el paciente puede confirmar o pedir otro hueco con un toque. Si alguien cancela, la hora vuelve a quedar libre en la agenda para otro paciente, sin que tengas que hacer llamadas.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren en tu ciudad y en tu barrio' },
        body: {
          es: 'Quien busca dentista, fisio o clínica estética casi siempre busca cerca de casa. Preparamos tu web para el posicionamiento local: datos coherentes con tu ficha de Google, una página para cada tratamiento importante y textos que responden a lo que la gente busca de verdad, como el tratamiento, el barrio o si abres por la tarde.',
        },
      },
      {
        num: '06',
        title: { es: 'Datos de salud protegidos y trato humano' },
        body: {
          es: 'En una clínica, la privacidad no es opcional. Configuramos la web y el agente para cumplir la normativa de protección de datos, con la información guardada en servidores europeos y sin pedir más datos de los necesarios. Tú decides qué puede contestar el agente y qué pasa siempre a una persona de tu equipo.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Dar y cambiar citas',
      'Recordatorios por WhatsApp',
      'Primera visita',
      'Aseguradoras',
      'Urgencias al equipo',
      'Cómo llegar',
    ],
    faqs: [
      {
        q: { es: '¿El agente puede dar consejos médicos?' },
        a: {
          es: 'No. Responde a lo organizativo: citas, horarios, qué incluye una visita o cómo llegar. Cualquier pregunta sobre síntomas o tratamientos concretos la pasa a tu equipo para que conteste un profesional.',
        },
      },
      {
        q: { es: '¿Se conecta con mi programa de gestión?' },
        a: {
          es: 'Depende del programa. Muchos permiten conectar la agenda con la web; si el tuyo no lo permite, te proponemos una alternativa sencilla. Lo revisamos contigo antes de empezar.',
        },
      },
      {
        q: { es: '¿Cumple con la protección de datos?' },
        a: {
          es: 'Sí. Configuramos la web y el agente para cumplir el RGPD, con servidores en Europa, textos legales adaptados a una clínica y solo los datos imprescindibles para dar la cita.',
        },
      },
      {
        q: { es: '¿Trabajáis con clínicas fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con clínicas de toda España. Todo se lleva por videollamada, email y WhatsApp.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la web?' },
        a: {
          es: 'Sí. Muchas clínicas empiezan con la web y la cita online, y añaden el agente o los recordatorios cuando ven dónde se les va el tiempo.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu clínica y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
  {
    slug: 'inmobiliarias',
    label: 'Inmobiliarias',
    demo: 'inmobiliarias',
    area: 'España',
    seo: {
      title: 'Página web y agente de IA para inmobiliarias | arianet',
      description:
        'Webs para inmobiliarias con buscador de viviendas, visitas agendadas y un agente de IA que responde a los interesados por WhatsApp. Para toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para inmobiliarias' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para inmobiliarias y agencias de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una web que enseña bien cada vivienda' },
        body: {
          es: 'Quien busca casa decide en segundos si un anuncio merece una visita. Diseñamos tu web para que cada vivienda luzca: fotos grandes, los datos importantes a la vista (metros, habitaciones, planta, gastos), la ubicación en el mapa y un botón claro para pedir información. Tu marca, no la de un portal.',
        },
      },
      {
        num: '02',
        title: { es: 'Un buscador que filtra de verdad' },
        body: {
          es: 'Zona, precio, habitaciones, terraza, garaje. El buscador de tu web tiene que responder como el cliente piensa, y hacerlo rápido en el móvil. Además, quien no encuentra lo que busca puede dejar sus preferencias y recibir un aviso cuando entre una vivienda que encaja.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que responde a los interesados al momento' },
        body: {
          es: 'Un interesado que pregunta por un piso a las diez de la noche y no recibe respuesta hasta el día siguiente probablemente ya haya escrito a otras agencias. Un agente de IA le contesta al momento con los datos de la vivienda: si sigue disponible, los gastos, si admite mascotas. Y le hace las preguntas que tú harías para saber si es un comprador serio. Las ofertas y las negociaciones siempre pasan a tu equipo.',
        },
      },
      {
        num: '04',
        title: { es: 'Visitas agendadas sin llamadas de ida y vuelta' },
        body: {
          es: 'Cuadrar una visita puede costar cinco llamadas. El agente ofrece los huecos libres de la agenda de tu comercial, confirma la visita, envía la ubicación y recuerda la cita el mismo día. Tu equipo llega a cada visita sabiendo qué busca esa persona.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren quienes quieren vender' },
        body: {
          es: 'Para tener viviendas que vender, los propietarios tienen que encontrarte. Preparamos tu web para el posicionamiento local en las zonas donde trabajas y añadimos una página para propietarios con un formulario sencillo para pedir valoración. La valoración la hace siempre tu equipo, en persona. La web solo les pone fácil contactar contigo.',
        },
      },
      {
        num: '06',
        title: { es: 'Todos los contactos en un solo sitio' },
        body: {
          es: 'Los interesados llegan por la web, por WhatsApp, por los portales y por teléfono. Reunimos los contactos en un mismo sitio, con su origen y lo que han preguntado, para que nadie se quede sin respuesta. Cuando los portales que usas lo permiten, conectamos también sus avisos.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Responder por WhatsApp',
      'Datos de cada vivienda',
      'Filtrar interesados',
      'Agendar visitas',
      'Recordatorios de visita',
      'Captar propietarios',
    ],
    faqs: [
      {
        q: { es: '¿El agente negocia precios u ofertas?' },
        a: {
          es: 'No. Informa de los datos de la vivienda y agenda visitas. Las ofertas, contraofertas y cualquier negociación pasan siempre a tu equipo.',
        },
      },
      {
        q: { es: '¿Puedo seguir publicando en los portales?' },
        a: {
          es: 'Sí. Tu web no sustituye a los portales: te da un sitio propio con tu marca, donde los contactos son tuyos. Si tu programa inmobiliario lo permite, sincronizamos las viviendas para no publicarlas dos veces.',
        },
      },
      {
        q: { es: '¿Se conecta con mi programa inmobiliario?' },
        a: {
          es: 'Muchos programas permiten exportar las viviendas a una web. Revisamos el tuyo antes de empezar y te decimos qué se puede automatizar.',
        },
      },
      {
        q: { es: '¿Trabajáis con inmobiliarias fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con agencias de toda España, por videollamada, email y WhatsApp.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la web?' },
        a: {
          es: 'Sí. Puedes empezar con la web y el buscador, y añadir el agente cuando veas cuántos mensajes se quedan sin contestar.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu agencia y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
  {
    slug: 'despachos',
    label: 'Despachos',
    demo: 'despachos',
    area: 'España',
    seo: {
      title: 'Página web y agente de IA para asesorías y despachos | arianet',
      description:
        'Webs para asesorías, gestorías y despachos de abogados con primera consulta online, recogida de documentos y un agente de IA que atiende lo de siempre. Toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para despachos' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para asesorías, gestorías y despachos de abogados de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una web que da confianza antes de la primera llamada' },
        body: {
          es: 'Nadie elige asesor o abogado a la ligera. Tu web tiene que dejar claro qué haces, para quién y cómo trabajas: áreas explicadas sin jerga, el equipo con nombre y cara, y una forma sencilla de pedir una primera consulta. Una web seria y cuidada dice mucho de cómo vas a llevar los asuntos de tu cliente.',
        },
      },
      {
        num: '02',
        title: { es: 'Primera consulta sin llamadas perdidas' },
        body: {
          es: 'Un formulario guiado pregunta lo justo: si es particular, autónomo o empresa, de qué tema se trata y cuándo le viene bien. El cliente elige hueco en tu agenda y recibe la confirmación con la lista de lo que tiene que traer. Tú llegas a la reunión sabiendo de qué va.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que contesta lo de siempre' },
        body: {
          es: 'Horarios, plazos generales, qué documentos hacen falta para la renta, cómo enviar una factura. Un agente de IA responde a esas preguntas repetidas por WhatsApp o por la web, con tus datos y tus normas. No da asesoramiento sobre casos concretos: cuando una consulta lo necesita, la pasa a la persona adecuada del despacho y lo deja anotado.',
        },
      },
      {
        num: '04',
        title: { es: 'Documentación y plazos sin perseguir a nadie' },
        body: {
          es: 'Buena parte del trabajo de un despacho es esperar papeles. El agente sabe qué documentos faltan en cada expediente, se los pide al cliente por WhatsApp o email, le recuerda los plazos y le permite enviarlos de forma segura. Tú solo revisas cuando todo está completo.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren cuando buscan asesor o abogado' },
        body: {
          es: 'Quien busca asesoría o abogado suele buscar por tema y por ciudad: "asesoría para autónomos en Valencia", "abogado laboralista cerca". Preparamos tu web para el posicionamiento local, con una página para cada área que trabajas y textos que responden a esas búsquedas, coherentes con tu ficha de Google.',
        },
      },
      {
        num: '06',
        title: { es: 'Confidencialidad desde el diseño' },
        body: {
          es: 'La información de tus clientes está protegida por el secreto profesional y por la normativa de protección de datos. Configuramos la web y el agente para respetarlo: servidores en Europa, acceso solo para quien lo necesita y ninguna conversación usada para otros fines. Tú decides qué puede contestar el agente y qué no.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Responder dudas frecuentes',
      'Pedir documentación',
      'Avisar de plazos',
      'Agendar consultas',
      'Derivar al profesional',
      'Recibir facturas',
    ],
    faqs: [
      {
        q: { es: '¿El agente da asesoramiento legal o fiscal?' },
        a: {
          es: 'No. Responde a dudas generales y organizativas. Cualquier consulta sobre un caso concreto la pasa a un profesional del despacho.',
        },
      },
      {
        q: { es: '¿Es seguro enviar documentos por la web?' },
        a: {
          es: 'Sí. Los documentos se envían por una conexión cifrada y se guardan en servidores europeos, con acceso solo para tu equipo.',
        },
      },
      {
        q: { es: '¿Funciona para asesorías y para abogados?' },
        a: {
          es: 'Sí. La estructura es la misma: explicar bien tus áreas, facilitar la primera consulta y quitarte trabajo repetitivo. Lo adaptamos a cómo trabaja tu despacho.',
        },
      },
      {
        q: { es: '¿Trabajáis con despachos fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con despachos de toda España, por videollamada, email y WhatsApp.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la web?' },
        a: {
          es: 'Sí. Muchos despachos empiezan con la web y la primera consulta online, y añaden el agente cuando ven cuánto tiempo se les va en lo repetitivo.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu despacho y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
  {
    slug: 'tiendas',
    label: 'Tiendas',
    demo: 'tiendas',
    area: 'España',
    seo: {
      title: 'Tienda online y agente de IA para comercios | arianet',
      description:
        'Tiendas online para comercios con compra sencilla en el móvil, avisos de pedido y un agente de IA que responde dónde está cada pedido. Para toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para tiendas' },
    },
    intro: {
      es: 'Diseñamos tiendas online y agentes de IA para comercios de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una tienda online con tu estilo' },
        body: {
          es: 'Tu tienda física tiene una personalidad, y la online tiene que tenerla también. Diseñamos tu tienda con fotos grandes, fichas de producto claras (tallas, materiales, cuidados, plazos de envío) y una navegación pensada para el móvil, que es donde se hace la mayoría de las compras. Nada de plantillas que se parecen a otras mil tiendas.',
        },
      },
      {
        num: '02',
        title: { es: 'Comprar en pocos toques' },
        body: {
          es: 'Cada paso de más en el proceso de compra es una oportunidad de que el cliente lo deje para luego. Preparamos una compra corta y clara: elegir talla o variante, pagar con tarjeta, Bizum u otros métodos habituales, y elegir entre envío a casa o recogida en tienda. Sin registros obligatorios ni formularios eternos.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que responde "¿dónde está mi pedido?"' },
        body: {
          es: 'Buena parte de los mensajes de una tienda online son siempre los mismos: dónde está mi pedido, cómo cambio una talla, cómo hago una devolución. Un agente de IA responde a esas preguntas por WhatsApp, por la web o por Instagram, con los datos reales de cada pedido y siguiendo tu política de cambios y devoluciones. Los casos especiales los pasa a tu equipo.',
        },
      },
      {
        num: '04',
        title: { es: 'Avisos de pedido sin escribir uno a uno' },
        body: {
          es: 'El cliente quiere saber qué pasa con su compra sin tener que preguntarlo. El sistema avisa automáticamente cuando el pedido se confirma, cuando sale y cuando está a punto de llegar, con el enlace de seguimiento. Si el cliente necesita cambiar la dirección o la entrega, puede pedirlo desde el mismo mensaje.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren en Google y en el mapa' },
        body: {
          es: 'Si tienes tienda física, mucha gente te busca cerca antes de ir. Si vendes online, te buscan por producto. Preparamos tu web para las dos cosas: datos de la tienda coherentes con tu ficha de Google, una página rápida en el móvil y fichas de producto escritas para lo que la gente busca de verdad.',
        },
      },
      {
        num: '06',
        title: { es: 'Todos los mensajes en un solo sitio' },
        body: {
          es: 'Los clientes escriben por la web, por WhatsApp, por Instagram y por email. Reunimos esas conversaciones en un mismo sitio, con el pedido de cada cliente al lado, para que nadie se quede sin respuesta y tu equipo vea de un vistazo qué ha contestado el agente y qué le toca revisar.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Estado del pedido',
      'Cambios de talla',
      'Devoluciones',
      'Avisos de envío',
      'Stock y tallas',
      'Recogida en tienda',
    ],
    faqs: [
      {
        q: { es: '¿Puedo vender online si ya tengo tienda física?' },
        a: {
          es: 'Sí. Es lo más habitual: la tienda online amplía la física. Puedes ofrecer recogida en tienda y mantener el stock de las dos coordinado.',
        },
      },
      {
        q: { es: '¿Qué métodos de pago puedo ofrecer?' },
        a: {
          es: 'Los habituales en España: tarjeta, Bizum y otros que pida tu cliente. Te ayudamos a elegir la pasarela de pago y la dejamos configurada.',
        },
      },
      {
        q: { es: '¿El agente puede aceptar devoluciones por su cuenta?' },
        a: {
          es: 'Solo las que cumplen la política que tú definas. Cualquier caso fuera de esas normas pasa a tu equipo para que decida una persona.',
        },
      },
      {
        q: { es: '¿Trabajáis con tiendas fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con comercios de toda España, por videollamada, email y WhatsApp.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la tienda online?' },
        a: {
          es: 'Sí. Muchos comercios empiezan con la tienda y añaden el agente cuando ven cuántos mensajes repetidos reciben.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo funciona tu tienda y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
  {
    slug: 'industria',
    label: 'Industria',
    demo: 'industria',
    area: 'España',
    seo: {
      title: 'Página web y agentes de IA para empresas industriales | arianet',
      description:
        'Webs para talleres y empresas industriales con peticiones de presupuesto completas, partes de trabajo desde el móvil y agentes de IA para el día a día. Toda España.',
    },
    h1: {
      line1: { es: 'Webs y agentes de IA' },
      line2: { es: 'para la industria' },
    },
    intro: {
      es: 'Diseñamos webs y agentes de IA para talleres y empresas industriales de toda España.',
    },
    blocks: [
      {
        num: '01',
        title: { es: 'Una web que explica lo que fabricas' },
        body: {
          es: 'Un comprador técnico quiere saber rápido si puedes hacer su pieza: procesos, materiales, maquinaria, tamaños, certificaciones y sectores con los que trabajas. Diseñamos tu web para que esa información esté clara y ordenada, con fotos reales del taller y fichas técnicas descargables. Seria, rápida y fácil de enviar a un cliente.',
        },
      },
      {
        num: '02',
        title: { es: 'Peticiones de presupuesto completas a la primera' },
        body: {
          es: 'Un presupuesto sin datos obliga a llamar y preguntar. Un formulario guiado pide lo necesario desde el principio: proceso, material, cantidad, plazo y el plano adjunto. Tu equipo recibe la petición ordenada y puede preparar el presupuesto sin idas y venidas.',
        },
      },
      {
        num: '03',
        title: { es: 'Un agente de IA que atiende a clientes y proveedores' },
        body: {
          es: 'Muchas llamadas al taller son para preguntar cómo va un pedido, cuándo sale o dónde está un certificado. Un agente de IA puede responder a eso por WhatsApp o por email con los datos de tu sistema. Los precios, las condiciones y cualquier cambio en un pedido pasan siempre a una persona de tu equipo.',
        },
      },
      {
        num: '04',
        title: { es: 'Partes de trabajo desde el móvil' },
        body: {
          es: 'Rellenar partes a mano al final del día quita tiempo y se olvidan cosas. El operario dicta o escribe lo que ha hecho desde el móvil, y el agente lo ordena en un parte con horas, materiales e incidencias. El encargado lo revisa y lo valida antes de que pase a facturación.',
        },
      },
      {
        num: '05',
        title: { es: 'Que te encuentren quienes buscan proveedor' },
        body: {
          es: 'Quien busca proveedor industrial suele buscar por proceso, material y zona: "mecanizado CNC", "calderería a medida", "corte láser de acero". Preparamos tu web con una página para cada servicio y textos técnicos que responden a esas búsquedas, coherentes con tu ficha de Google.',
        },
      },
      {
        num: '06',
        title: { es: 'Informes internos sin hojas de cálculo' },
        body: {
          es: 'Cada semana alguien junta datos de pedidos, plazos y horas en una hoja de cálculo. Un agente puede preparar ese resumen por ti a partir de tus datos: pedidos en curso, entregas de la semana, trabajos con riesgo de retraso. Lo revisa el responsable antes de enviarlo al equipo.',
        },
      },
    ],
    nearbyLabel: { es: 'Lo que puede hacer tu agente' },
    nearby: [
      'Estado de pedidos',
      'Peticiones de presupuesto',
      'Partes de trabajo',
      'Certificados y fichas técnicas',
      'Resumen semanal',
      'Avisos de plazos',
    ],
    faqs: [
      {
        q: { es: '¿El agente da precios o cambia pedidos?' },
        a: {
          es: 'No. Informa del estado de los pedidos y de la documentación. Los precios, las condiciones y cualquier cambio los decide siempre tu equipo.',
        },
      },
      {
        q: { es: '¿Se conecta con mi ERP o mi programa de gestión?' },
        a: {
          es: 'Depende del programa. Muchos permiten leer pedidos y plazos; si el tuyo no, buscamos una forma sencilla de compartir esos datos. Lo revisamos contigo antes de empezar.',
        },
      },
      {
        q: { es: '¿Mis planos y datos están seguros?' },
        a: {
          es: 'Sí. Los archivos se envían por conexión cifrada y se guardan en servidores europeos, con acceso solo para tu equipo.',
        },
      },
      {
        q: { es: '¿Trabajáis con empresas fuera del País Vasco?' },
        a: {
          es: 'Sí. Trabajamos en remoto con talleres y empresas industriales de toda España, por videollamada, email y WhatsApp.',
        },
      },
      {
        q: { es: '¿Puedo empezar solo con la web?' },
        a: {
          es: 'Sí. Muchas empresas empiezan con la web y el formulario de presupuesto, y añaden agentes cuando ven dónde se les va el tiempo.',
        },
      },
      {
        q: { es: '¿Cuánto cuesta?' },
        a: {
          es: 'Depende de lo que necesites. Nos cuentas cómo trabaja tu empresa y te preparamos un presupuesto cerrado y por escrito, sin compromiso.',
        },
      },
    ],
  },
];

/** Textos de interfaz compartidos por las landings locales y de sector. */
export const LOCAL_PAGE = {
  sectors: { es: 'Sectores', en: 'Sectors', eu: 'Sektoreak' },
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
      { href: '#tarifas', label: { es: 'Tarifas', en: 'Pricing', eu: 'Tarifak' } },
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
