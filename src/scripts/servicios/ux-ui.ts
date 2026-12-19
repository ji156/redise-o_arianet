/**
 * Página «UX / UI de apps» (components/servicios/UxUi.astro).
 *
 *  - Hero: el mapa de pantallas empieza enredado y se ordena con el scroll.
 *  - Prototipo: tres pantallas por las que se pasa tocando.
 *  - Antes y después: barra que se arrastra o se mueve con el teclado.
 *  - Sistema de diseño: las piezas del botón se separan al llegar y el
 *    interruptor cambia entre tema claro y oscuro.
 *
 * El marcado ya trae el estado final; `live` activa cada pieza. Con
 * movimiento reducido el mapa se queda ordenado y solo siguen activos los
 * controles que maneja el visitante.
 */
import { clamp, mobile, onFrame, pinProgress, rm, whenSeen } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const SVG = 'http://www.w3.org/2000/svg';

type Spot = [x: number, y: number, turn: number];

/** Posición de cada pantalla (centro, en % del tablero) y su giro en grados. */
const LAYOUT = {
  desk: {
    chaos: [[63, 71, -9], [19, 25, 7], [80, 36, -5], [36, 79, 10], [50, 22, -12], [16, 58, 6]] as Spot[],
    order: [[18, 27, 0], [50, 27, 0], [82, 27, 0], [82, 73, 0], [50, 73, 0], [18, 73, 0]] as Spot[],
  },
  phone: {
    chaos: [[68, 81, -9], [26, 15, 7], [74, 42, -6], [30, 84, 10], [70, 14, -11], [24, 50, 6]] as Spot[],
    order: [[27, 17, 0], [73, 17, 0], [73, 50, 0], [27, 50, 0], [27, 83, 0], [73, 83, 0]] as Spot[],
  },
};
/** El flujo que queda: cada pantalla lleva a la siguiente. */
const FLOW = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
/** Los atajos cruzados del mapa enredado, que desaparecen al ordenar. */
const NOISE = [[0, 2], [0, 3], [1, 3], [1, 5], [2, 4], [2, 5], [0, 4], [3, 5], [5, 0]];

/** Del caos al flujo. */
function hero(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-ux-stage]')!;
  const pin = stage.firstElementChild as HTMLElement;
  const board = stage.querySelector<HTMLElement>('[data-ux-board]')!;
  const svg = stage.querySelector<SVGSVGElement>('[data-ux-wires]')!;
  const state = stage.querySelector<HTMLElement>('[data-ux-state]')!;
  const nodes = all(board, '[data-ux-node]');

  const wire = (noise: boolean) => {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('class', noise ? 'ux-wire ux-wire--noise' : 'ux-wire');
    if (!noise) p.setAttribute('marker-end', 'url(#ux-arrow)');
    svg.appendChild(p);
    return p;
  };
  const noise = NOISE.map(() => wire(true));
  const flow = FLOW.map(() => wire(false));

  sec.classList.add('live');
  stage.classList.add('live');
  board.classList.add('live');

  let box = '';
  let said = '';
  onFrame(() => {
    // En móvil sólo se fija la demo: el recorrido es lo que sobra a su pista.
    const room = stage.offsetHeight - pin.offsetHeight;
    const raw = mobile.matches
      ? room > 0
        ? clamp((navH() + 10 - stage.getBoundingClientRect().top) / room)
        : 1
      : pinProgress(sec, navH());
    const lin = clamp((raw - 0.08) / 0.72);
    // Arranca y frena con suavidad.
    const p = lin * lin * (3 - 2 * lin);

    const W = board.clientWidth;
    const H = board.clientHeight;
    const vb = `0 0 ${W} ${H}`;
    if (vb !== box) {
      box = vb;
      svg.setAttribute('viewBox', vb);
    }
    const { chaos, order } = mobile.matches ? LAYOUT.phone : LAYOUT.desk;
    const at = nodes.map((el, i) => {
      const x = lerp(chaos[i][0], order[i][0], p);
      const y = lerp(chaos[i][1], order[i][1], p);
      el.style.left = `${x.toFixed(2)}%`;
      el.style.top = `${y.toFixed(2)}%`;
      el.style.transform = `translate(-50%, -50%) rotate(${lerp(chaos[i][2], 0, p).toFixed(2)}deg)`;
      return { x: (x / 100) * W, y: (y / 100) * H, hw: el.offsetWidth / 2 + 6, hh: el.offsetHeight / 2 + 6 };
    });

    // Cada flecha va de borde a borde; enredada se curva, ordenada es recta.
    const draw = (path: SVGPathElement, [a, b]: number[], bend: number) => {
      const A = at[a];
      const B = at[b];
      const dx = B.x - A.x;
      const dy = B.y - A.y;
      const len = Math.hypot(dx, dy) || 1;
      const cut = (n: (typeof at)[number]) =>
        Math.min(n.hw / Math.max(Math.abs(dx), 0.001), n.hh / Math.max(Math.abs(dy), 0.001), 0.48);
      const ta = cut(A);
      const tb = cut(B);
      const x1 = A.x + dx * ta;
      const y1 = A.y + dy * ta;
      const x2 = B.x - dx * tb;
      const y2 = B.y - dy * tb;
      const k = bend * (1 - p) * len * 0.35;
      const cx = (x1 + x2) / 2 + (-dy / len) * k;
      const cy = (y1 + y2) / 2 + (dx / len) * k;
      path.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    };
    flow.forEach((el, i) => {
      draw(el, FLOW[i], i % 2 ? 1 : -1);
      el.style.opacity = lerp(0.45, 1, p).toFixed(2);
    });
    const fade = clamp(1 - p * 1.5);
    noise.forEach((el, i) => {
      draw(el, NOISE[i], i % 2 ? -0.8 : 0.8);
      el.style.opacity = (fade * 0.8).toFixed(2);
    });

    board.style.setProperty('--k', clamp((p - 0.6) / 0.35).toFixed(3));
    const text = (p > 0.75 ? state.dataset.after : state.dataset.before) ?? '';
    if (text !== said) {
      said = text;
      state.textContent = text;
    }
  });
}

