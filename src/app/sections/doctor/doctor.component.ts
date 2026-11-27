import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { SITE } from '../../core/data/site-content';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * A Drª. Letícia — seção editorial calma. Foto de corpo inteiro no consultório (sangra até a borda,
 * máscara + parallax) e o nome em tipografia gigante sobreposto à foto.
 * Sem dados inventados: formação, cursos e especialidade só aparecem quando preenchidos.
 */
@Component({
  selector: 'app-doctor',
  imports: [NgOptimizedImage, ImageMaskDirective, MagneticDirective, ParallaxDirective, RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="dra-leticia" class="doctor section theme-blush" data-bg="blush" data-seam="light" aria-labelledby="doctor-title" tabindex="-1">
      <div class="doctor__grid">
        <figure class="doctor__media" appImageMask="up">
          <img
            class="doctor__img"
            appParallax="6"
            ngSrc="/img/dra-leticia-consultorio.webp"
            fill
            sizes="(min-width: 992px) 48vw, 100vw"
            alt="Drª. Letícia Oliveira sorrindo, sentada em uma poltrona no consultório, com luz natural."
          />
        </figure>

        <div class="doctor__content">
          <h2 id="doctor-title" class="display doctor__name" appSplitText>Letícia <em>Oliveira</em></h2>
          <p class="doctor__role" appReveal>
            {{ p.title }} · {{ p.cro }}
            @if (p.specialty; as sp) {
              <br />Especialista em {{ sp.name }} · {{ sp.registration }}
            }
          </p>

          <p class="lead doctor__intro" appReveal>
            Dedicada às lentes em resina estratificada e à odontologia estética, a Drª. Letícia atende na Barra da Tijuca
            e em Nova Iguaçu.
          </p>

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
            <app-whatsapp-button appMagnetic label="Agendar com a Drª. Letícia" cta="dra" size="large" />
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .doctor {
      overflow: hidden;
    }
    .doctor__grid {
      display: grid;
      gap: clamp(2.5rem, 2rem + 3vw, 4rem);
      max-width: calc(var(--container) + var(--gutter) * 2);
      margin-inline: auto;
    }
    @media (min-width: 992px) {
      .doctor__grid {
        grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
        align-items: center;
        padding-right: var(--gutter);
      }
    }
    .doctor__media {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      margin-inline: var(--gutter);
      border-radius: var(--radius-l);
      background: var(--c-berry-soft);
    }
    @media (min-width: 992px) {
      .doctor__media {
        aspect-ratio: 3 / 4;
        margin: 0;
        border-radius: 0 var(--radius-l) var(--radius-l) 0;
      }
    }
    .doctor__img {
      object-fit: cover;
      object-position: 45% 30%;
      top: -7% !important;
      height: 114% !important;
    }
    .doctor__content {
      position: relative;
      z-index: 2;
      display: grid;
      gap: 24px;
      justify-items: start;
      padding-inline: var(--gutter);
    }
    @media (min-width: 992px) {
      .doctor__content {
        padding-inline: 0;
      }
      .doctor__name {
        margin-left: -18%; /* o nome avança sobre a foto (camadas) */
      }
    }
    .doctor__name {
      font-size: clamp(3.25rem, 1.6rem + 7vw, 8.5rem);
      line-height: 0.9;
      color: var(--c-berry);
    }
    .doctor__name em {
      color: var(--c-rosa-profundo);
    }
    .doctor__role {
      font-size: 0.9375rem;
      letter-spacing: 0.05em;
      color: var(--c-berry);
    }
    .doctor__intro {
      color: var(--c-muted-light);
      max-width: 46ch;
    }
    .doctor__quote {
      max-width: 34ch;
      padding-left: 22px;
      border-left: 2px solid var(--c-rosa);
      font-family: var(--font-serif);
      font-style: italic;
      font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
      line-height: 1.2;
      color: var(--c-berry);
    }
    .doctor__cv-title {
      margin-bottom: 8px;
      font-family: var(--font-serif);
      font-size: 1.5rem;
      font-weight: 500;
      color: var(--c-berry);
    }
    .doctor__cv ul {
      display: grid;
      gap: 6px;
      color: var(--c-muted-light);
    }
  `,
})
export class DoctorComponent {
  protected readonly p = SITE.professional;
}
