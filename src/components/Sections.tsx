import { Link } from 'react-router'
import { ChevronRight, Plus } from 'lucide-react'
import { GENERAL_FAQ } from '../data/content'
import { Photo } from './Photo'
import { QuoteForm } from './QuoteForm'
import { SectionHeading } from './SectionHeading'
import { WhatsAppLink } from './WhatsAppLink'

/** Lista de perguntas em acordeão (nativo, acessível, sem JS). */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink-900/10 rounded-3xl bg-white px-6 shadow-card ring-1 ring-ink-900/5 sm:px-8">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[1.02rem] font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              className="h-5 w-5 shrink-0 text-lagoon-600 transition-transform duration-300 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-6 leading-relaxed text-ink-800/80">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export function FaqSection({ items = GENERAL_FAQ, title = 'Perguntas frequentes' }: { items?: { q: string; a: string }[]; title?: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr]">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="Antes de viajar"
            title={title}
            text="Não encontrou sua dúvida? Chama no WhatsApp — a resposta é rápida."
          />
          <WhatsAppLink location="faq" variant="outline-dark" className="mt-8">
            Tirar dúvida no WhatsApp
          </WhatsAppLink>
        </div>
        <FaqList items={items} />
      </div>
    </section>
  )
}

/** Seção de orçamento com formulário. */
export function ContactSection({
  defaultService,
  title = 'Monte sua viagem em um minuto',
}: {
  defaultService?: string
  title?: string
}) {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden bg-ink-900 py-20 sm:py-28">
      <Photo
        image="sunsetJeri"
        decorative
        sizes="100vw"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-900/95 to-ink-900/70" aria-hidden="true" />
      <div className="container-x relative grid items-start gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            id="contato-title"
            tone="light"
            eyebrow="Orçamento direto"
            title={title}
            text="Preencha os dados e a nossa equipe responde pelo WhatsApp com o orçamento do seu transfer ou passeio."
          />
          <ul className="mt-8 space-y-3 text-sand-100/85">
            {['Sem compromisso', 'Resposta direto no WhatsApp', 'Roteiros ajustados ao seu grupo'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-lagoon-500/20 text-lagoon-300">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-sand-50 p-6 shadow-card sm:p-9">
          <QuoteForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  )
}

/** Faixa final de chamada para ação. */
export function CtaBand() {
  return (
    <section className="bg-sand-100">
      <div className="container-x py-16">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-lagoon-600 px-7 py-12 sm:px-14">
          <div
            className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-sun-400/30 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-tight font-semibold text-white sm:text-4xl">
                Sua próxima aventura no litoral nordestino começa com uma mensagem.
              </h2>
              <p className="mt-3 text-lg text-lagoon-50/90">
                Conte para a gente as datas e o tamanho do grupo. A gente cuida do caminho.
              </p>
            </div>
            <WhatsAppLink location="cta_band" size="lg" className="shrink-0">
              Chamar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Você está em" className="text-sm text-sand-100/80">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            {it.to ? (
              <Link to={it.to} className="hover:text-sun-400">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-sand-50">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
