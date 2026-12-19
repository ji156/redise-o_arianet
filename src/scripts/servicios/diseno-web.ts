/**
 * Página «Diseño de páginas web» (components/servicios/DisenoWeb.astro).
 *
 *  - Hero: el boceto se convierte en la web terminada según se baja.
 *  - Capas: la página se separa en 3D y se ilumina la capa que se está leyendo.
 *  - Responsive: el marco cambia de ancho y la web recoloca sus bloques.
 *  - Idiomas: el selector cambia los textos de la web de ejemplo.
 *
 * El marcado ya trae el estado final; `live` activa lo que depende del scroll.
 * Con movimiento reducido sólo quedan los dos selectores, sin transiciones.
 */
import { mobile, onFrame, passProgress, pinProgress, reading, rm, segmented, timers, whenSeen } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

/** Del boceto a la web. */
function hero(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-dw-stage]')!;
  const [a, b] = all(stage, '.dw-label');
  sec.classList.add('live');
  stage.classList.add('live');
  onFrame(() => {
    // Escritorio: avance por el tramo en que el hero está fijado. Móvil: lo
    // que ha subido el marco por la pantalla.
    const raw = mobile.matches ? passProgress(stage, 0.62, 0.16) : pinProgress(sec, navH());
    // Un margen al principio y al final para ver el boceto y la web enteros.
    const p = Math.min(1, Math.max(0, (raw - 0.08) / 0.8));
    stage.style.setProperty('--p', p.toFixed(4));
    stage.style.setProperty('--edge-o', p <= 0 || p >= 1 ? '0' : '1');
    a.classList.toggle('on', p < 0.5);
    b.classList.toggle('on', p >= 0.5);
  });
}

/** Capas en 3D. */
function layers(box: HTMLElement): void {
  const stack = box.querySelector<HTMLElement>('[data-dw-stack]')!;
  const planes = all(box, '[data-dw-ly]');
  const items = all(box, '[data-dw-item]');
  box.classList.add('live');
  onFrame(() => {
    // Las capas se separan al llegar a la sección y luego se quedan así.
    const open = passProgress(box, 0.95, 0.35);
    const max = mobile.matches ? 24 : 46;
    stack.style.setProperty('--gap', `${(open * max).toFixed(1)}px`);
    const i = reading(items, mobile.matches ? 0.72 : 0.55);
    planes.forEach((p, k) => p.classList.toggle('on', k === i));
    items.forEach((it, k) => it.classList.toggle('on', k === i));
  });
}

/** Responsive: tres dispositivos. La primera vez los recorre solo. */
function responsive(box: HTMLElement): void {
  const frame = box.querySelector<HTMLElement>('[data-dw-frame]')!;
  const site = frame.querySelector<HTMLElement>('[data-ms]')!;
  const group = box.querySelector<HTMLElement>('[role="group"]')!;
  const devs = all<HTMLButtonElement>(group, 'button').map((b) => b.dataset.dev ?? 'desk');
  const { wait, stop } = timers();
  const pick = segmented(group, (i, byUser) => {
    if (byUser) stop();
    frame.dataset.dev = devs[i];
    site.dataset.dev = devs[i];
  });
  if (rm) return;
  whenSeen(
    box,
    async () => {
      for (const i of [1, 2, 0]) {
        await wait(1600);
        pick(i);
      }
    },
    0.6,
  );
}

/** Idiomas de la web de ejemplo. */
function languages(box: HTMLElement): void {
  const group = box.querySelector<HTMLElement>('[role="group"]')!;
  const codes = all<HTMLButtonElement>(group, 'button').map((b) => b.dataset.lPick ?? 'es');
  const texts = all(box, '[data-l]');
  segmented(group, (i) => texts.forEach((el) => (el.hidden = el.dataset.l !== codes[i])));
}

export function initDisenoWeb(): void {
  const h = document.querySelector<HTMLElement>('[data-dw-hero]');
  const ly = document.querySelector<HTMLElement>('[data-dw-layers]');
  const rs = document.querySelector<HTMLElement>('[data-dw-rs]');
  const lg = document.querySelector<HTMLElement>('[data-dw-langs]');

  if (rs) responsive(rs);
  if (lg) languages(lg);
  if (rm) return;
  if (h) hero(h);
  if (ly) layers(ly);
}
