import { Directive, input } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Marca o elemento com uma classe (padrão: is-active) enquanto ele passa pelo meio da tela.
 * Usado nos passos de "Como funciona" (números em outline que se preenchem) e nas etapas de
 * "Camada por camada". Sem JS o conteúdo continua legível (o estado ativo é só ênfase).
 */
@Directive({ selector: '[appActivate]' })
export class ActivateDirective {
  readonly appActivate = input<string>('is-active');

  constructor() {
    useAnimation(({ ScrollTrigger }, el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 62%',
        end: 'bottom 38%',
        toggleClass: { targets: el, className: this.appActivate() || 'is-active' },
      });
    });
  }
}
