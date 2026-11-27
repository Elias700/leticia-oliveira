/**
 * Depoimentos REAIS (ex.: avaliações do Google), fornecidos pela Drª.
 * - texto fiel (só grafia corrigida); trechos que mencionem preço viram "(…)";
 * - nome como primeiro nome + inicial ("Ana S.");
 * - nunca inventar; nada de Review/AggregateRating no JSON-LD.
 */
export interface Testimonial {
  name: string;
  text: string;
  source: 'Google' | 'Instagram' | 'Outro';
}

export const TESTIMONIALS = {
  enabled: false, // TODO: ativar quando houver depoimentos reais
  items: [] as Testimonial[],
};
