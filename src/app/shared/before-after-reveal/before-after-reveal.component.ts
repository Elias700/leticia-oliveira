import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ScrollAnimationService } from '../../core/animations/scroll-animation.service';
import { TreatmentCase } from '../../core/data/cases';
import { SITE } from '../../core/data/site-content';

/**
 * Antes e depois "camada por camada".
 * - Padrão: mostra o ANTES.
 * - Desktop (hover + mouse): ao passar o mouse, 3 faixas translúcidas varrem a imagem e o DEPOIS
 *   se revela (~0.6s); ao sair volta ao ANTES (~0.4s). Modo "Comparar": a posição do cursor
 *   controla a cortina (gsap.quickTo) e as setas do teclado também (role="slider").
 * - Toque: tocar alterna; botão visível "Ver depois"/"Ver antes". Nunca alterna sozinho.
 * - Teclado: foco revela o DEPOIS; Enter/Espaço alternam. aria-live anuncia a troca.
 * - prefers-reduced-motion: troca instantânea.
 * - ANTES e DEPOIS com lazy load conjunto (mesmo contêiner) e aspect-ratio fixo (sem CLS).
 * Identificação (nome + CRO) em HTML sobre a imagem, sem alterar o arquivo.
 */
@Component({
  selector: 'app-before-after-reveal',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './before-after-reveal.component.html',
  styleUrl: './before-after-reveal.component.scss',
})
export class BeforeAfterRevealComponent {
  private readonly anim = inject(ScrollAnimationService);
  private readonly media = viewChild.required<ElementRef<HTMLElement>>('media');

  readonly item = input.required<TreatmentCase>();
  readonly sizes = input('(min-width: 992px) 46vw, (min-width: 768px) 60vw, 86vw');

  protected readonly identification = `${SITE.professional.name} — ${SITE.professional.cro}`;
  protected readonly showAfter = signal(false);
  protected readonly compare = signal(false);
  protected readonly position = signal(50);
  protected readonly interacted = signal(false);
  protected readonly announcement = signal('');
  protected readonly hoverDevice = signal(false);

  protected readonly ratio = computed(() => `${this.item().width} / ${this.item().height}`);
  protected readonly mediaLabel = computed(() => {
    const base = `Caso: ${this.item().title}.`;
    if (this.compare()) return `${base} Comparação antes e depois. Use as setas para mover a divisão.`;
    return this.showAfter()
      ? `${base} Mostrando o depois. Pressione Enter para ver o antes.`
      : `${base} Mostrando o antes. Pressione Enter para ver o depois.`;
  });

  private setPos?: (value: number) => void;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const mq = matchMedia('(hover: hover) and (pointer: fine)');
      const sync = () => this.hoverDevice.set(mq.matches);
      sync();
      mq.addEventListener('change', sync);
      destroyRef.onDestroy(() => mq.removeEventListener('change', sync));

      const el = this.media().nativeElement;

      // ANTES e DEPOIS carregam juntos quando o card se aproxima da tela (sem atraso no hover)
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
          io.disconnect();
        },
        { rootMargin: '600px 0px' },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());

      const apply = (v: number) => el.style.setProperty('--pos', `${v}%`);
      this.setPos = apply;
      if (!this.anim.reducedMotion) {
        this.anim.ready().then(({ gsap }) => {
          const proxy = { p: this.position() };
          const to = gsap.quickTo(proxy, 'p', { duration: 0.35, ease: 'out', onUpdate: () => apply(proxy.p) });
          this.setPos = (v: number) => to(v);
          destroyRef.onDestroy(() => gsap.killTweensOf(proxy));
        });
      }
    });
  }

  // ---------- mouse ----------
  protected onEnter(): void {
    if (!this.hoverDevice() || this.compare()) return;
    this.show(true);
  }

  protected onLeave(): void {
    if (!this.hoverDevice() || this.compare()) return;
    if (this.media().nativeElement.contains(document.activeElement)) return;
    this.show(false);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.compare() || event.pointerType !== 'mouse') return;
    const rect = this.media().nativeElement.getBoundingClientRect();
    this.moveTo(((event.clientX - rect.left) / rect.width) * 100);
  }

  // ---------- toque / clique ----------
  protected onClick(): void {
    if (this.compare() || this.hoverDevice()) return;
    this.show(!this.showAfter());
  }

  // ---------- teclado ----------
  /** Só o foco por teclado (:focus-visible) revela o DEPOIS — toque e clique usam o próprio fluxo. */
  private keyboardFocus = false;

  protected onFocus(): void {
    this.keyboardFocus = this.media().nativeElement.matches(':focus-visible');
    if (this.keyboardFocus && !this.compare()) this.show(true, false);
  }

  protected onBlur(): void {
    if (this.keyboardFocus && !this.compare()) this.show(false, false);
    this.keyboardFocus = false;
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.compare()) {
      const step = event.shiftKey ? 10 : 5;
      const map: Record<string, number> = {
        ArrowLeft: this.position() - step,
        ArrowDown: this.position() - step,
        ArrowRight: this.position() + step,
        ArrowUp: this.position() + step,
        Home: 0,
        End: 100,
      };
      if (event.key in map) {
        event.preventDefault();
        this.moveTo(map[event.key]);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.show(!this.showAfter());
    }
  }

  // ---------- botões ----------
  protected toggle(): void {
    this.show(!this.showAfter());
  }

  protected toggleCompare(): void {
    const next = !this.compare();
    this.compare.set(next);
    this.interacted.set(true);
    if (next) {
      this.showAfter.set(false);
      this.position.set(50);
      this.media().nativeElement.style.setProperty('--pos', '50%');
      this.announcement.set('Modo comparação ativado. Mova o mouse ou use as setas para comparar antes e depois.');
    } else {
      this.announcement.set('Modo comparação desativado.');
    }
  }

  private moveTo(value: number): void {
    const v = Math.max(0, Math.min(100, value));
    this.position.set(Math.round(v));
    this.setPos?.(v);
  }

  private show(after: boolean, markInteraction = true): void {
    if (this.showAfter() === after) return;
    this.showAfter.set(after);
    if (markInteraction) this.interacted.set(true);
    this.announcement.set(after ? 'Mostrando o depois do tratamento.' : 'Mostrando o antes do tratamento.');
  }
}
