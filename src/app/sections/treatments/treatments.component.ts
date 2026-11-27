import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { visibleCases } from '../../core/data/cases';
import { TREATMENTS } from '../../core/data/site-content';
import { BeforeAfterRevealComponent } from '../../shared/before-after-reveal/before-after-reveal.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';
import { TreatmentArtComponent } from './treatment-art.component';

/**
 * Tratamentos — painéis grandes com número, título, frase e CTA.
 * Desktop: lista interativa — passar o mouse (ou o foco do teclado) sobre um tratamento troca a
 * imagem ao lado com transição de máscara. Celular: cada painel com a sua imagem.
 * Todo o texto está sempre visível; a troca de imagem é só realce.
 */
@Component({
  selector: 'app-treatments',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent, BeforeAfterRevealComponent, TreatmentArtComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './treatments.component.html',
  styleUrl: './treatments.component.scss',
})
export class TreatmentsComponent {
  protected readonly items = TREATMENTS;
  protected readonly active = signal(0);
  private readonly cases = visibleCases();
  protected readonly caseFor = (id: string) => this.cases.find((c) => c.treatment === id && id !== 'lentes-resina');
}
