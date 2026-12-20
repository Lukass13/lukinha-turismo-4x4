import { Link } from 'react-router'
import { WhatsAppLink } from '../components/WhatsAppLink'

export function NotFound() {
  return (
    <section className="grain flex min-h-[70svh] items-center py-24">
      <div className="container-x max-w-2xl text-center">
        <p className="font-display text-7xl font-semibold text-lagoon-500">404</p>
        <h1 className="mt-4 text-4xl font-semibold">Essa trilha não leva a lugar nenhum</h1>
        <p className="mt-4 text-lg text-ink-800/75">
          A página que você procura não existe ou mudou de endereço. Que tal voltar para o início ou falar com a gente?
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-ink-900 px-7 py-4 font-bold text-sand-50 hover:bg-ink-800">
            Voltar ao início
          </Link>
          <WhatsAppLink location="404" size="lg">
            Falar no WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}
