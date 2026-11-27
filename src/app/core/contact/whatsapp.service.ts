import { Injectable, isDevMode } from '@angular/core';
import { LOCATIONS, Location, LocationId, WHATSAPP, WhatsappMessageKey } from '../data/locations';

export interface WhatsappLinkOptions {
  /** Mensagem pré-preenchida (padrão: 'default', ou 'location' quando há unidade). */
  message?: WhatsappMessageKey;
  /** Unidade: usa o número dela, se existir, e preenche {unidade} na mensagem. */
  locationId?: LocationId;
  /** Texto livre (ex.: formulário). Substitui a mensagem padrão. */
  text?: string;
}

/**
 * Único lugar que monta links de WhatsApp.
 * Com número: https://wa.me/<número>?text=<mensagem>
 * Sem número: https://wa.me/?text=<mensagem> (o WhatsApp pede o contato) + aviso em dev.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private warned = false;

  readonly locations = LOCATIONS;

  link(options: WhatsappLinkOptions = {}): string {
    const location = options.locationId ? this.location(options.locationId) : undefined;
    const number = this.numberFor(location);
    const key: WhatsappMessageKey = options.message ?? (location ? 'location' : 'default');
    const text = options.text ?? WHATSAPP.messages[key].replace('{unidade}', location?.name ?? '').trim();
    const query = `?text=${encodeURIComponent(text)}`;

    if (!number) {
      this.warnMissing();
      return `https://wa.me/${query}`;
    }
    return `https://wa.me/${number}${query}`;
  }

  /** true quando as unidades têm números próprios e diferentes → mostrar o seletor. */
  needsLocationChoice(): boolean {
    const numbers = new Set(LOCATIONS.map((l) => this.clean(l.whatsapp)).filter(Boolean));
    return numbers.size > 1;
  }

  location(id: LocationId): Location | undefined {
    return LOCATIONS.find((l) => l.id === id);
  }

  private numberFor(location?: Location): string {
    return this.clean(location?.whatsapp ?? '') || this.clean(WHATSAPP.defaultNumber);
  }

  private clean(value: string): string {
    return value.replace(/\D/g, '');
  }

  private warnMissing(): void {
    if (this.warned || !isDevMode()) return;
    this.warned = true;
    console.warn(
      '[WhatsappService] Nenhum número de WhatsApp configurado (src/app/core/data/locations.ts). ' +
        'Os botões abrem https://wa.me/?text=... e a pessoa escolhe o contato.',
    );
  }
}
