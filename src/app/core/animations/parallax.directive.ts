import { Directive, input, numberAttribute } from '@angular/core';
import { MOBILE_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Parallax de imagem (clone: data-parallax="img", yPercent -15 → 15, scrub 0.5).
 * Aplicar na <img> dentro de um wrapper com overflow: hidden; a imagem deve ter
 * escala/altura extra para não mostrar bordas (ver .parallax-img no CSS do componente).
 * Mais discreto no celular.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  /** Deslocamento máximo em % da altura do elemento. */
  readonly appParallax = input(8, { transform: numberAttribute });

  constructor() {
    useAnimation(({ gsap }, el) => {
      const strength = this.appParallax() || 8;
      const amount = matchMedia(MOBILE_QUERY).matches ? strength / 2 : strength;
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    });
  }
}
