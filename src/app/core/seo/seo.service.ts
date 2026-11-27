import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../data/site-content';

export interface PageSeo {
  title: string;
  description: string;
  /** Caminho da página, ex.: '/' ou '/politica-de-privacidade'. */
  path: string;
  /** Força noindex nesta página, mesmo depois do lançamento. */
  noindex?: boolean;
}

/**
 * Metatags, canonical, Open Graph/Twitter e JSON-LD — renderizados no SSR/prerender.
 * Enquanto SITE.launched = false, todas as páginas saem com noindex, nofollow.
 * Sem domínio definitivo (SITE.url vazio), o canonical e as URLs absolutas ficam de fora.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  setPage(page: PageSeo): void {
    const url = SITE.url ? `${SITE.url}${page.path === '/' ? '/' : page.path}` : '';
    const image = SITE.url ? `${SITE.url}${SITE.seo.ogImage}` : SITE.seo.ogImage;
    const indexable = SITE.launched && !page.noindex;

    this.title.setTitle(page.title);
    this.setName('description', page.description);
    this.setName('robots', indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    this.setName('theme-color', SITE.seo.themeColor);

    this.setProperty('og:type', 'website');
    this.setProperty('og:locale', SITE.locale);
    this.setProperty('og:site_name', SITE.name);
    this.setProperty('og:title', page.title);
    this.setProperty('og:description', page.description);
    this.setProperty('og:image', image);
    this.setProperty('og:image:width', '1200');
    this.setProperty('og:image:height', '630');
    this.setProperty('og:image:alt', SITE.seo.ogImageAlt);
    if (url) this.setProperty('og:url', url);
    else this.meta.removeTag('property="og:url"');

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', page.title);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);
    this.setName('twitter:image:alt', SITE.seo.ogImageAlt);

    this.setCanonical(url);
  }

  setJsonLd(id: string, data: object | null): void {
    const existing = this.doc.head.querySelector(`script[data-jsonld="${id}"]`);
    existing?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-jsonld', id);
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
