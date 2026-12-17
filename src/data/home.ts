/**
 * Copy de la portada nueva (rediseño 2026-12) en los tres idiomas.
 *
 * Lo estático lo pinta Home.astro; lo dinámico (plantillas del boceto, chat
 * del agente, tareas, sectores) viaja al navegador como un bloque JSON que lee
 * scripts/home.ts. Nada de precios ni de "sin permanencia" aquí.
 *
 * Los bocetos son plantillas: el visitante describe su negocio y se elige la
 * plantilla por palabras clave (en castellano, inglés y euskera). Si no encaja
 * ninguna, o el texto no tiene sentido, se muestra uno de los bocetos
 * genéricos, sin avisos.
 */
import type { Bi, Lang } from './i18n.ts';
import { sectorPath, t } from './i18n.ts';
import { sectorPages } from './copy.ts';

export const HOME = {
  seo: {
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
  },
  hero: {
    h1a: { es: 'Webs que venden.', en: 'Websites that sell.', eu: 'Saltzen duten webak.' },
    h1b: { es: 'IA que trabaja.', en: 'AI that works.', eu: 'Lan egiten duen IA.' },
    sub: {
      es: 'El estudio que diseña tu presencia digital y crea los agentes que hacen el trabajo repetitivo por ti.',
      en: 'The studio that designs your online presence and builds the agents that do the repetitive work for you.',
      eu: 'Zure presentzia digitala diseinatzen duen eta lan errepikakorra zure ordez egiten duten agenteak sortzen dituen estudioa.',
    },
    cta: { es: 'Pruébalo ahora', en: 'Try it now', eu: 'Probatu orain' },
    mouse: { es: 'Mueve el ratón', en: 'Move your mouse', eu: 'Mugitu sagua' },
    scroll: { es: 'Baja para empezar', en: 'Scroll to begin', eu: 'Jaitsi hasteko' },
  },
  crea: {
    kicker: { es: '01 · Webs', en: '01 · Websites', eu: '01 · Webak' },
    h2: {
      es: 'Una web distinta para cada negocio.',
      en: 'A different website for every business.',
      eu: 'Negozio bakoitzari, bere weba.',
    },
    sub: {
      es: 'Cuéntanos qué negocio tienes y te enseñamos una idea de por dónde podría ir. Después nos sentamos contigo y diseñamos tu web de verdad, pieza a pieza.',
      en: "Tell us about your business and we'll show you a first idea of where it could go. Then we sit down with you and design your real website, piece by piece.",
      eu: 'Kontaiguzu zer negozio duzun eta nondik joan litekeen ideia bat erakutsiko dizugu. Gero zurekin eseri eta zure benetako webgunea diseinatuko dugu, piezaz pieza.',
    },
    placeholder: {
      es: 'Ej.: una web para mi peluquería Lola en Bilbao',
      en: 'E.g. a website for my hair salon Lola in Bilbao',
      eu: 'Adib.: web bat Bilboko Lola ile-apaindegirako',
    },
    inputLabel: { es: 'Describe tu negocio', en: 'Describe your business', eu: 'Deskribatu zure negozioa' },
    submit: { es: 'Crear boceto', en: 'Create sketch', eu: 'Zirriborroa sortu' },
    try: { es: 'O prueba con un ejemplo:', en: 'Or try an example:', eu: 'Edo probatu adibide batekin:' },
    lead: {
      es: '¿Te gusta? Te preparamos la de verdad →',
      en: "Like it? We'll build the real one →",
      eu: 'Gustatzen zaizu? Benetakoa prestatuko dizugu →',
    },
    note: {
      es: 'Boceto orientativo creado al momento. La web final se diseña a medida contigo.',
      en: 'An indicative sketch created on the spot. The final website is custom-designed with you.',
      eu: 'Une berean sortutako zirriborro orientagarria. Azken weba zurekin batera diseinatzen da, neurrira.',
    },
  },
  agente: {
    kicker: { es: '02 · Agentes de IA', en: '02 · AI agents', eu: '02 · IA agenteak' },
    h2: {
      es: 'Atiende a tus clientes mientras duermes.',
      en: 'Look after your customers while you sleep.',
      eu: 'Artatu zure bezeroak lo zauden bitartean.',
    },
    sub: {
      es: 'Por WhatsApp o en tu web: responde dudas, reserva citas y hace seguimiento. Con tu tono y tus reglas.',
      en: 'On WhatsApp or on your website: it answers questions, books appointments and follows up. In your tone, by your rules.',
      eu: 'WhatsAppen edo zure webean: zalantzak argitzen ditu, hitzorduak hartzen ditu eta jarraipena egiten du. Zure tonuarekin eta zure arauekin.',
    },
    name: { es: 'Asistente de tu empresa', en: 'Your business assistant', eu: 'Zure enpresako laguntzailea' },
    online: { es: 'en línea · 03:12', en: 'online · 03:12', eu: 'linean · 03:12' },
    channels: {
      es: 'Disponible en WhatsApp, web e Instagram',
      en: 'Available on WhatsApp, web and Instagram',
      eu: 'WhatsAppen, webean eta Instagramen eskuragarri',
    },
  },
  siempre: {
    kicker: { es: 'Automatización', en: 'Automation', eu: 'Automatizazioa' },
    h2: {
      es: 'El trabajo repetitivo, hecho solo.',
      en: 'Repetitive work, done on its own.',
      eu: 'Lan errepikakorra, berez eginda.',
    },
    sub: {
      es: 'Emails, presupuestos, agenda, facturas e informes. El trabajo que se repite cada día, hecho antes de que llegues.',
      en: 'Emails, quotes, scheduling, invoices and reports. The work that repeats every day, done before you arrive.',
      eu: 'Emailak, aurrekontuak, agenda, fakturak eta txostenak. Egunero errepikatzen den lana, zu iritsi aurretik eginda.',
    },
    note: { es: 'Simulación ilustrativa.', en: 'Illustrative simulation.', eu: 'Simulazio ilustratiboa.' },
  },
  sectores: {
    kicker: { es: '03 · Para tu sector', en: '03 · For your sector', eu: '03 · Zure sektorerako' },
    h2: { es: 'Hecho para tu negocio.', en: 'Built for your business.', eu: 'Zure negoziorako egina.' },
  },
  faq: {
    h2: { es: 'Preguntas frecuentes', en: 'Frequently asked questions', eu: 'Ohiko galderak' },
  },
  hola: {
    h2: {
      es: 'Cuéntanos qué te quita tiempo.',
      en: 'Tell us what eats up your time.',
      eu: 'Kontaiguzu zerk kentzen dizun denbora.',
    },
    sub: {
      es: 'Diagnóstico gratuito de tu web y de lo que podría automatizar tu empresa. Respondemos en menos de 24 horas.',
      en: 'A free review of your website and of what your business could automate. We reply within 24 hours.',
      eu: 'Zure webaren eta zure enpresak automatiza lezakeenaren doako diagnostikoa. 24 ordu baino lehen erantzuten dugu.',
    },
    name: { es: 'Nombre', en: 'Name', eu: 'Izena' },
    email: { es: 'Email', en: 'Email', eu: 'Emaila' },
    business: { es: 'Empresa o negocio', en: 'Company or business', eu: 'Enpresa edo negozioa' },
    about: {
      es: '¿A qué se dedica tu empresa y qué te gustaría mejorar?',
      en: 'What does your business do, and what would you like to improve?',
      eu: 'Zertan aritzen da zure enpresa eta zer hobetu nahiko zenuke?',
    },
    submit: { es: 'Quiero mi diagnóstico gratis', en: 'I want my free review', eu: 'Nire doako diagnostikoa nahi dut' },
    sending: { es: 'Enviando…', en: 'Sending…', eu: 'Bidaltzen…' },
    ok: {
      es: '¡Recibido! Te escribimos en menos de 24 horas.',
      en: "Got it! We'll write to you within 24 hours.",
      eu: 'Jasota! 24 ordu baino lehen idatziko dizugu.',
    },
    error: {
      es: 'No se ha podido enviar. Escríbenos a',
      en: "We couldn't send it. Write to us at",
      eu: 'Ezin izan da bidali. Idatzi iezaguzu helbide honetara:',
    },
    privacy: {
      es: 'Al enviar aceptas nuestra',
      en: 'By sending you accept our',
      eu: 'Bidaltzean, onartzen duzu gure',
    },
    privacyLink: { es: 'política de privacidad', en: 'privacy policy', eu: 'pribatutasun politika' },
  },
};

