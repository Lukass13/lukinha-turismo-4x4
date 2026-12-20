import type { ImageKey } from './images'

/** Selos de confiança exibidos abaixo do banner principal. */
export const TRUST_ITEMS = [
  { icon: 'car', label: 'Hilux, SW4 e buggy' },
  { icon: 'route', label: 'Privativo ou compartilhado' },
  { icon: 'map', label: 'Jeri e Rota das Emoções' },
  { icon: 'chat', label: 'Atendimento direto no WhatsApp' },
] as const

/** Diferenciais (seção "Sobre"). */
export const FEATURES = [
  {
    icon: 'compass',
    title: 'Motorista que conhece o caminho',
    text: 'Condutores da região, que sabem ler a maré, o vento e o melhor horário de cada lagoa.',
  },
  {
    icon: 'shield',
    title: 'Segurança em primeiro lugar',
    text: 'Veículos preparados para areia e estrada, com condução responsável do começo ao fim.',
  },
  {
    icon: 'snow',
    title: 'Conforto de verdade',
    text: 'Hilux e SW4 com ar-condicionado e espaço para bagagem. Ninguém viaja apertado.',
  },
  {
    icon: 'chat',
    title: 'Gente de verdade no WhatsApp',
    text: 'Da cotação até a chegada, você fala direto com a nossa equipe, sem robô.',
  },
] as const

/** Frota (os modelos citados pela empresa). */
export const FLEET: { name: string; text: string; image: ImageKey }[] = [
  {
    name: 'Toyota Hilux 4x4',
    text: 'Robusta, com ar-condicionado e caçamba para bagagem. Ideal para transfers longos.',
    image: 'pickupWhite',
  },
  {
    name: 'Toyota SW4',
    text: 'SUV 4x4 com mais conforto interno para famílias e grupos pequenos.',
    image: 'suvConvoy',
  },
  {
    name: 'Buggy',
    text: 'Aberto, leve e divertido: o clássico dos passeios pelas dunas de Jeri.',
    image: 'buggyPair',
  },
]

/** "Como funciona" — passos da reserva. */
export const STEPS = [
  { title: 'Escolha o serviço', text: 'Transfer, passeio ou um roteiro completo pela Rota das Emoções.' },
  { title: 'Chame no WhatsApp', text: 'Envie data, número de pessoas e bagagem. Respondemos com o orçamento.' },
  { title: 'Confirme e aproveite', text: 'Combinamos horário e ponto de encontro. É só embarcar.' },
]

/** Perguntas frequentes gerais (página inicial e listagens). */
export const GENERAL_FAQ = [
  {
    q: 'Como faço para saber o valor?',
    a: 'Todos os valores são informados pelo WhatsApp, de acordo com o serviço, a data e o tamanho do grupo. Use o formulário de orçamento ou qualquer botão de WhatsApp do site.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'As formas de pagamento disponíveis são informadas no atendimento pelo WhatsApp, antes da confirmação da reserva.',
  },
  {
    q: 'Qual é a política de cancelamento?',
    a: 'As condições de remarcação e cancelamento são apresentadas no atendimento, antes de você confirmar a reserva.',
  },
  {
    q: 'O transfer busca no hotel ou no aeroporto?',
    a: 'Sim. O ponto de embarque — aeroporto, hotel ou pousada — é combinado no atendimento.',
  },
  {
    q: 'Quanta bagagem cabe no veículo?',
    a: 'Informe a quantidade de malas (e pranchas ou equipamentos) na cotação para indicarmos o veículo ideal.',
  },
  {
    q: 'Vocês têm cadeirinha para criança?',
    a: 'Informe a idade das crianças ao pedir o orçamento para confirmarmos a disponibilidade.',
  },
  {
    q: 'O que é a TTS de Jericoacoara?',
    a: 'É a Taxa de Turismo Sustentável cobrada pelo município de visitantes que permanecem na vila. Ela é paga à parte pelo próprio visitante.',
  },
  {
    q: 'Buggy ou 4x4: qual escolher?',
    a: 'O buggy é aberto e mais aventureiro. O 4x4 (Hilux ou SW4) tem ar-condicionado e mais conforto — ótimo para famílias, crianças e dias de sol forte.',
  },
]

/**
 * DEPOIMENTOS — adicione avaliações REAIS de clientes.
 * Enquanto a lista estiver vazia, a seção não aparece no site.
 * Exemplo: { text: '...', author: 'Nome', city: 'Cidade - UF' }
 */
export const TESTIMONIALS: { text: string; author: string; city?: string }[] = []
