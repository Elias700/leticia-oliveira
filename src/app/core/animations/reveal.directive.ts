import { Directive, booleanAttribute, input, numberAttribute } from '@angular/core';
import { MOBILE_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Entrada ao rolar (clone: animateCtn). Fade + subida curta, uma vez.
 * `revealItems` anima os filhos diretos em sequência (stagger).
 */
@Directive({
  selector: '[appReveal]',
  host: { '[attr.data-anim]': 'revealItems() ? "reveal-items" : "reveal"' },
})
export class RevealDirective {
  readonly revealDelay = input(0, { transform: numberAttribute });
  readonly revealY = input(32, { transform: numberAttribute });
  readonly revealItems = input(false, { transform: booleanAttribute });

  constructor() {
    useAnimation(({ gsap, ScrollTrigger }, el) => {
      const targets = this.revealItems() ? Array.from(el.children) : el;
      const y = ScrollTrigger.isTouch || matchMedia(MOBILE_QUERY).matches ? Math.min(this.revealY(), 16) : this.revealY();
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.07,
          delay: this.revealDelay(),
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      );
    });
  }
}