/** Preguntas de la portada: cortas, sin precios, y alimentan el FAQPage. */
export const homeFaqs: { q: Bi; a: Bi }[] = [
  {
    q: {
      es: '¿Qué es un agente de IA y qué puede hacer por mi empresa?',
      en: 'What is an AI agent and what can it do for my business?',
      eu: 'Zer da IA agente bat eta zer egin dezake nire enpresarentzat?',
    },
    a: {
      es: 'Es un asistente que trabaja con tus datos y tus reglas: contesta a clientes por WhatsApp o en tu web, reserva citas, prepara presupuestos, ordena emails o genera informes. Lo diseñamos para tu negocio y tú decides qué hace solo y qué te deja para revisar.',
      en: 'It is an assistant that works with your data and your rules: it answers customers on WhatsApp or on your website, books appointments, drafts quotes, sorts emails or builds reports. We design it for your business, and you decide what it does on its own and what it leaves for you to review.',
      eu: 'Zure datuekin eta zure arauekin lan egiten duen laguntzailea da: bezeroei erantzuten die WhatsAppen edo zure webean, hitzorduak hartzen ditu, aurrekontuak prestatzen ditu, emailak antolatzen ditu edo txostenak sortzen ditu. Zure negoziorako diseinatzen dugu, eta zuk erabakitzen duzu zer egiten duen bere kabuz eta zer uzten dizun berrikusteko.',
    },
  },
  {
    q: {
      es: '¿La web me la hace una IA?',
      en: 'Is my website made by an AI?',
      eu: 'IA batek egiten al dit weba?',
    },
    a: {
      es: 'No. El boceto de esta página es solo una muestra para que te hagas una idea. Tu web la diseñamos y la programamos nosotros, a medida y contigo, desde la estructura hasta el último detalle.',
      en: 'No. The sketch on this page is just a preview to give you an idea. We design and build your website ourselves, made to measure and with you, from the structure down to the last detail.',
      eu: 'Ez. Orri honetako zirriborroa ideia bat egiteko lagin bat besterik ez da. Zure weba guk diseinatzen eta programatzen dugu, neurrira eta zurekin batera, egituratik azken xehetasuneraino.',
    },
  },
  {
    q: {
      es: '¿Trabajáis con empresas de toda España?',
      en: 'Do you work with businesses across Spain?',
      eu: 'Espainia osoko enpresekin lan egiten duzue?',
    },
    a: {
      es: 'Sí. Trabajamos en remoto con negocios de cualquier punto de España: todo se lleva por videollamada, email y WhatsApp, sin que tengas que desplazarte.',
      en: 'Yes. We work remotely with businesses anywhere in Spain: everything runs over video call, email and WhatsApp, with no need for you to travel.',
      eu: 'Bai. Urrunetik egiten dugu lan Espainiako edozein tokitako negozioekin: dena bideo-deiz, emailez eta WhatsAppez eramaten da, inora joan beharrik gabe.',
    },
  },
  {
    q: {
      es: '¿Cuánto se tarda en tener la web o el agente funcionando?',
      en: 'How long until the website or the agent is up and running?',
      eu: 'Zenbat denbora behar da weba edo agentea martxan izateko?',
    },
    a: {
      es: 'Depende del proyecto, pero una web suele estar lista en pocas semanas y un primer agente, también. Antes de empezar te damos un plan con plazos claros.',
      en: 'It depends on the project, but a website is usually ready within a few weeks, and so is a first agent. Before we start, we give you a plan with clear timelines.',
      eu: 'Proiektuaren araberakoa da, baina weba aste gutxitan egoten da prest normalean, eta lehen agentea ere bai. Hasi aurretik, epe argiak dituen plan bat ematen dizugu.',
    },
  },
  {
    q: {
      es: '¿Y si ya tengo web?',
      en: 'What if I already have a website?',
      eu: 'Eta dagoeneko weba badut?',
    },
    a: {
      es: 'Perfecto. Partimos de lo que ya tienes: la rediseñamos, la mejoramos o le añadimos un agente sin empezar de cero, salvo que tú quieras.',
      en: 'Great. We build on what you already have: we redesign it, improve it or add an agent to it, without starting from scratch unless you want to.',
      eu: 'Ezin hobeto. Dagoeneko duzunetik abiatzen gara: berdiseinatu, hobetu edo agente bat gehitzen diogu, hutsetik hasi gabe, zuk hala nahi ezean.',
    },
  },
];

