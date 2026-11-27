import { Directive, input, numberAttribute } from '@angular/core';
import { useAnimation } from './use-animation';

/**
 * Marquee infinito (faixa de texto gigante). O host contém uma trilha com o conteúdo repetido
 * 2× ([data-marquee-track] > 2 cópias iguais). A velocidade reage ao scroll (mais rápido ao rolar
 * rápido, e inverte o sentido ao subir) e pausa no hover/foco. Só transform (translate3d).
 * Com prefers-reduced-motion fica estático (useAnimation não roda).
 */
@Directive({ selector: '[appMarquee]' })
export class MarqueeDirective {
  /** Velocidade base em % da largura de uma cópia por segundo. */
  readonly appMarquee = input(3.2, { transform: numberAttribute });

  constructor() {
    useAnimation(({ gsap, ScrollTrigger }, el) => {
      const track = el.querySelector<HTMLElement>('[data-marquee-track]');
      if (!track) return;

      const base = this.appMarquee() || 3.2;
      let x = 0; // em % de uma cópia (0 → -50% da trilha)
      let dir = -1;
      let boost = 0;
      let paused = false;
      let visible = false;
      const setX = gsap.quickSetter(track, 'xPercent');

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (visible = self.isActive),
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = self.direction === 1 ? -1 : 1;
          boost = Math.min(Math.abs(v) / 260, 8);
        },
      });

      const tick = (_t: number, delta: number) => {
        if (!visible || paused) return;
        boost *= 0.92; // desacelera suavemente até a velocidade base
        x += dir * base * (1 + boost) * (Math.min(delta, 64) / 1000);
        if (x <= -50) x += 50;
        if (x > 0) x -= 50;
        setX(x);
      };
      gsap.ticker.add(tick);

      const pause = () => (paused = true);
      const play = () => (paused = false);
      el.addEventListener('mouseenter', pause);
      el.addEventListener('mouseleave', play);
      el.addEventListener('focusin', pause);
      el.addEventListener('focusout', play);

      return () => {
        gsap.ticker.remove(tick);
        st.kill();
        el.removeEventListener('mouseenter', pause);
        el.removeEventListener('mouseleave', play);
        el.removeEventListener('focusin', pause);
        el.removeEventListener('focusout', play);
      };
    });
  }
}
