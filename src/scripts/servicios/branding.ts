/**
 * Página «Branding e identidad» (components/servicios/Branding.astro).
 *
 *  - Hero: las formas se juntan en el logo, entra la tipografía y el color.
 *  - Paleta: cada muestra recolorea toda la página.
 *  - Carrusel de aplicaciones: pasa solo y se puede pausar.
 *  - Tono de voz: el mismo aviso en dos tonos.
 *  - Kit: las cuatro piezas se despliegan al llegar a ellas.
 *
 * El marcado ya trae el estado final; `live` activa lo que depende del
 * script. Con movimiento reducido no hay scroll animado ni pase automático.
 */
import { mobile, onFrame, passProgress, pinProgress, rm, segmented } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

/** El logo se arma según se baja. */
function forge(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-br-stage]')!;
  const steps = all(stage, '[data-br-step]');
  sec.classList.add('live');
  stage.classList.add('live');
  onFrame(() => {
    const raw = mobile.matches ? passProgress(stage, 0.66, 0.12) : pinProgress(sec, navH());
    // Un margen al principio y al final para ver las piezas sueltas y el logo acabado.
    const p = Math.min(1, Math.max(0, (raw - 0.06) / 0.82));
    stage.style.setProperty('--p', p.toFixed(4));
    const now = p < 0.45 ? 0 : p < 0.72 ? 1 : 2;
    steps.forEach((s, k) => s.classList.toggle('on', k === now));
  });
}

/** Paleta: la muestra elegida recolorea toda la página. */
function palette(root: HTMLElement): void {
  const group = root.querySelector<HTMLElement>('[data-br-pal]');
  if (group) segmented(group, (i) => (root.dataset.pal = String(i)));
}

/** Carrusel de aplicaciones. */
function carousel(box: HTMLElement): void {
  const track = box.querySelector<HTMLElement>('[data-br-track]')!;
  const slides = all(box, '[data-br-slide]');
  const pause = box.querySelector<HTMLButtonElement>('[data-br-pause]')!;
  let i = 0;
  let paused = false;
  let held = false;

  const go = (k: number) => {
    i = (k + slides.length) % slides.length;
    track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: rm ? 'auto' : 'smooth' });
  };
  box.querySelector('[data-br-prev]')!.addEventListener('click', () => go(i - 1));
  box.querySelector('[data-br-next]')!.addEventListener('click', () => go(i + 1));
  // Si se desliza a mano, el índice sigue a la tarjeta que queda delante.
  track.addEventListener(
    'scroll',
    () => {
      const x = track.scrollLeft + slides[0].offsetLeft;
      i = slides.reduce((best, s, k) => (Math.abs(s.offsetLeft - x) < Math.abs(slides[best].offsetLeft - x) ? k : best), 0);
    },
    { passive: true },
  );
  box.classList.add('live');

  if (rm) {
    pause.hidden = true;
    return;
  }
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = (paused ? pause.dataset.play : pause.dataset.pause) ?? '';
  });
  // Mientras se mira o se maneja, no se mueve solo.
  for (const [on, off] of [
    ['pointerenter', 'pointerleave'],
    ['focusin', 'focusout'],
  ]) {
    box.addEventListener(on, () => (held = true));
    box.addEventListener(off, () => (held = false));
  }
  setInterval(() => {
    const r = box.getBoundingClientRect();
    if (paused || held || document.hidden || r.bottom < 0 || r.top > innerHeight) return;
    // Al llegar al final vuelve al principio.
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    go(end ? 0 : i + 1);
  }, 3200);
}

/** Tono de voz. */
function tone(box: HTMLElement): void {
  const group = box.querySelector<HTMLElement>('[role="group"]')!;
  const msgs = all(box, '[data-br-msg]');
  box.classList.add('live');
  const pick = segmented(group, (i) => msgs.forEach((m, k) => (m.hidden = k !== i)));
  pick(0);
}

export function initBranding(): void {
  const root = document.querySelector<HTMLElement>('[data-br]');
  if (!root) return;
  const hero = root.querySelector<HTMLElement>('[data-br-hero]');
  const car = root.querySelector<HTMLElement>('[data-br-car]');
  const tn = root.querySelector<HTMLElement>('[data-br-tone]');
  const kit = root.querySelector<HTMLElement>('[data-br-kit]');

  palette(root);
  if (car) carousel(car);
  if (tn) tone(tn);
  if (rm) return;
  if (hero) forge(hero);
  if (kit) onFrame(() => kit.style.setProperty('--k', passProgress(kit, 0.98, 0.5).toFixed(3)));
}
