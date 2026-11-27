import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Saída estática (angular.json → outputMode: "static"): as rotas são pré-renderizadas no build
 * (HTML pronto com todo o texto, metatags e JSON-LD) e podem ser servidas por qualquer hospedagem.
 * Rotas desconhecidas caem no app no navegador (index.csr.html), que redireciona para a home.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'politica-de-privacidade', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
