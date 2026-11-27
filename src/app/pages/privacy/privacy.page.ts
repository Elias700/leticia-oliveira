import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/data/site-content';
import { SeoService } from '../../core/seo/seo.service';

/**
 * Política de privacidade — TEXTO-BASE.
 * TODO: revisão jurídica; preencher controlador (pessoa física ou jurídica), e-mail de contato
 * do encarregado e ferramentas usadas (analytics, formulário, hospedagem) antes do lançamento.
 */
@Component({
  selector: 'app-privacy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="privacy section">
      <div class="container container--narrow prose">
        <p class="eyebrow">LGPD</p>
        <h1 class="h2">Política de privacidade</h1>
        <p class="lead">
          Esta política explica como tratamos os dados pessoais de quem visita este site e entra em contato com a
          {{ p.name }} ({{ p.title }}, {{ p.cro }}), conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).
        </p>

        <h2 class="h3">Quais dados coletamos</h2>
        <p>
          Apenas os dados que você nos envia ao pedir contato: nome, telefone, unidade, tratamento de interesse e melhor
          período. Ao clicar em um botão de WhatsApp, a conversa acontece diretamente no aplicativo WhatsApp, sujeita à
          política de privacidade dele.
        </p>
        <p>
          Este site não pede fotos, exames nem informações de saúde. Por favor, não envie esse tipo de informação pelo
          formulário. Dados de saúde só são tratados no atendimento clínico, com o sigilo exigido pelo Código de Ética
          Odontológica.
        </p>

        <h2 class="h3">Para que usamos</h2>
        <p>
          Exclusivamente para retornar o seu contato e agendar a avaliação. Não vendemos nem compartilhamos seus dados
          para fins de publicidade.
        </p>

        <h2 class="h3">Imagens de pacientes</h2>
        <p>
          As imagens de antes e depois publicadas neste site são de pacientes da própria {{ p.name }}, usadas somente com
          autorização por escrito de cada paciente, que pode ser revogada a qualquer momento.
        </p>

        <h2 class="h3">Por quanto tempo guardamos</h2>
        <p>
          Pelo tempo necessário para responder ao seu contato. Se você se tornar paciente, os dados passam a seguir as
          regras de guarda do prontuário odontológico.
        </p>

        <h2 class="h3">Seus direitos</h2>
        <p>
          Você pode pedir a qualquer momento a confirmação, o acesso, a correção ou a exclusão dos seus dados, além de
          revogar o consentimento.
          @if (email) {
            Para isso, escreva para <a [href]="'mailto:' + email">{{ email }}</a>.
          } @else {
            Para isso, fale conosco pelo WhatsApp.
          }
        </p>

        <h2 class="h3">Cookies</h2>
        <p>
          Este site não usa cookies de publicidade. Se ferramentas de medição de audiência forem adicionadas, esta
          política será atualizada e, quando necessário, seu consentimento será solicitado.
        </p>

        <p class="small">Última atualização: {{ updated }}.</p>
      </div>
    </article>
  `,
  styles: `
    .privacy {
      padding-top: calc(var(--header-h) + var(--section-y) / 2);
    }
    .container {
      display: grid;
      gap: 16px;
    }
    h2 {
      margin-top: 24px;
    }
    p {
      color: var(--text-soft);
    }
    a {
      color: var(--c-vinho);
    }
  `,
})
export class PrivacyPage {
  protected readonly p = SITE.professional;
  protected readonly email = SITE.privacyEmail;
  /** TODO: atualizar a data a cada revisão da política. */
  protected readonly updated = 'novembro de 2026';

  constructor() {
    inject(SeoService).setPage({
      title: 'Política de privacidade | Drª. Letícia Oliveira',
      description:
        'Como a Drª. Letícia Oliveira (CRO-RJ 48900) trata os dados pessoais de quem entra em contato pelo site, conforme a LGPD.',
      path: '/politica-de-privacidade',
      noindex: true,
    });
    inject(SeoService).setJsonLd('home', null);
  }
}
