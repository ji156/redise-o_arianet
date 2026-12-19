/**
 * Página «Landing pages» (components/servicios/LandingPages.astro).
 *
 *  - Hero: el ruido de la web de ejemplo (menús, banners, ventanas) se cae
 *    con el scroll hasta dejar el titular y el botón.
 *  - Anatomía: se enciende el bloque de la landing que se está leyendo.
 *  - A/B: las barras de ejemplo se dibujan al llegar.
 *  - Medición: el camino del anuncio al formulario se ilumina al bajar.
 *
 * El marcado ya trae el estado final; `live` activa lo que depende del scroll.
 * Con movimiento reducido no se activa nada.
 */
import { clamp, mobile, onFrame, passProgress, pinProgress, reading, rm, whenSeen } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

/** Orden en que cae cada elemento: lo último, la ventana que tapa el titular. */
const ORDER = [5, 0, 6, 3, 10, 1, 7, 4, 9, 2, 11, 8];

/** Quitar ruido. */
function hero(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-lp-stage]')!;
  const pin = stage.firstElementChild as HTMLElement;
  const canvas = stage.querySelector<HTMLElement>('[data-lp-canvas]')!;
  const core = stage.querySelector<HTMLElement>('[data-lp-core]')!;
  const btn = stage.querySelector<HTMLElement>('[data-lp-btn]')!;
  const count = stage.querySelector<HTMLElement>('[data-lp-count]')!;
  const noise = all(stage, '[data-lp-noise]');
  // Cada pieza empieza a caer en su turno, con su giro y su deriva.
  const bits = noise.map((el, i) => {
    const rank = ORDER.indexOf(i) < 0 ? i : ORDER.indexOf(i);
    const dir = rank % 2 ? 1 : -1;
    return { el, start: rank * 0.055, spin: dir * (14 + ((rank * 11) % 34)), drift: dir * (10 + ((rank * 7) % 30)) };
  });
  const FALL = 0.3;

  sec.classList.add('live');
  stage.classList.add('live');
  onFrame(() => {
    // En móvil sólo se fija la demo, que no llena la pantalla: el recorrido
    // es lo que le sobra a su pista.
    const room = stage.offsetHeight - pin.offsetHeight;
    const raw = mobile.matches
      ? room > 0
        ? clamp((navH() + 12 - stage.getBoundingClientRect().top) / room)
        : 1
      : pinProgress(sec, navH());
    const p = clamp((raw - 0.06) / 0.84);
    const h = canvas.offsetHeight * 1.15;
    let left = 0;
    bits.forEach(({ el, start, spin, drift }) => {
      const t = clamp((p - start) / FALL);
      if (t < 0.5) left++;
      // Caída con gravedad: despacio al soltarse y cada vez más rápido.
      const y = t * t * h;
      el.style.transform = t ? `translate(${(drift * t).toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(spin * t).toFixed(1)}deg)` : '';
      el.style.opacity = t >= 1 ? '0' : '';
    });
    core.style.setProperty('--k', clamp((p - 0.5) / 0.45).toFixed(3));
    btn.classList.toggle('on', left === 0 && p > 0.9);
    count.textContent = left
      ? (count.dataset.some ?? '').replace('{n}', String(left))
      : (count.dataset.none ?? '');
  });
}

/** Anatomía: bloque que se está leyendo. */
function anatomy(box: HTMLElement): void {
  const zones = all(box, '[data-lp-zone]');
  const items = all(box, '[data-lp-item]');
  box.classList.add('live');
  onFrame(() => {
    const i = reading(items, 0.55);
    zones.forEach((z, k) => z.classList.toggle('on', k === i));
    items.forEach((it, k) => it.classList.toggle('on', k === i));
  });
}

/** Camino de la medición: se llena según cruza la pantalla. */
function path(list: HTMLElement): void {
  const stops = all(list, '[data-lp-stop]');
  list.classList.add('live');
  onFrame(() => {
    const p = mobile.matches ? passProgress(list, 0.7, -0.05) : passProgress(list, 0.85, 0.35);
    list.style.setProperty('--p', p.toFixed(3));
    stops.forEach((s, k) => s.classList.toggle('on', p >= k / (stops.length - 1) - 0.01));
  });
}

export function initLandingPages(): void {
  if (rm) return;
  const h = document.querySelector<HTMLElement>('[data-lp-hero]');
  const an = document.querySelector<HTMLElement>('[data-lp-an]');
  const ab = document.querySelector<HTMLElement>('[data-lp-ab]');
  const pt = document.querySelector<HTMLElement>('[data-lp-path]');
  if (h) hero(h);
  if (an) anatomy(an);
  if (ab) {
    ab.classList.add('live');
    whenSeen(ab, () => ab.classList.add('on'), 0.7);
  }
  if (pt) path(pt);
}