/* ---------------------------------------------------------------------------
   Datos dinámicos (los lee scripts/home.ts)
   ------------------------------------------------------------------------- */

type L3 = Record<Lang, string>;
type L3s = Record<Lang, string[]>;

/** Estilos visuales de los bocetos (colores e imágenes de /public/demo). */
const STYLES = {
  rest: { l: 'rest', bg: '#1a120d', fg: '#f6e7d3', hc: '#fff', img: 'linear-gradient(180deg,rgba(10,6,3,.55),rgba(10,6,3,.35) 60%,rgba(26,18,13,1)),url(/demo/rest-hero.jpg) center/cover', card: 'rgba(255,255,255,.07)', imgs: ['rest-1', 'rest-2', 'rest-3'], style: { es: 'Cálido y elegante', en: 'Warm and elegant', eu: 'Epela eta dotorea' } },
  clin: { l: 'clin', bg: '#eef6f2', fg: '#0f3b2e', hc: '#0f3b2e', img: 'url(/demo/clin-hero.jpg) center/cover', card: 'rgba(15,59,46,.08)', dot: '#1f8a68', style: { es: 'Limpio y de confianza', en: 'Clean and trustworthy', eu: 'Garbia eta fidagarria' } },
  salon: { l: 'clin', bg: '#fbf1ef', fg: '#5a2230', hc: '#5a2230', img: 'url(/demo/salon-hero.jpg) center/cover', card: 'rgba(90,34,48,.07)', dot: '#c26a7a', style: { es: 'Elegante y cercano', en: 'Elegant and friendly', eu: 'Dotorea eta hurbila' } },
  gym: { l: 'rest', gym: true, bg: '#0c0c0e', fg: '#f2f2f2', hc: '#fff', img: 'linear-gradient(180deg,rgba(0,0,0,.6),rgba(0,0,0,.35) 60%,#0c0c0e),url(/demo/gym-hero.jpg) center/cover', card: 'rgba(255,255,255,.06)', plate: 'radial-gradient(circle at 35% 30%,#ffe066,#ff7a00 60%,#8a2a00)', style: { es: 'Enérgico y potente', en: 'Bold and energetic', eu: 'Kementsua eta indartsua' } },
  shop: { l: 'shop', bg: '#f3f1ee', fg: '#111', hc: '#fff', img: 'linear-gradient(90deg,rgba(0,0,0,.6),rgba(0,0,0,.05)),url(/demo/shop-hero.jpg) center/cover', card: 'rgba(0,0,0,.06)', tiles: ['linear-gradient(160deg,#c9d3ff,#2C49E0)', 'linear-gradient(160deg,#f2e3d0,#b9905f)', 'linear-gradient(160deg,#ffd9d0,#d0644a)', 'linear-gradient(160deg,#d9f2e3,#2f8a5a)'], style: { es: 'Moderno y visual', en: 'Modern and visual', eu: 'Modernoa eta bisuala' } },
  home: { l: 'home', bg: '#0f1720', fg: '#e8eef5', hc: '#fff', img: 'linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.05)),url(/demo/home-hero.jpg) center/cover', card: 'rgba(255,255,255,.07)', imgs: ['home-1', 'home-2', 'home-3'], style: { es: 'Luminoso y aspiracional', en: 'Bright and aspirational', eu: 'Argitsua eta erakargarria' } },
  gen: { l: 'clin', bg: '#f2f4f8', fg: '#14213d', hc: '#14213d', img: 'url(/demo/gen-hero.jpg) center/cover', card: 'rgba(20,33,61,.07)', dot: '#2C49E0', style: { es: 'Profesional y limpio', en: 'Professional and clean', eu: 'Profesionala eta garbia' } },
  gen2: { l: 'rest', bg: '#0b1024', fg: '#e9edff', hc: '#fff', img: 'linear-gradient(180deg,rgba(8,12,36,.7),rgba(8,12,36,.4) 60%,#0b1024),url(/demo/gen-hero.jpg) center/cover', card: 'rgba(255,255,255,.06)', plate: 'radial-gradient(circle at 35% 30%,#c9d3ff,#2C49E0 60%,#0f1a5c)', style: { es: 'Moderno y con carácter', en: 'Modern with character', eu: 'Modernoa eta izaeraduna' } },
  gen3: { l: 'shop', bg: '#f6f1ea', fg: '#2b2118', hc: '#fff', img: 'linear-gradient(90deg,rgba(30,20,10,.65),rgba(30,20,10,.05)),url(/demo/gen-hero.jpg) center/cover', card: 'rgba(0,0,0,.06)', tiles: ['linear-gradient(160deg,#f2e3d0,#b9905f)', 'linear-gradient(160deg,#d9e6f2,#4a6f8a)', 'linear-gradient(160deg,#e3f2d9,#5a8a3f)', 'linear-gradient(160deg,#ffd9d0,#d0644a)'], style: { es: 'Cálido y cercano', en: 'Warm and approachable', eu: 'Epela eta hurbila' } },
} as const;

/**
 * Plantillas por tipo de negocio. `re` es una expresión regular (texto) que se
 * prueba contra lo que escribe el visitante, en minúsculas y sin tildes.
 * `h` es el titular sin ciudad y `hc` con ciudad ({c}).
 * `photos`: si las tarjetas usan las fotos del estilo.
 */
type Tpl = {
  re: string;
  s: keyof typeof STYLES;
  label: L3;
  h: L3;
  hc?: L3;
  cards: L3s;
  btn: L3;
  chat: L3;
  nav: L3;
  brand: string;
  photos?: boolean;
};

