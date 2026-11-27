import { Directive, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Troca de cor de fundo na entrada da seção (clone: initThemeChange / data-bg).
 * Para animar só opacity (sem repintar o fundo a cada frame), cria uma camada com a
 * nova cor atrás do conteúdo e faz fade com scrub. O host precisa de position: relative.
 */
@Directive({
  selector: '[appBgShift]',
  host: { style: 'isolation: isolate' },
})
export class BgShiftDirective {
  /** Cor de destino (qualquer cor CSS ou var()). */
  readonly appBgShift = input('var(--c-marfim)');

  constructor() {
    useAnimation(({ gsap }, el) => {
      const layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      Object.assign(layer.style, {
        position: 'absolute',
        inset: '0',
        zIndex: '-1',
        background: this.appBgShift() || 'var(--c-marfim)',
        opacity: '0',
        pointerEvents: 'none',
      });
      el.prepend(layer);
      gsap.to(layer, {
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: 0.5 },
      });
      return () => layer.remove();
    });
  }
}
