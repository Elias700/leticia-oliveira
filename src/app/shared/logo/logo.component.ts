import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';
import { LOGO_HORIZONTAL, LOGO_SYMBOL } from './logo-paths';

/**
 * Logo aprovada (opção 2 — "Estratos") em SVG inline.
 * Cores por CSS custom properties (--logo-l1, --logo-l2, --logo-l3, --logo-text, --logo-tag),
 * para trocar de tema (claro/escuro) sem baixar outro arquivo.
 * `intro`: as três camadas se assentam em sequência ao carregar (substitui o loader do clone).
 * Decorativa por padrão (aria-hidden): o link que a envolve leva o aria-label.
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'logo', '[class.logo--intro]': 'intro()' },
  template: `
    <svg [attr.viewBox]="data().vb" aria-hidden="true" focusable="false">
      <path class="logo__l1" [attr.d]="data().paths[0]" />
      <path class="logo__l2" [attr.d]="data().paths[1]" />
      <path class="logo__l3" [attr.d]="data().paths[2]" />
      @if (variant() === 'horizontal') {
        <path class="logo__name" [attr.d]="data().paths[3]" />
        <path class="logo__tag" [attr.d]="data().paths[4]" />
      }
    </svg>
  `,
  styles: `
    :host {
      --logo-l1: var(--c-ouro);
      --logo-l2: var(--c-rose);
      --logo-l3: var(--c-cacau);
      --logo-text: var(--c-cacau);
      --logo-tag: var(--c-vinho);
      display: inline-block;
      line-height: 0;
    }
    :host-context(.theme-dark),
    :host(.logo--light) {
      --logo-l1: var(--c-ouro-claro);
      --logo-l2: var(--c-rose-claro);
      --logo-l3: var(--c-perola);
      --logo-text: var(--c-perola);
      --logo-tag: var(--c-marfim);
    }
    svg {
      height: 100%;
      width: auto;
      overflow: visible;
    }
    path {
      transition: fill var(--dur-s) var(--ease-out);
    }
    .logo__l1 { fill: var(--logo-l1); }
    .logo__l2 { fill: var(--logo-l2); }
    .logo__l3 { fill: var(--logo-l3); }
    .logo__name { fill: var(--logo-text); }
    .logo__tag { fill: var(--logo-tag); }

    :host(.logo--intro) .logo__l1,
    :host(.logo--intro) .logo__l2,
    :host(.logo--intro) .logo__l3 {
      transform-box: fill-box;
      animation: logo-settle 0.5s var(--ease-out) both;
    }
    :host(.logo--intro) .logo__l2 { animation-delay: 0.08s; }
    :host(.logo--intro) .logo__l3 { animation-delay: 0.16s; }

    @keyframes logo-settle {
      from {
        opacity: 0;
        transform: translateY(-35%);
      }
    }
  `,
})
export class LogoComponent {
  readonly variant = input<'horizontal' | 'symbol'>('horizontal');
  readonly intro = input(false, { transform: booleanAttribute });

  protected readonly data = computed(() => (this.variant() === 'symbol' ? LOGO_SYMBOL : LOGO_HORIZONTAL));
}
