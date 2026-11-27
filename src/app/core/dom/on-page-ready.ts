import { DestroyRef, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Executa `setup` no navegador depois que a página da rota atual está no DOM
 * (inclusive na primeira navegação com hidratação) e de novo a cada navegação.
 * O retorno de `setup` é a limpeza da execução anterior. Chamar no constructor.
 */
export function onPageReady(setup: () => () => void): void {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
  const destroyRef = inject(DestroyRef);
  let cleanup: (() => void) | undefined;
  let frame = 0;

  const run = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      cleanup?.();
      cleanup = setup();
    });
  };

  inject(Router)
    .events.pipe(
      filter((e) => e instanceof NavigationEnd),
      takeUntilDestroyed(destroyRef),
    )
    .subscribe(run);

  destroyRef.onDestroy(() => {
    cancelAnimationFrame(frame);
    cleanup?.();
  });
}
