/**
 * Utilidades de las páginas de servicio.
 *
 * Las escenas dependen de qué parte de la página se está leyendo, así que se
 * calculan con la posición de scroll (como en sector-demo.ts), no con el
 * `rootMargin` de un IntersectionObserver.
 */

/** El visitante prefiere no ver animaciones: todo se deja en su estado final. */
export const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Vista de móvil: las piezas fijadas al scroll pasan a su versión vertical. */
export const mobile = matchMedia('(max-width: 899px)');

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const tasks = new Set<() => void>();
let ticking = false;
const run = () => {
  ticking = false;
  tasks.forEach((fn) => fn());
};
const queue = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(run);
};

/** Llama a `fn` ahora y en cada scroll o cambio de tamaño, una vez por fotograma. */
export function onFrame(fn: () => void): void {
  if (!tasks.size) {
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
  }
  tasks.add(fn);
  fn();
}

/**
 * Avance (0 a 1) por un contenedor más alto que la pantalla con su contenido
 * fijado: 0 cuando su borde superior llega a `top`, 1 cuando acaba.
 */
export function pinProgress(track: HTMLElement, top = 0): number {
  const r = track.getBoundingClientRect();
  const room = r.height - (innerHeight - top);
  return room <= 0 ? 1 : clamp((top - r.top) / room);
}

/**
 * Avance (0 a 1) de un elemento al cruzar la pantalla: 0 cuando su borde
 * superior está en `from` (fracción de la altura de la pantalla) y 1 en `to`.
 */
export function passProgress(el: HTMLElement, from = 0.9, to = 0.3): number {
  const y = el.getBoundingClientRect().top / innerHeight;
  return clamp((from - y) / (from - to));
}

/** Llama a `fn` una sola vez, cuando el elemento asoma lo bastante en pantalla. */
export function whenSeen(el: HTMLElement, fn: () => void, at = 0.8): void {
  let done = false;
  onFrame(() => {
    if (done) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * at && r.bottom > 0) {
      done = true;
      fn();
    }
  });
}

/** Índice del elemento que se está leyendo: el último cuyo borde pasó `line`. */
export function reading(items: HTMLElement[], line = 0.55): number {
  let best = 0;
  items.forEach((el, i) => {
    if (el.getBoundingClientRect().top < innerHeight * line) best = i;
  });
  return best;
}

/** Espera cancelable. `stop()` deja sin resolver las que queden pendientes. */
export function timers() {
  const ids = new Set<number>();
  return {
    wait: (ms: number) =>
      new Promise<void>((ok) => {
        const id = window.setTimeout(() => {
          ids.delete(id);
          ok();
        }, ms);
        ids.add(id);
      }),
    stop: () => {
      ids.forEach((id) => clearTimeout(id));
      ids.clear();
    },
  };
}

/** Grupo de botones excluyentes (`aria-pressed`). Devuelve cómo elegir uno desde fuera. */
export function segmented(group: HTMLElement, onPick: (index: number, byUser: boolean) => void) {
  const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('button'));
  const pick = (i: number, byUser = false) => {
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    onPick(i, byUser);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));
  return pick;
}
