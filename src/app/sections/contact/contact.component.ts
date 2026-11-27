import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { ContactService } from '../../core/contact/contact.service';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { LocationId } from '../../core/data/locations';
import { SITE, TREATMENTS } from '../../core/data/site-content';
import { InstagramIconComponent, WhatsappIconComponent } from '../../shared/icons/icons';
import { LocationSelectorComponent } from '../../shared/location-selector/location-selector.component';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Contato / CTA final (seção escura de impacto): a foto recortada da Drª. com "Seu sorriso" em
 * tipografia gigante passando atrás dela (deriva horizontal com o scroll), a frase grande e o botão
 * grande na frente. Abaixo: unidades, Instagram e formulário curto opcional (LGPD: sem fotos,
 * sem histórico clínico, com consentimento).
 */
@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    NgOptimizedImage,
    ImageMaskDirective,
    MagneticDirective,
    ParallaxDirective,
    RevealDirective,
    WhatsappButtonComponent,
    WhatsappIconComponent,
    InstagramIconComponent,
    LocationSelectorComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly contact = inject(ContactService);
  private readonly whatsapp = inject(WhatsappService);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly site = SITE;
  protected readonly locations = this.whatsapp.locations;
  protected readonly treatments = TREATMENTS;
  protected readonly needsChoice = this.whatsapp.needsLocationChoice();
  protected readonly periods = ['Manhã', 'Tarde', 'Qualquer horário'];

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{10,20}$/)]],
    locationId: ['' as LocationId | ''],
    treatment: [''],
    period: [''],
    consent: [false, Validators.requiredTrue],
  });

  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  protected readonly status = signal<{ type: 'success' | 'error'; text: string } | null>(null);

  protected invalid(field: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.submitted());
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    this.status.set(null);
    if (this.form.invalid) {
      const first = document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]');
      first?.focus();
      return;
    }
    // Abre a aba já no clique (evita bloqueio de pop-up) quando não há endpoint configurado.
    const popup = window.open('', '_blank');
    if (popup) popup.opener = null;
    this.sending.set(true);
    const result = await this.contact.send(this.form.getRawValue());
    this.sending.set(false);

    if (result.status === 'whatsapp') {
      if (popup) popup.location.href = result.url;
      else window.location.href = result.url;
      this.status.set({
        type: 'success',
        text: 'Pronto! Abrimos o WhatsApp com os seus dados. É só enviar a mensagem para concluir o agendamento.',
      });
      this.form.reset();
      this.submitted.set(false);
    } else if (result.status === 'sent') {
      popup?.close();
      this.status.set({ type: 'success', text: 'Recebemos seu pedido! Em breve entraremos em contato pelo telefone informado.' });
      this.form.reset();
      this.submitted.set(false);
    } else {
      popup?.close();
      this.status.set({ type: 'error', text: result.message });
    }
  }
}
