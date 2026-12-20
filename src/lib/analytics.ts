/**
 * ============================================================
 *  RASTREAMENTO (dataLayer → Google Tag Manager → GA4 / Google Ads)
 * ============================================================
 *  Eventos enviados (somente em interações reais do visitante):
 *
 *  whatsapp_click  → qualquer clique em botão/link de WhatsApp
 *     wa_location       header | hero | card | detail | float | footer | cta | mobile_menu | ...
 *     service_name      nome do serviço (ou "Geral")
 *     service_category  transfer | passeio | geral
 *     page_path         caminho da página
 *
 *  generate_lead   → envio do formulário de orçamento (abre o WhatsApp)
 *     form_name, service_name, service_category, people, page_path
 *     (nenhum dado pessoal — nome/observações — é enviado ao dataLayer)
 *
 *  No GTM: crie acionadores do tipo "Evento personalizado" com esses nomes
 *  e use-os nas tags de evento do GA4 e de conversão do Google Ads.
 */

type DataLayerEvent = Record<string, unknown> & { event: string }

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  const payload: DataLayerEvent = {
    event,
    page_path: window.location.pathname,
    ...params,
  }
  window.dataLayer.push(payload)
  if (import.meta.env.DEV) console.info('[dataLayer]', payload)
}

export type WhatsAppTrackInfo = {
  location: string
  serviceName?: string
  serviceCategory?: 'transfer' | 'passeio' | 'geral'
}

export function trackWhatsApp(info: WhatsAppTrackInfo): void {
  track('whatsapp_click', {
    wa_location: info.location,
    service_name: info.serviceName ?? 'Geral',
    service_category: info.serviceCategory ?? 'geral',
  })
}

/** Atualiza o Consent Mode v2 (banner de cookies). */
export function setConsent(granted: boolean): void {
  const value = granted ? 'granted' : 'denied'
  try {
    localStorage.setItem('lk_consent', value)
  } catch {
    /* modo privado */
  }
  window.gtag?.('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  })
  track('consent_update', { consent: value })
}
