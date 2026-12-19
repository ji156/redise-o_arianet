/**
 * Página «Aplicaciones móviles» (components/servicios/AppsMoviles.astro).
 *
 *  - Hero: el móvil gira con el scroll, el icono cae en la pantalla de
 *    inicio, se toca y la app se abre con zoom desde el icono.
 *  - iOS y Android: un interruptor cambia el sistema del móvil de ejemplo.
 *  - Camino a la tienda: el trazo se dibuja al bajar y enciende cada paso.
 *
 * El marcado ya trae el estado final (el móvil de frente con la app abierta,
 * las diferencias de los dos sistemas a la vista, el camino completo);
 * `live` activa lo que depende del scroll. Con movimiento reducido sólo se
 * activa el interruptor, que lo mueve el visitante.
 */
import { clamp, mobile, onFrame, pinProgress, rm, segmented } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** Caída con un rebote al tocar el suelo. */
function bounce(t: number): number {
  if (t < 0.7) return (t / 0.7) ** 2;
  const u = (t - 0.7) / 0.3;
  return 1 - 0.09 * Math.sin(u * Math.PI);
}

/** Del icono a la app abierta. */
function hero(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-am-stage]')!;
  const pin = stage.firstElementChild as HTMLElement;
  const phone = stage.querySelector<HTMLElement>('[data-am-phone]')!;
  const slot = stage.querySelector<HTMLElement>('[data-am-slot]')!;
  const icon = stage.querySelector<HTMLElement>('[data-am-icon]')!;
  const tap = stage.querySelector<HTMLElement>('[data-am-tap]')!;
  const app = stage.querySelector<HTMLElement>('[data-am-app]')!;
  const chips = all(stage, '[data-am-chip]');
  let last = -1;

  sec.classList.add('live');
  stage.classList.add('live');
  onFrame(() => {
    // En móvil sólo se fija el teléfono: el recorrido es lo que le sobra a su pista.
    const room = stage.offsetHeight - pin.offsetHeight;
    const raw = mobile.matches
      ? room > 0
        ? clamp((navH() + 12 - stage.getBoundingClientRect().top) / room)
        : 1
      : pinProgress(sec, navH());
    const p = clamp((raw - 0.04) / 0.88);

    // 1. El móvil gira hasta quedar de frente (en vertical, se levanta).
    const turn = 1 - ease(clamp(p / 0.36));
    phone.style.transform = mobile.matches
      ? `rotateX(${(turn * 46).toFixed(2)}deg) rotateZ(${(turn * -5).toFixed(2)}deg) scale(${(1 - turn * 0.08).toFixed(3)})`
      : `rotateY(${(turn * -52).toFixed(2)}deg) rotateX(${(turn * 12).toFixed(2)}deg) rotateZ(${(turn * -7).toFixed(2)}deg)`;

    // 2. El icono cae en su hueco de la pantalla de inicio.
    const fall = clamp((p - 0.3) / 0.24);
    const drop = (1 - bounce(fall)) * -(slot.offsetTop + 90);
    icon.style.transform = `translateY(${drop.toFixed(1)}px) rotate(${((1 - fall) * -24).toFixed(1)}deg)`;
    icon.style.opacity = fall > 0 ? '1' : '0';
    slot.classList.toggle('on', fall >= 1);

    // 3. Un toque sobre el icono.
    const touch = clamp((p - 0.56) / 0.1);
    tap.style.transform = `scale(${(0.4 + touch * 1.5).toFixed(2)})`;
    tap.style.opacity = touch > 0 && touch < 1 ? (Math.sin(touch * Math.PI) * 0.9).toFixed(2) : '0';

    // 4. La app se abre con zoom desde el icono.
    const open = ease(clamp((p - 0.64) / 0.3));
    const ox = slot.offsetLeft + slot.offsetWidth / 2;
    const oy = slot.offsetTop + icon.offsetHeight / 2;
    app.style.transformOrigin = `${ox}px ${oy}px`;
    app.style.transform = `scale(${(0.16 + open * 0.84).toFixed(3)})`;
    app.style.opacity = clamp(open * 5).toFixed(2);
    app.style.borderRadius = `${((1 - open) * 70).toFixed(0)}px`;
    app.style.visibility = open > 0 ? 'visible' : 'hidden';

    const now = p < 0.3 ? 0 : p < 0.64 ? 1 : 2;
    if (now !== last) {
      last = now;
      chips.forEach((c, i) => c.classList.toggle('on', i === now));
    }
  });
}

/** iOS y Android: un solo móvil que cambia de sistema. */
function systems(sec: HTMLElement): void {
  const group = sec.querySelector<HTMLElement>('[data-am-pick]')!;
  const NAMES = ['ios', 'android'];
  sec.classList.add('live');
  segmented(group, (i) => {
    sec.dataset.os = NAMES[i];
  });
}

/** El camino a la tienda: el trazo baja con la lectura. */
function road(sec: HTMLElement): void {
  const wrap = sec.querySelector<HTMLElement>('[data-am-way]')!;
  const fill = sec.querySelector<HTMLElement>('[data-am-fill]')!;
  const stops = all(sec, '[data-am-stop]');
  const store = sec.querySelector<HTMLElement>('[data-am-store]')!;
  const LINE = 0.62;

  sec.classList.add('live');
  onFrame(() => {
    const r = wrap.getBoundingClientRect();
    const p = clamp((innerHeight * LINE - r.top) / r.height);
    fill.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`;
    stops.forEach((s) => {
      const y = s.getBoundingClientRect().top + 14;
      s.classList.toggle('on', y < innerHeight * LINE);
    });
    store.classList.toggle('on', p > 0.97);
  });
}

const run = (sel: string, fn: (el: HTMLElement) => void) =>
  document.querySelectorAll<HTMLElement>(sel).forEach(fn);

run('[data-am-os]', systems);
if (!rm) {
  run('[data-am-hero]', hero);
  run('[data-am-road]', road);
}
