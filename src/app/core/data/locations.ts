/**
 * Unidades e WhatsApp. Trocar um número = editar uma linha aqui.
 * Números no formato internacional, só dígitos: '5521999999999' (55 + DDD + número).
 * Campos vazios ficam ocultos na tela (ou aparecem como "em breve").
 */

export type LocationId = 'barra' | 'nova-iguacu';

export interface Location {
  id: LocationId;
  name: string;
  /** Cidade (dado geográfico, usado no schema). */
  city: string;
  region: string;
  whatsapp: string;
  /** Endereço completo, como no Google Business Profile (NAP idêntico). */
  address: string;
  postalCode: string;
  /** Dias e horários de atendimento, ex.: 'Terças e quintas, das 9h às 18h'. */
  hours: string;
  /** Link "Como chegar" (Google Maps). Vazio = gerado a partir do endereço. */
  mapsUrl: string;
  /** Coordenadas reais (só se confirmadas). */
  geo: { lat: number; lng: number } | null;
}

export const LOCATIONS: readonly Location[] = [
  {
    id: 'barra',
    name: 'Barra da Tijuca',
    city: 'Rio de Janeiro',
    region: 'RJ',
    whatsapp: '', // TODO: WhatsApp da unidade Barra da Tijuca (se for diferente do geral)
    address: '', // TODO: endereço completo da unidade Barra da Tijuca
    postalCode: '', // TODO
    hours: '', // TODO: dias e horários de atendimento na Barra
    mapsUrl: '',
    geo: null,
  },
  {
    id: 'nova-iguacu',
    name: 'Nova Iguaçu',
    city: 'Nova Iguaçu',
    region: 'RJ',
    whatsapp: '', // TODO: WhatsApp da unidade Nova Iguaçu (se for diferente do geral)
    address: '', // TODO: endereço completo da unidade Nova Iguaçu
    postalCode: '', // TODO
    hours: '', // TODO: dias e horários de atendimento em Nova Iguaçu
    mapsUrl: '',
    geo: null,
  },
] as const;

export type WhatsappMessageKey = 'default' | 'veneers' | 'restoration' | 'lips' | 'location';

export const WHATSAPP = {
  defaultNumber: '', // TODO: número geral (se for um só para as duas unidades)
  messages: {
    default: 'Olá, Drª. Letícia! Vim pelo site e gostaria de agendar uma avaliação.',
    veneers: 'Olá, Drª. Letícia! Tenho interesse em lentes em resina e gostaria de agendar uma avaliação.',
    restoration: 'Olá, Drª. Letícia! Gostaria de saber mais sobre restauração estética.',
    lips: 'Olá, Drª. Letícia! Gostaria de saber mais sobre preenchimento labial.',
    location: 'Olá, Drª. Letícia! Gostaria de agendar uma avaliação na unidade {unidade}.',
  } satisfies Record<WhatsappMessageKey, string>,
};
