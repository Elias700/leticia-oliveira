import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { onPageReady } from '../../core/dom/on-page-ready';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { NAV_LINKS, SITE } from '../../core/data/site-content';
import { WhatsappIconComponent } from '../icons/icons';
import { LogoComponent } from '../logo/logo.component';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-header',
  imports: [LogoComponent, WhatsappButtonComponent, WhatsappIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly router = inject(Router);
  private readonly whatsapp = inject(WhatsappService);
  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');
  private readonly menu = viewChild.required<ElementRef<HTMLElement>>('menu');

  protected readonly links = NAV_LINKS;
  protected readonly locations = this.whatsapp.locations;
  protected readonly cro = SITE.professional.cro;
  protected readonly whatsappHref = this.whatsapp.link();
  protected readonly locationHref = (id: (typeof this.locations)[number]['id']) => this.whatsapp.link({ locationId: id });

  protected readonly menuOpen = signal(false);
  protected readonly hidden = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly dark = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const stop = this.watchScroll();
      destroyRef.onDestroy(stop);
    });
    // As seções escuras pertencem à rota: reobserva a cada navegação (inclusive a primeira).
    onPageReady(() => this.watchTheme());
  }

  /** Âncoras: rola compensando o header fixo e leva o foco para a seção. */
  protected go(event: MouseEvent, id: string): void {
    const target = document.getElementById(id);
    if (!target) {
      // Fora da home (ex.: política de privacidade): navega para a home com a âncora.
      event.preventDefault();
      this.closeMenu(false);
      this.router.navigateByUrl(`/#${id}`);
      return;
    }
    event.preventDefault();
    this.closeMenu(false);
    this.anim.scrollToSection(target);
    history.replaceState(null, '', `#${id}`);
  }

  protected toTop(event: MouseEvent): void {
    const hero = document.getElementById('inicio');
    if (!hero) return;
    event.preventDefault();
    this.closeMenu(false);
    this.anim.scrollToSection(hero);
    history.replaceState(null, '', location.pathname);
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) this.closeMenu(true);
    else this.openMenu();
  }

  private openMenu(): void {
    this.menuOpen.set(true);
    this.hidden.set(false);
    this.anim.lockScroll(true);
    setTimeout(() => this.menu().nativeElement.querySelector<HTMLElement>('a, button')?.focus(), 60);
  }

  protected closeMenu(returnFocus: boolean): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.anim.lockScroll(false);
    if (returnFocus) this.burger().nativeElement.focus();
  }

  /** Trap de foco no menu mobile + Esc fecha. */
  protected onMenuKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeMenu(true);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>('.header__burger, .menu a[href], .menu button'),
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** Esconde ao descer e mostra ao subir (fora da zona do Angular; só muda o signal quando necessário). */
  private watchScroll(): () => void {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const focusInside = this.host.nativeElement.contains(document.activeElement);
      this.scrolled.set(y > 8);
      if (!this.menuOpen() && !focusInside && Math.abs(y - lastY) > 4) {
        this.hidden.set(y > lastY && y > window.innerHeight * 0.5);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    this.zone.runOutsideAngular(() => window.addEventListener('scroll', onScroll, { passive: true }));
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }

  /** Tema escuro do header sobre seções [data-header-theme="dark"] (clone: initThemeChange). */
  private watchTheme(): () => void {
    const sections = Array.from(document.querySelectorAll('[data-header-theme="dark"]'));
    this.dark.set(false);
    if (!sections.length) return () => undefined;
    const headerMid = Math.round(this.host.nativeElement.querySelector('.header')!.getBoundingClientRect().height / 2);
    const active = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? active.add(e.target) : active.delete(e.target)));
        this.dark.set(active.size > 0);
      },
      { rootMargin: `-${headerMid}px 0px -${Math.max(window.innerHeight - headerMid - 1, 0)}px 0px` },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }
}
