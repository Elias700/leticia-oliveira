import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { TESTIMONIALS } from '../../core/data/testimonials';

/** Depoimentos reais (só renderiza com TESTIMONIALS.enabled e itens fornecidos). Sem autoplay. */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data.enabled && data.items.length) {
      <section class="testimonials section" aria-labelledby="testimonials-title">
        <div class="container">
          <p class="eyebrow" appReveal>Depoimentos</p>
          <h2 id="testimonials-title" class="h2" appReveal>Quem já <em>sorriu</em> com a Drª.</h2>
          <ul class="testimonials__list" role="list" appReveal revealItems>
            @for (t of data.items; track $index) {
              <li>
                <blockquote>
                  <p>“{{ t.text }}”</p>
                  <footer>{{ t.name }} · avaliação no {{ t.source }}</footer>
                </blockquote>
              </li>
            }
          </ul>
        </div>
      </section>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .testimonials__list {
      display: grid;
      gap: 20px;
      margin-top: 32px;
    }
    @media (min-width: 768px) {
      .testimonials__list {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      }
    }
    blockquote {
      display: grid;
      gap: 16px;
      height: 100%;
      margin: 0;
      padding: 28px;
      border: 1px solid var(--line);
      border-radius: var(--radius);
    }
    blockquote p {
      font-family: var(--font-serif);
      font-size: 1.375rem;
      line-height: 1.35;
    }
    blockquote footer {
      font-size: 0.875rem;
      color: var(--text-soft);
    }
  `,
})
export class TestimonialsComponent {
  protected readonly data = TESTIMONIALS;
}
