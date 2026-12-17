/**
 * Demo interactiva de las landings por sector (ver components/SectorDemo.astro).
 *
 * Dos partes:
 *  - El motor, común a todos los sectores: decide qué bloque se está leyendo,
 *    activa su escena, mueve el móvil y cancela los temporizadores pendientes.
 *  - Las escenas. Los tipos que se repiten (web, cita, chat, mapa, normas…)
 *    son funciones comunes; restaurantes añade las suyas (carta y reseñas) y
 *    el resto de sectores se monta sólo con las comunes, según su HTML.
 *
 * Nada de HTML con atributos `style` (la CSP lo prohíbe): lo dinámico se aplica
 * con `element.style` y con clases. El marcado fijo lo sirve Astro; aquí sólo
 * se crea lo que cambia (burbujas del chat, platos de la carta).
 */

type Scene = () => void;

/** Mensaje del chat: aviso del sistema, visitante o agente. */
type Msg = [kind: 'sys' | 'u' | 'a', text: string];

type Demo = {
  /** Pie de cada escena, tras la etiqueta «Ejemplo.». */
  caps: string[];
  /** Color (r,g,b) del resplandor del móvil en cada escena. Si falta, el del CSS. */
  tints?: string[];
  /** Escenas con fondo oscuro arriba: la barra de estado va en blanco. */
  lightBar: number[];
  starts: Scene[];
};

type Ctx = {
  /** Busca dentro del móvil por atributo `data-sd-<nombre>`. */
  el: <T extends HTMLElement = HTMLElement>(name: string) => T;
  scenes: HTMLElement[];
  /** Espera cancelable: si se cambia de bloque, no llega a resolverse. */
  wait: (ms: number) => Promise<void>;
  /** El visitante prefiere no ver animaciones. */
  rm: boolean;
};

const mk = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

/** Marca como elegido un botón de un grupo (clase y `aria-pressed`). */
const choose = (group: HTMLElement, chosen: Element) =>
  Array.from(group.children).forEach((b) => {
    b.classList.toggle('on', b === chosen);
    b.setAttribute('aria-pressed', String(b === chosen));
  });

/** Deja elegir una opción de una fila de botones. */
const pickOne = (row: HTMLElement) =>
  row.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (b) choose(row, b);
  });

/** Busca dentro de una escena por atributo `data-sd-<nombre>`. */
const part = <T extends HTMLElement = HTMLElement>(s: HTMLElement, name: string) =>
  s.querySelector<T>(`[data-sd-${name}]`)!;

/* ------------------------------------------------------------------------
 * Tipos de escena comunes a todos los sectores. Cada uno recibe su escena,
 * engancha sus controles y devuelve la función que la pone en marcha.
 * --------------------------------------------------------------------- */

/** La web se monta pieza a pieza (los retardos están en el CSS). */
const build = (s: HTMLElement): Scene => () => {
  s.classList.remove('go');
  void s.offsetWidth;
  requestAnimationFrame(() => s.classList.add('go'));
};

/** Cita, visita o consulta: se elige una opción por fila y se confirma. */
const booking = (s: HTMLElement): Scene => {
  const rows = Array.from(s.querySelectorAll<HTMLElement>('[data-sd-pick]'));
  const done = part(s, 'done');
  rows.forEach(pickOne);
  part(s, 'go').addEventListener('click', () => {
    part(s, 'sum').textContent = rows.map((r) => r.querySelector('.on')?.textContent?.trim()).join(' · ');
    done.classList.add('on');
  });
  part(s, 'back').addEventListener('click', () => done.classList.remove('on'));
  return () => {};
};

