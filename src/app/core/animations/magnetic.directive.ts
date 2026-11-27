import { Directive, input, numberAttribute } from '@angular/core';
import { DESKTOP_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Botão magnético (clone: initMagneticEffect). Só desktop com mouse.
 * Deslocamento em px inteiros (nitidez) e retorno elástico curto.
 */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  readonly appMagnetic = input(10, { transform: numberAttribute });

  constructor() {
    useAnimation(({ gsap }, el) => {
      if (!matchMedia(DESKTOP_QUERY).matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const strength = this.appMagnetic() || 10;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'out', modifiers: { x: gsap.utils.unitize(Math.round) } });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'out', modifiers: { y: gsap.utils.unitize(Math.round) } });

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * strength * 2);
        yTo(((e.clientY - r.top) / r.height - 0.5) * strength * 2);
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });

      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
  }
}
