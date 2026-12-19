/**
 * Página «Mantenimiento web» (components/servicios/Mantenimiento.astro).
 *
 *  - Hero: las cuatro luces del panel se encienden una a una al verlo.
 *  - Volver a ayer: el deslizador de tiempo rompe o restaura la web de
 *    ejemplo según el momento elegido.
 *  - Cambio, indicadores e informe: aparecen al llegar a ellos.
 *
 * El marcado ya trae el estado final; `live` activa cada pieza. Con
 * movimiento reducido solo queda activo el deslizador, que maneja el
 * visitante.
 */
import { rm, timers, whenSeen } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

/** Panel de estado. */
function panel(root: HTMLElement): void {
  const lights = all(root, '[data-ma-light]');
  const { wait } = timers();
  root.classList.add('live');
  whenSeen(
    root,
    () => {
      lights.forEach((l, i) => void wait(500 + i * 650).then(() => l.classList.add('on')));
      void wait(500 + lights.length * 650).then(() => root.classList.add('done'));
    },
    0.85,
  );
}

/** Deslizador de tiempo. */
function back(root: HTMLElement): void {
  const web = root.querySelector<HTMLElement>('[data-ma-web]')!;
  const error = root.querySelector<HTMLElement>('[data-ma-error]')!;
  const range = root.querySelector<HTMLInputElement>('[data-ma-range]')!;
  const now = root.querySelector<HTMLElement>('[data-ma-now]')!;
  const restore = root.querySelector<HTMLButtonElement>('[data-ma-restore]')!;
  const live = root.querySelector<HTMLElement>('[data-ma-live]')!;
  const stops = all(root, '[data-ma-stop]');
  const [time, label] = [now.querySelector('b')!, now.querySelector('span')!];

  const set = (announce: boolean) => {
    const i = Number(range.value);
    const stop = stops[i];
    const bad = stop.hasAttribute('data-bad');
    const text = i === 0 && announce ? live.dataset.restored! : stop.dataset.label!;
    web.classList.toggle('broken', bad);
    root.classList.toggle('bad', bad);
    error.hidden = !bad;
    time.textContent = stop.dataset.time!;
    label.textContent = text;
    stops.forEach((s, n) => s.classList.toggle('is', n === i));
    range.setAttribute('aria-valuetext', `${stop.dataset.time}. ${stop.dataset.label}`);
    restore.disabled = i === 0;
    if (announce) live.textContent = `${stop.dataset.time}. ${text}`;
  };

  root.classList.add('live');
  // La demo arranca en «ahora», con la web rota, para poder arreglarla.
  range.value = range.max;
  range.addEventListener('input', () => set(true));
  restore.addEventListener('click', () => {
    range.value = '0';
    set(true);
    range.focus();
  });
  set(false);
}

export function initMantenimiento(): void {
  const p = document.querySelector<HTMLElement>('[data-ma-panel]');
  const b = document.querySelector<HTMLElement>('[data-ma-back]');
  if (b) back(b);
  if (rm) return;
  if (p) panel(p);
  all(document, '[data-ma-seen]').forEach((el) => {
    el.classList.add('live', 'pre');
    whenSeen(el, () => el.classList.remove('pre'), 0.8);
  });
}
