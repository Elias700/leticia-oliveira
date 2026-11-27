import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DrawLineDirective } from '../../core/animations/draw-line.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Como funciona: 01–04 com números grandes. Título fixo (position: sticky — pin sem custo de JS)
 * e linha fina desenhada no scroll (clone: animateLine/loc-path).
 * TODO: número de sessões e tempo de tratamento só se a Drª. confirmar (não inventar).
 */
@Component({
  selector: 'app-journey',
  imports: [DrawLineDirective, RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="journey section" aria-labelledby="journey-title">
      <div class="container journey__grid">
        <header class="journey__head">
          <p class="eyebrow" appReveal>Como funciona</p>
          <h2 id="journey-title" class="h2" appSplitText>Do primeiro encontro ao <em>sorriso pronto</em></h2>
          <p class="lead" appReveal>Um processo sem pressa, com cada etapa explicada antes de começar.</p>
          <div appReveal>
            <app-whatsapp-button label="Agendar avaliação" message="veneers" cta="como-funciona" />
          </div>
        </header>

        <div class="journey__steps">
          <span class="journey__track" aria-hidden="true"><span class="journey__line" appDrawLine></span></span>
          <ol class="journey__list" role="list">
          @for (step of steps; track step.title; let i = $index) {
            <li class="journey__step" appReveal>
              <span class="journey__num" aria-hidden="true">0{{ i + 1 }}</span>
              <div>
                <h3 class="journey__title"><span class="sr-only">Etapa {{ i + 1 }}: </span>{{ step.title }}</h3>
                <p>{{ step.text }}</p>
              </div>
            </li>
          }
          </ol>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .journey__grid {
      display: grid;
      gap: clamp(2.5rem, 2rem + 3vw, 5rem);
    }
    @media (min-width: 992px) {
      .journey__grid {
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
        align-items: start;
      }
      .journey__head {
        position: sticky;
        top: calc(var(--header-h) + 48px);
      }
    }
    .journey__head {
      display: grid;
      gap: 18px;
      justify-items: start;
    }
    .journey__steps {
      position: relative;
      padding-left: 28px;
    }
    .journey__list {
      display: grid;
      gap: clamp(2.5rem, 2rem + 3vw, 5rem);
    }
    .journey__track {
      position: absolute;
      top: 12px;
      bottom: 12px;
      left: 0;
      width: 1px;
      background: var(--line);
    }
    .journey__line {
      position: absolute;
      inset: 0;
      background: var(--c-ouro);
      transform-origin: 50% 0;
    }
    .journey__step {
      position: relative;
      display: grid;
      gap: 8px;
    }
    .journey__step::before {
      content: '';
      position: absolute;
      top: 14px;
      left: -32px;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--c-perola);
      border: 1px solid var(--c-ouro);
    }
    .journey__num {
      font-family: var(--font-serif);
      font-size: clamp(3.5rem, 2.5rem + 4vw, 6rem);
      font-variant-numeric: lining-nums;
      line-height: 1;
      color: var(--c-nude);
      -webkit-text-stroke: 1px var(--c-rose);
    }
    .journey__title {
      margin-bottom: 6px;
      font-family: var(--font-serif);
      font-size: var(--fs-h3);
      font-weight: 500;
      line-height: 1.2;
    }
    .journey__step p {
      max-width: 46ch;
      color: var(--text-soft);
    }
  `,
})
export class JourneyComponent {
  protected readonly steps = [
    {
      title: 'Avaliação e planejamento do sorriso',
      text: 'Uma conversa sobre o que você deseja, exame clínico e o planejamento individual do seu sorriso.',
    },
    {
      title: 'Aprovação do plano',
      text: 'Você conhece o planejamento, tira todas as dúvidas e decide os próximos passos com tranquilidade.',
    },
    {
      title: 'Confecção das lentes em camadas',
      text: 'As lentes são esculpidas à mão, diretamente nos dentes, camada por camada.',
    },
    {
      title: 'Ajustes finais e orientações de cuidado',
      text: 'Acabamento, polimento e orientações para o dia a dia e para as consultas de manutenção.',
    },
  ];
}
