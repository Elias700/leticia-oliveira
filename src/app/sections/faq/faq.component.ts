import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { FAQ } from '../../core/data/faq';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Dúvidas frequentes — acordeão acessível (botão com aria-expanded + região).
 * As respostas ficam no HTML mesmo fechadas (atributo hidden), para SEO e FAQPage.
 * Um item aberto por vez (clone: initAccordion), ícone + gira para ×.
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq section" aria-labelledby="faq-title" tabindex="-1">
      <div class="container faq__grid">
        <header class="faq__head">
          <p class="eyebrow" appReveal>Dúvidas frequentes</p>
          <h2 id="faq-title" class="h2" appSplitText>Perguntas que a gente <em>sempre</em> ouve</h2>
          <p class="lead" appReveal>Ficou alguma dúvida? Fale com a Drª. Letícia pelo WhatsApp.</p>
          <div appReveal><app-whatsapp-button label="Tirar uma dúvida" cta="faq" variant="outline" /></div>
        </header>

        <div class="faq__list" appReveal revealItems>
          @for (item of items; track item.id) {
            <div class="faq__item" [class.is-open]="open() === item.id">
              <h3 class="faq__q">
                <button
                  type="button"
                  class="faq__btn"
                  [id]="'faq-btn-' + item.id"
                  [attr.aria-expanded]="open() === item.id"
                  [attr.aria-controls]="'faq-panel-' + item.id"
                  (click)="toggle(item.id)"
                >
                  <span>{{ item.question }}</span>
                  <span class="faq__icon" aria-hidden="true"></span>
                </button>
              </h3>
              <div
                class="faq__a"
                role="region"
                [id]="'faq-panel-' + item.id"
                [attr.aria-labelledby]="'faq-btn-' + item.id"
                [hidden]="open() !== item.id"
              >
                <p>{{ item.answer }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .faq__grid {
      display: grid;
      gap: clamp(2rem, 1.5rem + 3vw, 4rem);
    }
    @media (min-width: 992px) {
      .faq__grid {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        align-items: start;
      }
      .faq__head {
        position: sticky;
        top: calc(var(--header-h) + 48px);
      }
    }
    .faq__head {
      display: grid;
      gap: 18px;
      justify-items: start;
    }
    .faq__item {
      border-bottom: 1px solid var(--line-strong);
    }
    .faq__item:first-child {
      border-top: 1px solid var(--line-strong);
    }
    .faq__q {
      margin: 0;
      font: inherit;
    }
    .faq__btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      width: 100%;
      min-height: 64px;
      padding: 18px 0;
      border: 0;
      background: transparent;
      text-align: left;
      font-family: var(--font-serif);
      font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem);
      font-weight: 500;
      line-height: 1.25;
    }
    .faq__icon {
      position: relative;
      flex: 0 0 auto;
      width: 16px;
      height: 16px;
      transition: transform var(--dur-m) var(--ease-in-out);
    }
    .faq__icon::before,
    .faq__icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      width: 16px;
      height: 1.5px;
      margin-top: -0.75px;
      background: currentColor;
    }
    .faq__icon::after {
      transform: rotate(90deg);
    }
    .is-open .faq__icon {
      transform: rotate(-45deg);
    }
    .faq__a {
      padding: 0 40px 24px 0;
      color: var(--text-soft);
      animation: faq-in 0.45s var(--ease-out);
    }
    .faq__a[hidden] {
      display: none;
    }
    @keyframes faq-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
    }
  `,
})
export class FaqComponent {
  protected readonly items = FAQ;
  protected readonly open = signal<string | null>(FAQ[0].id);

  protected toggle(id: string): void {
    this.open.update((current) => (current === id ? null : id));
  }
}
