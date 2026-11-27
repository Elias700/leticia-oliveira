import { Directive, input } from '@angular/core';
import { useAnimation } from './use-animation';

export type SplitMode = 'lines' | 'words-scrub';

/**
 * Texto revelado por linhas com máscara (clone: animateTextP — yPercent 110 → 0)
 * ou palavra a palavra com scrub (manifesto).
 * O texto continua no DOM como texto real (aria: 'none'), legível por leitores de tela e no SSR.
 */
@Directive({
  selector: '[appSplitText]',
  host: { 'data-anim': 'split' },
})
export class SplitTextDirective {
  readonly appSplitText = input<SplitMode | ''>('lines');

  constructor() {
    useAnimation(({ gsap, SplitText }, el) => {
      const mode = this.appSplitText() || 'lines';

      if (mode === 'words-scrub') {
        SplitText.create(el, {
          type: 'words',
          wordsClass: 'split-word',
          aria: 'none',
          autoSplit: true,
          onSplit: (self) => {
            gsap.set(el, { visibility: 'visible' });
            // palavras "apagadas" (15%) acendem com o scroll; sem JS o texto fica 100% visível
            return gsap.fromTo(
              self.words,
              { opacity: 0.15 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: 0.6 },
              },
            );
          },
        });
        return;
      }

      SplitText.create(el, {
        type: 'lines',
        linesClass: 'split-line',
        mask: 'lines',
        aria: 'none',
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.85,
            ease: 'expo.out',
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
  }
}
