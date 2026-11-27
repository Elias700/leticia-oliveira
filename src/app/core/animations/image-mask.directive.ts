import { Directive, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Máscara que abre a imagem + zoom-out sutil (clone: animateSlide). Aplicar no wrapper
 * (overflow hidden) que contém a <img>.
 * - 'up' (padrão): a máscara sobe de baixo para cima;
 * - 'center': a janela se expande do centro (inset nos 4 lados);
 * - 'diagonal': diagonal do clone.
 */
@Directive({
  selector: '[appImageMask]',
  host: { 'data-anim': 'mask' },
})
export class ImageMaskDirective {
  readonly appImageMask = input<'up' | 'center' | 'diagonal' | ''>('up');

  constructor() {
    useAnimation(({ gsap }, el) => {
      const media = el.querySelector('img');
      const kind = this.appImageMask() || 'up';
      const from =
        kind === 'center'
          ? 'inset(18% 18% 18% 18% round 6px)'
          : kind === 'diagonal'
            ? 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)'
            : 'inset(100% 0% 0% 0%)';
      const to = kind === 'diagonal' ? 'polygon(0% 0%, 100% 0%, 100% 100%, -25% 100%)' : 'inset(0% 0% 0% 0% round 0px)';
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      tl.fromTo(el, { clipPath: from }, { clipPath: to, duration: 0.9, ease: 'expo.out' });
      if (media) tl.fromTo(media, { scale: 1.18 }, { scale: 1, duration: 1.1, ease: 'expo.out' }, 0);
      tl.set(el, { clipPath: 'none' });
    });
  }
}
