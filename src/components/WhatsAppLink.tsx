import type { ReactNode } from 'react'
import { SITE } from '../config/site'
import { trackWhatsApp, type WhatsAppTrackInfo } from '../lib/analytics'
import { serviceMessage, whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icons'

type Variant = 'sun' | 'whatsapp' | 'outline-light' | 'outline-dark' | 'ink' | 'plain'

const VARIANTS: Record<Variant, string> = {
  sun: 'bg-sun-400 text-ink-950 hover:bg-sun-300 shadow-soft',
  whatsapp: 'bg-whatsapp text-ink-950 hover:bg-whatsapp-dark hover:text-white shadow-soft',
  ink: 'bg-ink-900 text-sand-50 hover:bg-ink-800',
  'outline-light': 'border border-sand-50/40 text-sand-50 hover:bg-sand-50/10',
  'outline-dark': 'border border-ink-900/20 text-ink-900 hover:border-ink-900/50 hover:bg-ink-900/5',
  plain: '',
}

type Props = WhatsAppTrackInfo & {
  children: ReactNode
  /** Mensagem pronta. Se omitida e houver serviceName, usa a mensagem do serviço. */
  message?: string
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  className?: string
  icon?: boolean
  ariaLabel?: string
  iconClassName?: string
}

const SIZES = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-5 py-3 text-[0.95rem] gap-2.5',
  lg: 'px-7 py-4 text-base gap-3',
}

/** Link de WhatsApp com mensagem pré-preenchida e evento de rastreamento. */
export function WhatsAppLink({
  children,
  message,
  variant = 'sun',
  size = 'md',
  className = '',
  icon = true,
  ariaLabel,
  iconClassName = 'h-[1.15em] w-[1.15em]',
  ...track
}: Props) {
  const msg = message ?? (track.serviceName ? serviceMessage(track.serviceName) : SITE.whatsappDefaultMessage)
  const base =
    variant === 'plain'
      ? ''
      : `inline-flex items-center justify-center rounded-full font-bold transition-colors duration-200 ${SIZES[size]} ${VARIANTS[variant]}`
  return (
    <a
      href={whatsappUrl(msg)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(track)}
      data-wa-location={track.location}
      aria-label={ariaLabel}
      className={`${base} ${className}`}
    >
      {icon && <WhatsAppIcon className={`shrink-0 ${iconClassName}`} />}
      {children}
    </a>
  )
}
