/**
 * Portada: campo de partículas, boceto de web, chat del agente, feed de
 * tareas, sectores y formulario de contacto.
 *
 * Sin estilos ni HTML inline con atributos `style` (la CSP lo prohíbe): todo
 * lo dinámico se pinta con `element.style`, que la CSP sí permite.
 */
import type { HomeData } from '../data/home.ts';

type Tpl = HomeData['tpls'][number];
type Plan = Tpl['style'] & {
  label: string;
  brand: string;
  city: string;
  name: string;
  url: string;
  h: string;
  btn: string;
  chat: string;
  nav: string;
  cards: [string, string][];
};

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, RM ? 0 : ms));

const ICONS: Record<string, string> = {
  chat: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z',
  health: 'M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11zM12 9v6M9 12h6',
  food: 'M7 3v18M4 3v6a3 3 0 0 0 6 0V3M17 3c-3 3-3 9 0 10v8',
  law: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8',
  home: 'M3 11l9-8 9 8M5 9v12h14V9M10 21v-6h4v6',
  shop: 'M5 8h14l-1 13H6zM9 8a3 3 0 0 1 6 0',
  gear: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
};

export function initHome(): void {
  const dataEl = document.getElementById('home-data');
  if (!dataEl) return;
  const D = JSON.parse(dataEl.textContent || '{}') as HomeData;
  const sectors = D.sectors;

  /* ---------- partículas ---------- */
  const cv = $<HTMLCanvasElement>('fx');
  const cx = cv.getContext('2d')!;
  type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; s: number; a: number; ph: number; free?: boolean };
  let W = 0, H = 0, DPR = 1, P: P[] = [], shapeKey = '', sectorIdx = 0;
  const mouse = { x: -9999, y: -9999 };
  const mobile = () => innerWidth < 820;
  const FONT = '"Inter Variable", Inter, system-ui, sans-serif';

  function resize() {
    DPR = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * DPR;
    cv.height = H * DPR;
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = mobile() ? 1500 : 4200;
    while (P.length < n)
      P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0, s: Math.random() * 1.4 + 0.6, a: Math.random() * 0.6 + 0.4, ph: Math.random() * 6.28 });
    P.length = n;
  }
  type Box = { x: number; y: number; w: number; h: number };
  function sample(draw: (o: CanvasRenderingContext2D, b: Box) => void, b: Box) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const o = off.getContext('2d', { willReadFrequently: true })!;
    o.fillStyle = '#fff';
    o.strokeStyle = '#fff';
    draw(o, b);
    const d = o.getImageData(0, 0, W, H).data;
    const pts: [number, number][] = [];
    for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (d[(y * W + x) * 4 + 3] > 128) pts.push([x + Math.random() * 2, y + Math.random() * 2]);
    return pts;
  }
  function box(): Box {
    const m = mobile();
    if (shapeKey.startsWith('text:arianet')) return { x: W / 2, y: H * (m ? 0.28 : 0.3), w: W * 0.84, h: H * 0.34 };
    if (shapeKey.startsWith('text:hola') || shapeKey.startsWith('text:kaixo') || shapeKey.startsWith('text:hello'))
      return { x: W / 2, y: H * 0.2, w: W * 0.6, h: H * 0.26 };
    return { x: W / 2, y: H / 2, w: W * 0.92, h: H * (m ? 0.6 : 0.86) };
  }
  function targets(): [number, number][] {
    const b = box();
    let pts: [number, number][];
    if (shapeKey === 'scatter') return P.map(() => [Math.random() * W, Math.random() * H]);
    if (shapeKey.startsWith('text:')) {
      const txt = shapeKey.slice(5);
      pts = sample((o, bx) => {
        let fs = bx.h;
        o.font = `900 ${fs}px ${FONT}`;
        const w = o.measureText(txt).width;
        if (w > bx.w) fs *= bx.w / w;
        o.font = `900 ${fs}px ${FONT}`;
        o.textAlign = 'center';
        o.textBaseline = 'middle';
        o.fillText(txt, bx.x, bx.y);
      }, b);
    } else {
      const name = shapeKey === 'sector' ? sectors[sectorIdx][1] : shapeKey.slice(5);
      pts = sample((o, bx) => {
        const s = Math.min(bx.w, bx.h) / 24;
        o.save();
        o.translate(bx.x - 12 * s, bx.y - 12 * s);
        o.scale(s, s);
        o.lineWidth = 1.9;
        o.lineCap = 'round';
        o.lineJoin = 'round';
        o.stroke(new Path2D(ICONS[name]));
        o.restore();
      }, b);
    }
    if (!pts.length) pts = [[W / 2, H / 2]];
    for (let i = pts.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [pts[i], pts[j]] = [pts[j], pts[i]];
    }
    return pts;
  }
  function setShape(k: string, force = false) {
    if (k === shapeKey && !force) return;
    const had = !!shapeKey;
    shapeKey = k;
    if (had && !RM)
      P.forEach((p) => {
        const a = Math.random() * 6.28, f = 4 + Math.random() * 10;
        p.vx += Math.cos(a) * f;
        p.vy += Math.sin(a) * f;
      });
    const pts = targets();
    P.forEach((p, i) => {
      const tg = pts[i % pts.length];
      p.tx = tg[0];
      p.ty = tg[1];
      p.free = shapeKey === 'scatter' || i >= pts.length * 1.6;
    });
  }
  let t0 = 0;
  const col = [110, 134, 255];
  let tint = [110, 134, 255];
  const TINTS: Record<string, number[]> = { hero: [110, 134, 255], crea: [120, 140, 255], agente: [80, 170, 255], siempre: [150, 120, 255], sectores: [110, 134, 255], hola: [130, 150, 255] };
  function burst(x: number, y: number, f: number) {
    for (const p of P) {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
      const k = f * Math.max(0, 1 - d / Math.max(W, H)) * (0.6 + Math.random() * 0.8);
      p.vx += (dx / d) * k;
      p.vy += (dy / d) * k;
    }
  }
  function loop(tm: number) {
    const dt = Math.min(2, (tm - t0) / 16.7 || 1);
    t0 = tm;
    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    const mob = mobile();
    for (let i = 0; i < 3; i++) col[i] += (tint[i] - col[i]) * 0.04;
    if (mouse.x > -999 && !mob) {
      const g = cx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
      g.addColorStop(0, 'rgba(44,73,224,.16)');
      g.addColorStop(1, 'rgba(44,73,224,0)');
      cx.fillStyle = g;
      cx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520);
    }
    const dim = !shapeKey.includes('arianet') && !/text:(hola|kaixo|hello)/.test(shapeKey);
    for (const p of P) {
      if (p.free) {
        p.tx += Math.sin(tm * 0.0003 + p.ph) * 0.3;
        p.ty += Math.cos(tm * 0.00025 + p.ph) * 0.3;
      }
      const k = p.free ? 0.002 : 0.045;
      p.vx += (p.tx - p.x) * k * dt;
      p.vy += (p.ty - p.y) * k * dt;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) {
        const f = (1 - Math.sqrt(d2) / 120) * 3.2, d = Math.sqrt(d2) || 1;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
      p.vx *= 0.86;
      p.vy *= 0.86;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
      const al = (p.free ? 0.28 : p.a) * (dim ? (mob ? 0.5 : 0.38) : 1) * (0.75 + 0.25 * Math.sin(tm * 0.003 + p.ph));
      const sz = p.s + (p.free ? 0 : 0.4) + (mob ? 0.3 : 0);
      cx.fillStyle = `rgba(${(col[0] + sp * (255 - col[0])) | 0},${(col[1] + sp * (255 - col[1])) | 0},${col[2] | 0},${al})`;
      cx.fillRect(p.x, p.y, sz, sz);
    }
    cx.globalCompositeOperation = 'source-over';
    if (!RM) requestAnimationFrame(loop);
  }
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  let tt: number | undefined;
  addEventListener('touchmove', (e) => {
    const tc = e.touches[0];
    mouse.x = tc.clientX;
    mouse.y = tc.clientY;
    clearTimeout(tt);
    tt = window.setTimeout(() => { mouse.x = mouse.y = -9999; }, 500);
  }, { passive: true });
  addEventListener('pointerdown', (e) => {
    if (!RM && !(e.target as Element).closest('button,a,input,textarea,summary,select,label')) burst(e.clientX, e.clientY, 26);
  });
  let lastW = innerWidth;
  addEventListener('resize', () => {
    // En móvil la barra de direcciones cambia la altura al hacer scroll: solo
    // recalculamos si cambia el ancho, o el dibujo saltaría constantemente.
    if (mobile() && innerWidth === lastW) return;
    lastW = innerWidth;
    resize();
    setShape(shapeKey, true);
  });

  /* ---------- secciones ---------- */
  const secs = Array.from(document.querySelectorAll<HTMLElement>('.home section[data-shape]'));
  const dots = $('dots');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`;
    a.setAttribute('aria-label', `${D.ui.dotLabel} ${s.dataset.name || s.id}`);
    dots.append(a);
  });
  const dotEls = Array.from(dots.children) as HTMLElement[];
  const bar = $('bar');
  let current: HTMLElement | null = null;
  function onScroll() {
    const mid = innerHeight * 0.5;
    // La última sección con forma cuyo borde superior ya ha pasado la mitad
    // de la pantalla (así la FAQ y el pie mantienen la forma de "hola").
    let best = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top <= mid) best = s;
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    if (best !== current) {
      current = best;
      tint = TINTS[best.id] || tint;
      dotEls.forEach((d, i) => d.classList.toggle('on', secs[i] === best));
      setShape(best.dataset.shape || 'scatter');
      enter(best.id);
    }
  }
  addEventListener('scroll', onScroll, { passive: true });

  // Titulares que entran palabra a palabra.
  document.querySelectorAll<HTMLElement>('.home h2.rv').forEach((h) => {
    const words = (h.textContent || '').trim().split(/\s+/);
    h.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'w';
      s.textContent = w;
      s.style.transitionDelay = `${i * 0.07}s`;
      h.append(s, ' ');
    });
    h.classList.add('ws');
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      io.unobserve(e.target);
    }
  }), { threshold: 0.2 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // Brillo que sigue al ratón en tarjetas.
  document.querySelectorAll<HTMLElement>('.spot').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  const started: Record<string, boolean> = {};
  function enter(id: string) {
    if (started[id]) return;
    started[id] = true;
    if (id === 'crea') go(D.samples[0].text, true);
    if (id === 'agente') chat();
    if (id === 'siempre') feed();
  }

  /* ---------- boceto ---------- */
  const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tplRe = D.tpls.map((x) => new RegExp(x.re));
  const NOPE = /\b(drogas?|drugs?|cocaina|cocaine|hachis|marihuana|narcos?|armas?|weapons?|guns?|pistolas?|explosiv\w*|porno?\w*|sexo?|prostituc\w*|escorts?|put[ao]s?|estafas?|scams?|fraudes?|frauds?|hacke\w*|robar|robos?|sicari\w*|matar|kill\w*|asesin\w*|terroris\w*|nazis?|blanqueo|contrabando|falsific\w*|mierda|shit|fuck\w*|joder|gilipollas|cabron\w*|pollas?)\b/;
  function junk(text: string) {
    const w = fold(text);
    if (NOPE.test(w)) return true;
    const words = w.match(/[a-zñ]{2,}/g) || [];
    return words.length < 2 || !/[aeiou]/.test(w) || /(.)\1{3,}/.test(w) || words.some((x) => x.length > 18 || /[^aeiouy\s]{6,}/.test(x));
  }
  let gi = 0;
  const cap = (w: string) => w.replace(/(^|\s)(\S)/g, (_m, a, b) => a + b.toUpperCase());
  const UP = 'A-ZÁÉÍÓÚÑ';
  const LO = '\\wáéíóúñü';
  const cityRe = D.lang === 'en' ? /\s(?:in|from)\s+/ : D.lang === 'es' ? /\s(?:en|de)\s+/ : null;
  function plan(text: string): Plan {
    const low = fold(text);
    const bad = junk(text);
    let sub: Tpl | undefined;
    if (!bad) {
      const i = tplRe.findIndex((r) => r.test(low));
      if (i >= 0) sub = D.tpls[i];
    }
    if (!sub) sub = D.generic[gi++ % D.generic.length];
    let name = '', city = '';
    if (!bad) {
      const ex = text.match(/(?:llamad[oa]|se llama|de nombre|called|named)\s+["“']?([^,.;"”']{2,30})/i);
      if (ex) name = cap(ex[1].trim().split(/\s+(?:en|in)\s+/i)[0]);
      if (cityRe) {
        const cm = text.match(new RegExp(cityRe.source + `([${UP}][${LO}-]+(?:\\s+[${UP}][${LO}-]+)?)`));
        if (cm) city = cm[1];
      }
      if (!name) {
        const re = new RegExp(`[${UP}][${LO}&'’-]*(?:\\s+[${UP}&][${LO}&'’-]*)*`, 'g');
        for (const m of text.matchAll(re)) {
          if (m.index === 0) continue;
          if (city && m[0] === city) continue;
          if (/\b(?:en|de|in|from)\s+$/.test(text.slice(Math.max(0, (m.index || 0) - 5), m.index))) continue;
          if (/^I\b/.test(m[0])) continue;
          name = m[0];
          break;
        }
      }
    }
    const st = sub.style as Tpl['style'] & { imgs?: string[]; tiles?: string[]; plate?: string; dot?: string };
    const brand = name || sub.brand;
    const cards = sub.cards.map((lab, k): [string, string] => {
      let bgc = '';
      if (sub!.photos && st.imgs) bgc = `url(/demo/${st.imgs[k]}.jpg) center/cover`;
      else if (st.tiles) bgc = st.tiles[k] || '';
      else if (st.l === 'rest') bgc = st.plate || 'radial-gradient(circle at 35% 30%,#f6d39a,#c0632a 60%,#5a2a10)';
      return [bgc, lab];
    });
    const slug = fold(brand).replace(/[^a-z0-9]+/g, '') || D.ui.domain;
    return {
      ...st,
      label: sub.label,
      brand,
      city,
      name,
      url: `${slug}.es`,
      h: city && sub.hc ? sub.hc.replace('{c}', city) : sub.h,
      btn: sub.btn,
      chat: sub.chat,
      nav: sub.nav,
      cards,
    } as Plan;
  }

  const pin = $<HTMLInputElement>('pin');
  const chips = $('chips');
  D.samples.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = s.chip;
    b.addEventListener('click', () => { auto = false; go(D.samples[i].text, true); });
    chips.append(b);
  });
  let run = 0, auto = true, si = 0;
  const stopAuto = () => { auto = false; };
  pin.addEventListener('focus', stopAuto);
  pin.addEventListener('input', stopAuto);
  $('pform').addEventListener('submit', (e) => {
    e.preventDefault();
    auto = false;
    const v = pin.value.trim();
    if (v.length < 3) { pin.focus(); return; }
    go(v, false);
  });
  $('lead').addEventListener('click', () => {
    const m = $<HTMLTextAreaElement>('about');
    if (m && !m.value) m.value = pin.value;
  });
  async function typeIn(txt: string, id: number) {
    pin.value = '';
    for (const ch of txt) {
      if (id !== run) return false;
      pin.value += ch;
      await sleep(34);
    }
    return true;
  }
  async function typeTxt(el: HTMLElement, txt: string, ms: number, id: number) {
    el.textContent = '';
    for (const ch of txt) {
      if (id !== run) return false;
      el.textContent += ch;
      await sleep(ms);
    }
    return true;
  }
  const page = $('page');
  async function go(text: string, typed: boolean) {
    const id = ++run;
    $('lead').classList.remove('on');
    ['pnav', 'pimg', 'ph', 'pbtn', 'pcards', 'pchat'].forEach((k) => $(k).classList.remove('show'));
    const ai = $('ai');
    ai.textContent = '';
    if (typed && !(await typeIn(text, id))) return;
    $('status').textContent = D.ui.analysing;
    await sleep(500);
    if (id !== run) return;
    const b = plan(text);
    const [tS, tN, tC, tE] = D.ui.tags;
    const tags = ([[tS, b.label], b.name && [tN, b.name], b.city && [tC, b.city], [tE, b.style]] as ([string, string] | '')[]).filter(Boolean) as [string, string][];
    for (const [k, v] of tags) {
      if (id !== run) return;
      const sp = document.createElement('span');
      const bb = document.createElement('b');
      bb.textContent = `${k}:`;
      sp.append(bb, ` ${v}`);
      ai.append(sp);
      await sleep(260);
    }
    page.style.background = b.bg;
    page.style.color = b.fg;
    $('url').textContent = b.url;
    $('pbrand').textContent = b.brand;
    page.dataset.l = b.l;
    page.classList.toggle('gym', !!(b as { gym?: boolean }).gym);
    $('pnavl').textContent = b.nav;
    $('ph').style.color = b.hc;
    $('pimg').style.background = b.img;
    const pc = $('pcards');
    pc.textContent = '';
    for (const [bgc, lab] of b.cards) {
      const d = document.createElement('div');
      d.style.background = b.card;
      const i = document.createElement('i');
      const dot = (b as { dot?: string }).dot;
      if (bgc) i.style.background = bgc;
      else if (dot) i.style.background = dot;
      const s = document.createElement('span');
      s.textContent = lab;
      d.append(i, s);
      pc.append(d);
    }
    const steps = ['pnav', 'pimg', 'ph', 'pbtn', 'pcards', 'pchat'];
    for (let k = 0; k < steps.length; k++) {
      if (id !== run) return;
      const key = steps[k];
      $('status').textContent = `${D.ui.generating} · ${D.ui.steps[k]}`;
      $(key).classList.add('show');
      if (key === 'ph') await typeTxt($('ph'), b.h, 32, id);
      if (key === 'pbtn') {
        const pb = $('pbtn');
        pb.textContent = '';
        if (b.l === 'home') {
          const s = document.createElement('span');
          s.textContent = D.ui.search;
          const bb = document.createElement('b');
          bb.textContent = D.ui.searchBtn;
          pb.append(s, bb);
        } else pb.textContent = b.btn;
      }
      if (key === 'pchat') $('pchat').textContent = b.chat;
      await sleep(380);
    }
    if (id !== run) return;
    $('status').textContent = '';
    $('lead').classList.add('on');
    if (auto) {
      await sleep(4200);
      if (id === run && auto) {
        si = (si + 1) % D.samples.length;
        go(D.samples[si].text, true);
      }
    }
  }

  /* ---------- chat ---------- */
  async function chat() {
    const bx = $('msgs');
    for (;;) {
      bx.textContent = '';
      for (const [w, txt] of D.chat) {
        if (w === 'a') {
          const ty = document.createElement('div');
          ty.className = 'm a';
          const sp = document.createElement('span');
          sp.className = 'typing';
          sp.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
          ty.append(sp);
          bx.append(ty);
          await sleep(1100);
          ty.remove();
        }
        const m = document.createElement('div');
        m.className = `m ${w}`;
        m.textContent = txt;
        bx.append(m);
        await sleep(w === 'u' ? 1300 : 900);
      }
      await sleep(5000);
      if (RM) return;
    }
  }

  /* ---------- feed ---------- */
  async function feed() {
    const f = $('feed');
    let h = 8, mn = 7, i = 0;
    for (;;) {
      const [title, sub] = D.tasks[i % D.tasks.length];
      const el = document.createElement('div');
      el.className = 'task';
      const ck = document.createElement('i');
      ck.className = 'ck';
      ck.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
      const tx = document.createElement('div');
      tx.className = 'tx';
      const b = document.createElement('b');
      b.textContent = title;
      const sm = document.createElement('small');
      sm.textContent = sub;
      tx.append(b, sm);
      const tm = document.createElement('time');
      tm.textContent = `${String(h).padStart(2, '0')}:${String(mn).padStart(2, '0')}`;
      el.append(ck, tx, tm);
      f.append(el);
      while (f.children.length > 7) f.firstElementChild?.remove();
      i++;
      mn += 7 + ((Math.random() * 9) | 0);
      if (mn >= 60) { mn -= 60; h = (h + 1) % 24; }
      await sleep(1500);
      if (RM && i >= 6) return;
    }
  }

  /* ---------- sectores ---------- */
  const sl = $('slist');
  const sd = $('sdesc');
  let sAuto = true;
  const pick = (i: number) => {
    sectorIdx = i;
    Array.from(sl.children).forEach((b, k) => b.classList.toggle('on', k === i));
    sd.textContent = sectors[i][2];
    if (shapeKey === 'sector') setShape('sector', true);
  };
  sectors.forEach((s, i) => {
    // Con landing propia (s[3]) la tarjeta es un enlace con el mismo aspecto:
    // al pasar por encima o enfocarla se comporta igual, y el clic navega.
    const f = () => { sAuto = false; pick(i); };
    let b: HTMLElement;
    if (s[3]) {
      const a = document.createElement('a');
      a.href = s[3];
      b = a;
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.addEventListener('click', f);
      b = btn;
    }
    b.className = 'sbtn';
    b.textContent = s[0];
    b.addEventListener('mouseenter', f);
    b.addEventListener('focus', f);
    sl.append(b);
  });
  pick(0);
  setInterval(() => {
    if (sAuto && current && current.id === 'sectores') pick((sectorIdx + 1) % sectors.length);
  }, 2600);

  // Botones "magnéticos" (solo con ratón).
  if (matchMedia('(hover:hover)').matches && !RM)
    document.querySelectorAll<HTMLElement>('.home .btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px) scale(1.05)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });

  resize();
  // Espera a la fuente para dibujar el logo con ella; las partículas salen
  // disparadas desde el centro al cargar.
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    shapeKey = '';
    current = null;
    onScroll();
    if (!current) setShape('text:arianet');
    P.forEach((p) => {
      p.x = W / 2 + (Math.random() - 0.5) * 20;
      p.y = H * 0.32 + (Math.random() - 0.5) * 20;
      const a = Math.random() * 6.28, f = 10 + Math.random() * 40;
      p.vx = Math.cos(a) * f;
      p.vy = Math.sin(a) * f;
    });
    if (RM) P.forEach((p) => { p.x = p.tx; p.y = p.ty; });
    requestAnimationFrame(loop);
  });
}

/**
 * Formulario de contacto de la portada. Envía a la API de arianet-crm igual
 * que /empezar (mismo endpoint y mismo Turnstile). Si falla, ofrece el email.
 */
export function initContactForm(): void {
  const form = document.getElementById('f') as HTMLFormElement | null;
  const dataEl = document.getElementById('home-data');
  if (!form || !dataEl) return;
  const D = JSON.parse(dataEl.textContent || '{}') as HomeData;
  const ok = document.getElementById('ok')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const sketch = (document.getElementById('pin') as HTMLInputElement | null)?.value.trim() ?? '';
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: '',
      business: String(data.get('business') ?? ''),
      about: String(data.get('about') ?? ''),
      hasSite: false,
      currentUrl: '',
      plan: 'unsure',
      style: 'unsure',
      notes: `Formulario de la portada (${D.lang})${sketch ? ` · Boceto probado: «${sketch}»` : ''}`,
      turnstileToken: String(data.get('cf-turnstile-response') ?? ''),
    };
    ok.classList.remove('err');
    ok.textContent = '';
    btn.disabled = true;
    btn.textContent = D.ui.sending;
    try {
      const apiUrl = import.meta.env.PUBLIC_API_URL;
      if (!apiUrl) throw new Error('PUBLIC_API_URL no definida en el build');
      const res = await fetch(`${apiUrl}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`API respondió ${res.status}`);
      form.hidden = true;
      ok.textContent = D.ui.ok;
    } catch (err) {
      console.error(err);
      ok.classList.add('err');
      ok.textContent = `${D.ui.error} `;
      const a = document.createElement('a');
      a.href = 'mailto:hola@arianet.eu';
      a.textContent = 'hola@arianet.eu';
      ok.append(a);
      btn.disabled = false;
      btn.textContent = D.ui.submit;
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    }
  });
}