/** WhatsApp: una conversación inicial y preguntas para que pruebe el visitante. */
const chat = (s: HTMLElement, { wait }: Ctx, intro: Msg[], extra: [string, Msg[]][]): Scene => {
  const ms = part(s, 'ms');
  const qs = part(s, 'qs');
  const bubble = (kind: string, text: string) => {
    ms.append(mk('div', `m ${kind}`, text));
    while (ms.children.length > 9) ms.firstElementChild?.remove();
  };
  const say = async (list: Msg[]) => {
    for (const [kind, text] of list) {
      if (kind === 'a') {
        const typing = mk('div', 'm a');
        const dots = mk('span', 'typing');
        dots.append(mk('i'), mk('i'), mk('i'));
        typing.append(dots);
        typing.setAttribute('aria-hidden', 'true');
        ms.append(typing);
        await wait(1100);
        typing.remove();
      } else {
        await wait(kind === 'sys' ? 400 : 900);
      }
      bubble(kind, text);
    }
  };
  const asks = extra.map(([q, answer]) => {
    const b = mk('button', '', q);
    b.type = 'button';
    b.addEventListener('click', () => {
      b.disabled = true;
      bubble('u', q);
      void say(answer);
    });
    qs.append(b);
    return b;
  });
  return async () => {
    ms.replaceChildren();
    qs.classList.remove('on');
    asks.forEach((b) => (b.disabled = false));
    await wait(500);
    await say(intro);
    await wait(500);
    qs.classList.add('on');
  };
};

/** Mapa: se escribe la búsqueda y aparecen los pines y la ficha. */
const map = (s: HTMLElement, { wait }: Ctx, query: string): Scene => async () => {
  const q = part(s, 'q');
  s.classList.remove('found');
  q.textContent = '';
  await wait(500);
  for (const c of query) {
    q.textContent += c;
    await wait(55);
  }
  await wait(400);
  s.classList.add('found');
};

/** Pantalla de bloqueo: llega el recordatorio y se confirma o se cambia la cita. */
const notif = (s: HTMLElement, { wait }: Ctx): Scene => {
  const card = part(s, 'card');
  const acts = part(s, 'acts');
  const alt = part(s, 'alt');
  const res = part(s, 'res');
  const finish = (text: string) => {
    acts.hidden = true;
    alt.classList.remove('on');
    res.textContent = text;
    res.classList.add('on');
  };
  part(s, 'yes').addEventListener('click', () => finish(s.dataset.ok ?? ''));
  part(s, 'chg').addEventListener('click', () => {
    alt.classList.add('on');
    alt.querySelector('button')?.focus();
  });
  alt.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (b) finish((s.dataset.moved ?? '').replace('{h}', b.textContent?.trim() ?? ''));
  });
  return async () => {
    [card, alt, res].forEach((e) => e.classList.remove('on'));
    res.textContent = '';
    acts.hidden = false;
    await wait(700);
    card.classList.add('on');
  };
};

/** Normas del agente: interruptores; los bloqueados vienen desactivados del HTML. */
const rules = (s: HTMLElement): Scene => {
  s.querySelectorAll<HTMLElement>('[role="switch"]').forEach((b) =>
    b.addEventListener('click', () =>
      b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true')),
    ),
  );
  return build(s);
};

/** Buscador: cada fila filtra por un campo (mínimo, o máximo si es el precio). */
const filter = (s: HTMLElement): Scene => {
  const rows = Array.from(s.querySelectorAll<HTMLElement>('[data-sd-f]'));
  const items = Array.from(s.querySelectorAll<HTMLElement>('li[data-p]'));
  const draw = () => {
    let n = 0;
    items.forEach((li) => {
      const ok = rows.every((row) => {
        const f = row.dataset.sdF ?? '';
        const v = Number(row.querySelector<HTMLElement>('.on')?.dataset.v);
        const x = Number(li.dataset[f]);
        return !v || (f === 'p' ? x <= v : x >= v);
      });
      li.hidden = !ok;
      if (ok) n++;
    });
    part(s, 'cnt').textContent = n === 1 ? '1 vivienda' : `${n} viviendas`;
    part(s, 'none').hidden = n > 0;
  };
  rows.forEach((row) => {
    pickOne(row);
    row.addEventListener('click', draw);
  });
  draw();
  return () => {};
};

/** Bandeja de contactos: las pestañas filtran por origen. */
const inbox = (s: HTMLElement): Scene => {
  const tabs = part(s, 'tabs');
  pickOne(tabs);
  tabs.addEventListener('click', () => {
    const k = tabs.querySelector<HTMLElement>('.on')?.dataset.s;
    s.querySelectorAll<HTMLElement>('li').forEach((li) => (li.hidden = !!k && li.dataset.s !== k));
  });
  return () => {};
};

