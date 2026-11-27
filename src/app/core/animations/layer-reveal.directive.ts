import { Directive, input, numberAttribute } from '@angular/core';
import { DESKTOP_QUERY, MOBILE_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

export type LayerMode = 'enter' | 'scrub';

/**
 * Animação de assinatura "camada por camada".
 *
 * A imagem (ou a arte) se forma em camadas translúcidas que se assentam umas sobre as outras —
 * como a resina estratificada. Regra de ouro: o conteúdo NUNCA depende da animação. O estado
 * final (camadas assentadas, etapas legíveis) é o HTML/CSS normal; a animação parte de um
 * estado "afastado e translúcido", ainda visível.
 *
 * Fontes das camadas:
 * - filhos com [data-layer] (ex.: paths de um SVG), na ordem do DOM;
 * - senão, a <img> do host é clonada (mesma URL já carregada: `currentSrc`, sem download extra)
 *   em 3 camadas no desktop e 2 no celular (aria-hidden, removidas no fim).
 *
 * Modos:
 * - 'enter': uma vez ao entrar na tela;
 * - 'scrub': ligado ao scroll; no desktop (≥ 992px) fixa o `layerTrigger` por no máximo ~150% da
 *   tela e destaca cada etapa ([data-layer-label] recebe .is-active); no celular, sem pin.
 */
@Directive({ selector: '[appLayerReveal]' })
export class LayerRevealDirective {
  readonly appLayerReveal = input<LayerMode | ''>('enter');
  readonly layerTrigger = input<HTMLElement | undefined>(undefined);
  /** Duração do pin no desktop (modo scrub), em % da altura da tela (máx. 150). */
  readonly layerPinLength = input(130, { transform: numberAttribute });

  constructor() {
    useAnimation(({ gsap }, el, ctx) => {
      const mode = this.appLayerReveal() || 'enter';
      const own = Array.from(el.querySelectorAll<HTMLElement | SVGElement>('[data-layer]'));
      const spread = (i: number, n: number, k: number) => (i - (n - 1) / 2) * k; // afasta do centro

      if (mode === 'scrub') {
        const trigger = this.layerTrigger() ?? el;
        const labels = Array.from(trigger.querySelectorAll<HTMLElement>('[data-layer-label]'));
        const layers = own.length ? own : [el];
        const n = layers.length;
        const mm = gsap.matchMedia();

        mm.add({ desktop: DESKTOP_QUERY, small: '(max-width: 991.98px)' }, (c) => {
          const desktop = !!c.conditions?.['desktop'];
          const setActive = (idx: number) => labels.forEach((l, i) => l.classList.toggle('is-active', i <= idx));
          const tl = gsap.timeline({
            defaults: { ease: desktop ? 'none' : 'expo.out' },
            scrollTrigger: desktop
              ? {
                  trigger,
                  start: 'top top',
                  end: `+=${Math.min(this.layerPinLength(), 150)}%`,
                  pin: true,
                  scrub: 0.7,
                  anticipatePin: 1,
                  onUpdate: (self) => setActive(Math.min(labels.length - 1, Math.floor(self.progress * labels.length * 0.999))),
                  onLeaveBack: () => setActive(-1),
                }
              : { trigger: el, start: 'top 78%', once: true, onEnter: () => setActive(labels.length - 1) },
          });
          layers.forEach((layer, i) => {
            tl.fromTo(
              layer,
              { y: spread(i, n, desktop ? -70 : -28), opacity: 0.35, scale: 1.06 },
              { y: 0, opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: desktop ? 1 : 0.8 },
              desktop ? i * 0.55 : i * 0.12,
            );
          });
          if (desktop) tl.to({}, { duration: 0.4 });
          return () => setActive(labels.length - 1);
        });
        return () => mm.revert();
      }

      // ---------- modo 'enter' ----------
      if (own.length) {
        gsap.fromTo(
          own,
          { y: (i: number) => spread(i, own.length, -24), opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.09,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
        return;
      }

      const img = el.querySelector('img');
      if (!img) return;
      const count = matchMedia(MOBILE_QUERY).matches ? 2 : 3;
      let clones: HTMLImageElement[] = [];

      const build = () => {
        clones = Array.from({ length: count - 1 }, () => {
          const c = img.cloneNode(false) as HTMLImageElement;
          ['srcset', 'sizes', 'fetchpriority', 'loading', 'id', 'ngsrc', 'ng-img'].forEach((a) => c.removeAttribute(a));
          c.src = img.currentSrc || img.src;
          c.alt = '';
          c.setAttribute('aria-hidden', 'true');
          c.classList.add('layer-clone');
          el.insertBefore(c, img);
          return c;
        });
        const layers: HTMLImageElement[] = [...clones, img];
        const last = layers.length - 1;
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
          .fromTo(
            layers,
            { opacity: 0, y: (i: number) => 16 - i * 4, clipPath: 'inset(100% 0% 0% 0%)' },
            {
              opacity: (i: number) => (i === last ? 1 : 0.3 + i * 0.2),
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.6,
              stagger: 0.08,
              ease: 'expo.out',
            },
          )
          .to(clones, { opacity: 0, duration: 0.2, ease: 'in' }, '-=0.12')
          .add(() => {
            clones.forEach((c) => c.remove());
            gsap.set(img, { clearProps: 'clipPath,transform' });
          });
      };

      if (img.complete && img.naturalWidth) build();
      else img.addEventListener('load', () => ctx.add(build), { once: true });

      return () => clones.forEach((c) => c.remove());
    });
  }
}
