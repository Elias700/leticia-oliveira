import { Directive, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Linha fina que se desenha conforme o scroll (clone: animateLine / loc-path clip).
 * Anima só transform (scaleY/scaleX). O gatilho é o elemento pai (ou `drawLineTrigger`).
 */
@Directive({ selector: '[appDrawLine]' })
export class DrawLineDirective {
  readonly appDrawLine = input<'y' | 'x' | ''>('y');
  readonly drawLineTrigger = input<HTMLElement | undefined>(undefined);

  constructor() {
    useAnimation(({ gsap }, el) => {
      const axis = this.appDrawLine() || 'y';
      const trigger = this.drawLineTrigger() ?? el.parentElement ?? el;
      gsap.fromTo(
        el,
        axis === 'y' ? { scaleY: 0 } : { scaleX: 0 },
        {
          ...(axis === 'y' ? { scaleY: 1 } : { scaleX: 1 }),
          transformOrigin: axis === 'y' ? '50% 0%' : '0% 50%',
          ease: 'none',
          scrollTrigger: { trigger, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
        },
      );
    });
  }
}