/** Expediente: documentos recibidos y pendientes, y el mensaje que pide los que faltan. */
const docs = (s: HTMLElement): Scene => {
  const list = part(s, 'docs');
  const send = part<HTMLButtonElement>(s, 'send');
  const msg = part(s, 'msg');
  const missing = () => Array.from(list.querySelectorAll<HTMLElement>('li:not(.ok)'));
  const state = () => {
    const total = list.children.length;
    const got = total - missing().length;
    part(s, 'st').textContent = `${got} de ${total} documentos recibidos`;
    part(s, 'fill').style.width = `${(got / total) * 100}%`;
    if (got === total) {
      send.disabled = true;
      send.textContent = 'Expediente completo. Ya puedes revisarlo';
      // Ya no falta nada: el mensaje que lo pedía deja de tener sentido.
      msg.classList.remove('on');
    }
  };
  list.addEventListener('click', (e) => {
    const li = (e.target as HTMLElement).closest('li');
    if (!li || li.classList.contains('ok')) return;
    li.classList.add('ok');
    li.querySelector('small')!.textContent = 'Recibido';
    state();
  });
  send.addEventListener('click', () => {
    const left = missing();
    if (!left.length) return;
    // Cada documento trae su artículo; el verbo concuerda con lo que falta.
    const names = left.map((li) => li.dataset.n ?? '');
    const last = names.pop();
    const many = left.length > 1 || !!left[0].dataset.pl;
    msg.textContent = ((many ? s.dataset.many : s.dataset.one) ?? '').replace(
      '{d}',
      names.length ? `${names.join(', ')} y ${last}` : `${last}`,
    );
    msg.classList.add('on');
    send.textContent = 'Recordatorio enviado';
  });
  state();
  return () => {};
};

/** Parte de trabajo: la nota de voz se escribe y de ella salen los campos del parte. */
const parte = (s: HTMLElement, { wait, rm }: Ctx): Scene => {
  const voice = part(s, 'vt');
  const fields = Array.from(s.querySelectorAll<HTMLElement>('.fd'));
  const send = part(s, 'send');
  const ok = part(s, 'ok');
  send.addEventListener('click', () => {
    send.classList.remove('on');
    ok.classList.add('on');
  });
  return async () => {
    [...fields, send, ok].forEach((e) => e.classList.remove('on'));
    voice.textContent = '';
    const text = s.dataset.voice ?? '';
    await wait(500);
    if (rm) voice.textContent = text;
    else
      for (const word of text.split(' ')) {
        voice.textContent += (voice.textContent ? ' ' : '') + word;
        await wait(80);
      }
    for (const f of fields) {
      await wait(450);
      f.classList.add('on');
    }
    await wait(300);
    send.classList.add('on');
  };
};

/** Resumen semanal: borrador que el responsable puede editar antes de enviarlo. */
const report = (s: HTMLElement): Scene => {
  const risk = part(s, 'risk');
  const buttons = part(s, 'bt');
  const tag = part(s, 'tag');
  const ok = part(s, 'ok');
  const edit = part(s, 'ed');
  const editable = (on: boolean) => {
    risk.contentEditable = String(on);
    // Sólo es un cuadro de texto mientras se edita.
    if (on) risk.setAttribute('role', 'textbox');
    else risk.removeAttribute('role');
    edit.textContent = on ? 'Hecho' : 'Editar';
  };
  edit.addEventListener('click', () => {
    const on = !risk.isContentEditable;
    editable(on);
    if (on) risk.focus();
  });
  part(s, 'pub').addEventListener('click', () => {
    editable(false);
    buttons.hidden = tag.hidden = true;
    ok.classList.add('on');
  });
  const mount = build(s);
  return () => {
    editable(false);
    buttons.hidden = tag.hidden = false;
    ok.classList.remove('on');
    mount();
  };
};

/* ------------------------------------------------------------------------
 * Sectores que se pintan a partir de datos (todos menos restaurantes): el marcado lo sirve Astro a partir de
 * data/sector-demos.ts y cada escena dice de qué tipo es en `data-k`.
 * --------------------------------------------------------------------- */
