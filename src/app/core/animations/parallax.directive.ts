import { Directive, input, numberAttribute } from '@angular/core';
import { MOBILE_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Parallax (clone: data-parallax="img", yPercent -15 → 15, scrub 0.5).
 * - 'through' (padrão): de -força a +força enquanto o bloco atravessa a tela. Aplicar na <img>
 *   dentro de um wrapper com overflow: hidden e altura extra (ver .media-parallax).
 * - 'exit': de 0 a força enquanto a seção sai pelo topo (hero: título em camadas, foto).
 *   Força negativa sobe mais rápido que o scroll.
 * Mais discreto no celular.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  /** Deslocamento máximo em % da altura do elemento. */
  readonly appParallax = input(8, { transform: numberAttribute });
  readonly parallaxMode = input<'through' | 'exit'>('through');
  /** Eixo do deslocamento (x = deriva horizontal, ex.: texto gigante atrás da foto). */
  readonly parallaxAxis = input<'y' | 'x'>('y');

  constructor() {
    useAnimation(({ gsap }, el) => {
      const strength = this.appParallax() || 8;
      const amount = matchMedia(MOBILE_QUERY).matches ? strength / 2 : strength;
      const section = el.closest('section') ?? el.parentElement ?? el;
      const prop = this.parallaxAxis() === 'x' ? 'xPercent' : 'yPercent';

      if (this.parallaxMode() === 'exit') {
        gsap.fromTo(
          el,
          { [prop]: 0 },
          { [prop]: amount, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.5 } },
        );
        return;
      }

      gsap.fromTo(
        el,
        { [prop]: -amount },
        {
          [prop]: amount,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    });
  }
}
