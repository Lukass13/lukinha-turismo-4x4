import { useLocation } from 'react-router'
import { SERVICES } from '../data/services'
import { WhatsAppLink } from './WhatsAppLink'

/** Botão flutuante — na página de um serviço, já envia a mensagem daquele serviço. */
export function FloatingWhatsApp() {
  const { pathname } = useLocation()
  const slug = pathname.split('/')[2]
  const service = slug ? SERVICES.find((s) => s.slug === slug) : undefined

  return (
    <WhatsAppLink
      location="float"
      serviceName={service?.waName}
      serviceCategory={service?.category}
      variant="plain"
      ariaLabel="Conversar no WhatsApp"
      className="wa-pulse fixed right-4 bottom-4 z-40 inline-flex h-15 w-15 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
      iconClassName="h-8 w-8"
    >
      <span className="sr-only">WhatsApp</span>
    </WhatsAppLink>
  )
}
