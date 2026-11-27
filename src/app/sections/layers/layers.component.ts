import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayerRevealDirective } from '../../core/animations/layer-reveal.directive';
import { RevealDirective } from '../../core/animations/reveal.directive';
import { SplitTextDirective } from '../../core/animations/split-text.directive';

interface Stratum {
  d: string;
  color: string;
}

const crescent = (x0: number, x1: number, y: number, outer: number, inner: number): string => {
  const w = x1 - x0;
  const c1 = x0 + w * 0.2;
  const c2 = x1 - w * 0.2;
  return `M${x0} ${y}C${c1} ${y + outer} ${c2} ${y + outer} ${x1} ${y}C${c2} ${y + inner} ${c1} ${y + inner} ${x0} ${y}Z`;
};

/**
 * Seção-assinatura "Camada por camada".
 * Desktop: a seção fica fixa (pin) e o scroll assenta as camadas da "lente" (mesmo desenho da
 * logo, em 4 estratos) com um rótulo por camada. Celular: mesma ideia em sequência, sem pin.
 * Inspirado no pin com máscara do clone (arch-scroll-area), sem a forma do original.
 */
@Component({
  selector: 'app-layers',
  imports: [LayerRevealDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './layers.component.html',
  styleUrl: './layers.component.scss',
})
export class LayersComponent {
  /** Da base (primeira a se assentar) ao brilho (última). */
  protected readonly strata: Stratum[] = [
    { d: crescent(84, 316, 236, 136, 44), color: 'var(--c-nude)' },
    { d: crescent(64, 336, 184, 130, 64), color: 'var(--c-rose-claro)' },
    { d: crescent(44, 356, 132, 124, 80), color: 'var(--c-ouro-claro)' },
    { d: crescent(24, 376, 80, 116, 92), color: 'var(--c-perola)' },
  ];

  /** TODO: termos para aprovação da Drª. (AGENTS §4 — rótulos só com termos aprovados). */
  protected readonly steps = [
    { title: 'Forma', text: 'A primeira camada define o contorno e a proporção de cada dente.' },
    { title: 'Cor', text: 'Tons diferentes reproduzem a cor natural, que muda da base à ponta do dente.' },
    { title: 'Translucidez', text: 'Nas bordas, uma resina mais translúcida imita a luz do esmalte.' },
    { title: 'Textura e brilho', text: 'O acabamento e o polimento devolvem a textura e o brilho naturais.' },
  ];
}
