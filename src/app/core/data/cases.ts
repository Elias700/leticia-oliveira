import { TreatmentId } from './site-content';

/**
 * Portfólio de antes e depois (Res. CFO-196/2019).
 * Um caso SÓ aparece no site com `consentConfirmed: true` E `enabled: true`.
 * Confirme, para cada par: (1) caso da própria Drª. Letícia; (2) autorização por escrito
 * do paciente para uso em publicidade; (3) fotos sem edição, filtro, retoque ou IA.
 *
 * IMPORTANTE: enquanto não houver autorização, os arquivos ficam FORA de public/ (em
 * source-images/casos-aguardando-autorizacao/) para não serem publicados nem por URL direta.
 * Ao confirmar um caso: copie os arquivos dele para public/casos/ e mude consentConfirmed para true
 * (passo a passo em source-images/casos-aguardando-autorizacao/LEIA-ME.md).
 *
 * Origem: os pares vieram de montagens do Instagram (antes em cima, depois embaixo),
 * separados com as MESMAS dimensões. Nos casos 02–04 a montagem tinha uma transição suave
 * entre as fotos; uma faixa de 4% em volta da emenda foi descartada.
 * TODO: pedir à Drª. os arquivos originais separados (sem montagem) e substituir.
 */
export interface TreatmentCase {
  slug: string;
  treatment: TreatmentId;
  title: string;
  before: string;
  after: string;
  width: number;
  height: number;
  altBefore: string;
  altAfter: string;
  caption: string;
  consentConfirmed: boolean;
  enabled: boolean;
}

export const CASES: readonly TreatmentCase[] = [
  {
    slug: 'caso-01',
    treatment: 'lentes-resina', // TODO: confirmar tratamento
    title: 'Lentes em resina estratificada',
    before: '/casos/caso-01-antes.webp',
    after: '/casos/caso-01-depois.webp',
    width: 1080,
    height: 497,
    altBefore: 'Sorriso antes do tratamento, com dentes superiores de formatos e tons irregulares.',
    altAfter: 'Mesmo sorriso depois das lentes em resina, com dentes de formato e tom uniformes.',
    caption: '', // TODO: ex.: 'Lentes em resina estratificada — 10 dentes' (só com dados confirmados)
    consentConfirmed: false, // TODO: autorização por escrito do paciente
    enabled: true,
  },
  {
    slug: 'caso-02',
    treatment: 'lentes-resina', // TODO: confirmar tratamento
    title: 'Lentes em resina estratificada',
    before: '/casos/caso-02-antes.webp',
    after: '/casos/caso-02-depois.webp',
    width: 1200,
    height: 552,
    altBefore: 'Sorriso antes do tratamento, com dentes amarelados e de tamanhos diferentes.',
    altAfter: 'Mesmo sorriso depois das lentes em resina, com dentes mais claros e proporcionais.',
    caption: '', // TODO
    consentConfirmed: false, // TODO
    enabled: true,
  },
  {
    slug: 'caso-03',
    treatment: 'lentes-resina', // TODO: confirmar tratamento
    title: 'Lentes em resina estratificada',
    before: '/casos/caso-03-antes.webp',
    after: '/casos/caso-03-depois.webp',
    width: 1200,
    height: 736,
    altBefore: 'Sorriso masculino antes do tratamento, com dentes desalinhados e espaços entre eles.',
    altAfter: 'Mesmo sorriso depois das lentes em resina, com dentes alinhados visualmente e sem espaços.',
    caption: '', // TODO
    consentConfirmed: false, // TODO
    enabled: true,
  },
  {
    slug: 'caso-04',
    treatment: 'lentes-resina', // TODO: confirmar tratamento (lentes ou restauração)
    title: 'Lentes em resina estratificada',
    before: '/casos/caso-04-antes.webp',
    after: '/casos/caso-04-depois.webp',
    width: 1200,
    height: 690,
    altBefore: 'Sorriso masculino antes do tratamento, com dentes desgastados e escurecidos.',
    altAfter: 'Mesmo sorriso depois do tratamento, com dentes reconstruídos em formato e tom naturais.',
    caption: '', // TODO
    consentConfirmed: false, // TODO
    enabled: true,
  },
];

/** Imagens soltas do trabalho (galeria), com as mesmas regras de autorização. */
export interface ResultImage {
  slug: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  consentConfirmed: boolean;
  enabled: boolean;
}

export const RESULT_IMAGES: readonly ResultImage[] = [
  {
    slug: 'resultado-01',
    src: '/casos/resultado-01.webp',
    width: 754,
    height: 942,
    alt: 'Close de um sorriso finalizado com lentes em resina, em tom natural.',
    consentConfirmed: false, // TODO: autorização por escrito da paciente
    enabled: true,
  },
];

export const visibleCases = (): TreatmentCase[] => CASES.filter((c) => c.enabled && c.consentConfirmed);
export const visibleResultImages = (): ResultImage[] =>
  RESULT_IMAGES.filter((r) => r.enabled && r.consentConfirmed);
