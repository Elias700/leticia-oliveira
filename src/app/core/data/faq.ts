/**
 * Dúvidas frequentes. Respostas prudentes, sem promessas.
 * TODO: revisão da Drª. — e, se ela confirmar dados técnicos (preparo, sessões,
 * cuidados, durabilidade média), atualizar as respostas.
 */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const CLOSING = 'Cada caso é avaliado individualmente.';

export const FAQ: readonly FaqItem[] = [
  {
    id: 'o-que-sao',
    question: 'O que são lentes em resina?',
    answer: `São lâminas finas de resina composta, aplicadas sobre a face visível dos dentes e construídas em camadas no próprio consultório. Elas podem ajustar formato, cor, proporção e pequenas imperfeições do sorriso. A indicação depende da avaliação clínica. ${CLOSING}`,
  },
  {
    id: 'resina-ou-porcelana',
    question: 'Qual a diferença entre lentes em resina e lentes de porcelana?',
    answer: `As duas mudam forma e cor dos dentes, mas com materiais e etapas diferentes. A resina é esculpida diretamente nos dentes, camada por camada, e permite ajustes e reparos no consultório. A porcelana é feita em laboratório, a partir de moldagem ou escaneamento. A opção mais indicada depende dos seus dentes, da sua mordida e do que você busca. ${CLOSING}`,
  },
  {
    id: 'desgaste',
    question: 'Precisa desgastar os dentes?',
    // TODO: revisão da Drª. — só usar "desgaste mínimo ou nenhum, conforme a avaliação" se ela confirmar.
    answer: `Depende de cada caso. A necessidade de preparo dos dentes, e em que medida, só é definida na avaliação, depois de analisar seus dentes, sua mordida e o resultado que você deseja. ${CLOSING}`,
  },
  {
    id: 'duracao',
    question: 'Quanto tempo duram?',
    answer: `A durabilidade depende dos cuidados e de cada caso. Higiene, alimentação, hábitos como ranger ou apertar os dentes e as consultas de manutenção influenciam diretamente. Na avaliação, a Drª. Letícia explica os cuidados indicados para você. ${CLOSING}`,
  },
  {
    id: 'mancham',
    question: 'Lentes em resina mancham?',
    answer: `A resina pode perder brilho ou mudar de tom com o tempo, principalmente com o consumo frequente de café, chá, vinho e cigarro. Uma boa higiene e os polimentos de manutenção ajudam a preservar a aparência. ${CLOSING}`,
  },
  {
    id: 'avaliacao',
    question: 'Como é a avaliação?',
    answer: `É uma consulta para conversar sobre o que você gostaria de mudar no seu sorriso, examinar dentes e gengiva e entender se as lentes em resina, ou outro tratamento, são indicados para você. A partir dela, a Drª. Letícia apresenta um planejamento individual. ${CLOSING}`,
  },
  {
    id: 'preenchimento',
    question: 'Como funciona o preenchimento labial?',
    answer: `É feito com ácido hialurônico, para dar contorno, hidratação ou volume aos lábios, buscando um resultado harmônico com o rosto e com o sorriso. A indicação, a quantidade e os cuidados são definidos na avaliação. ${CLOSING}`,
  },
  {
    id: 'unidades',
    question: 'Atende na Barra e em Nova Iguaçu?',
    answer: `Sim. A Drª. Letícia atende na Barra da Tijuca e em Nova Iguaçu. Escolha a unidade mais conveniente e agende sua avaliação pelo WhatsApp. ${CLOSING}`,
  },
] as const;
