import { useParams } from 'react-router'
import { Car, Check, Clock, Info, Lightbulb } from 'lucide-react'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'
import { Breadcrumbs, ContactSection, FaqList } from '../components/Sections'
import { WhatsAppLink } from '../components/WhatsAppLink'
import { CATEGORY_PATH, SERVICES, findService, type ServiceCategory } from '../data/services'
import { NotFound } from './NotFound'

export function ServiceDetail({ category }: { category: ServiceCategory }) {
  const { slug = '' } = useParams()
  const s = findService(category, slug)
  if (!s) return <NotFound />

  const listLabel = category === 'transfer' ? 'Transfers' : 'Passeios'
  const related = SERVICES.filter((x) => x.category === category && x.slug !== s.slug).slice(0, 3)
  const track = { serviceName: s.waName, serviceCategory: s.category }

  return (
    <>
      {/* Cabeçalho do serviço */}
      <section className="relative isolate overflow-hidden bg-ink-900">
        <Photo
          image={s.image}
          priority
          sizes="100vw"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/25"
          aria-hidden="true"
        />
        <div className="container-x flex min-h-[68svh] flex-col justify-end pt-16 pb-12">
          <Breadcrumbs
            items={[{ label: 'Início', to: '/' }, { label: listLabel, to: CATEGORY_PATH[category] }, { label: s.title }]}
          />
          <span className="eyebrow mt-8 text-sun-400">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            {category === 'transfer' ? 'Transfer' : 'Passeio em Jericoacoara'}
          </span>
          <h1 className="mt-4 max-w-4xl text-[2.5rem] leading-[1.04] font-semibold text-sand-50 sm:text-6xl">
            {s.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand-100/90 sm:text-xl">{s.tagline}</p>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-sand-50">
            <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/15 backdrop-blur">
              <Clock className="h-4 w-4 text-sun-400" aria-hidden="true" /> {s.duration}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/15 backdrop-blur">
              <Car className="h-4 w-4 text-sun-400" aria-hidden="true" /> {s.vehicle}
            </li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="detail_hero" size="lg" {...track}>
              Pedir orçamento no WhatsApp
            </WhatsAppLink>
            <a
              href="#roteiro"
              className="inline-flex items-center justify-center rounded-full border border-sand-50/40 px-7 py-4 font-bold text-sand-50 hover:bg-sand-50/10"
            >
              Ver o roteiro
            </a>
          </div>
        </div>
      </section>

      {/* Apresentação + roteiro */}
      <section id="roteiro" className="grain py-20 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.25fr_0.9fr]">
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-ink-800/85">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-16">
              <SectionHeading eyebrow="O caminho" title="Roteiro" text="Cada saída é ajustada ao dia, à maré e ao seu grupo." />
              <ol className="relative mt-10 space-y-8 border-l-2 border-dashed border-lagoon-300 pl-8">
                {s.route.map((r, i) => (
                  <li key={r.title} className="reveal relative">
                    <span className="absolute top-0 -left-[3.05rem] grid h-10 w-10 place-items-center rounded-full bg-lagoon-600 font-display font-semibold text-white ring-4 ring-sand-50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-sans text-lg font-bold">{r.title}</h3>
                    <p className="mt-1 text-ink-800/75">{r.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Coluna lateral */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink-900/5">
              <h2 className="flex items-center gap-2 font-sans text-lg font-bold">
                <Check className="h-5 w-5 text-lagoon-600" aria-hidden="true" /> O que está incluído
              </h2>
              <ul className="mt-4 space-y-2.5">
                {s.included.map((t) => (
                  <li key={t} className="flex gap-2.5 text-ink-800/85">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-lagoon-600" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <h2 className="mt-7 flex items-center gap-2 font-sans text-lg font-bold">
                <Info className="h-5 w-5 text-sun-600" aria-hidden="true" /> Confirmado no atendimento
              </h2>
              <ul className="mt-4 space-y-2.5">
                {s.toConfirm.map((t) => (
                  <li key={t} className="flex gap-2.5 text-ink-800/85">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <WhatsAppLink location="detail_sidebar" className="mt-8 w-full" {...track}>
                Consultar valores
              </WhatsAppLink>
            </div>

            <div className="rounded-3xl bg-sand-100 p-7">
              <h2 className="flex items-center gap-2 font-sans text-lg font-bold">
                <Lightbulb className="h-5 w-5 text-sun-600" aria-hidden="true" /> Bom saber
              </h2>
              <ul className="mt-4 space-y-2.5">
                {s.goodToKnow.map((t) => (
                  <li key={t} className="flex gap-2.5 text-ink-800/85">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lagoon-500" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Dúvidas do roteiro */}
      <section aria-labelledby="duvidas-title" className="bg-sand-100 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <SectionHeading id="duvidas-title" eyebrow="Dúvidas" title={`Sobre: ${s.title}`} />
          <FaqList items={s.faq} />
        </div>
      </section>

      <ContactSection
        defaultService={s.waName}
        title={category === 'transfer' ? 'Monte sua viagem em um minuto' : 'Monte seu passeio em um minuto'}
      />

      {/* Relacionados */}
      <section aria-labelledby="relacionados-title" className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading id="relacionados-title" eyebrow="Mais opções" title="Também pode te interessar" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ServiceCard key={r.slug} service={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