const TPLS: Tpl[] = [
  {
    re: 'pintxo|tapas|taberna|cervecer|\\bbar\\b|\\bpub\\b|taberna',
    s: 'rest',
    label: { es: 'Bar', en: 'Bar', eu: 'Taberna' },
    h: { es: 'El bar de siempre.', en: 'Your favourite local bar.', eu: 'Betiko taberna.' },
    hc: { es: 'El bar de siempre en {c}.', en: 'Your favourite bar in {c}.', eu: '{c}ko betiko taberna.' },
    cards: { es: ['Tapas', 'Raciones', 'Vinos'], en: ['Tapas', 'Sharing plates', 'Wines'], eu: ['Pintxoak', 'Errazioak', 'Ardoak'] },
    btn: { es: 'Reservar', en: 'Book', eu: 'Erreserbatu' },
    chat: { es: '¿Mesa para esta noche? Te queda una a las 21:30.', en: 'A table for tonight? There is one left at 9:30 pm.', eu: 'Mahaia gaur gauerako? Bat geratzen da 21:30ean.' },
    nav: { es: 'Carta · Reservas · Contacto', en: 'Menu · Bookings · Contact', eu: 'Karta · Erreserbak · Kontaktua' },
    brand: 'La Barra',
  },
  {
    re: 'pizz',
    s: 'rest',
    label: { es: 'Pizzería', en: 'Pizzeria', eu: 'Pizzeria' },
    h: { es: 'Masa madre y horno de leña.', en: 'Sourdough and a wood-fired oven.', eu: 'Ama-orea eta egur-labea.' },
    hc: { es: 'Masa madre, horno de leña y el sabor de {c}.', en: 'Sourdough, a wood-fired oven and the taste of {c}.', eu: 'Ama-orea, egur-labea eta {c}ko zaporea.' },
    cards: { es: ['Pizzas', 'Entrantes', 'Postres'], en: ['Pizzas', 'Starters', 'Desserts'], eu: ['Pizzak', 'Sarrerak', 'Postreak'] },
    btn: { es: 'Pedir ahora', en: 'Order now', eu: 'Eskatu orain' },
    chat: { es: 'Tu pedido sale en 20 minutos.', en: 'Your order leaves in 20 minutes.', eu: 'Zure eskaera 20 minututan aterako da.' },
    nav: { es: 'Carta · Pedidos · Contacto', en: 'Menu · Orders · Contact', eu: 'Karta · Eskaerak · Kontaktua' },
    brand: 'Forno',
  },
  {
    re: 'restaurant|asador|sidrer|cocina|bistr|txoko|cafeter|comida|catering|jatetxe|janari|cafe\\b|kafetegi',
    s: 'rest',
    photos: true,
    label: { es: 'Restaurante', en: 'Restaurant', eu: 'Jatetxea' },
    h: { es: 'Producto de temporada, cocinado con alma.', en: 'Seasonal produce, cooked with soul.', eu: 'Sasoiko produktua, arimaz sukaldatua.' },
    hc: { es: 'Producto de temporada en {c}, cocinado con alma.', en: 'Seasonal produce in {c}, cooked with soul.', eu: 'Sasoiko produktua {c}n, arimaz sukaldatua.' },
    cards: { es: ['Platos del día', 'Ensaladas', 'Postres'], en: ['Daily specials', 'Salads', 'Desserts'], eu: ['Eguneko platerak', 'Entsaladak', 'Postreak'] },
    btn: { es: 'Reservar mesa', en: 'Book a table', eu: 'Mahaia erreserbatu' },
    chat: { es: 'Tienes mesa para 4 este sábado a las 21:00. ¿Te la reservo?', en: 'There is a table for 4 this Saturday at 9 pm. Shall I book it?', eu: 'Larunbat honetan 21:00etan 4 lagunentzako mahaia duzu. Erreserbatuko dizut?' },
    nav: { es: 'Carta · Reservas · Contacto', en: 'Menu · Bookings · Contact', eu: 'Karta · Erreserbak · Kontaktua' },
    brand: 'Mesa Norte',
  },
  {
    re: 'dental|dentist|hortz',
    s: 'clin',
    label: { es: 'Clínica dental', en: 'Dental clinic', eu: 'Hortz-klinika' },
    h: { es: 'Tu sonrisa, sin esperas.', en: 'Your smile, no waiting.', eu: 'Zure irribarrea, itxaron gabe.' },
    hc: { es: 'Tu sonrisa en {c}, sin esperas.', en: 'Your smile in {c}, no waiting.', eu: 'Zure irribarrea {c}n, itxaron gabe.' },
    cards: { es: ['Implantes', 'Ortodoncia', 'Limpieza'], en: ['Implants', 'Orthodontics', 'Cleaning'], eu: ['Inplanteak', 'Ortodontzia', 'Garbiketa'] },
    btn: { es: 'Pedir cita', en: 'Book an appointment', eu: 'Hitzordua eskatu' },
    chat: { es: 'Tienes hueco el jueves a las 10:00. ¿Lo reservo?', en: 'There is a slot on Thursday at 10:00. Shall I book it?', eu: 'Ostegunean 10:00etan baduzu tartea. Erreserbatuko dut?' },
    nav: { es: 'Tratamientos · Equipo · Cita', en: 'Treatments · Team · Book', eu: 'Tratamenduak · Taldea · Hitzordua' },
    brand: 'Sonrisa',
  },
  {
    re: 'fisio|physio',
    s: 'clin',
    label: { es: 'Fisioterapia', en: 'Physiotherapy', eu: 'Fisioterapia' },
    h: { es: 'Vuelve a moverte sin dolor.', en: 'Move again without pain.', eu: 'Mugitu berriro minik gabe.' },
    cards: { es: ['Lesiones', 'Deportiva', 'Suelo pélvico'], en: ['Injuries', 'Sports', 'Pelvic floor'], eu: ['Lesioak', 'Kirola', 'Pelbis-zorua'] },
    btn: { es: 'Pedir cita', en: 'Book a session', eu: 'Hitzordua eskatu' },
    chat: { es: 'Te he reservado la sesión del lunes a las 18:00.', en: 'I have booked your session on Monday at 6 pm.', eu: 'Astelehen 18:00etako saioa erreserbatu dizut.' },
    nav: { es: 'Tratamientos · Equipo · Cita', en: 'Treatments · Team · Book', eu: 'Tratamenduak · Taldea · Hitzordua' },
    brand: 'Fisio Activa',
  },
  {
    re: 'veterinar|\\bvet\\b|albaitari',
    s: 'clin',
    label: { es: 'Clínica veterinaria', en: 'Veterinary clinic', eu: 'Albaitaritza-klinika' },
    h: { es: 'Cuidamos de quien más quieres.', en: 'We care for the ones you love most.', eu: 'Gehien maite duzuna zaintzen dugu.' },
    cards: { es: ['Consultas', 'Vacunas', 'Urgencias'], en: ['Check-ups', 'Vaccines', 'Emergencies'], eu: ['Kontsultak', 'Txertoak', 'Larrialdiak'] },
    btn: { es: 'Pedir cita', en: 'Book a visit', eu: 'Hitzordua eskatu' },
    chat: { es: 'La vacuna de Kira queda para el martes a las 11:00.', en: "Kira's vaccine is booked for Tuesday at 11:00.", eu: 'Kiraren txertoa asteartean da, 11:00etan.' },
    nav: { es: 'Servicios · Equipo · Urgencias', en: 'Services · Team · Emergencies', eu: 'Zerbitzuak · Taldea · Larrialdiak' },
    brand: 'Patas',
  },
  {
    re: 'psicolog|terapia|therap|psycholog|psikolog',
    s: 'clin',
    label: { es: 'Psicología', en: 'Psychology', eu: 'Psikologia' },
    h: { es: 'Un espacio para sentirte mejor.', en: 'A space to feel better.', eu: 'Hobeto sentitzeko gune bat.' },
    cards: { es: ['Ansiedad', 'Pareja', 'Online'], en: ['Anxiety', 'Couples', 'Online'], eu: ['Antsietatea', 'Bikotea', 'Online'] },
    btn: { es: 'Primera consulta', en: 'First session', eu: 'Lehen kontsulta' },
    chat: { es: 'Te propongo el miércoles a las 19:00, online o presencial.', en: 'How about Wednesday at 7 pm, online or in person?', eu: 'Asteazkena proposatzen dizut, 19:00etan, online edo aurrez aurre.' },
    nav: { es: 'Terapias · Sobre mí · Cita', en: 'Therapies · About me · Book', eu: 'Terapiak · Ni buruz · Hitzordua' },
    brand: 'Espacio',
  },
  {
    re: 'clinica|medic|nutrici|podolog|optica|salud|farmacia|clinic|doctor|health|pharmac|osasun|klinika|farmazia',
    s: 'clin',
    label: { es: 'Clínica', en: 'Clinic', eu: 'Klinika' },
    h: { es: 'Tu salud, en buenas manos.', en: 'Your health, in good hands.', eu: 'Zure osasuna, esku onetan.' },
    hc: { es: 'Tu salud en {c}, en buenas manos.', en: 'Your health in {c}, in good hands.', eu: 'Zure osasuna {c}n, esku onetan.' },
    cards: { es: ['Consultas', 'Tratamientos', 'Equipo'], en: ['Consultations', 'Treatments', 'Team'], eu: ['Kontsultak', 'Tratamenduak', 'Taldea'] },
    btn: { es: 'Pedir cita', en: 'Book an appointment', eu: 'Hitzordua eskatu' },
    chat: { es: 'Tienes cita el viernes a las 9:30.', en: 'Your appointment is on Friday at 9:30.', eu: 'Ostiralean duzu hitzordua, 9:30ean.' },
    nav: { es: 'Servicios · Equipo · Cita', en: 'Services · Team · Book', eu: 'Zerbitzuak · Taldea · Hitzordua' },
    brand: 'Salud+',
  },
  {
    re: 'peluquer|barber|hair|salon|ile-apain|ileapain|bizargin',
    s: 'salon',
    label: { es: 'Peluquería', en: 'Hair salon', eu: 'Ile-apaindegia' },
    h: { es: 'Tu mejor versión empieza aquí.', en: 'Your best look starts here.', eu: 'Zure bertsiorik onena hemen hasten da.' },
    cards: { es: ['Corte', 'Color', 'Peinados'], en: ['Cuts', 'Colour', 'Styling'], eu: ['Mozketa', 'Kolorea', 'Orrazkerak'] },
    btn: { es: 'Reservar cita', en: 'Book now', eu: 'Hitzordua hartu' },
    chat: { es: 'Te he reservado el viernes a las 17:00.', en: 'I have booked you in on Friday at 5 pm.', eu: 'Ostiralean 17:00etan erreserbatu dizut.' },
    nav: { es: 'Servicios · Precios · Cita', en: 'Services · Prices · Book', eu: 'Zerbitzuak · Prezioak · Hitzordua' },
    brand: 'Studio',
  },
  {
    re: 'estetica|unas|belleza|\\bspa\\b|maquill|masaj|beauty|nails|massage|edertasun|azazkal',
    s: 'salon',
    label: { es: 'Centro de estética', en: 'Beauty centre', eu: 'Estetika-zentroa' },
    h: { es: 'Date el cuidado que mereces.', en: 'Give yourself the care you deserve.', eu: 'Eman zeure buruari merezi duzun zaintza.' },
    cards: { es: ['Faciales', 'Manicura', 'Masajes'], en: ['Facials', 'Manicure', 'Massages'], eu: ['Aurpegikoak', 'Manikura', 'Masajeak'] },
    btn: { es: 'Reservar cita', en: 'Book now', eu: 'Hitzordua hartu' },
    chat: { es: 'Tu tratamiento facial queda para el sábado a las 12:00.', en: 'Your facial is booked for Saturday at 12:00.', eu: 'Zure aurpegiko tratamendua larunbatean da, 12:00etan.' },
    nav: { es: 'Tratamientos · Bonos · Cita', en: 'Treatments · Vouchers · Book', eu: 'Tratamenduak · Bonuak · Hitzordua' },
    brand: 'Bella',
  },
  {
    re: 'gimnasio|\\bgym\\b|crossfit|fitness|entrenad|\\bbox\\b|yoga|pilates|gimnasio|kirol',
    s: 'gym',
    label: { es: 'Gimnasio', en: 'Gym', eu: 'Gimnasioa' },
    h: { es: 'Entrena como nunca.', en: 'Train like never before.', eu: 'Entrenatu inoiz ez bezala.' },
    hc: { es: 'Entrena en {c} como nunca.', en: 'Train in {c} like never before.', eu: 'Entrenatu {c}n inoiz ez bezala.' },
    cards: { es: ['Musculación', 'Clases', 'Entrenador'], en: ['Weights', 'Classes', 'Coach'], eu: ['Muskulazioa', 'Eskolak', 'Entrenatzailea'] },
    btn: { es: 'Prueba gratis', en: 'Free trial', eu: 'Doako proba' },
    chat: { es: 'Te he apuntado a la clase de prueba del martes a las 19:00.', en: 'You are signed up for the trial class on Tuesday at 7 pm.', eu: 'Asteartean 19:00etako proba-eskolan izena eman dizut.' },
    nav: { es: 'Clases · Horarios · Únete', en: 'Classes · Timetable · Join', eu: 'Eskolak · Ordutegiak · Batu' },
    brand: 'Pulse',
  },
  {
    re: 'ropa|moda|boutique|zapat|clothes|clothing|fashion|shoes|arropa|oinetako',
    s: 'shop',
    photos: true,
    label: { es: 'Tienda de ropa', en: 'Clothing store', eu: 'Arropa-denda' },
    h: { es: 'Nueva colección.', en: 'New collection.', eu: 'Bilduma berria.' },
    cards: { es: ['Abrigo', 'Camiseta', 'Vaqueros', 'Bufanda'], en: ['Coat', 'T-shirt', 'Jeans', 'Scarf'], eu: ['Berokia', 'Kamiseta', 'Galtza bakeroak', 'Bufanda'] },
    btn: { es: 'Comprar ahora', en: 'Shop now', eu: 'Erosi orain' },
    chat: { es: 'Tu pedido sale hoy y llega el viernes.', en: 'Your order ships today and arrives on Friday.', eu: 'Zure eskaera gaur aterako da eta ostiralean iritsiko da.' },
    nav: { es: 'Mujer · Hombre · Novedades · Cesta', en: 'Women · Men · New in · Bag', eu: 'Emakumea · Gizona · Berriak · Saskia' },
    brand: 'Norte',
  },
  {
    re: 'tienda|vender|venta|ecommerce|e-commerce|productos|joyer|librer|florister|\\bshop\\b|store|\\bsell|denda|saldu',
    s: 'shop',
    label: { es: 'Tienda online', en: 'Online store', eu: 'Online denda' },
    h: { es: 'Lo mejor de lo nuestro, a un clic.', en: 'The best of what we make, one click away.', eu: 'Gure onena, klik batera.' },
    hc: { es: 'Lo mejor de {c}, a un clic.', en: 'The best of {c}, one click away.', eu: '{c}ko onena, klik batera.' },
    cards: { es: ['Novedades', 'Más vendidos', 'Ofertas', 'Regalos'], en: ['New in', 'Best sellers', 'Offers', 'Gifts'], eu: ['Berriak', 'Salduenak', 'Eskaintzak', 'Opariak'] },
    btn: { es: 'Ver productos', en: 'See products', eu: 'Produktuak ikusi' },
    chat: { es: 'Tu pedido llega mañana. Te aviso cuando salga.', en: "Your order arrives tomorrow. I'll let you know when it ships.", eu: 'Zure eskaera bihar iritsiko da. Ateratzen denean abisatuko dizut.' },
    nav: { es: 'Tienda · Novedades · Cesta', en: 'Shop · New in · Bag', eu: 'Denda · Berriak · Saskia' },
    brand: 'Tienda',
  },
  {
    re: 'inmobiliari|pisos|vivienda|alquiler|casas|apartamento|real estate|property|estate agen|higiezin|etxebizitz',
    s: 'home',
    photos: true,
    label: { es: 'Inmobiliaria', en: 'Real estate agency', eu: 'Higiezinen agentzia' },
    h: { es: 'Encuentra tu próxima casa.', en: 'Find your next home.', eu: 'Aurkitu zure hurrengo etxea.' },
    hc: { es: 'Encuentra tu próxima casa en {c}.', en: 'Find your next home in {c}.', eu: 'Aurkitu zure hurrengo etxea {c}n.' },
    cards: { es: ['Piso luminoso', 'Casa moderna', 'Villa con piscina'], en: ['Bright flat', 'Modern house', 'Villa with pool'], eu: ['Etxebizitza argitsua', 'Etxe modernoa', 'Igerilekudun etxea'] },
    btn: { es: '', en: '', eu: '' },
    chat: { es: 'Te he agendado la visita del piso para mañana a las 18:00.', en: 'I have booked your viewing for tomorrow at 6 pm.', eu: 'Bihar 18:00etarako jarri dizut etxebizitzaren bisita.' },
    nav: { es: 'Comprar · Alquilar · Vender', en: 'Buy · Rent · Sell', eu: 'Erosi · Alokatu · Saldu' },
    brand: 'Hogar',
  },
];

