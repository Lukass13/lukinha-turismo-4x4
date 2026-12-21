import { SITE } from '../config/site'

/** Monta o link do WhatsApp com a mensagem pré-preenchida. */
export function whatsappUrl(message: string = SITE.whatsappDefaultMessage): string {
  const text = encodeURIComponent(message)
  if (SITE.whatsappNumber) return `https://wa.me/${SITE.whatsappNumber}?text=${text}`
  // Sem número configurado: abre o WhatsApp com a mensagem para o visitante escolher o contato.
  return `https://api.whatsapp.com/send?text=${text}`
}

/** Mensagem padrão para um serviço específico. */
export function serviceMessage(serviceName: string): string {
  return `Olá, Lukinha Turismo 4x4! Vim pelo site e gostaria de um orçamento para: ${serviceName}.`
}

export type QuoteData = {
  name: string
  service: string
  date: string
  people: string
  notes: string
}

/** Mensagem do formulário de orçamento. */
export function quoteMessage(d: QuoteData): string {
  const dateBr = d.date ? d.date.split('-').reverse().join('/') : 'a definir'
  const lines = [
    'Olá, Lukinha Turismo 4x4! Vim pelo site e gostaria de um orçamento.',
    '',
    `*Nome:* ${d.name}`,
    `*Serviço:* ${d.service}`,
    `*Data:* ${dateBr}`,
    `*Pessoas:* ${d.people}`,
  ]
  if (d.notes.trim()) lines.push(`*Observações:* ${d.notes.trim()}`)
  return lines.join('\n')
}

/** Formata o número para exibição: 5588996054823 → (88) 99605-4823 */
export function formatPhone(digits: string): string {
  const d = digits.replace(/^55/, '')
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return digits
}
