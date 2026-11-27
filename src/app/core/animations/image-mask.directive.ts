import { Directive } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Máscara diagonal que abre a imagem (clone: animateSlide — polygon diagonal + imagem
 * scale 1.5 → 1). Aqui mais rápida (0.7s) e com escala menor (1.15).
 * Aplicar no wrapper (overflow hidden) que contém a imagem.
 */
@Directive({
  selector: '[appImageMask]',
  host: { 'data-anim': 'mask' },
})
export class ImageMaskDirective {
  constructor() {
    useAnimation(({ gsap }, el) => {
      const media = el.querySelector('img');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      tl.fromTo(
        el,
        { clipPath: 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, -25% 100%)', duration: 0.7, ease: 'dive' },
      );
      if (media) tl.fromTo(media, { scale: 1.15 }, { scale: 1, duration: 0.9, ease: 'out' }, 0);
      tl.set(el, { clipPath: 'none' });
    });
  }
}
