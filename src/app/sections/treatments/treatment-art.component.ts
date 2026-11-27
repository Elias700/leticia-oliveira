import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TreatmentId } from '../../core/data/site-content';

/**
 * Arte abstrata de cada tratamento (SVG inline, na paleta, com luz e grão).
 * Provisória até chegarem fotos reais (detalhes de textura / casos autorizados).
 */
@Component({
  selector: 'app-treatment-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <radialGradient [attr.id]="'g-' + uid" cx="62%" cy="34%" r="70%">
          <stop offset="0" stop-color="#D9577E" stop-opacity=".55" />
          <stop offset=".55" stop-color="#D9577E" stop-opacity=".08" />
          <stop offset="1" stop-color="#D9577E" stop-opacity="0" />
        </radialGradient>
        <linearGradient [attr.id]="'l-' + uid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F5D9DF" />
          <stop offset="1" stop-color="#D9577E" />
        </linearGradient>
      </defs>

      @switch (kind()) {
        @case ('lentes-resina') {
          <rect width="400" height="500" fill="#3E0B26" />
          <rect width="400" height="500" [attr.fill]="'url(#g-' + uid + ')'" />
          <circle cx="200" cy="250" r="150" fill="none" stroke="#FBF8F6" stroke-opacity=".18" />
          <path d="M60 170C108 254 292 254 340 170C292 232 108 232 60 170Z" fill="#D9577E" />
          <path d="M76 214C120 304 280 304 324 214C280 268 120 268 76 214Z" fill="#F5D9DF" />
          <path d="M92 258C132 350 268 350 308 258C268 300 132 300 92 258Z" fill="#FBF8F6" />
        }
        @case ('restauracao-estetica') {
          <rect width="400" height="500" fill="#F5D9DF" />
          <rect width="400" height="500" [attr.fill]="'url(#g-' + uid + ')'" opacity=".6" />
          <path d="M70 200C112 300 190 316 196 316L196 256C150 256 104 236 70 200Z" fill="#3E0B26" />
          <path d="M204 316C210 316 288 300 330 200C296 236 250 256 204 256Z" fill="#3E0B26" />
          <path d="M196 256L204 256L204 316L196 316Z" fill="#D9577E" />
          <path d="M110 150C150 200 250 200 290 150" fill="none" stroke="#3E0B26" stroke-width="1" stroke-dasharray="3 7" />
          <path d="M120 360C160 392 240 392 280 360" fill="none" stroke="#3E0B26" stroke-width="1" />
          <circle cx="200" cy="286" r="5" fill="#FBF8F6" />
        }
        @case ('preenchimento-labial') {
          <rect width="400" height="500" fill="#2A0719" />
          <rect width="400" height="500" [attr.fill]="'url(#g-' + uid + ')'" />
          <path
            d="M70 240C110 200 160 190 184 214C192 222 208 222 216 214C240 190 290 200 330 240C290 250 250 262 200 262C150 262 110 250 70 240Z"
            [attr.fill]="'url(#l-' + uid + ')'"
          />
          <path d="M70 244C120 262 160 270 200 270C240 270 280 262 330 244C300 316 250 340 200 340C150 340 100 316 70 244Z" fill="#D9577E" opacity=".85" />
          <path d="M120 300C160 316 240 316 280 300" fill="none" stroke="#FBF8F6" stroke-opacity=".5" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class TreatmentArtComponent {
  private static seq = 0;
  readonly kind = input.required<TreatmentId>();
  /** id único por instância (a mesma arte aparece no celular e no palco do desktop) */
  protected readonly uid = `ta${TreatmentArtComponent.seq++}`;
}
