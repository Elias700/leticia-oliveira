import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/data/site-content';
import { SeoService } from '../../core/seo/seo.service';
import { buildHomeStructuredData } from '../../core/seo/structured-data';
import { ContactComponent } from '../../sections/contact/contact.component';
import { DoctorComponent } from '../../sections/doctor/doctor.component';
import { FaqComponent } from '../../sections/faq/faq.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { JourneyComponent } from '../../sections/journey/journey.component';
import { LayersComponent } from '../../sections/layers/layers.component';
import { LocationsComponent } from '../../sections/locations/locations.component';
import { ManifestoComponent } from '../../sections/manifesto/manifesto.component';
import { MarqueeComponent } from '../../sections/marquee/marquee.component';
import { ResinVeneersComponent } from '../../sections/resin-veneers/resin-veneers.component';
import { ResultsComponent } from '../../sections/results/results.component';
import { TestimonialsComponent } from '../../sections/testimonials/testimonials.component';
import { TreatmentsComponent } from '../../sections/treatments/treatments.component';

/**
 * Ordem das seções (Fase 2). Ajuste em relação ao roteiro: "Camada por camada" vem logo depois
 * de "Lentes em resina" e antes de "Resultados" — explica a técnica e prepara o portfólio,
 * como a sequência pin → horizontal do clone.
 */
@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    ManifestoComponent,
    ResinVeneersComponent,
    LayersComponent,
    ResultsComponent,
    MarqueeComponent,
    TreatmentsComponent,
    DoctorComponent,
    JourneyComponent,
    LocationsComponent,
    TestimonialsComponent,
    FaqComponent,
    ContactComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Hero hidratado na hora; o resto vem no HTML pré-renderizado e é hidratado no tempo ocioso
  // (menos JS na largada → melhor TBT/INP). Interações feitas antes disso são reproduzidas
  // pelo event replay.
  template: `
    <app-hero />
    @defer (hydrate on idle) {
      <app-manifesto />
      <app-resin-veneers />
      <app-layers />
    }
    @defer (hydrate on idle) {
      <app-results />
      <app-marquee />
      <app-treatments />
      <app-doctor />
      <app-journey />
    }
    @defer (hydrate on idle) {
      <app-locations />
      <app-testimonials />
      <app-faq />
      <app-contact />
    }
  `,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    seo.setPage({ title: SITE.seo.title, description: SITE.seo.description, path: '/' });
    seo.setJsonLd('home', buildHomeStructuredData());
  }
}