/** Bocetos genéricos: rotan cuando nada encaja (o el texto no tiene sentido). */
const GENERIC: Tpl[] = [
  {
    re: '',
    s: 'gen',
    label: { es: 'Tu negocio', en: 'Your business', eu: 'Zure negozioa' },
    h: { es: 'Soluciones a medida.', en: 'Tailor-made solutions.', eu: 'Neurrirako irtenbideak.' },
    hc: { es: 'Soluciones a medida en {c}.', en: 'Tailor-made solutions in {c}.', eu: 'Neurrirako irtenbideak {c}n.' },
    cards: { es: ['Servicios', 'Proyectos', 'Contacto'], en: ['Services', 'Projects', 'Contact'], eu: ['Zerbitzuak', 'Proiektuak', 'Kontaktua'] },
    btn: { es: 'Pide presupuesto', en: 'Get a quote', eu: 'Eskatu aurrekontua' },
    chat: { es: 'Te llamo mañana a las 10:00 para hablarlo. ¿Te va bien?', en: "I'll call you tomorrow at 10:00 to talk it over. Does that work?", eu: 'Bihar 10:00etan deituko dizut hitz egiteko. Ondo datorkizu?' },
    nav: { es: 'Servicios · Nosotros · Contacto', en: 'Services · About · Contact', eu: 'Zerbitzuak · Gu · Kontaktua' },
    brand: 'Tu Empresa',
  },
  {
    re: '',
    s: 'gen2',
    label: { es: 'Tu negocio', en: 'Your business', eu: 'Zure negozioa' },
    h: { es: 'Hacemos crecer tu negocio.', en: 'We help your business grow.', eu: 'Zure negozioa hazten laguntzen dugu.' },
    hc: { es: 'Hacemos crecer tu negocio en {c}.', en: 'We help your business grow in {c}.', eu: 'Zure negozioa {c}n hazten laguntzen dugu.' },
    cards: { es: ['Qué hacemos', 'Equipo', 'Opiniones'], en: ['What we do', 'Team', 'Reviews'], eu: ['Zer egiten dugun', 'Taldea', 'Iritziak'] },
    btn: { es: 'Hablemos', en: "Let's talk", eu: 'Hitz egin dezagun' },
    chat: { es: 'Te he reservado una llamada el lunes a las 11:00.', en: 'I have booked you a call on Monday at 11:00.', eu: 'Astelehenerako dei bat erreserbatu dizut, 11:00etan.' },
    nav: { es: 'Inicio · Servicios · Contacto', en: 'Home · Services · Contact', eu: 'Hasiera · Zerbitzuak · Kontaktua' },
    brand: 'Tu Marca',
  },
  {
    re: '',
    s: 'gen3',
    label: { es: 'Tu negocio', en: 'Your business', eu: 'Zure negozioa' },
    h: { es: 'Cercanos, rápidos y de confianza.', en: 'Close by, quick and reliable.', eu: 'Hurbilak, azkarrak eta fidagarriak.' },
    hc: { es: 'Cercanos, rápidos y de confianza en {c}.', en: 'Close by, quick and reliable in {c}.', eu: 'Hurbilak, azkarrak eta fidagarriak {c}n.' },
    cards: { es: ['Servicios', 'Sobre nosotros', 'Trabajos', 'Contacto'], en: ['Services', 'About us', 'Work', 'Contact'], eu: ['Zerbitzuak', 'Guri buruz', 'Lanak', 'Kontaktua'] },
    btn: { es: 'Contactar', en: 'Get in touch', eu: 'Jarri harremanetan' },
    chat: { es: 'Te mando el presupuesto hoy mismo por email.', en: "I'll email you the quote today.", eu: 'Gaur bertan bidaliko dizut aurrekontua emailez.' },
    nav: { es: 'Servicios · Trabajos · Contacto', en: 'Services · Work · Contact', eu: 'Zerbitzuak · Lanak · Kontaktua' },
    brand: 'Tu Negocio',
  },
];

