import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { FAQ } from '../../core/data/faq';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Dúvidas frequentes — acordeão acessível (botão com aria-expanded + região).
 * As respostas ficam no HTML mesmo fechadas (atributo hidden), para SEO e FAQPage.
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq section theme-light" data-bg="light" data-seam="blush" aria-labelledby="faq-title" tabindex="-1">
      <div class="container faq__grid">
        <header class="faq__head">
          <h2 id="faq-title" class="display faq__title" appSplitText>Perguntas que a gente <em>sempre</em> ouve</h2>
          <p class="lead" appReveal>Ficou alguma dúvida? Fale com a Drª. Letícia pelo WhatsApp.</p>
          <div appReveal><app-whatsapp-button label="Tirar uma dúvida" cta="faq" variant="outline" /></div>
        </header>

        <div class="faq__list" appReveal revealItems>
          @for (item of items; track item.id; let i = $index) {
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
                  <span class="faq__n" aria-hidden="true">0{{ i + 1 }}</span>
                  <span class="faq__label">{{ item.question }}</span>
                  <span class="faq__icon" aria-hidden="true"></span>
                </button>
              </h3>
              <div class="faq__a" role="region" [id]="'faq-panel-' + item.id" [attr.aria-labelledby]="'faq-btn-' + item.id" [hidden]="open() !== item.id">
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
      gap: clamp(2.5rem, 2rem + 3vw, 4rem);
    }
    @media (min-width: 992px) {
      .faq__grid {
        grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
        align-items: start;
      }
      .faq__head {
        position: sticky;
        top: calc(var(--header-h) + 40px);
      }
    }
    .faq__head {
      display: grid;
      gap: 22px;
      justify-items: start;
    }
    .faq__title {
      color: var(--c-berry);
    }
    .faq__title em {
      color: var(--c-rosa-profundo);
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
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 20px;
      width: 100%;
      min-height: 72px;
      padding: 22px 0;
      border: 0;
      background: transparent;
      text-align: left;
      font-family: var(--font-serif);
      font-size: clamp(1.35rem, 1.15rem + 0.8vw, 1.875rem);
      font-weight: 500;
      line-height: 1.2;
      color: var(--c-berry);
    }
    .faq__n {
      font-family: var(--font-sans);
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--c-rosa-profundo);
    }
    .faq__label {
      transition: transform 0.5s var(--ease-out);
    }
    @media (hover: hover) and (pointer: fine) {
      .faq__btn:hover .faq__label {
        transform: translateX(8px);
      }
    }
    .faq__icon {
      position: relative;
      width: 40px;
      height: 40px;
      border: 1px solid var(--line-strong);
      border-radius: 50%;
      transition:
        transform 0.55s var(--ease-in-out),
        background-color 0.4s ease,
        border-color 0.4s ease;
    }
    .faq__icon::before,
    .faq__icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 14px;
      height: 1.5px;
      margin: -0.75px 0 0 -7px;
      background: currentColor;
    }
    .faq__icon::after {
      transform: rotate(90deg);
    }
    .is-open .faq__icon {
      transform: rotate(-45deg);
      background: var(--c-rosa);
      border-color: var(--c-rosa);
      color: var(--c-ink);
    }
    .faq__a {
      padding: 0 60px 26px calc(20px + 1.6rem);
      color: var(--c-muted-light);
      animation: faq-in 0.55s var(--ease-out);
    }
    .faq__a[hidden] {
      display: none;
    }
    @keyframes faq-in {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
    }
    @media (max-width: 767.98px) {
      .faq__a {
        padding: 0 0 22px;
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
