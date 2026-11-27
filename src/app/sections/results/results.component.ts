import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { TreatmentCase, visibleCases } from '../../core/data/cases';
import { TREATMENTS, TreatmentId } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

type Filter = 'todos' | TreatmentId;

/**
 * Resultados (portfólio de antes e depois) — a estrela do site.
 * Só exibe casos com consentConfirmed: true e enabled: true (Res. CFO-196/2019).
 * Sem casos confirmados, mostra um bloco editorial sem imagens de pacientes.
 * Desktop: grid editorial assimétrico. Celular: carrossel com swipe (scroll-snap).
 * Filtros só aparecem com casos suficientes (≥ 4 e mais de um tratamento).
 */
@Component({
  selector: 'app-results',
  imports: [BeforeAfterRevealComponent, WhatsappButtonComponent, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss',
})
export class ResultsComponent {
  protected readonly cases = visibleCases();
  protected readonly filter = signal<Filter>('todos');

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
