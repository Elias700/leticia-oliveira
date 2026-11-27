import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';

/**
 * Cursor personalizado (só desktop com mouse, sem prefers-reduced-motion).
 * Um anel fino na cor de destaque segue o ponteiro com atraso suave (gsap.quickTo);
 * sobre elementos com [data-cursor="Texto"] ele cresce e mostra o rótulo ("Veja", "Arraste").
 * Sobre links e botões fica menor. O cursor nativo continua visível (acessibilidade).
 */
@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<span class="cursor"><span class="cursor__label"></span></span>`,
  styles: `
    :host {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 120;
      pointer-events: none;
    }
    .cursor {
      position: absolute;
      top: -18px;
      left: -18px;
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border: 1.5px solid var(--c-rosa);
      border-radius: 50%;
      opacity: 0;
      transition:
        width 0.45s var(--ease-out),
        height 0.45s var(--ease-out),
        top 0.45s var(--ease-out),
        left 0.45s var(--ease-out),
        background-color 0.45s var(--ease-out),
        opacity 0.3s ease;
    }
    .cursor.is-on {
      opacity: 1;
    }
    .cursor.is-link {
      top: -10px;
      left: -10px;
      width: 20px;
      height: 20px;
      background: rgb(217 87 126 / 25%);
    }
    .cursor.is-label {
      top: -46px;
      left: -46px;
      width: 92px;
      height: 92px;
      background: var(--c-rosa);
    }
    .cursor__label {
      font: 500 0.8125rem/1 var(--font-sans);
      letter-spacing: 0.04em;
      color: var(--c-ink);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .is-label .cursor__label {
      opacity: 1;
    }
  `,
})
export class CursorComponent {
  constructor() {
    const anim = inject(ScrollAnimationService);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (anim.reducedMotion || !anim.finePointer || !anim.matches('(min-width: 992px)')) return;
      anim.ready().then(({ gsap }) => {
        const ring = host.querySelector<HTMLElement>('.cursor')!;
        const label = host.querySelector<HTMLElement>('.cursor__label')!;
        const xTo = gsap.quickTo(host, 'x', { duration: 0.35, ease: 'power3.out' });
        const yTo = gsap.quickTo(host, 'y', { duration: 0.35, ease: 'power3.out' });

        const move = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          ring.classList.add('is-on');
          xTo(e.clientX);
          yTo(e.clientY);
        };
        const over = (e: Event) => {
          const t = e.target as Element;
          const labelled = t.closest<HTMLElement>('[data-cursor]');
          const link = t.closest('a, button, [role="button"], [role="slider"], summary, label');
          ring.classList.toggle('is-label', !!labelled);
          ring.classList.toggle('is-link', !labelled && !!link);
          label.textContent = labelled?.dataset['cursor'] ?? '';
        };
        const leave = () => ring.classList.remove('is-on');

        window.addEventListener('pointermove', move, { passive: true });
        document.addEventListener('pointerover', over, { passive: true });
        document.documentElement.addEventListener('pointerleave', leave);
        destroyRef.onDestroy(() => {
          window.removeEventListener('pointermove', move);
          document.removeEventListener('pointerover', over);
          document.documentElement.removeEventListener('pointerleave', leave);
        });
      });
    });
  }
}
