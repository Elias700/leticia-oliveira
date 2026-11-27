import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MagneticDirective } from '../../core/animations/magnetic.directive';
import { ParallaxDirective } from '../../core/animations/parallax.directive';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { SITE } from '../../core/data/site-content';
import { ArrowIconComponent } from '../../shared/icons/icons';
import { WhatsappButtonComponent } from '../../shared/whatsapp-button/whatsapp-button.component';

/**
 * Hero cinematográfico.
 * - Entrada 100% CSS (não espera o JS): foto com máscara que se expande + zoom-out; título revelado
 *   linha a linha com máscara de baixo para cima (stagger curto). Com a intro da logo (1ª visita da
 *   sessão), tudo começa quando a cortina abre.
 * - Ao rolar (JS): a foto ganha parallax e as linhas do título se separam em velocidades diferentes.
 * - Celular: tudo cabe em 100svh (foto no topo, texto embaixo, nada atrás da barra do navegador).
 */
@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, WhatsappButtonComponent, MagneticDirective, ParallaxDirective, ArrowIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly p = SITE.professional;

  protected goTo(event: MouseEvent, id: string): void {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    this.anim.scrollToSection(target);
  }
}
