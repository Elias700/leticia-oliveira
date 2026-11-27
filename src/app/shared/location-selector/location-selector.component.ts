import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { WhatsappMessageKey } from '../../core/data/locations';

/**
 * Mini-seletor de unidade antes de ir ao WhatsApp (usado quando cada unidade tem um número).
 * Disclosure acessível: botão com aria-expanded, lista de links, Esc fecha e devolve o foco,
 * clique fora fecha. O conteúdo do botão vem por projeção.
 */
@Component({
  selector: 'app-location-selector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'loc-select',
    '[class.is-open]': 'open()',
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close(true)',
  },
  template: `
    <button
      #trigger
      type="button"
      [class]="triggerClass()"
      [attr.aria-label]="triggerLabel()"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="menuId"
      (click)="toggle()"
    >
      <ng-content />
    </button>
    <div class="loc-select__menu" [id]="menuId" [hidden]="!open()" [class.loc-select__menu--up]="placement() === 'up'">
      <p class="loc-select__title">Escolha a unidade</p>
      <ul role="list">
        @for (loc of locations; track loc.id) {
          <li>
            <a
              class="loc-select__link"
              [href]="linkFor(loc.id)"
              target="_blank"
              rel="noopener"
              [attr.data-cta]="'whatsapp-' + loc.id"
              [attr.aria-label]="'Agendar avaliação na unidade ' + loc.name + ' pelo WhatsApp (abre em nova aba)'"
              (click)="close(false)"
            >
              {{ loc.name }}
            </a>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      position: relative;
      display: inline-flex;
    }
    .loc-select__menu {
      position: absolute;
      top: calc(100% + 10px);
      left: 50%;
      z-index: 60;
      min-width: 240px;
      padding: 16px;
      border: 1px solid rgb(62 11 38 / 14%);
      border-radius: var(--radius-l);
      background: var(--c-perola);
      color: var(--c-berry);
      box-shadow: var(--shadow-lift);
      transform: translateX(-50%);
      animation: loc-in var(--dur-s) var(--ease-out);
    }
    .loc-select__menu--up {
      top: auto;
      bottom: calc(100% + 12px);
      left: auto;
      right: 0;
      transform: none;
    }
    .loc-select__menu[hidden] {
      display: none;
    }
    .loc-select__title {
      margin-bottom: 8px;
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--c-rosa-profundo);
    }
    ul {
      display: grid;
      gap: 4px;
    }
    .loc-select__link {
      display: flex;
      align-items: center;
      min-height: 44px;
      padding: 8px 12px;
      border-radius: var(--radius);
      font-family: var(--font-serif);
      font-size: 1.25rem;
      text-decoration: none;
      transition: background-color var(--dur-s) var(--ease-out);
    }
    .loc-select__link:hover,
    .loc-select__link:focus-visible {
      background: var(--c-blush-soft);
    }
    @keyframes loc-in {
      from {
        opacity: 0;
        translate: 0 8px;
      }
    }
  `,
})
export class LocationSelectorComponent {
  private static nextId = 0;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly whatsapp = inject(WhatsappService);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  readonly triggerClass = input('btn');
  readonly triggerLabel = input<string | undefined>(undefined);
  readonly message = input<WhatsappMessageKey | undefined>(undefined);
  readonly placement = input<'down' | 'up'>('down');

  protected readonly menuId = `loc-select-${LocationSelectorComponent.nextId++}`;
  protected readonly locations = this.whatsapp.locations;
  protected readonly open = signal(false);
  protected readonly linkFor = (id: (typeof this.locations)[number]['id']) =>
    this.whatsapp.link({ locationId: id, message: this.message() ?? 'location' });

  toggle(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      queueMicrotask(() => this.host.nativeElement.querySelector<HTMLAnchorElement>('.loc-select__link')?.focus());
    }
  }

  close(returnFocus: boolean): void {
    if (!this.open()) return;
    this.open.set(false);
    if (returnFocus) this.trigger().nativeElement.focus();
  }

  onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }
}
