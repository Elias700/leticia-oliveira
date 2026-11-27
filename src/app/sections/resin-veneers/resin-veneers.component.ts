import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageMaskDirective } from '../../core/animations/image-mask.directive';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/** Seção principal: lentes em resina estratificada (tom informativo, sem promessas). */
@Component({
  selector: 'app-resin-veneers',
  imports: [
    NgOptimizedImage,
    ParallaxDirective,
    ImageMaskDirective,
    MagneticDirective,
    RevealDirective,
    SplitTextDirective,
    WhatsappButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resin-veneers.component.html',
  styleUrl: './resin-veneers.component.scss',
})
export class ResinVeneersComponent {
  protected readonly indications = [
    'Dentes com formato, tamanho ou proporção que incomodam',
    'Diferenças de cor e manchas que não melhoram com clareamento',
    'Pequenos espaços entre os dentes',
    'Desgastes e pequenas fraturas nas bordas',
  ];

  protected readonly differentials = [
    {
      title: 'Técnica artesanal',
      text: 'Cada lente é esculpida à mão, diretamente nos dentes, camada por camada.',
    },
    {
      title: 'Naturalidade',
      text: 'Cor, translucidez e textura são pensadas para combinar com o seu rosto e o seu sorriso.',
    },
    {
      title: 'Possibilidade de ajustes',
      text: 'A resina permite ajustes e reparos no próprio consultório, quando necessário.',
    },
  ];
}
