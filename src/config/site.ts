/**
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL DO SITE — edite aqui.
 * ============================================================
 *  Os campos vazios ('') simplesmente não aparecem no site.
 *  Nenhum dado de contato foi inventado: preencha com os dados reais.
 */

const env = import.meta.env

export const SITE = {
  name: 'Lukinha Turismo 4x4',
  shortName: 'Lukinha 4x4',

  /** URL final do site, sem barra no fim. Pode ser definida por VITE_SITE_URL. */
  url: (env.VITE_SITE_URL || 'https://www.lukinhaturismo4x4.com.br').replace(/\/$/, ''),

  /**
   * NÚMERO DO WHATSAPP — somente dígitos, com DDI 55 + DDD.
   * Exemplo de formato: '5588900000000'
   * Também pode ser definido por VITE_WHATSAPP_NUMBER.
   * Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem
   * pronta para o visitante escolher o contato (sem número de destino).
   */
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),

  /** Mensagem padrão (botões gerais do site). */
  whatsappDefaultMessage:
    'Olá, Lukinha Turismo 4x4! Vim pelo site e gostaria de um orçamento.',

  /** ID do Google Tag Manager (ex.: GTM-XXXXXXX). Definido por VITE_GTM_ID. */
  gtmId: env.VITE_GTM_ID || '',

  /** Contatos opcionais — preencha quando tiver os dados reais. */
  instagram: '', // ex.: 'https://instagram.com/seuperfil'
  email: '', // ex.: 'contato@seudominio.com.br'
  address: '', // ex.: 'Rua ..., Jericoacoara - CE'
  cnpj: '', // ex.: '00.000.000/0001-00'

  /** Região atendida (usada em textos e dados estruturados). */
  region: 'Jericoacoara, Ceará',
  areaServed: [
    'Jericoacoara',
    'Jijoca de Jericoacoara',
    'Fortaleza',
    'Barreirinhas',
    'Parnaíba',
    'Barra Grande',
    'Rota das Emoções',
  ],
} as const

export const NAV = [
  { label: 'Início', to: '/' },
  { label: 'Transfers', to: '/transfers', menu: 'transfer' as const },
  { label: 'Passeios', to: '/passeios', menu: 'passeio' as const },
  { label: 'Sobre', to: '/#sobre' },
  { label: 'Dúvidas', to: '/#faq' },
  { label: 'Contato', to: '/#contato' },
]
