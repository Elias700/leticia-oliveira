import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { LocationId, WhatsappMessageKey } from '../../core/data/locations';
import { WhatsappIconComponent } from '../icons/icons';

/**
 * Botão de WhatsApp. O link é SEMPRE gerado pelo WhatsappService (nenhum componente monta o link).
 * Funciona sem número (wa.me/?text=...) e com número geral ou por unidade.
 */
@Component({
  selector: 'app-whatsapp-button',
  imports: [WhatsappIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="btn wa-btn"
      [class.btn--outline]="variant() === 'outline'"
      [class.btn--light]="variant() === 'light'"
      [class.btn--large]="size() === 'large'"
      [class.wa-btn--small]="size() === 'small'"
      [href]="href()"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="ariaLabel()"
      [attr.data-cta]="dataCta()"
    >
      <app-icon-whatsapp [size]="size() === 'large' ? 22 : 20" />
      <span>{{ label() }}</span>
    </a>
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .wa-btn {
      gap: 10px;
    }
    .wa-btn--small {
      min-height: 44px;
      padding: 10px 18px;
      font-size: 0.875rem;
    }
  `,
})
export class WhatsappButtonComponent {
  private readonly whatsapp = inject(WhatsappService);

  readonly label = input('Agendar avaliação');
  readonly message = input<WhatsappMessageKey | undefined>(undefined);
  readonly locationId = input<LocationId | undefined>(undefined);
  /** Identifica o ponto do site para métricas: data-cta="whatsapp-<cta>". */
  readonly cta = input('geral');
  readonly variant = input<'solid' | 'outline' | 'light'>('solid');
  readonly size = input<'small' | 'medium' | 'large'>('medium');

  protected readonly href = computed(() =>
    this.whatsapp.link({ message: this.message(), locationId: this.locationId() }),
  );

  protected readonly dataCta = computed(() => `whatsapp-${this.locationId() ?? this.cta()}`);

  protected readonly ariaLabel = computed(() => {
    const location = this.locationId() ? this.whatsapp.location(this.locationId()!) : undefined;
    const where = location ? ` na unidade ${location.name}` : '';
    return `${this.label()}${where} pelo WhatsApp (abre em nova aba)`;
  });
}