function generic(ctx: Ctx): Demo {
  const { scenes } = ctx;
  return {
    caps: scenes.map((s) => s.dataset.cap ?? ''),
    lightBar: scenes.flatMap((s, i) => (s.dataset.bar === 'l' ? [i] : [])),
    starts: scenes.map((s) => {
      switch (s.dataset.k) {
        case 'build':
          return build(s);
        case 'booking':
          return booking(s);
        case 'chat': {
          const [intro, extra] = JSON.parse(s.dataset.chat ?? '[[],[]]') as [Msg[], [string, Msg[]][]];
          return chat(s, ctx, intro, extra);
        }
        case 'notif':
          return notif(s, ctx);
        case 'map':
          return map(s, ctx, s.dataset.q ?? '');
        case 'rules':
          return rules(s);
        case 'filter':
          return filter(s);
        case 'inbox':
          return inbox(s);
        case 'docs':
          return docs(s);
        case 'parte':
          return parte(s, ctx);
        case 'report':
          return report(s);
        default:
          return () => {};
      }
    }),
  };
}

/* ------------------------------------------------------------------------
 * Restaurantes — restaurante ficticio «Casa Martina»
 * --------------------------------------------------------------------- */
function restaurantes(ctx: Ctx): Demo {
  const { el, scenes, wait, rm } = ctx;
  /* 1 · la web */
  const s1 = build(scenes[0]);

  /* 2 · reserva */
  let n = 2;
  const day = el('day');
  const hour = el('hour');
  const count = el('n');
  const done = el('done');
  pickOne(day);
  pickOne(hour);
  const setN = (v: number) => {
    n = Math.max(1, Math.min(12, v));
    count.textContent = String(n);
  };
  el('minus').addEventListener('click', () => setN(n - 1));
  el('plus').addEventListener('click', () => setN(n + 1));
  el('go').addEventListener('click', () => {
    const d = day.querySelector('.on')?.textContent ?? '';
    const h = hour.querySelector('.on')?.textContent ?? '';
    el('sum').textContent = `${d} · ${h} · ${n} ${n === 1 ? 'persona' : 'personas'}`;
    done.classList.add('on');
  });
  el('back').addEventListener('click', () => done.classList.remove('on'));
  const s2 = () => {};

  /* 3 · WhatsApp */
  const intro: Msg[] = [
    ['sys', 'Sábado · sala llena'],
    ['u', 'Hola! ¿Tenéis mesa para 6 este sábado a las 21:30?'],
    ['a', '¡Hola! Sí, nos queda una mesa para 6 a las 21:30. ¿A nombre de quién la apunto?'],
    ['u', 'Mikel'],
    ['a', 'Hecho, Mikel: sábado a las 21:30, 6 personas. El mismo día te llegará un recordatorio.'],
    ['sys', 'Reserva añadida a la agenda'],
  ];
  const extra: [string, Msg[]][] = [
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
  ];
  const s3 = chat(scenes[2], ctx, intro, extra);

  /* 4 · carta: ES / EN / FR / EU y filtro de alérgenos */
  const L = [
    ['Carta', 'Actualizada hoy', 'Ocultar platos con:'],
    ['Menu', 'Updated today', 'Hide dishes with:'],
    ['Carte', 'Mise à jour aujourd’hui', 'Masquer les plats avec :'],
    ['Karta', 'Gaur eguneratua', 'Ezkutatu hau duten platerak:'],
  ];
  const AL: Record<string, string[]> = {
    g: ['Gluten', 'Gluten', 'Gluten', 'Glutena'],
    l: ['Lácteos', 'Dairy', 'Lait', 'Esnekiak'],
    f: ['Frutos secos', 'Nuts', 'Fruits à coque', 'Fruitu lehorrak'],
    p: ['Pescado', 'Fish', 'Poisson', 'Arraina'],
    h: ['Huevo', 'Egg', 'Œuf', 'Arrautza'],
  };
  const DISHES: [string[], string][] = [
    [['Croquetas de jamón', 'Ham croquettes', 'Croquettes au jambon', 'Urdaiazpiko kroketak'], 'glh'],
    [['Txipirones en su tinta', 'Baby squid in ink', 'Chipirons à l’encre', 'Txipiroiak bere tintan'], 'p'],
    [['Ensalada de tomate y nueces', 'Tomato and walnut salad', 'Salade de tomates aux noix', 'Tomate eta intxaur entsalada'], 'f'],
    [['Merluza a la plancha', 'Grilled hake', 'Merlu à la plancha', 'Legatza plantxan'], 'p'],
    [['Tarta de queso', 'Cheesecake', 'Gâteau au fromage', 'Gazta tarta'], 'glh'],
  ];
  const langs = el('lang');
  const allergens = el('al');
  const list = el('list');
  const hide = new Set<string>();
  let lg = 0;
  // En cuanto el visitante toca algo, la carta deja de cambiar de idioma sola.
  let touched = false;
  const carta = () => {
    el('ct').textContent = L[lg][0];
    el('cs').textContent = L[lg][1];
    el('all').textContent = L[lg][2];
    allergens.replaceChildren(
      ...Object.keys(AL).map((a) => {
        const b = mk('button', hide.has(a) ? 'pill on' : 'pill', AL[a][lg]);
        b.type = 'button';
        b.dataset.a = a;
        b.setAttribute('aria-pressed', String(hide.has(a)));
        return b;
      }),
    );
    list.replaceChildren(
      ...DISHES.map(([name, al]) => {
        const li = mk('li', [...al].some((a) => hide.has(a)) ? 'off' : '');
        li.append(mk('b', '', name[lg]), mk('small', '', [...al].map((a) => AL[a][lg]).join(' · ')));
        return li;
      }),
    );
  };
  const setLang = (i: number) => {
    lg = i;
    choose(langs, langs.children[i]);
    carta();
  };
  langs.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    touched = true;
    setLang(Array.from(langs.children).indexOf(b));
  });
  allergens.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('button')?.dataset.a;
    if (!a) return;
    touched = true;
    if (!hide.delete(a)) hide.add(a);
    carta();
    // El botón se ha vuelto a crear: devuelve el foco al mismo alérgeno.
    allergens.querySelector<HTMLElement>(`[data-a="${a}"]`)?.focus();
  });
  carta();
  const s4 = async () => {
    if (rm) return;
    for (const i of [1, 2, 3, 0]) {
      await wait(1500);
      if (touched) return;
      setLang(i);
    }
  };

  /* 5 · búsqueda en el mapa */
  const s5 = map(scenes[4], ctx, 'restaurante con terraza cerca');

  /* 6 · reseñas: el agente prepara un borrador y el dueño decide */
  const reply =
    '¡Gracias, Laura! Nos alegra mucho que disfrutarais de las croquetas, y se lo diremos al equipo de sala, que aquella noche lo dio todo. Os esperamos con la familia cuando queráis.';
  const tx = el('tx');
  const tag = el('tag');
  const draft = el('dr');
  const buttons = el('bt');
  const published = el('ok');
  const edit = el<HTMLButtonElement>('ed');
  const editable = (on: boolean) => {
    tx.contentEditable = String(on);
    edit.textContent = on ? 'Hecho' : 'Editar';
  };
  edit.addEventListener('click', () => {
    const on = !tx.isContentEditable;
    editable(on);
    if (on) tx.focus();
  });
  el('pub').addEventListener('click', () => {
    editable(false);
    buttons.classList.remove('on');
    published.classList.add('on');
    tag.textContent = 'Respuesta publicada';
  });
  const s6 = async () => {
    [draft, buttons, published].forEach((e) => e.classList.remove('on'));
    tx.textContent = '';
    editable(false);
    tag.textContent = 'El agente está preparando una respuesta…';
    await wait(700);
    draft.classList.add('on');
    await wait(500);
    if (rm) tx.textContent = reply;
    else
      for (const word of reply.split(' ')) {
        tx.textContent += (tx.textContent ? ' ' : '') + word;
        await wait(70);
      }
    tag.textContent = 'Borrador listo · esperando tu revisión';
    buttons.classList.add('on');
  };

  return {
    caps: [
      'Así podría verse tu web en el móvil',
      'Reserva directa desde tu web',
      'Tu agente atiende el WhatsApp a las 21:34',
      'La carta en cuatro idiomas, con alérgenos',
      'Tu ficha cuando buscan dónde comer',
      'El agente prepara, tú publicas',
    ],
    tints: ['184,70,44', '111,134,255', '37,170,110', '214,150,60', '26,115,232', '142,124,195'],
    lightBar: [0, 2],
    starts: [s1, s2, s3, s4, s5, s6],
  };
}