/** Ejemplos (chips) y las frases que se escriben solas. */
const SAMPLES: { chip: L3; text: L3 }[] = [
  { chip: { es: 'Bar', en: 'Bar', eu: 'Taberna' }, text: { es: 'Quiero una web para mi bar La Esquina en Sevilla', en: 'I want a website for my bar La Esquina in Seville', eu: 'Web bat nahi dut Sevillako La Esquina tabernarako' } },
  { chip: { es: 'Clínica dental', en: 'Dental clinic', eu: 'Hortz-klinika' }, text: { es: 'Necesito una web para mi clínica dental en Madrid', en: 'I need a website for my dental clinic in Madrid', eu: 'Web bat behar dut Madrilgo nire hortz-klinikarako' } },
  { chip: { es: 'Peluquería', en: 'Hair salon', eu: 'Ile-apaindegia' }, text: { es: 'Una web para mi peluquería Lola en Bilbao', en: 'A website for my hair salon Lola in Bilbao', eu: 'Web bat Bilboko Lola ile-apaindegirako' } },
  { chip: { es: 'Gimnasio', en: 'Gym', eu: 'Gimnasioa' }, text: { es: 'Tengo un gimnasio en Valencia y quiero más socios', en: 'I run a gym in Valencia and want more members', eu: 'Gimnasio bat dut Valentzian eta bazkide gehiago nahi ditut' } },
  { chip: { es: 'Tienda de ropa', en: 'Clothing store', eu: 'Arropa-denda' }, text: { es: 'Quiero vender mi ropa online, la marca se llama Norte', en: 'I want to sell my clothes online, the brand is called Norte', eu: 'Nire arropa online saldu nahi dut, marka Norte da' } },
  { chip: { es: 'Inmobiliaria', en: 'Real estate', eu: 'Higiezinak' }, text: { es: 'Una web para mi inmobiliaria en Málaga', en: 'A website for my real estate agency in Málaga', eu: 'Web bat Malagako nire higiezinen agentziarako' } },
];

