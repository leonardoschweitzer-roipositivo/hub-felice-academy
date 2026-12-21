'use client';

import { useEffect } from 'react';

/* Efeitos de ponteiro da home, num listener só (delegado no documento):
   - [data-glow]   → luz que segue o mouse (CSS lê --mx / --my)
   - [data-magnet] → botão que acompanha de leve o cursor
   - [data-tilt]   → inclinação 3D (CSS lê --rx / --ry)

   Só liga com mouse de verdade (pointer: fine) e sem "reduzir movimento".
   No celular nada disso roda: zero custo de JS no toque. */
export function Efeitos() {
  useEffect(() => {
    const fino = window.matchMedia('(pointer: fine)').matches;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fino || reduz) return;

    let raf = 0;
    let ultimo: PointerEvent | null = null;
    let magnetAtivo: HTMLElement | null = null;
    let tiltAtivo: HTMLElement | null = null;

    const soltar = (el: HTMLElement | null, props: string[]) => {
      if (!el) return;
      props.forEach((p) => el.style.removeProperty(p));
    };

    const quadro = () => {
      raf = 0;
      const e = ultimo;
      if (!e) return;
      const alvo = e.target instanceof Element ? e.target : null;

      const glow = alvo?.closest<HTMLElement>('[data-glow]');
      if (glow) {
        const r = glow.getBoundingClientRect();
        glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
        glow.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      const magnet = alvo?.closest<HTMLElement>('[data-magnet]') ?? null;
      if (magnet !== magnetAtivo) {
        soltar(magnetAtivo, ['--tx', '--ty']);
        magnetAtivo = magnet;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        magnet.style.setProperty('--tx', `${(dx * 10).toFixed(2)}px`);
        magnet.style.setProperty('--ty', `${(dy * 8).toFixed(2)}px`);
      }

      const tilt = alvo?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (tilt !== tiltAtivo) {
        soltar(tiltAtivo, ['--rx', '--ry']);
        tiltAtivo = tilt;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`);
        tilt.style.setProperty('--rx', `${(-py * 10).toFixed(2)}deg`);
      }
    };

    const mover = (e: PointerEvent) => {
      ultimo = e;
      if (!raf) raf = requestAnimationFrame(quadro);
    };
    const sair = () => {
      soltar(magnetAtivo, ['--tx', '--ty']);
      soltar(tiltAtivo, ['--rx', '--ry']);
      magnetAtivo = null;
      tiltAtivo = null;
    };

    document.addEventListener('pointermove', mover, { passive: true });
    document.addEventListener('pointerleave', sair);
    return () => {
      document.removeEventListener('pointermove', mover);
      document.removeEventListener('pointerleave', sair);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
