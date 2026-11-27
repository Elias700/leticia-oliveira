import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import type Lenis from 'lenis';

export interface AnimKit {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
}

/** Breakpoint dos pins longos e do scroll horizontal (clone: 992px). */
export const DESKTOP_QUERY = '(min-width: 992px)';
export const MOBILE_QUERY = '(max-width: 767.98px)';

/**
 * Inicializa GSAP + ScrollTrigger + SplitText + CustomEase e o Lenis (smooth scroll).
 * - Só roda no navegador (no servidor, `ready()` nunca resolve).
 * - GSAP é carregado sob demanda (chunk separado) para não pesar no carregamento inicial.
 * - Lenis só no desktop com mouse e sem prefers-reduced-motion (no celular: rolagem nativa).
 * Eases e tempos portados do clone (docs/clone-analysis.md §2), ajustados ao AGENTS §4.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly doc = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private kit?: Promise<AnimKit>;
  private lenis?: Lenis;

  get reducedMotion(): boolean {
    return this.isBrowser && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  get finePointer(): boolean {
    return this.isBrowser && matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  matches(query: string): boolean {
    return this.isBrowser && matchMedia(query).matches;
  }

  ready(): Promise<AnimKit> {
    if (!this.isBrowser) return new Promise<AnimKit>(() => undefined);
    this.kit ??= this.zone.runOutsideAngular(() => this.load());
    return this.kit;
  }

  /** Rola até a seção compensando o header fixo e move o foco para ela. */
  scrollToSection(target: HTMLElement): void {
    const offset = -this.headerHeight();
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset, duration: 1.1 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: this.reducedMotion ? 'auto' : 'smooth' });
    }
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  lockScroll(locked: boolean): void {
    if (!this.isBrowser) return;
    if (locked) this.lenis?.stop();
    else this.lenis?.start();
    this.doc.documentElement.style.overflow = locked ? 'hidden' : '';
  }

  private headerHeight(): number {
    const value = getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h');
    return parseFloat(value) || 64;
  }

  private async load(): Promise<AnimKit> {
    const [{ gsap }, { ScrollTrigger }, { SplitText }, { CustomEase }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('gsap/CustomEase'),
    ]);
    gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

    // Curvas do clone
    CustomEase.create('out', '0.25,1,0.5,1');
    CustomEase.create('inOut', '0.75,0,0.25,1');
    CustomEase.create('in', '0.5,0,0.75,0');
    CustomEase.create('dive', '0.6,0,0,1');
    gsap.defaults({ ease: 'out', duration: 0.65 });
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (!this.reducedMotion && this.finePointer && window.innerWidth >= 1024) {
      await this.initLenis(gsap, ScrollTrigger);
    }

    const refresh = () => ScrollTrigger.refresh();
    this.doc.fonts?.ready.then(refresh);
    if (this.doc.readyState !== 'complete') window.addEventListener('load', refresh, { once: true });

    this.doc.documentElement.classList.add('anim-ready');
    return { gsap, ScrollTrigger, SplitText };
  }

  private async initLenis(gsap: AnimKit['gsap'], ScrollTrigger: AnimKit['ScrollTrigger']): Promise<void> {
    const { default: LenisCtor } = await import('lenis');
    const lenis = new LenisCtor({ lerp: 0.1, smoothWheel: true, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    this.lenis = lenis;
  }
}
