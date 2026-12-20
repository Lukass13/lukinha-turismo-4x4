import { Link } from 'react-router'
import { ArrowDown, ArrowRight, Quote } from 'lucide-react'
import { ICONS } from '../components/Icons'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'
import { ContactSection, CtaBand, FaqSection } from '../components/Sections'
import { WhatsAppLink } from '../components/WhatsAppLink'
import { FEATURES, FLEET, STEPS, TESTIMONIALS, TRUST_ITEMS } from '../data/content'
import { GALLERY, IMAGES } from '../data/images'
import { PASSEIOS, TRANSFERS, TRANSFER_GROUPS } from '../data/services'

export function Home() {
  return (
    <>
      <Hero />
      <TransfersSection />
      <PasseiosSection />
      <AboutSection />
      <StepsSection />
      <GallerySection />
      {TESTIMONIALS.length > 0 && <TestimonialsSection />}
      <ContactSection />
      <FaqSection />
      <CtaBand />
    </>
  )
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-end overflow-hidden bg-ink-900">
      <Photo
        image="hero"
        priority
        sizes="100vw"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/20"
        aria-hidden="true"
      />
      <div className="container-x pt-24 pb-10 sm:pb-14">
        <span className="eyebrow text-sun-400">
          <span className="h-px w-6 bg-current" aria-hidden="true" /> Jericoacoara · Ceará
        </span>
        <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] font-semibold text-sand-50 sm:text-6xl lg:text-[5.2rem]">
          Transfers e passeios 4x4 em <em className="font-medium text-sun-400 italic">Jericoacoara</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-100/90 sm:text-xl">
          De Fortaleza ou do Aeroporto de Jericoacoara até a sua pousada — e de Jeri para os Lençóis
          Maranhenses. Hilux, SW4 e buggy com motorista local.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink location="hero" size="lg">
            Pedir orçamento no WhatsApp
          </WhatsAppLink>
          <Link
            to="/#transfers"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-50/40 px-7 py-4 font-bold text-sand-50 transition-colors hover:bg-sand-50/10"
          >
            Ver transfers e passeios <ArrowDown className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-3 border-t sm:grid-cols-2 border-white/15 pt-6 pr-16 text-sm font-semibold text-sand-100 sm:pr-0 lg:grid-cols-4">
          {TRUST_ITEMS.map((t) => {
            const Icon = ICONS[t.icon]
            return (
              <li key={t.label} className="flex items-center gap-2.5">
                <Icon className="h-5 w-5 shrink-0 text-sun-400" aria-hidden="true" />
                {t.label}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function TransfersSection() {
  return (
    <section id="transfers" aria-labelledby="transfers-title" className="grain py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="transfers-title"
            eyebrow="Transfers"
            title="Chegue em Jeri sem preocupação"
            text="Escolha o trajeto. A gente cuida do resto, do desembarque até a porta da pousada."
          />
          <Link
            to="/transfers"
            className="inline-flex items-center gap-2 self-start font-bold text-lagoon-700 hover:text-lagoon-600 lg:self-end"
          >
            Ver todos os transfers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {TRANSFER_GROUPS.map((g) => (
          <div key={g.id} className="mt-14">
            <div className="mb-6 flex items-baseline gap-3 border-b border-ink-900/10 pb-3">
              <h3 className="text-2xl font-semibold">{g.title}</h3>
              <span className="text-sm text-ink-700/70">{g.subtitle}</span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TRANSFERS.filter((t) => t.group === g.id).map((s) => (
                <ServiceCard key={s.slug} service={s} headingLevel={3} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PasseiosSection() {
  return (
    <section id="passeios" aria-labelledby="passeios-title" className="bg-sand-100 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="passeios-title"
            eyebrow="Passeios"
            title="Dias que viram memória"
            text="Dunas, lagoas e praias desertas de buggy ou de 4x4, com saída de Jericoacoara e motorista local."
          />
          <Link
            to="/passeios"
            className="inline-flex items-center gap-2 self-start font-bold text-lagoon-700 hover:text-lagoon-600 lg:self-end"
          >
            Ver todos os passeios <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PASSEIOS.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="overflow-hidden rounded-[2rem] shadow-card">
            <Photo
              image="sunsetJeri"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[16/11] h-full w-full lg:aspect-[4/5]"
              width={1000}
              height={1250}
            />
          </div>
          <div className="absolute -right-3 -bottom-6 hidden w-56 overflow-hidden rounded-3xl border-[6px] border-sand-50 shadow-card sm:block lg:-right-8">
            <Photo image="buggyDune" sizes="240px" className="aspect-square w-full" width={400} height={400} />
          </div>
        </div>
        <div>
          <SectionHeading
            id="sobre-title"
            eyebrow="O jeito Lukinha"
            title="A melhor rota muda com o vento e a maré"
            text="Por isso o nosso atendimento é pessoal. Conhecemos a estrada, as dunas e as lagoas, e indicamos o que faz sentido para o seu grupo — sem roteiro engessado."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((f) => {
              const Icon = ICONS[f.icon]
              return (
                <li key={f.title} className="reveal">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lagoon-50 text-lagoon-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-bold">{f.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-800/75">{f.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Frota */}
      <div className="container-x mt-24">
        <div className="mb-8 flex items-baseline gap-3 border-b border-ink-900/10 pb-3">
          <h3 className="text-2xl font-semibold">Nossa frota</h3>
          <span className="text-sm text-ink-700/70">Veículos para cada tipo de viagem</span>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {FLEET.map((v) => (
            <li key={v.name} className="reveal group relative overflow-hidden rounded-3xl bg-ink-900">
              <Photo
                image={v.image}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/30 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h4 className="font-display text-2xl font-semibold text-sand-50">{v.name}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-sand-100/85">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function StepsSection() {
  return (
    <section aria-labelledby="como-funciona" className="bg-ink-900 py-20 text-sand-50 sm:py-24">
      <div className="container-x">
        <SectionHeading id="como-funciona" tone="light" eyebrow="Como funciona" title="Reservar é simples" align="center" />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
              <span className="font-display text-5xl font-semibold text-sun-400">0{i + 1}</span>
              <h3 className="mt-4 font-sans text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-sand-100/75">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <WhatsAppLink location="steps" size="lg">
            Começar pelo WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}

function GallerySection() {
  return (
    <section aria-labelledby="galeria-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="galeria-title"
          eyebrow="Cenários"
          title="O litoral que espera por você"
          text="Jericoacoara, Lençóis Maranhenses, Delta do Parnaíba e as dunas do caminho."
          align="center"
        />
        <ul className="mt-12 grid grid-flow-row-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {GALLERY.map((key, i) => (
            <li
              key={key}
              className={`reveal overflow-hidden rounded-2xl ${i === 0 || i === 5 ? 'row-span-2' : ''} ${
                i === 3 ? 'md:col-span-2' : ''
              }`}
            >
              <Photo
                image={key}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="h-full w-full transition-transform duration-700 hover:scale-105"
              />
            </li>
          ))}
        </ul>
        <p className="sr-only">Imagens: {GALLERY.map((k) => IMAGES[k].alt).join('; ')}.</p>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="bg-sand-100 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="depoimentos-title" eyebrow="Depoimentos" title="Quem já viajou com a gente" align="center" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.author + t.text} className="reveal rounded-3xl bg-white p-8 shadow-card">
              <Quote className="h-8 w-8 text-sun-500" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-xl leading-snug">“{t.text}”</blockquote>
              <p className="mt-5 text-sm font-bold">
                {t.author}
                {t.city && <span className="font-normal text-ink-700/70"> · {t.city}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
