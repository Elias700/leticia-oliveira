import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { SITE } from '../../core/data/site-content';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * A Drª. Letícia. Sem dados inventados: formação, cursos e especialidade só aparecem
 * quando preenchidos em site-content.ts. Nunca usa "especialista" sem registro.
 */
@Component({
  selector: 'app-doctor',
  imports: [NgOptimizedImage, ImageMaskDirective, ParallaxDirective, RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="dra-leticia" class="doctor section" aria-labelledby="doctor-title" tabindex="-1">
      <div class="container doctor__grid">
        <div class="doctor__media" appImageMask>
          <img
            class="doctor__img"
            appParallax="6"
            ngSrc="/img/dra-leticia-retrato-cacau.webp"
            fill
            sizes="(min-width: 992px) 40vw, 92vw"
            alt="Drª. Letícia Oliveira sorrindo, de blazer marrom, em retrato com fundo cacau."
          />
        </div>

        <div class="doctor__content">
          <p class="eyebrow" appReveal>A Drª.</p>
          <h2 id="doctor-title" class="h2" appSplitText>Letícia <em>Oliveira</em></h2>
          <p class="doctor__role" appReveal>
            {{ p.title }} · {{ p.cro }}
            @if (p.specialty; as sp) {
              <br />Especialista em {{ sp.name }} · {{ sp.registration }}
            }
          </p>

          <div class="prose lead" appReveal>
            <p>
              Dedicada às lentes em resina estratificada e à odontologia estética, a Drª. Letícia atende na Barra da
              Tijuca e em Nova Iguaçu.
            </p>
          </div>

          <blockquote class="doctor__quote" appReveal>
            <p>
              “Excelência está nos detalhes: na escolha de cada cor, na escultura de cada camada, no acabamento. E
              naturalidade é o critério final — o sorriso precisa combinar com o rosto, a idade e o jeito de sorrir de
              cada pessoa.”
            </p>
          </blockquote>

          @if (p.education.length || p.courses.length) {
            <div class="doctor__cv" appReveal>
              <h3 class="doctor__cv-title">Formação</h3>
              <ul role="list">
                @for (item of p.education; track item) {
                  <li>{{ item }}</li>
                }
                @for (item of p.courses; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
          }

          <div appReveal>
            <app-whatsapp-button label="Agendar com a Drª. Letícia" cta="dra" />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .doctor__grid {
      display: grid;
      gap: clamp(2.5rem, 2rem + 3vw, 5rem);
    }
    @media (min-width: 992px) {
      .doctor__grid {
        grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
        align-items: center;
      }
    }
    .doctor__media {
      position: relative;
      aspect-ratio: 3 / 4;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--c-vinho);
    }
    .doctor__img {
      object-fit: cover;
      object-position: 50% 15%;
      top: -7% !important;
      height: 114% !important;
    }
    .doctor__content {
      display: grid;
      gap: 20px;
      justify-items: start;
    }
    .doctor__role {
      font-size: 0.9375rem;
      letter-spacing: 0.04em;
      color: var(--text-soft);
    }
    .doctor__quote {
      padding-left: 20px;
      border-left: 1px solid var(--c-ouro);
      font-family: var(--font-serif);
      font-style: italic;
      font-size: clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem);
      line-height: 1.3;
      color: var(--c-vinho);
    }
    .doctor__cv-title {
      margin-bottom: 8px;
      font-family: var(--font-serif);
      font-size: 1.375rem;
      font-weight: 500;
    }
    .doctor__cv ul {
      display: grid;
      gap: 6px;
      color: var(--text-soft);
    }
  `,
})
export class DoctorComponent {
  protected readonly p = SITE.professional;
}
