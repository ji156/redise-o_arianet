/**
 * Página «Tiendas online» (components/servicios/TiendasOnline.astro).
 *
 *  - Hero: el botón «Añadir» suma una unidad a la cesta de la demo.
 *  - Recorrido del pedido: en escritorio la sección se fija y las cinco
 *    paradas pasan en horizontal con el scroll; en móvil es una lista
 *    vertical que se enciende según se baja.
 *  - Panel de gestión: cambiar el precio o el stock actualiza la ficha.
 *  - «Lo que no se ve»: la lista se va marcando al bajar.
 *
 * El marcado ya trae el estado final. `live` activa lo que depende del
 * scroll; con movimiento reducido sólo quedan el botón y el panel.
 */
import { clamp, mobile, onFrame, pinProgress, rm } from './common.ts';
import { money } from './money.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

/** Botón «Añadir» del hero. */
function add(hero: HTMLElement): void {
  const btn = hero.querySelector<HTMLButtonElement>('[data-to-add]')!;
  const count = hero.querySelector<HTMLElement>('[data-to-count]')!;
  const said = hero.querySelector<HTMLElement>('[data-to-said]')!;
  const basket = count.parentElement!;
  const label = btn.textContent ?? '';
  let n = 0;
  let back = 0;
  btn.addEventListener('click', () => {
    n = Math.min(99, n + 1);
    count.textContent = String(n);
    said.textContent = (said.dataset.tpl ?? '').replace('{n}', String(n));
    basket.classList.remove('bump');
    // Forzar el reinicio de la animación del contador.
    void basket.offsetWidth;
    basket.classList.add('bump');
    btn.textContent = `${btn.dataset.added ?? ''} ✓`;
    btn.classList.add('done');
    clearTimeout(back);
    back = window.setTimeout(() => {
      btn.textContent = label;
      btn.classList.remove('done');
    }, 1400);
  });
}

/** Recorrido del pedido. */
function journey(sec: HTMLElement): void {
  const track = sec.querySelector<HTMLElement>('[data-to-track]')!;
  const rail = sec.querySelector<HTMLElement>('[data-to-rail]')!;
  const stops = all(sec, '[data-to-stop]');
  const dots = all(sec, '[data-to-dot]');
  const fill = sec.querySelector<HTMLElement>('[data-to-fill]')!;
  const box = sec.querySelector<HTMLElement>('[data-to-box]')!;
  const n = stops.length;

  sec.classList.add('live');
  onFrame(() => {
    if (mobile.matches) {
      // Vertical: cada parada se enciende al llegar y se queda encendida.
      rail.style.transform = '';
      stops.forEach((s) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.78) s.classList.add('on');
      });
      return;
    }
    // Horizontal: el avance por el tramo fijado desplaza la fila, de la
    // primera parada pegada a la izquierda a la última pegada a la derecha.
    const p = pinProgress(track, navH());
    const room = Math.max(0, rail.scrollWidth - track.clientWidth);
    rail.style.transform = `translate3d(${(-p * room).toFixed(1)}px, 0, 0)`;
    const i = Math.round(p * (n - 1));
    stops.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k <= i));
    fill.style.transform = `scaleX(${p.toFixed(4)})`;
    box.style.left = `${(clamp(p) * 100).toFixed(2)}%`;
  });
}

/** Panel de gestión: precio y stock se reflejan en la ficha de al lado. */
function admin(box: HTMLElement): void {
  const price = box.querySelector<HTMLInputElement>('[data-to-price]')!;
  const stock = box.querySelector<HTMLInputElement>('[data-to-stock]')!;
  const priceOut = box.querySelector<HTMLElement>('[data-to-price-out]')!;
  const stockOut = box.querySelector<HTMLElement>('[data-to-stock-out]')!;
  const fake = box.querySelector<HTMLElement>('[data-to-fake]')!;
  const saved = box.querySelector<HTMLElement>('[data-to-saved]')!;
  const lang = document.documentElement.lang;

  /** Valor del campo, dentro de sus límites y ajustado a su paso. */
  const read = (input: HTMLInputElement) => {
    const step = Number(input.step) || 1;
    const v = Math.round((Number(input.value) || 0) / step) * step;
    return clamp(v, Number(input.min), Number(input.max));
  };

  const paint = (announce: boolean) => {
    const units = read(stock);
    priceOut.textContent = money(read(price), lang);
    stockOut.classList.toggle('low', units > 0 && units <= 3);
    stockOut.classList.toggle('out', units === 0);
    stockOut.textContent =
      units === 0
        ? (box.dataset.out ?? '')
        : units <= 3
          ? (box.dataset.low ?? '').replace('{n}', String(units))
          : (box.dataset.in ?? '');
    fake.classList.toggle('off', units === 0);
    if (!announce) return;
    saved.textContent = box.dataset.saved ?? '';
    box.classList.remove('sync');
    void box.offsetWidth;
    box.classList.add('sync');
  };

  [price, stock].forEach((input) => {
    input.addEventListener('input', () => paint(true));
    // Al salir del campo se deja escrito el valor ya corregido.
    input.addEventListener('change', () => {
      input.value = String(read(input));
      paint(true);
    });
  });
  all<HTMLButtonElement>(box, '[data-to-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const input = b.dataset.for === 'to-price' ? price : stock;
      const next = clamp(read(input) + Number(b.dataset.toStep), Number(input.min), Number(input.max));
      input.value = String(next);
      paint(true);
    }),
  );
  paint(false);
}

/** Lista que se marca al bajar. */
function checks(list: HTMLElement): void {
  const items = all(list, '[data-to-check]');
  list.classList.add('live');
  onFrame(() =>
    items.forEach((it) => {
      if (it.getBoundingClientRect().top < innerHeight * 0.78) it.classList.add('on');
    }),
  );
}

export function initTiendasOnline(): void {
  const hero = document.querySelector<HTMLElement>('[data-to-hero]');
  const jr = document.querySelector<HTMLElement>('[data-to-jr]');
  const adm = document.querySelector<HTMLElement>('[data-to-adm]');
  const list = document.querySelector<HTMLElement>('[data-to-checks]');

  if (hero) add(hero);
  if (adm) admin(adm);
  if (rm) return;
  if (jr) journey(jr);
  if (list) checks(list);
}
