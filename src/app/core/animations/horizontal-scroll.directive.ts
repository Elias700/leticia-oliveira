import { Directive, input } from '@angular/core';
import { DESKTOP_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

/**
 * Galeria horizontal em pin (clone: loc-scroll-area — trilha com x: -(scrollWidth - largura),
 * scrub 0.25). Só no desktop (≥ 992px); no celular a trilha vira carrossel com swipe (CSS).
 * Os cards ([data-hcard]) ganham leve inclinação e escala conforme a distância do centro
 * (o card central fica reto e maior). Só transform.
 */
@Directive({ selector: '[appHorizontalScroll]' })
export class HorizontalScrollDirective {
  /** Elemento fixado (pin). Padrão: o host. */
  readonly hscrollPin = input<HTMLElement | undefined>(undefined);

  constructor() {
    useAnimation(({ gsap }, el) => {
      const track = el.querySelector<HTMLElement>('[data-htrack]');
      if (!track) return;
      const pinEl = this.hscrollPin() ?? el;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_QUERY, () => {
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        if (distance() < 40) return;
        const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-hcard]'));
        const setters = cards.map((c) => ({
          rot: gsap.quickSetter(c, 'rotate', 'deg'),
          scale: gsap.quickSetter(c, 'scale'),
        }));
        const shape = () => {
          const mid = window.innerWidth / 2;
          cards.forEach((c, i) => {
            const r = c.getBoundingClientRect();
            const d = (r.left + r.width / 2 - mid) / mid; // -1 … 1
            const k = Math.max(-1, Math.min(1, d));
            setters[i].rot(k * 3);
            setters[i].scale(1 - Math.min(Math.abs(k), 1) * 0.08);
          });
        };

        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: shape,
            onRefresh: shape,
          },
        });
        shape();
      });

      return () => mm.revert();
    });
  }
}