const UI = {
  analysing: { es: 'Analizando tu negocio…', en: 'Analysing your business…', eu: 'Zure negozioa aztertzen…' },
  generating: { es: 'Generando', en: 'Generating', eu: 'Sortzen' },
  steps: {
    es: ['Estructura', 'Imagen principal', 'Titular', 'Botón de contacto', 'Secciones', 'Asistente de IA'],
    en: ['Layout', 'Main image', 'Headline', 'Contact button', 'Sections', 'AI assistant'],
    eu: ['Egitura', 'Irudi nagusia', 'Izenburua', 'Kontaktu-botoia', 'Atalak', 'IA laguntzailea'],
  },
  tags: {
    es: ['Sector', 'Nombre', 'Ciudad', 'Estilo'],
    en: ['Sector', 'Name', 'City', 'Style'],
    eu: ['Sektorea', 'Izena', 'Hiria', 'Estiloa'],
  },
  search: { es: '¿Dónde quieres vivir?', en: 'Where do you want to live?', eu: 'Non bizi nahi duzu?' },
  searchBtn: { es: 'Buscar', en: 'Search', eu: 'Bilatu' },
  domain: { es: 'tuempresa', en: 'yourbusiness', eu: 'zureenpresa' },
  dotLabel: { es: 'Ir a', en: 'Go to', eu: 'Joan hona:' },
};

const CHAT: Record<Lang, [string, string][]> = {
  es: [['u', 'Hola, ¿tenéis hueco esta semana?'], ['a', '¡Hola! Sí: el jueves a las 10:00 o el viernes a las 17:30. ¿Cuál te va mejor?'], ['u', 'El jueves'], ['a', 'Hecho. Te he reservado el jueves a las 10:00 y te enviaré un recordatorio el día antes.'], ['sys', 'Cita añadida al calendario'], ['u', '¡Genial, gracias!'], ['a', 'A ti. Si necesitas cambiarla, escríbeme a cualquier hora.']],
  en: [['u', 'Hi, do you have anything free this week?'], ['a', 'Hi! Yes: Thursday at 10:00 or Friday at 5:30 pm. Which suits you better?'], ['u', 'Thursday'], ['a', "Done. You're booked for Thursday at 10:00 and I'll send you a reminder the day before."], ['sys', 'Appointment added to the calendar'], ['u', 'Great, thanks!'], ['a', 'My pleasure. If you need to change it, message me any time.']],
  eu: [['u', 'Kaixo, aste honetan tarterik baduzue?'], ['a', 'Kaixo! Bai: osteguna 10:00etan edo ostirala 17:30ean. Zein datorkizu hobeto?'], ['u', 'Osteguna'], ['a', 'Eginda. Ostegunean 10:00etan erreserbatu dizut, eta aurreko egunean oroigarri bat bidaliko dizut.'], ['sys', 'Hitzordua egutegian gehituta'], ['u', 'Primeran, eskerrik asko!'], ['a', 'Ez horregatik. Aldatu behar baduzu, idatzi edozein ordutan.']],
};

