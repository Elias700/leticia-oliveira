import { DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { AnimKit, ScrollAnimationService } from './scroll-animation.service';

export type AnimSetup = (kit: AnimKit, el: HTMLElement, ctx: gsap.Context) => void | (() => void);

// ---------- fila de inicialização ----------
// Cada diretiva configura sua animação numa tarefa curta (≤ ~12ms por fatia), cedendo a
// thread principal entre elas: nada de tarefas longas (TBT/INP) no carregamento.
const queue: Array<() => void> = [];
let flushing = false;
let refreshKit: AnimKit | undefined;

function enqueue(kit: AnimKit, task: () => void): void {
  refreshKit = kit;
  queue.push(task);
  if (!flushing) {
    flushing = true;
    setTimeout(flush, 0);
  }
}

function flush(): void {
  const start = performance.now();
  while (queue.length && performance.now() - start < 12) queue.shift()!();
  if (queue.length) {
    setTimeout(flush, 0);
    return;
  }
  flushing = false;
  // Uma única atualização de posições no fim (pins mudam o que vem depois deles).
  refreshKit?.ScrollTrigger.refresh();
}

/**
 * Padrão comum das diretivas de animação (chamar no constructor):
 * - roda só no navegador, depois do primeiro render (afterNextRender);
 * - tudo dentro de gsap.context() → ctx.revert() no DestroyRef (sem vazamentos);
 *   animações criadas depois de um await devem usar ctx.add(() => ...);
 * - com prefers-reduced-motion não anima nada (o conteúdo já está visível, ver index.html).
 */
export function useAnimation(setup: AnimSetup): void {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const anim = inject(ScrollAnimationService);
  const destroyRef = inject(DestroyRef);

  let destroyed = false;
  let revert: (() => void) | undefined;

  destroyRef.onDestroy(() => {
    destroyed = true;
    revert?.();
  });

  afterNextRender(() => {
    if (anim.reducedMotion) return;
    anim.ready().then((kit) =>
      enqueue(kit, () => {
        if (destroyed) return;
        let cleanup: void | (() => void);
        const ctx = kit.gsap.context(() => undefined, el);
        ctx.add(() => {
          cleanup = setup(kit, el, ctx);
        });
        revert = () => {
          if (typeof cleanup === 'function') cleanup();
          ctx.revert();
        };
      }),
    );
  });
}
