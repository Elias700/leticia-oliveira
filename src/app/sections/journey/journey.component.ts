import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivateDirective } from '../../core/animations/activate.directive';
import { DrawLineDirective } from '../../core/animations/draw-line.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Como funciona: números grandes em contorno (outline) na cor de destaque que se preenchem quando
 * a etapa passa pelo centro da tela (appActivate) + linha de progresso vertical (scrub).
 * Título fixo (sticky) no desktop. Sem JS: números em contorno, tudo legível.
 * TODO: número de sessões e tempo de tratamento só se a Drª. confirmar (não inventar).
 */
@Component({
  selector: 'app-journey',
  imports: [ActivateDirective, DrawLineDirective, RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="journey section theme-light" data-bg="light" data-seam="blush" aria-labelledby="journey-title">
      <div class="container journey__grid">
        <header class="journey__head">
          <h2 id="journey-title" class="display journey__title" appSplitText>Do primeiro encontro ao <em>sorriso pronto</em></h2>
          <p class="lead" appReveal>Um processo sem pressa, com cada etapa explicada antes de começar.</p>
          <div appReveal>
            <app-whatsapp-button label="Agendar avaliação" message="veneers" cta="como-funciona" />
          </div>
        </header>

        <div class="journey__steps">
          <span class="journey__track" aria-hidden="true"><span class="journey__line" appDrawLine></span></span>
          <ol class="journey__list" role="list">
            @for (step of steps; track step.title; let i = $index) {
              <li class="journey__step" appActivate>
                <span class="journey__num" aria-hidden="true">0{{ i + 1 }}</span>
                <div>
                  <h3 class="journey__step-title"><span class="sr-only">Etapa {{ i + 1 }}: </span>{{ step.title }}</h3>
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
      gap: clamp(3rem, 2rem + 4vw, 6rem);
    }
    @media (min-width: 992px) {
      .journey__grid {
        grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
        align-items: start;
      }
      .journey__head {
        position: sticky;
        top: calc(var(--header-h) + 40px);
      }
    }
    .journey__head {
      display: grid;
      gap: 22px;
      justify-items: start;
    }
    .journey__title {
      color: var(--c-berry);
    }
    .journey__title em {
      color: var(--c-rosa-profundo);
    }
    .journey__steps {
      position: relative;
      padding-left: 36px;
    }
    .journey__track {
      position: absolute;
      top: 8px;
      bottom: 8px;
      left: 0;
      width: 2px;
      background: var(--line);
    }
    .journey__line {
      position: absolute;
      inset: 0;
      background: var(--c-rosa);
      transform-origin: 50% 0;
    }
    .journey__list {
      display: grid;
      gap: clamp(3rem, 2rem + 4vw, 6rem);
    }
    .journey__step {
      display: grid;
      gap: 12px;
      position: relative;
    }
    .journey__step::before {
      content: '';
      position: absolute;
      top: 26px;
      left: -42px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--c-perola);
      border: 2px solid var(--c-rosa);
      transition: background-color 0.5s var(--ease-out), transform 0.5s var(--ease-out);
    }
    .journey__num {
      font-family: var(--font-serif);
      font-size: clamp(4.5rem, 3rem + 6vw, 9rem);
      font-weight: 500;
      font-variant-numeric: lining-nums;
      line-height: 0.85;
      letter-spacing: -0.03em;
      color: transparent;
      -webkit-text-stroke: 1.5px var(--c-rosa);
      transition: color 0.7s var(--ease-out);
    }
    .journey__step.is-active .journey__num {
      color: var(--c-rosa);
    }
    .journey__step.is-active::before {
      background: var(--c-rosa);
      transform: scale(1.25);
    }
    .journey__step-title {
      margin-bottom: 8px;
      font-family: var(--font-serif);
      font-size: var(--fs-h3);
      font-weight: 500;
      line-height: 1.1;
      color: var(--c-berry);
    }
    .journey__step p {
      max-width: 44ch;
      color: var(--c-muted-light);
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
