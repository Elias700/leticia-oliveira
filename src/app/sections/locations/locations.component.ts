import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { Location } from '../../core/data/locations';
import { SITE } from '../../core/data/site-content';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Unidades: dois painéis lado a lado, com o nome do bairro em tipografia gigante, mapa estilizado
 * em linhas finas (decorativo), dados reais ou "em breve" e o WhatsApp da unidade.
 * Nada de bloco cinza de placeholder. Mapa real só com endereço (carregado com @defer).
 */
@Component({
  selector: 'app-locations',
  imports: [RevealDirective, SplitTextDirective, WhatsappButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss',
})
export class LocationsComponent {
  private readonly whatsapp = inject(WhatsappService);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly locations = this.whatsapp.locations;
  protected readonly cro = SITE.professional.cro;

  protected directions(loc: Location): string {
    if (loc.mapsUrl) return loc.mapsUrl;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`;
  }

  protected mapEmbed(loc: Location): SafeResourceUrl {
    const url = `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
