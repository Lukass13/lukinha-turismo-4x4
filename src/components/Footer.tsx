import { Link } from 'react-router'
import { Mail, MapPin } from 'lucide-react'
import { SITE } from '../config/site'
import { PASSEIOS, TRANSFERS, servicePath } from '../data/services'
import { formatPhone } from '../lib/whatsapp'
import { InstagramIcon } from './Icons'
import { Logo } from './Logo'
import { WhatsAppLink } from './WhatsAppLink'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink-950 text-sand-200">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Logo sizes="192px" className="h-28 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sand-200/75">
            Transfers e passeios em 4x4 e buggy por Jericoacoara, Fortaleza e toda a Rota das Emoções.
          </p>
          {SITE.instagram && (
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sand-50 hover:text-sun-400"
            >
              <InstagramIcon className="h-5 w-5" /> Instagram
            </a>
          )}
        </div>

        <FooterList title="Transfers" items={TRANSFERS.map((s) => ({ label: s.title, to: servicePath(s) }))} />
        <FooterList title="Passeios" items={PASSEIOS.map((s) => ({ label: s.title, to: servicePath(s) }))} />

        <div>
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-sun-400 uppercase">Atendimento</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <WhatsAppLink location="footer" variant="plain" className="inline-flex items-center gap-2 font-semibold text-sand-50 hover:text-sun-400">
                {SITE.whatsappNumber ? formatPhone(SITE.whatsappNumber) : 'Fale pelo WhatsApp'}
              </WhatsAppLink>
            </li>
            {SITE.email && (
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-sun-400">
                  <Mail className="h-4 w-4" /> {SITE.email}
                </a>
              </li>
            )}
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {SITE.address || SITE.region}
            </li>
            <li>
              <Link to="/#sobre" className="hover:text-sun-400">Sobre a {SITE.shortName}</Link>
            </li>
            <li>
              <Link to="/#faq" className="hover:text-sun-400">Perguntas frequentes</Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" className="hover:text-sun-400">Política de Privacidade</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/8">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-sand-200/60 sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>
            © {year} {SITE.name}. Todos os direitos reservados.
            {SITE.cnpj && <> CNPJ {SITE.cnpj}.</>}
          </p>
          <p>Jericoacoara · Ceará · Brasil</p>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-sun-400 uppercase">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="transition-colors hover:text-sun-400">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
