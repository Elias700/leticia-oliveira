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
            // 0.55 = contraste mínimo de 3.4:1 (texto grande, WCAG AA) mesmo antes de "acender"
            return gsap.fromTo(
              self.words,
              { opacity: 0.55 },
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
            duration: 0.7,
            ease: 'out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
  }
}