/** Prototipo navegable. */
function proto(root: HTMLElement): void {
  const screens = all(root, '[data-ux-screen]');
  const notes = all(root, '[data-ux-note]');
  const status = root.querySelector<HTMLElement>('[data-ux-status]')!;
  const next = root.querySelector<HTMLElement>('[data-ux-next]')!;
  const done = root.querySelector<HTMLElement>('[data-ux-done]')!;

  const show = (i: number, byUser: boolean) => {
    screens.forEach((s, k) => {
      s.hidden = k !== i;
      s.classList.toggle('in', k === i && byUser);
    });
    notes.forEach((n, k) => n.classList.toggle('on', k === i));
    status.textContent = status.dataset[`s${i + 1}`] ?? '';
    // El foco sigue a la pantalla, como al navegar en una app.
    if (byUser) screens[i].querySelector<HTMLElement>('.ux-phone__h')?.focus({ preventScroll: true });
  };

  root.classList.add('live');
  show(0, false);
  all<HTMLButtonElement>(root, '[data-ux-go]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const text = btn.dataset.uxDetail;
      if (text) {
        done.textContent = text;
        next.textContent = text;
      }
      show(Number(btn.dataset.uxGo), true);
    }),
  );
}

/** Antes y después. */
function compare(root: HTMLElement): void {
  const before = root.querySelector<HTMLElement>('[data-ux-before]')!;
  const after = root.querySelector<HTMLElement>('.ux-pane--after')!;
  const range = root.querySelector<HTMLInputElement>('[data-ux-range]')!;
  const handle = root.querySelector<HTMLElement>('[data-ux-handle]')!;
  const set = () => {
    const v = Number(range.value);
    before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    // El «después» se recorta por el otro lado: así su etiqueta desaparece
    // con él en vez de quedarse encima del «antes».
    after.style.clipPath = `inset(0 0 0 ${v}%)`;
    handle.style.left = `${v}%`;
    range.setAttribute('aria-valuetext', `${v} %`);
  };
  root.classList.add('live');
  range.addEventListener('input', set);
  set();
}

/** Sistema de diseño. */
function system(root: HTMLElement): void {
  const sw = root.querySelector<HTMLButtonElement>('[data-ux-theme]')!;
  root.classList.add('live');
  sw.addEventListener('click', () => {
    const dark = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(dark));
    root.dataset.theme = dark ? 'dark' : 'light';
  });
  if (rm) return;
  root.classList.add('pre');
  whenSeen(root, () => root.classList.remove('pre'), 0.75);
}

export function initUxUi(): void {
  const h = document.querySelector<HTMLElement>('[data-ux-hero]');
  const p = document.querySelector<HTMLElement>('[data-ux-proto]');
  const c = document.querySelector<HTMLElement>('[data-ux-cmp]');
  const d = document.querySelector<HTMLElement>('[data-ux-ds]');
  if (h && !rm) hero(h);
  if (p) proto(p);
  if (c) compare(c);
  if (d) system(d);
}
