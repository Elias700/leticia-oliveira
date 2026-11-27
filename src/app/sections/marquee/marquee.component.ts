import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MarqueeDirective } from '../../core/animations/marquee.directive';

/**
 * Faixa de tratamentos em tipografia gigante. Decorativa (aria-hidden): os tratamentos estão
 * descritos em texto na seção seguinte. Velocidade reage ao scroll e pausa no hover.
 * Sem JS / reduced-motion: faixa estática (o texto continua visível).
 */
@Component({
  selector: 'app-marquee',
  imports: [MarqueeDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="marquee theme-light" data-bg="light" data-seam="dark" style="--seam-h: 2.5rem" appMarquee aria-hidden="true">
      <div class="marquee__track" data-marquee-track>
        @for (copy of [0, 1]; track copy) {
          <div class="marquee__group">
            @for (item of items; track item; let odd = $odd) {
              <span class="marquee__item" [class.marquee__item--italic]="odd">{{ item }}</span>
              <span class="marquee__dot">·</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .marquee {
      overflow: hidden;
      padding-block: clamp(2.5rem, 1.5rem + 3vw, 4.5rem);
      border-block: 1px solid var(--line);
    }
    .marquee__track {
      display: flex;
      width: max-content;
      will-change: transform;
    }
    .marquee__group {
      display: flex;
      align-items: baseline;
      flex-shrink: 0;
      gap: 0.35em;
      padding-right: 0.35em;
      font-family: var(--font-serif);
      font-size: clamp(3.25rem, 1.5rem + 8vw, 10rem);
      font-weight: 500;
      line-height: 1;
      letter-spacing: -0.03em;
      white-space: nowrap;
      color: var(--c-berry);
    }
    .marquee__item--italic {
      font-style: italic;
      color: transparent;
      -webkit-text-stroke: 1.2px var(--c-rosa-profundo);
    }
    .marquee__dot {
      color: var(--c-rosa);
    }
  `,
})
export class MarqueeComponent {
  protected readonly items = ['Lentes em resina', 'Restauração estética', 'Preenchimento labial'];
}
