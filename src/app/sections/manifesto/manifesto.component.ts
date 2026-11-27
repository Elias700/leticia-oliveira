import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BgShiftDirective } from '../../core/animations/bg-shift.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';

/** Manifesto da naturalidade: palavras acendem com o scroll + troca de fundo (pérola → marfim). */
@Component({
  selector: 'app-manifesto',
  imports: [BgShiftDirective, SplitTextDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="manifesto section" appBgShift="var(--c-marfim)" aria-labelledby="manifesto-title">
      <div class="container container--narrow">
        <h2 id="manifesto-title" class="eyebrow" appReveal>Naturalidade</h2>
        <p class="manifesto__text" appSplitText="words-scrub">
          Um sorriso bonito é aquele que parece seu. Cada lente é planejada para respeitar o formato, a cor e a
          personalidade de quem sorri — sem branco artificial, sem exageros. Detalhe por detalhe, camada por camada.
        </p>
        <p class="manifesto__sign" appReveal>Drª. Letícia Oliveira</p>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .manifesto {
      position: relative;
      background: var(--c-perola);
    }
    .container {
      display: grid;
      gap: clamp(1.5rem, 1rem + 2vw, 2.5rem);
    }
    .manifesto__text {
      font-family: var(--font-serif);
      font-size: clamp(1.75rem, 1.2rem + 2.6vw, 3.4rem);
      line-height: 1.2;
      letter-spacing: -0.005em;
      text-wrap: pretty;
    }
    .manifesto__sign {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.375rem;
      color: var(--c-vinho);
    }
    .manifesto__sign::before {
      content: '';
      display: inline-block;
      width: 32px;
      height: 1px;
      margin-right: 12px;
      vertical-align: middle;
      background: var(--c-ouro);
    }
  `,
})
export class ManifestoComponent {}
