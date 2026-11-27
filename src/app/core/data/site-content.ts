/**
 * Conteúdo central do site. Tudo o que é dado real fica aqui (e em locations.ts).
 * Campos vazios ('' / null / []) ficam ocultos na tela — nunca aparecem como "TODO".
 */

export interface Specialty {
  /** Nome exato da especialidade registrada no CRO, ex.: 'Dentística'. */
  name: string;
  /** Número do registro de especialista (RQE/CRO). */
  registration: string;
}

export const SITE = {
  /**
   * false = <meta name="robots" content="noindex, nofollow"> em todas as páginas.
   * TODO: mudar para true no lançamento (com domínio, dados reais e casos autorizados).
   */
  launched: false,

  /** TODO: domínio definitivo, sem barra no fim. Ex.: 'https://www.exemplo.com.br'. */
  url: '',

  name: 'Drª. Letícia Oliveira — Lentes em Resina',
  shortName: 'Drª. Letícia Oliveira',
  slogan: 'Excelência e naturalidade em lentes de resina.',
  locale: 'pt_BR',

  seo: {
    title: 'Lentes em Resina na Barra e Nova Iguaçu | Drª. Letícia Oliveira',
    description:
      // 156 caracteres (limite do AGENTS: 140–160)
      'Lentes em resina estratificada, restauração estética e preenchimento labial com a Drª. Letícia Oliveira (CRO-RJ 48900), na Barra da Tijuca e em Nova Iguaçu.',
    themeColor: '#3E0B26',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Drª. Letícia Oliveira, cirurgiã-dentista, ao lado da logo e do slogan “Excelência e naturalidade em lentes de resina.”',
  },

  professional: {
    name: 'Drª. Letícia Oliveira',
    givenName: 'Letícia',
    familyName: 'Oliveira',
    title: 'Cirurgiã-Dentista',
    cro: 'CRO-RJ 48900',
    /**
     * TODO: preencher SOMENTE se houver especialidade registrada no CRO.
     * Enquanto for null, o site nunca usa a palavra "especialista".
     */
    specialty: null as Specialty | null,
    /** TODO: formação (graduação, instituição, ano) — confirmar com a Drª. */
    education: [] as string[],
    /** TODO: cursos e aperfeiçoamentos — confirmar com a Drª. */
    courses: [] as string[],
  },

  /** TODO: pessoa jurídica de cada unidade, se houver (nome, EPAO e responsável técnico). */
  clinic: {
    legalName: '',
    epao: '',
    technicalLead: '',
  },

  /** TODO: perfil do Instagram, ex.: 'https://www.instagram.com/usuario'. Vazio = oculto. */
  instagram: '',

  /** TODO: e-mail para assuntos de privacidade (LGPD). Vazio = oculto. */
  privacyEmail: '',
} as const;

export type TreatmentId = 'lentes-resina' | 'restauracao-estetica' | 'preenchimento-labial';

export interface Treatment {
  id: TreatmentId;
  name: string;
  short: string;
  description: string;
  /** Chave da mensagem de WhatsApp (WHATSAPP.messages). */
  message: 'veneers' | 'restoration' | 'lips';
}

export const TREATMENTS: readonly Treatment[] = [
  {
    id: 'lentes-resina',
    name: 'Lentes em resina estratificada',
    short: 'Lentes em resina',
    description:
      'Lâminas finas de resina, esculpidas à mão diretamente sobre os dentes, em camadas, para ajustar formato, cor e proporção do sorriso.',
    message: 'veneers',
  },
  {
    id: 'restauracao-estetica',
    name: 'Restauração estética',
    short: 'Restauração estética',
    description:
      'Recuperação de dentes com fraturas, desgastes ou restaurações antigas, com resina na cor e na textura do dente natural.',
    message: 'restoration',
  },
  {
    id: 'preenchimento-labial',
    name: 'Preenchimento labial',
    short: 'Preenchimento labial',
    description:
      'Aplicação de ácido hialurônico para contorno, hidratação ou volume dos lábios, em harmonia com o rosto e com o sorriso.',
    message: 'lips',
  },
] as const;

/** Âncoras do menu (ordem do header). */
export const NAV_LINKS = [
  { id: 'lentes', label: 'Lentes em resina' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'tratamentos', label: 'Tratamentos' },
  { id: 'dra-leticia', label: 'A Drª.' },
  { id: 'unidades', label: 'Unidades' },
  { id: 'duvidas', label: 'Dúvidas' },
] as const;
