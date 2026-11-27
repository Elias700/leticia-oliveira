import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { visibleCases } from '../../core/data/cases';
import { TREATMENTS } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/** Outros tratamentos: restauração estética e preenchimento labial (informativo, sem marcas). */
@Component({
  selector: 'app-treatments',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent, BeforeAfterRevealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="tratamentos" class="treatments section" aria-labelledby="treatments-title" tabindex="-1">
      <div class="container">
        <header class="treatments__head">
          <p class="eyebrow" appReveal>Outros tratamentos</p>
          <h2 id="treatments-title" class="h2" appSplitText>Cuidado estético, com a mesma <em>delicadeza</em></h2>
        </header>

        <ul class="treatments__list" role="list" appReveal revealItems>
          @for (t of items; track t.id; let i = $index) {
            <li class="card">
              <svg class="card__mark" viewBox="0 0 100 60" aria-hidden="true" focusable="false">
                <path d="M8 6C25 30 75 30 92 6C75 24 25 24 8 6Z" />
                <path d="M16 22C30 44 70 44 84 22C70 36 30 36 16 22Z" />
                <path d="M24 38C36 58 64 58 76 38C64 46 36 46 24 38Z" />
              </svg>
              <span class="card__num" aria-hidden="true">0{{ i + 1 }}</span>
              <h3 class="card__title">{{ t.name }}</h3>
              <p class="card__text">{{ t.description }}</p>
              @if (t.id === 'preenchimento-labial') {
                <p class="card__note">A indicação, a quantidade e os cuidados são definidos na avaliação.</p>
              } @else {
                <p class="card__note">A indicação é definida na avaliação.</p>
              }
              @if (caseFor(t.id); as c) {
                <app-before-after-reveal [item]="c" />
              }
              <app-whatsapp-button label="Saber mais" [message]="t.message" [cta]="t.id" variant="outline" size="small" />
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .treatments {
      background: var(--c-marfim);
    }
    .treatments__head {
      display: grid;
      gap: 16px;
      max-width: 720px;
      margin-bottom: clamp(2rem, 1.5rem + 2vw, 3.5rem);
    }
    .treatments__list {
      display: grid;
      gap: 20px;
    }
    @media (min-width: 768px) {
      .treatments__list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    .card {
      position: relative;
      display: grid;
      gap: 14px;
      align-content: start;
      justify-items: start;
      padding: clamp(1.5rem, 1rem + 2vw, 2.75rem);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--c-perola);
      overflow: hidden;
      transition:
        transform var(--dur-m) var(--ease-out),
        border-color var(--dur-m) var(--ease-out);
    }
    .card > app-before-after-reveal {
      width: 100%;
    }
    @media (hover: hover) and (pointer: fine) {
      .card:hover {
        transform: translateY(-4px);
        border-color: var(--line-strong);
      }
      .card:hover .card__mark {
        transform: translateY(4px) scale(1.04);
      }
    }
    .card__mark {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 72px;
      fill: var(--c-nude);
      transition: transform var(--dur-m) var(--ease-out);
    }
    .card__mark path:nth-child(1) {
      fill: var(--c-ouro);
      opacity: 0.55;
    }
    .card__mark path:nth-child(3) {
      fill: var(--c-rose);
      opacity: 0.5;
    }
    .card__num {
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      color: var(--c-ouro-texto);
    }
    .card__title {
      font-family: var(--font-serif);
      font-size: var(--fs-h3);
      font-weight: 500;
      line-height: 1.15;
      max-width: 16ch;
    }
    .card__text {
      color: var(--text-soft);
    }
    .card__note {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.125rem;
      color: var(--c-vinho);
    }
  `,
})
export class TreatmentsComponent {
  protected readonly items = TREATMENTS.filter((t) => t.id !== 'lentes-resina');
  private readonly cases = visibleCases();
  protected readonly caseFor = (id: string) => this.cases.find((c) => c.treatment === id);
}
