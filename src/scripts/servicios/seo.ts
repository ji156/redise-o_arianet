/**
 * Página «SEO y posicionamiento» (components/servicios/Seo.astro).
 *
 *  - Hero: el escáner baja con el scroll y descubre lo que lee un buscador.
 *  - Resultado: cada parte se pulsa y resalta su explicación.
 *  - Mapa: la chincheta cae al llegar.
 *  - Contenido: las preguntas mezcladas se agrupan en páginas; un botón las
 *    vuelve a mezclar.
 *  - Informe: la línea de ejemplo se dibuja al llegar.
 *
 * El marcado ya trae el estado final; `live` activa lo que depende del
 * script. Con movimiento reducido solo quedan los controles que maneja el
 * visitante.
 */
import { clamp, mobile, onFrame, pinProgress, rm, segmented, whenSeen } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

/** Rayos X. */
function hero(sec: HTMLElement): void {
  const stage = sec.querySelector<HTMLElement>('[data-sx-stage]')!;
  const ray = stage.querySelector<HTMLElement>('[data-sx-ray]')!;
  const line = stage.querySelector<HTMLElement>('[data-sx-line]')!;
  const cap = stage.querySelector<HTMLElement>('[data-sx-cap]')!;
  const reads = all(stage, '[data-sx-read]').map((el) => ({ el, at: Number(el.dataset.at) }));

  sec.classList.add('live');
  stage.classList.add('live');

  onFrame(() => {
    const p = mobile.matches ? pinProgress(stage, navH() + 10) : pinProgress(sec, navH());
    const s = clamp((p - 0.06) / 0.8);
    ray.style.clipPath = `inset(0 0 ${(1 - s) * 100}% 0)`;
    line.style.top = `${s * 100}%`;
    line.style.opacity = s <= 0 || s >= 1 ? '0' : '1';
    reads.forEach((r) => r.el.classList.toggle('on', s >= r.at));
    const robot = s > 0.5;
    cap.classList.toggle('on', robot);
    const text = (robot ? cap.dataset.robot : cap.dataset.human) ?? '';
    if (cap.textContent !== text) cap.textContent = text;
  });
}

/** Partes del resultado. */
function result(root: HTMLElement): void {
  const items = all(root, '[data-sx-part]');
  root.classList.add('live');
  segmented(root, (i) => items.forEach((li, k) => li.classList.toggle('on', k === i)));
}

/** Preguntas que se agrupan. */
function questions(root: HTMLElement): void {
  const btn = root.querySelector<HTMLButtonElement>('[data-sx-mix]')!;
  const label = () => {
    btn.textContent = (root.classList.contains('mix') ? btn.dataset.group : btn.dataset.mix) ?? '';
  };
  root.classList.add('live');
  btn.hidden = false;
  btn.addEventListener('click', () => {
    root.classList.toggle('mix');
    label();
  });
  if (rm) return;
  root.classList.add('mix');
  label();
  whenSeen(
    root,
    () => {
      root.classList.remove('mix');
      label();
    },
    0.55,
  );
}

export function initSeo(): void {
  const h = document.querySelector<HTMLElement>('[data-sx-hero]');
  const r = document.querySelector<HTMLElement>('[data-sx-result]');
  const q = document.querySelector<HTMLElement>('[data-sx-q]');
  const l = document.querySelector<HTMLElement>('[data-sx-local]');
  const c = document.querySelector<HTMLElement>('[data-sx-report]');
  if (r) result(r);
  if (q) questions(q);
  if (rm) return;
  if (h) hero(h);
  [l, c].forEach((el) => {
    if (!el) return;
    el.classList.add('live');
    whenSeen(el, () => el.classList.add('on'), 0.7);
  });
}