const TASKS: Record<Lang, [string, string][]> = {
  es: [['Email respondido', 'Consulta de horarios'], ['Cita confirmada', 'Jueves, 10:00'], ['Presupuesto preparado', 'Listo para tu revisión'], ['Factura registrada', 'Proveedor de material'], ['Recordatorio enviado', 'Cita de mañana'], ['Reseña respondida', '5 estrellas en Google'], ['Resumen enviado', 'Lo importante del día'], ['Pedido actualizado', 'Envío en camino']],
  en: [['Email answered', 'Opening hours question'], ['Appointment confirmed', 'Thursday, 10:00'], ['Quote drafted', 'Ready for your review'], ['Invoice filed', 'Materials supplier'], ['Reminder sent', "Tomorrow's appointment"], ['Review answered', '5 stars on Google'], ['Summary sent', 'What matters today'], ['Order updated', 'Shipment on its way']],
  eu: [['Emaila erantzunda', 'Ordutegiari buruzko kontsulta'], ['Hitzordua baieztatuta', 'Osteguna, 10:00'], ['Aurrekontua prestatuta', 'Zuk berrikusteko prest'], ['Faktura erregistratuta', 'Material-hornitzailea'], ['Oroigarria bidalita', 'Biharko hitzordua'], ['Iritzia erantzunda', '5 izar Googlen'], ['Laburpena bidalita', 'Eguneko garrantzitsuena'], ['Eskaera eguneratuta', 'Bidalketa bidean']],
};

const SECTORS: Record<Lang, [string, string, string][]> = {
  es: [['Clínicas', 'health', 'Citas, recordatorios y dudas de pacientes atendidas a cualquier hora.'], ['Restaurantes', 'food', 'Reservas por WhatsApp, grupos y respuestas a reseñas sin parar el servicio.'], ['Despachos', 'law', 'Documentos clasificados, borradores de respuesta y plazos bajo control.'], ['Inmobiliarias', 'home', 'Interesados atendidos al momento, contactos filtrados y visitas en agenda.'], ['Tiendas', 'shop', 'Pedidos, devoluciones y envíos resueltos sin intervención manual.'], ['Industria', 'gear', 'Presupuestos, partes de trabajo e informes internos en minutos.']],
  en: [['Clinics', 'health', 'Appointments, reminders and patient questions handled at any hour.'], ['Restaurants', 'food', 'WhatsApp bookings, group requests and review replies without stopping service.'], ['Firms', 'law', 'Documents sorted, reply drafts ready and deadlines under control.'], ['Real estate', 'home', 'Leads answered instantly, contacts qualified and viewings in the diary.'], ['Shops', 'shop', 'Orders, returns and shipping sorted without manual work.'], ['Industry', 'gear', 'Quotes, job sheets and internal reports in minutes.']],
  eu: [['Klinikak', 'health', 'Hitzorduak, oroigarriak eta pazienteen zalantzak edozein ordutan artatuta.'], ['Jatetxeak', 'food', 'WhatsApp bidezko erreserbak, taldeak eta iritziei erantzunak, zerbitzua gelditu gabe.'], ['Bulegoak', 'law', 'Dokumentuak sailkatuta, erantzun-zirriborroak eta epeak kontrolpean.'], ['Higiezinak', 'home', 'Interesdunak berehala artatuta, kontaktuak iragazita eta bisitak agendan.'], ['Dendak', 'shop', 'Eskaerak, itzulketak eta bidalketak eskuzko lanik gabe konponduta.'], ['Industria', 'gear', 'Aurrekontuak, lan-parteak eta barne-txostenak minutu gutxitan.']],
};

/**
 * Landing de /sectores/ que corresponde a cada tarjeta de sector, por su icono
 * (que es el mismo en los tres idiomas).
 *
 * La tarjeta sólo se convierte en enlace cuando la landing existe en
 * `sectorPages` (copy.ts): clínicas, inmobiliarias y despachos están ya
 * apuntados aquí y se enlazarán solos el día que se publique su página.
 */
const SECTOR_SLUGS: Record<string, string> = {
  food: 'restaurantes',
  health: 'clinicas',
  home: 'inmobiliarias',
  law: 'despachos',
};

/** Enlace de una tarjeta de sector, o '' si no lleva. Sólo en castellano. */
const sectorHref = (icon: string, lang: Lang): string => {
  const slug = SECTOR_SLUGS[icon];
  if (lang !== 'es' || !slug || !sectorPages.some((p) => p.slug === slug)) return '';
  return sectorPath(slug);
};

/** Paquete JSON que se inyecta en la portada para el idioma dado. */
export function homeData(lang: Lang) {
  const tpl = (x: Tpl) => {
    const st = STYLES[x.s];
    return {
      re: x.re,
      style: { ...st, style: t(st.style as Bi, lang) },
      label: x.label[lang],
      h: x.h[lang],
      hc: x.hc?.[lang] ?? '',
      cards: x.cards[lang],
      btn: x.btn[lang],
      chat: x.chat[lang],
      nav: x.nav[lang],
      brand: x.brand,
      photos: !!x.photos,
    };
  };
  return {
    lang,
    tpls: TPLS.map(tpl),
    generic: GENERIC.map(tpl),
    samples: SAMPLES.map((s) => ({ chip: s.chip[lang], text: s.text[lang] })),
    ui: {
      analysing: UI.analysing[lang],
      generating: UI.generating[lang],
      steps: UI.steps[lang],
      tags: UI.tags[lang],
      search: UI.search[lang],
      searchBtn: UI.searchBtn[lang],
      domain: UI.domain[lang],
      dotLabel: UI.dotLabel[lang],
      sending: HOME.hola.sending[lang],
      ok: HOME.hola.ok[lang],
      error: HOME.hola.error[lang],
      submit: HOME.hola.submit[lang],
    },
    chat: CHAT[lang],
    tasks: TASKS[lang],
    // [nombre, icono, descripción, enlace a su landing o '']
    sectors: SECTORS[lang].map(
      ([name, icon, desc]) => [name, icon, desc, sectorHref(icon, lang)] as [string, string, string, string],
    ),
  };
}

export type HomeData = ReturnType<typeof homeData>;
