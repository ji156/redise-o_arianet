/**
 * Página «Agentes de IA» (components/servicios/AgentesIa.astro).
 *
 * Tres piezas, cada una independiente:
 *  - el chat del hero, que se escribe solo y va dejando tareas en el panel;
 *  - el día del agente: un reloj que avanza con el scroll y cambia de escena;
 *  - las tres columnas de límites, donde cada tarea se mueve al pulsarla.
 *
 * Los pulsos de luz hacia las herramientas son sólo CSS.
 *
 * El marcado ya trae el estado final. Aquí se añade `live` a lo que se anima;
 * con movimiento reducido sólo queda activo lo que el visitante maneja.
 */
import { clamp, mobile, onFrame, pinProgress, rm, timers } from './common.ts';

const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

/** Chat del hero: los mensajes entran uno a uno y, tras el último, las tareas. */
function chat(demo: HTMLElement): void {
  const msgs = all(demo, '[data-ag-msg]');
  const tasks = all(demo, '[data-ag-task]');
  const typing = demo.querySelector<HTMLElement>('[data-ag-typing]')!;
  const { wait } = timers();
  const visible = () => {
    const r = demo.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };

  const play = async () => {
    for (;;) {
      [...msgs, ...tasks].forEach((el) => el.classList.remove('on'));
      await wait(600);
      for (const m of msgs) {
        const agent = m.classList.contains('ag-b--a');
        if (agent) {
          typing.hidden = false;
          await wait(1100);
          typing.hidden = true;
        } else {
          await wait(900);
        }
        m.classList.add('on');
        if (m.dataset.task !== undefined) {
          for (const k of tasks) {
            await wait(800);
            k.classList.add('on');
          }
        }
      }
      // Se queda un rato en el estado final y, si sigue a la vista, repite.
      do await wait(7000);
      while (!visible());
    }
  };

  demo.classList.add('live');
  void play();
}

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const hhmm = (min: number) => {
  const m = Math.round(min);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

/** El día del agente. */
function day(sec: HTMLElement): void {
  const track = sec.querySelector<HTMLElement>('[data-ag-track]')!;
  const scenes = all(sec, '[data-ag-scene]');
  const ticks = all(sec, '[data-ag-tick]');
  const clock = sec.querySelector<HTMLElement>('[data-ag-clock]')!;
  const bar = sec.querySelector<HTMLElement>('[data-ag-bar]')!;
  const times = scenes.map((s) => minutes(s.dataset.time ?? '0:0'));
  const n = scenes.length;
  const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;

  const paint = (i: number, time: number, p: number) => {
    clock.textContent = hhmm(time);
    bar.style.transform = `scaleX(${p.toFixed(3)})`;
    ticks.forEach((tk, k) => tk.classList.toggle('on', k <= i));
  };

  sec.classList.add('live');
  onFrame(() => {
    if (mobile.matches) {
      // Escenas apiladas: se van encendiendo al entrar y el reloj marca la
      // que queda más cerca del centro de la pantalla.
      let near = 0;
      let dist = Infinity;
      scenes.forEach((s, k) => {
        const r = s.getBoundingClientRect();
        if (r.top < innerHeight * 0.82) s.classList.add('on');
        const d = Math.abs(r.top + r.height / 2 - innerHeight / 2);
        if (d < dist) {
          dist = d;
          near = k;
        }
      });
      paint(near, times[near], near / (n - 1));
      return;
    }
    // Escritorio: el avance por el tramo fijado reparte las escenas a partes
    // iguales. El reloj marca la hora exacta de cada una en el centro de su
    // tramo y corre entre una y otra.
    const p = pinProgress(track, navH());
    const i = Math.min(n - 1, Math.floor(p * n));
    const x = clamp(p * n - 0.5, 0, n - 1);
    const a = Math.floor(x);
    const b = Math.min(n - 1, a + 1);
    paint(i, times[a] + (times[b] - times[a]) * (x - a), p);
    scenes.forEach((s, k) => s.classList.toggle('on', k === i));
  });
}

/** Límites: al pulsar una tarea pasa a la columna siguiente. */
function limits(box: HTMLElement): void {
  const cols = all(box, '[data-ag-col]');
  const said = box.querySelector<HTMLElement>('[data-ag-said]')!;
  const sync = () =>
    cols.forEach((c) => {
      c.querySelector<HTMLElement>('.ag-col__empty')!.hidden = !!c.querySelector('li');
    });

  box.addEventListener('click', (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ag-chip]');
    const li = chip?.closest('li');
    if (!chip || !li) return;
    const from = cols.findIndex((c) => c.contains(li));
    const to = cols[(from + 1) % cols.length];
    const before = chip.getBoundingClientRect();
    to.querySelector('ul')!.append(li);
    sync();
    chip.focus();
    said.textContent = (box.dataset.moved ?? '')
      .replace('{t}', chip.textContent?.trim() ?? '')
      .replace('{c}', to.querySelector('h3')?.textContent ?? '');
    if (rm) return;
    // La tarjeta sale de donde estaba y viaja a su sitio nuevo.
    const after = chip.getBoundingClientRect();
    chip.style.transition = 'none';
    chip.style.transform = `translate(${before.left - after.left}px, ${before.top - after.top}px)`;
    requestAnimationFrame(() => {
      chip.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
      chip.style.transform = '';
    });
  });
  sync();
}

export function initAgentesIa(): void {
  const demo = document.querySelector<HTMLElement>('[data-ag-demo]');
  const sec = document.querySelector<HTMLElement>('[data-ag-day]');
  const lim = document.querySelector<HTMLElement>('[data-ag-lim]');

  if (lim) limits(lim);
  if (rm) return;
  if (demo) chat(demo);
  if (sec) day(sec);
}
