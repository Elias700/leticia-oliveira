import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { NAV_LINKS, SITE } from '../../core/data/site-content';
import { InstagramIconComponent } from '../icons/icons';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-footer',
  imports: [WhatsappButtonComponent, InstagramIconComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'theme-dark', 'data-header-theme': 'dark', 'data-hide-fab': '' },
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer__top">
          <div class="footer__brand">
            <a href="/" class="footer__logo" aria-label="Drª. Letícia Oliveira, início">
              <!-- arquivo em cache (o header já usa a versão inline): HTML inicial menor -->
              <img src="/logo/logo-horizontal-clara.svg" alt="" width="242" height="48" loading="lazy" decoding="async" />
            </a>
            <p class="footer__slogan">Excelência e <em>naturalidade</em> em lentes de resina.</p>
            <app-whatsapp-button label="Agendar avaliação" cta="rodape" variant="light" />
          </div>

          <nav class="footer__col" aria-label="Links rápidos">
            <h2 class="footer__heading">Navegue</h2>
            <ul role="list">
              @for (link of links; track link.id) {
                <li><a class="link-underline" [href]="'/#' + link.id">{{ link.label }}</a></li>
              }
            </ul>
          </nav>

          <div class="footer__col">
            <h2 class="footer__heading">Unidades</h2>
            <ul role="list" class="footer__units">
              @for (loc of locations; track loc.id) {
                <li>
                  <p class="footer__unit-name">{{ loc.name }}</p>
                  @if (loc.address) {
                    <p>{{ loc.address }}</p>
                  }
                  @if (loc.hours) {
                    <p>{{ loc.hours }}</p>
                  }
                  <a
                    class="link-underline"
                    [href]="locationHref(loc.id)"
                    target="_blank"
                    rel="noopener"
                    [attr.data-cta]="'whatsapp-' + loc.id"
                    [attr.aria-label]="'Agendar nesta unidade: ' + loc.name + ', pelo WhatsApp (abre em nova aba)'"
                    >Agendar nesta unidade</a
                  >
                </li>
              }
            </ul>
          </div>

          <div class="footer__col">
            <h2 class="footer__heading">Contato</h2>
            <ul role="list">
              <li>
                <a
                  class="link-underline"
                  [href]="whatsappHref"
                  target="_blank"
                  rel="noopener"
                  data-cta="whatsapp-rodape-link"
                  aria-label="WhatsApp (abre em nova aba)"
                  >WhatsApp</a
                >
              </li>
              @if (site.instagram) {
                <li>
                  <a class="footer__social" [href]="site.instagram" target="_blank" rel="noopener" aria-label="Instagram (abre em nova aba)">
                    <app-icon-instagram [size]="20" /> Instagram
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p class="footer__id">
            {{ site.professional.name }} — {{ site.professional.title }} — {{ site.professional.cro }}
            @if (site.professional.specialty; as sp) {
              <br />Especialista em {{ sp.name }} — {{ sp.registration }}
            }
            @if (site.clinic.legalName) {
              <br />{{ site.clinic.legalName }}
              @if (site.clinic.epao) {
                — EPAO {{ site.clinic.epao }}
              }
              @if (site.clinic.technicalLead) {
                — Responsável técnico: {{ site.clinic.technicalLead }}
              }
            }
          </p>
          <p class="footer__legal">
            <a class="link-underline" routerLink="/politica-de-privacidade">Política de privacidade</a>
            <span aria-hidden="true">·</span>
            © {{ year }} Drª. Letícia Oliveira
          </p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: block;
    }
    .footer {
      padding-block: clamp(4rem, 3rem + 4vw, 7rem) calc(2rem + env(safe-area-inset-bottom));
      background: var(--c-cacau-2);
      color: var(--c-perola);
      font-size: 0.9375rem;
    }
    .footer__top {
      display: grid;
      gap: 48px;
      padding-bottom: 48px;
      border-bottom: 1px solid var(--line);
    }
    @media (min-width: 768px) {
      .footer__top {
        grid-template-columns: repeat(3, 1fr);
      }
      .footer__brand {
        grid-column: 1 / -1;
      }
    }
    @media (min-width: 1280px) {
      .footer__top {
        grid-template-columns: 1.6fr 1fr 1.2fr 1fr;
      }
      .footer__brand {
        grid-column: auto;
      }
    }
    .footer__brand {
      display: grid;
      gap: 24px;
      justify-items: start;
      align-content: start;
    }
    .footer__logo {
      display: inline-flex;
      height: 48px;
    }
    .footer__logo img {
      height: 48px;
      width: auto;
    }
    .footer__slogan {
      max-width: 22ch;
      font-family: var(--font-serif);
      font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.1rem);
      line-height: 1.15;
    }
    .footer__slogan em {
      color: var(--c-ouro-claro);
    }
    .footer__heading {
      margin-bottom: 16px;
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--c-ouro-claro);
    }
    .footer__col ul {
      display: grid;
      gap: 10px;
    }
    .footer__col a {
      display: inline-flex;
      align-items: center;
      min-height: 32px;
    }
    .footer__units {
      gap: 20px !important;
    }
    .footer__units p {
      color: var(--text-soft);
    }
    .footer__unit-name {
      font-family: var(--font-serif);
      font-size: 1.375rem;
      color: var(--c-perola) !important;
    }
    .footer__social {
      gap: 8px;
      text-decoration: none;
    }
    .footer__bottom {
      display: grid;
      gap: 16px;
      padding-top: 32px;
      color: var(--text-soft);
      font-size: 0.875rem;
    }
    @media (min-width: 992px) {
      .footer__bottom {
        grid-template-columns: 1fr auto;
        align-items: end;
      }
    }
    .footer__legal {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .footer__legal a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
    }
  `,
})
export class FooterComponent {
  private readonly whatsapp = inject(WhatsappService);
  protected readonly site = SITE;
  protected readonly links = NAV_LINKS;
  protected readonly locations = this.whatsapp.locations;
  protected readonly whatsappHref = this.whatsapp.link();
  protected readonly locationHref = (id: (typeof this.locations)[number]['id']) => this.whatsapp.link({ locationId: id });
  protected readonly year = new Date().getFullYear();
}
