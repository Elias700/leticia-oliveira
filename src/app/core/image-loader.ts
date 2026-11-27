import { ImageLoaderConfig } from '@angular/common';

/** Larguras geradas para cada imagem em public/img e public/casos (<nome>-<largura>.webp). */
export const IMAGE_WIDTHS = [480, 800, 1200, 1600];

/**
 * Loader do NgOptimizedImage para os WebP responsivos gerados no build das imagens.
 * '/img/foto.webp' + largura 800 → '/img/foto-800.webp'.
 */
export function responsiveWebpLoader(config: ImageLoaderConfig): string {
  const base = config.src.replace(/\.webp$/, '');
  if (!config.width) return `${base}.webp`;
  const width = IMAGE_WIDTHS.find((w) => w >= config.width!) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `${base}-${width}.webp`;
}
