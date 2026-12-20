import { Photo } from '../components/Photo'
import { ServiceCard } from '../components/ServiceCard'
import { Breadcrumbs, ContactSection, CtaBand, FaqSection } from '../components/Sections'
import { WhatsAppLink } from '../components/WhatsAppLink'
import { GENERAL_FAQ } from '../data/content'
import { PASSEIOS, TRANSFERS, TRANSFER_GROUPS, type ServiceCategory } from '../data/services'

const COPY = {
  transfer: {
    eyebrow: 'Transfers',
    title: 'Transfers para Jericoacoara e Rota das Emoções',
    text: 'Fortaleza, Aeroporto de Jericoacoara (JJD), Barreirinhas, Parnaíba e Barra Grande — privativo ou compartilhado, em Hilux ou SW4 com ar-condicionado.',
    image: 'suvConvoy' as const,
  },
  passeio: {
    eyebrow: 'Passeios',
    title: 'Passeios de buggy e 4x4 em Jericoacoara',
    text: 'Rota Leste, Rota Oeste e a Rota das Emoções completa. Dunas, lagoas e praias desertas com motorista local.',
    image: 'buggyGroup' as const,
  },
}

export function ServiceList({ category }: { category: ServiceCategory }) {
  const c = COPY[category]
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-900">
        <Photo image={c.image} priority sizes="100vw" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/65 to-ink-950/30" aria-hidden="true" />
        <div className="container-x flex min-h-[56svh] flex-col justify-end pt-16 pb-12">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: c.eyebrow }]} />
          <span className="eyebrow mt-8 text-sun-400">
            <span className="h-px w-6 bg-current" aria-hidden="true" /> {c.eyebrow}
          </span>
          <h1 className="mt-4 max-w-4xl text-[2.4rem] leading-[1.05] font-semibold text-sand-50 sm:text-6xl">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-sand-100/90">{c.text}</p>
          <WhatsAppLink location="list_hero" size="lg" className="mt-8 self-start" serviceCategory={category}>
            Pedir orçamento no WhatsApp
          </WhatsAppLink>
        </div>
      </section>

      <section className="grain py-20 sm:py-24">
        <div className="container-x">
          {category === 'transfer' ? (
            TRANSFER_GROUPS.map((g) => (
              <div key={g.id} className="mb-16 last:mb-0">
                <div className="mb-6 flex flex-wrap items-baseline gap-3 border-b border-ink-900/10 pb-3">
                  <h2 className="text-3xl font-semibold">{g.title}</h2>
                  <span className="text-sm text-ink-700/70">{g.subtitle}</span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {TRANSFERS.filter((t) => t.group === g.id).map((s) => (
                    <ServiceCard key={s.slug} service={s} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <>
              <h2 className="sr-only">Todos os passeios</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {PASSEIOS.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <ContactSection />
      <FaqSection items={GENERAL_FAQ} />
      <CtaBand />
    </>
  )
}
