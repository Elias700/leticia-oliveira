import { Injectable, inject } from '@angular/core';
import { WhatsappService } from './whatsapp.service';
import { LocationId } from '../data/locations';

export interface ContactRequest {
  name: string;
  phone: string;
  locationId: LocationId | '';
  treatment: string;
  period: string;
  consent: boolean;
}

export type ContactResult =
  | { status: 'sent' }
  | { status: 'whatsapp'; url: string }
  | { status: 'error'; message: string };

/**
 * Envio do formulário de contato, desacoplado da UI.
 * Sem dados clínicos e sem fotos (LGPD).
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  /** TODO: endpoint de envio (ex.: função serverless, Formspree, CRM). Vazio = conclui pelo WhatsApp. */
  private readonly endpoint = '';

  private readonly whatsapp = inject(WhatsappService);

  async send(request: ContactRequest): Promise<ContactResult> {
    if (!request.consent) {
      return { status: 'error', message: 'Para continuar, é preciso autorizar o uso dos seus dados para o contato.' };
    }

    if (!this.endpoint) {
      return { status: 'whatsapp', url: this.whatsappFallback(request) };
    }

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      if (!response.ok) throw new Error(String(response.status));
      return { status: 'sent' };
    } catch {
      return {
        status: 'error',
        message: 'Não foi possível enviar agora. Tente de novo em instantes ou fale direto pelo WhatsApp.',
      };
    }
  }

  private whatsappFallback(r: ContactRequest): string {
    const location = r.locationId ? this.whatsapp.location(r.locationId) : undefined;
    const lines = [
      'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma avaliação.',
      `Nome: ${r.name}`,
      `Telefone: ${r.phone}`,
      location ? `Unidade: ${location.name}` : '',
      r.treatment ? `Interesse: ${r.treatment}` : '',
      r.period ? `Melhor período: ${r.period}` : '',
    ].filter(Boolean);
    return this.whatsapp.link({ locationId: r.locationId || undefined, text: lines.join('\n') });
  }
}
