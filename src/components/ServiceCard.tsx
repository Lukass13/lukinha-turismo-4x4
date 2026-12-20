import { Link } from 'react-router'
import { ArrowRight, Car, Clock } from 'lucide-react'
import { servicePath, type Service } from '../data/services'
import { Photo } from './Photo'
import { WhatsAppLink } from './WhatsAppLink'

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const to = servicePath(service)
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-900/5">
      <Link to={to} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Photo
          image={service.image}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ink-900/80 px-3 py-1 text-[0.7rem] font-bold tracking-[0.14em] text-sand-50 uppercase backdrop-blur">
          {service.category === 'transfer' ? 'Transfer' : 'Passeio'}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <H className="text-[1.4rem] leading-tight font-semibold">
          <Link to={to} className="hover:text-lagoon-700">
            {service.title}
          </Link>
        </H>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.82rem] font-semibold text-ink-700">
          <li className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-lagoon-600" aria-hidden="true" />
            <span className="sr-only">Duração:</span> {service.duration}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Car className="h-4 w-4 text-lagoon-600" aria-hidden="true" />
            <span className="sr-only">Veículo:</span> {service.vehicle}
          </li>
        </ul>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-800/80">{service.tagline}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <WhatsAppLink
            location="card"
            serviceName={service.waName}
            serviceCategory={service.category}
            size="sm"
            ariaLabel={`Pedir orçamento no WhatsApp: ${service.title}`}
          >
            Pedir orçamento
          </WhatsAppLink>
          <Link
            to={to}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-ink-900 transition-colors hover:text-lagoon-700"
            aria-label={`Ver detalhes: ${service.title}`}
          >
            Ver detalhes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