/** Escenas por sector. La clave es el `data-sd` del móvil (campo `demo` de la página). */
const DEMOS: Record<string, (ctx: Ctx) => Demo> = {
  restaurantes,
  clinicas: generic,
  inmobiliarias: generic,
  despachos: generic,
  tiendas: generic,
  industria: generic,
};

/* ------------------------------------------------------------------------
 * Motor
 * --------------------------------------------------------------------- */
export function initSectorDemo(): void {
  const wrap = document.querySelector<HTMLElement>('[data-sd-scrolly]');
  const phone = wrap?.querySelector<HTMLElement>('[data-sd]');
  const stage = wrap?.querySelector<HTMLElement>('[data-sd-stage]');
  const build = phone && DEMOS[phone.dataset.sd ?? ''];
  if (!wrap || !phone || !stage || !build) return;

  const steps = Array.from(wrap.querySelectorAll<HTMLElement>('[data-sd-step]'));
  const slots = steps.map((s) => s.querySelector<HTMLElement>('[data-sd-slot]')!);
  const pips = Array.from(wrap.querySelectorAll<HTMLButtonElement>('[data-sd-pips] button'));
  const scenes = Array.from(phone.querySelectorAll<HTMLElement>('.sc'));
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mob = matchMedia('(max-width: 899px)');
  const el = <T extends HTMLElement = HTMLElement>(name: string) =>
    phone.querySelector<T>(`[data-sd-${name}]`)!;

  // Temporizadores de la escena en curso. Al cambiar de bloque se cancelan, y
  // las esperas pendientes no se resuelven: la escena anterior se queda ahí.
  const timers = new Set<number>();
  const wait = (ms: number) =>
    new Promise<void>((ok) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        ok();
      }, rm ? 0 : ms);
      timers.add(id);
    });
  const cancel = () => {
    timers.forEach((id) => clearTimeout(id));
    timers.clear();
  };

  const demo = build({ el, scenes, wait, rm });
  const bar = el('bar');
  const cap = el('cap');
  let cur = -1;

  const show = (i: number) => {
    if (i === cur) return;
    cur = i;
    cancel();
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    pips.forEach((b, k) => {
      b.classList.toggle('on', k === i);
      if (k === i) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    if (mob.matches) slots[i].append(phone);
    scenes.forEach((s, k) => {
      s.classList.toggle('on', k === i);
      if (k !== i) s.classList.remove('go');
    });
    cap.textContent = demo.caps[i];
    bar.classList.toggle('l', demo.lightBar.includes(i));
    if (demo.tints) phone.style.setProperty('--tint', demo.tints[i]);
    demo.starts[i]();
  };

  /** Bloque que se está leyendo, según la posición de scroll. */
  const pick = () => {
    const h = innerHeight;
    const box = wrap.getBoundingClientRect();
    // Hasta que la sección no entra en pantalla no arranca nada: así la
    // primera escena se anima cuando se ve, no al cargar la página.
    if (box.top > h || box.bottom < 0) return;
    let best = 0;
    if (mob.matches) {
      // Móvil: el hueco más cercano al centro de la pantalla.
      let nearest = Infinity;
      slots.forEach((s, k) => {
        const r = s.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - h / 2);
        if (d < nearest) {
          nearest = d;
          best = k;
        }
      });
    } else {
      // Escritorio: el último bloque cuyo borde superior pasó media pantalla.
      steps.forEach((s, k) => {
        if (s.getBoundingClientRect().top < h * 0.5) best = k;
      });
    }
    show(best);
  };

  /** El móvil vive en la columna fija (escritorio) o en el hueco del bloque activo. */
  const place = () => {
    if (!mob.matches) stage.prepend(phone);
    else if (cur >= 0) slots[cur].append(phone);
  };
  /** Encoge el móvil para que quepa entero en pantallas bajas. */
  const fit = () => wrap.style.setProperty('--sc', Math.min(1, (innerHeight - 110) / 690).toFixed(3));

  pips.forEach((b, i) =>
    b.addEventListener('click', () =>
      steps[i].scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'center' }),
    ),
  );

  let ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        pick();
      });
    },
    { passive: true },
  );
  addEventListener('resize', () => {
    fit();
    place();
    pick();
  });
  mob.addEventListener('change', () => {
    place();
    cur = -1;
    pick();
  });

  wrap.classList.add('sd-live');
  fit();
  place();
  pick();
}
