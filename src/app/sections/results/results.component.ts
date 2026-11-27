import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HorizontalScrollDirective } from '../../core/animations/horizontal-scroll.directive';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { TreatmentCase, visibleCases } from '../../core/data/cases';
import { TREATMENTS, TreatmentId } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

type Filter = 'todos' | TreatmentId;

/**
 * Resultados — a estrela do site (seção escura).
 * - Com casos autorizados (consentConfirmed + enabled): galeria horizontal em pin no desktop
 *   (cards com leve inclinação e o central maior, cursor "Veja"), carrossel com swipe no celular.
 * - Sem casos autorizados: composição editorial (título gigante, retrato da Drª., frase grande,
 *   o que a avaliação considera e CTA) — sem fotos de pacientes.
 */
@Component({
  selector: 'app-results',
  imports: [
    NgOptimizedImage,
    BeforeAfterRevealComponent,
    WhatsappButtonComponent,
    HorizontalScrollDirective,
    ImageMaskDirective,
    MagneticDirective,
    ParallaxDirective,
    RevealDirective,
    SplitTextDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss',
})
export class ResultsComponent {
  protected readonly cases = visibleCases();
  protected readonly filter = signal<Filter>('todos');

  /** TODO: revisão da Drª. */
  protected readonly considers = [
    { title: 'O seu rosto', text: 'Formato, proporções e a linha dos lábios orientam o desenho de cada dente.' },
    { title: 'A cor natural', text: 'O tom é escolhido para combinar com a sua pele e com os outros dentes.' },
    { title: 'O seu jeito de sorrir', text: 'O resultado precisa combinar com a sua personalidade e a sua idade.' },
  ];

  protected readonly filters = computed(() => {
    const ids = new Set(this.cases.map((c) => c.treatment));
    if (this.cases.length < 4 || ids.size < 2) return [];
    return [
      { id: 'todos' as Filter, label: 'Todos' },
      ...TREATMENTS.filter((t) => ids.has(t.id)).map((t) => ({ id: t.id as Filter, label: t.short })),
    ];
  });

  protected readonly shown = computed(() =>
    this.filter() === 'todos' ? this.cases : this.cases.filter((c) => c.treatment === this.filter()),
  );

  protected messageFor(c: TreatmentCase): 'veneers' | 'restoration' | 'lips' {
    return TREATMENTS.find((t) => t.id === c.treatment)?.message ?? 'veneers';
  }
}
