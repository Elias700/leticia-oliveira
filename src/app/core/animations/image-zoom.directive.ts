import { Directive, input, numberAttribute } from '@angular/core';
import { DESKTOP_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Zoom suave da imagem enquanto a seção sai da tela (clone: hero-scroll-area, scale 1 → 2;
 * aqui bem mais discreto). Só no desktop.
 */
@Directive({ selector: '[appImageZoom]' })
export class ImageZoomDirective {
  readonly appImageZoom = input(1.08, { transform: numberAttribute });

  constructor() {
    useAnimation(({ gsap }, el) => {
      if (!matchMedia(DESKTOP_QUERY).matches) return;
      gsap.fromTo(
        el,
        { scale: 1 },
        {
          scale: this.appImageZoom() || 1.08,
          ease: 'none',
          transformOrigin: '50% 75%',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
        },
      );
    });
  }
}
