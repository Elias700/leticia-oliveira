import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { onPageReady } from '../../core/dom/on-page-ready';
import { WhatsappIconComponent } from '../icons/icons';
import { LocationSelectorComponent } from '../location-selector/location-selector.component';

/**
 * Botão flutuante de WhatsApp: circular, nítido (px inteiros, sombra curta), sem pulsação.
 * Aparece depois do hero e some quando há CTAs grandes na tela ([data-hide-fab]).
 * Desktop: rótulo "Agendar avaliação" desliza no hover.
 * Se as unidades tiverem números diferentes, abre o mini-seletor de unidade.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [WhatsappIconComponent, LocationSelectorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'fab', '[class.is-visible]': 'visible()', '[attr.inert]': 'visible() ? null : ""' },
  template: `
    @if (needsChoice) {
      <app-location-selector
        triggerClass="fab__btn"
        triggerLabel="Agendar avaliação pelo WhatsApp: escolher unidade"
        placement="up"
      >
        <app-icon-whatsapp [size]="28" />
        <span class="fab__label" aria-hidden="true">Agendar avaliação</span>
      </app-location-selector>
    } @else {
      <a
        class="fab__btn"
        [href]="href"
        target="_blank"
        rel="noopener"
        aria-label="Agendar avaliação pelo WhatsApp (abre em nova aba)"
        data-cta="whatsapp-flutuante"
      >
        <app-icon-whatsapp [size]="28" />
        <span class="fab__label" aria-hidden="true">Agendar avaliação</span>
      </a>
    }
  `,
  styles: `
    :host {
      position: fixed;
      right: 16px;
      bottom: calc(20px + env(safe-area-inset-bottom));
      z-index: 50;
      opacity: 0;
      transform: translateY(16px);
      pointer-events: none;
      transition:
        opacity var(--dur-s) var(--ease-out),
        transform var(--dur-m) var(--ease-out);
    }
    :host(.is-visible) {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }
    :host ::ng-deep .fab__btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--c-cacau);
      color: var(--c-perola);
      text-decoration: none;
      /* anel claro de 2px: visível também sobre as seções escuras (cacau) */
      box-shadow:
        0 0 0 2px rgb(250 248 245 / 70%),
        var(--shadow-sharp);
      transition:
        transform var(--dur-s) var(--ease-out),
        box-shadow var(--dur-s) var(--ease-out);
    }
    :host ::ng-deep .fab__label {
      position: absolute;
      right: calc(100% + 12px);
      top: 50%;
      padding: 8px 14px;
      border-radius: var(--radius-pill);
      background: var(--c-cacau);
      color: var(--c-perola);
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      box-shadow: var(--shadow-sharp);
      opacity: 0;
      transform: translate(8px, -50%);
      pointer-events: none;
      transition:
        opacity var(--dur-s) var(--ease-out),
        transform var(--dur-s) var(--ease-out);
    }
    @media (min-width: 992px) {
      :host {
        right: 24px;
        bottom: calc(24px + env(safe-area-inset-bottom));
      }
      :host ::ng-deep .fab__btn {
        width: 60px;
        height: 60px;
      }
    }
    @media (hover: hover) and (pointer: fine) {
      :host ::ng-deep .fab__btn:hover {
        transform: translateY(-2px);
        box-shadow:
          0 0 0 2px rgb(250 248 245 / 70%),
          var(--shadow-lift);
      }
      :host ::ng-deep .fab__btn:hover .fab__label,
      :host ::ng-deep .fab__btn:focus-visible .fab__label {
        opacity: 1;
        transform: translate(0, -50%);
      }
    }
  `,
})
export class WhatsappFabComponent {
  private readonly whatsapp = inject(WhatsappService);
  private readonly heroVisible = signal(true);
  private readonly blockers = signal(0);

  protected readonly needsChoice = this.whatsapp.needsLocationChoice();
  protected readonly href = this.whatsapp.link();
  protected readonly visible = computed(() => !this.heroVisible() && this.blockers() === 0);

  constructor() {
    onPageReady(() => {
      const hero = document.getElementById('inicio');
      const heroObserver = new IntersectionObserver(([entry]) => this.heroVisible.set(entry.isIntersecting), {
        rootMargin: '0px 0px -40% 0px',
      });
      if (hero) heroObserver.observe(hero);
      else this.heroVisible.set(false);

      const visibleBlockers = new Set<Element>();
      const blockObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? visibleBlockers.add(e.target) : visibleBlockers.delete(e.target)));
        this.blockers.set(visibleBlockers.size);
      });
      document.querySelectorAll('[data-hide-fab]').forEach((el) => blockObserver.observe(el));

      return () => {
        heroObserver.disconnect();
        blockObserver.disconnect();
      };
    });
  }
}
