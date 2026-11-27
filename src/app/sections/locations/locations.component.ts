import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChildren } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { Location, LocationId } from '../../core/data/locations';
import { SITE } from '../../core/data/site-content';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Unidades em abas acessíveis (WAI-ARIA Tabs: setas, Home/End, aria-selected) com crossfade
 * (clone: initTabs). Dados ausentes ficam ocultos ou como "em breve" — nunca "TODO".
 * Mapa só com endereço real, carregado com @defer (on viewport) + loading="lazy".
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
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected readonly locations = this.whatsapp.locations;
  protected readonly cro = SITE.professional.cro;
  protected readonly active = signal<LocationId>(this.locations[0].id);

  protected select(id: LocationId): void {
    this.active.set(id);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const last = this.locations.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    const next = map[event.key];
    this.active.set(this.locations[next].id);
    this.tabs()[next]?.nativeElement.focus();
  }

  protected directions(loc: Location): string {
    if (loc.mapsUrl) return loc.mapsUrl;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`;
  }

  protected mapEmbed(loc: Location): SafeResourceUrl {
    const url = `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
