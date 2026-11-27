import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';

/**
 * Manifesto: texto gigante sozinho. As palavras começam apagadas (15%) e acendem com o scroll
 * (scrub); "naturalidade" na cor de destaque. Sem JS / reduced-motion: texto 100% visível.
 */
@Component({
  selector: 'app-manifesto',
  imports: [SplitTextDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="manifesto section theme-light" data-bg="light" data-seam="dark" aria-labelledby="manifesto-title">
      <div class="container">
        <h2 id="manifesto-title" class="sr-only">Manifesto da naturalidade</h2>
        <p class="manifesto__text" appSplitText="words-scrub">
          <em>Naturalidade</em> é o ponto de partida. Um sorriso bonito é aquele que parece seu: cada lente é planejada
          para respeitar o formato, a cor e a personalidade de quem sorri — sem branco artificial, sem exageros.
        </p>
        <div class="manifesto__sign" appReveal>
          <span class="rule" aria-hidden="true"></span>
          <span>Drª. Letícia Oliveira</span>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .container {
      display: grid;
      gap: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);
    }
    .manifesto__text {
      max-width: 22ch;
      font-family: var(--font-serif);
      font-size: clamp(2.25rem, 1.3rem + 4.4vw, 6rem);
      font-weight: 500;
      line-height: 1.04;
      letter-spacing: -0.02em;
      color: var(--c-berry);
      text-wrap: pretty;
    }
    .manifesto__text em {
      font-style: italic;
      color: var(--c-rosa-profundo);
    }
    .manifesto__sign {
      display: flex;
      align-items: center;
      gap: 16px;
      justify-self: end;
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.5rem;
      color: var(--c-berry);
    }
    @media (max-width: 767.98px) {
      .manifesto__sign {
        justify-self: start;
      }
    }
  `,
})
export class ManifestoComponent {}
