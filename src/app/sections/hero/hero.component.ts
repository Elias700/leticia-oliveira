import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ImageZoomDirective } from '../../core/animations/image-zoom.directive';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { SITE } from '../../core/data/site-content';
import { ArrowIconComponent } from '../../shared/icons/icons';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Hero. A entrada é 100% CSS (sem esperar o JS): a foto se forma em camadas translúcidas
 * (versão CSS do appLayerReveal, ≤ 0.7s) e o slogan entra palavra a palavra, com
 * "naturalidade" por último. Assim o LCP não depende do carregamento do GSAP.
 * No celular, tudo cabe em 100svh (foto atrás do texto, com overlay).
 */
@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, WhatsappButtonComponent, ImageZoomDirective, MagneticDirective, ArrowIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly cro = SITE.professional.cro;

  /** Slogan em palavras; `last` entra por último (itálico). */
  protected readonly words = [
    { text: 'Excelência', order: 0 },
    { text: 'e', order: 1 },
    { text: 'naturalidade', order: 6, em: true },
    { text: 'em', order: 2 },
    { text: 'lentes', order: 3 },
    { text: 'de', order: 4 },
    { text: 'resina.', order: 5 },
  ];

  protected goTo(event: MouseEvent, id: string): void {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    this.anim.scrollToSection(target);
  }
}
