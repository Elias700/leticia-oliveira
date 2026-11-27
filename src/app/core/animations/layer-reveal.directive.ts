import { Directive, input } from '@angular/core';
import { DESKTOP_QUERY, MOBILE_QUERY } from './scroll-animation.service';
import { useAnimation } from './use-animation';

export type LayerMode = 'enter' | 'scrub';

/**
 * Animação de assinatura "camada por camada".
 *
 * A imagem (ou a arte) se forma em camadas translúcidas que se assentam umas sobre as
 * outras até ficar nítida — como a resina estratificada aplicada em camadas.
 * Combina a máscara de baixo para cima do clone (animateLine/animateSlide) com deslocamento
 * e opacidade por camada.
 *
 * Fontes das camadas:
 * - filhos com [data-layer] (ex.: paths de um SVG) → animados na ordem do DOM;
 * - senão, a <img> do host é clonada (mesma URL já carregada: `currentSrc`, sem download
 *   extra) em 3 camadas no desktop e 2 no celular. As cópias têm aria-hidden e são removidas
 *   no fim.
 *
 * Modos:
 * - 'enter': uma vez ao entrar na tela (≈0.66s até a imagem nítida);
 * - 'scrub': ligado ao scroll; no desktop (≥ 992px) fixa (pin) o `layerTrigger`; no celular,
 *   sem pin, as camadas e os rótulos ([data-layer-label]) entram em sequência.
 *
 * Só anima transform, opacity e clip-path. Com prefers-reduced-motion nada é criado.
 */
@Directive({
  selector: '[appLayerReveal]',
  host: { 'data-anim': 'layer' },
})
export class LayerRevealDirective {
  readonly appLayerReveal = input<LayerMode | ''>('enter');
  readonly layerTrigger = input<HTMLElement | undefined>(undefined);
  /** Duração do pin no desktop (modo scrub), em % da altura da tela. */
  readonly layerPinLength = input(170);

  constructor() {
    useAnimation(({ gsap }, el, ctx) => {
      const mode = this.appLayerReveal() || 'enter';
      const own = Array.from(el.querySelectorAll<HTMLElement | SVGElement>('[data-layer]'));

      if (mode === 'scrub') {
        const trigger = this.layerTrigger() ?? el;
        const labels = Array.from(trigger.querySelectorAll<HTMLElement>('[data-layer-label]'));
        const layers = own.length ? own : [el];
        const mm = gsap.matchMedia();
        mm.add({ desktop: DESKTOP_QUERY, small: '(max-width: 991.98px)' }, (c) => {
          const desktop = !!c.conditions?.['desktop'];
          const tl = gsap.timeline({
            defaults: { ease: desktop ? 'none' : 'out' },
            scrollTrigger: desktop
              ? { trigger, start: 'top top', end: `+=${this.layerPinLength()}%`, pin: true, scrub: 0.8, anticipatePin: 1 }
              : { trigger: el, start: 'top 75%', once: true },
          });
          layers.forEach((layer, i) => {
            const at = desktop ? i : i * 0.28;
            tl.fromTo(
              layer,
              { opacity: 0, y: desktop ? 48 : 16 },
              { opacity: 1, y: 0, duration: desktop ? 1 : 0.5 },
              at,
            );
            const label = labels[i];
            if (label) {
              tl.fromTo(label, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: desktop ? 0.7 : 0.45 }, at + 0.15);
              const prev = labels[i - 1];
              if (desktop && prev) tl.to(prev, { opacity: 0.4, duration: 0.5 }, at + 0.15);
            }
          });
          // no fim, todos os rótulos voltam a 100% (contraste) e a composição fica um instante parada
          if (desktop) tl.to(labels, { opacity: 1, duration: 0.4 }).to({}, { duration: 0.4 });
        });
        return () => mm.revert();
      }

      // ---------- modo 'enter' ----------
      if (own.length) {
        gsap.fromTo(
          own,
          { opacity: 0, y: (i: number) => 16 - Math.min(i, 2) * 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'out',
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
              duration: 0.5,
              stagger: 0.08,
              ease: 'out',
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
