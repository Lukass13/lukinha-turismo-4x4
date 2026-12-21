import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NAV } from '../config/site'
import { PASSEIOS, TRANSFERS, servicePath } from '../data/services'
import { Logo } from './Logo'
import { WhatsAppLink } from './WhatsAppLink'

const MENUS = { transfer: TRANSFERS, passeio: PASSEIOS }

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Fecha o menu ao navegar (inclusive ao clicar de novo no link da página/seção atual).
  useEffect(() => setOpen(false), [location.key])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Trava a rolagem da página com o menu mobile aberto + fecha com Esc.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
    <header
      className={`sticky top-0 z-50 bg-ink-900/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)]' : ''
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded focus:bg-sun-400 focus:px-3 focus:py-2 focus:text-ink-950"
      >
        Pular para o conteúdo
      </a>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="Lukinha Turismo 4x4 — página inicial" className="shrink-0">
          <Logo priority sizes="112px" className="h-[4.25rem] w-auto lg:h-[4.5rem]" />
        </Link>

        {/* Navegação desktop */}
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to} className="group relative">
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-semibold text-sand-100 transition-colors hover:bg-white/8 hover:text-white"
                >
                  {item.label}
                  {item.menu && (
                    <ChevronDown className="h-4 w-4 opacity-70 transition-transform group-hover:rotate-180" />
                  )}
                </Link>
                {item.menu && (
                  <div className="invisible absolute top-full left-1/2 w-80 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-2xl bg-sand-50 p-2 text-ink-900 shadow-card ring-1 ring-ink-900/5">
                      {MENUS[item.menu].map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={servicePath(s)}
                            className="block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-lagoon-50 hover:text-lagoon-700"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-ink-900/8 pt-1">
                        <Link
                          to={item.page}
                          className="block rounded-xl px-4 py-2.5 text-sm font-bold text-lagoon-600 hover:bg-lagoon-50"
                        >
                          Ver todos os {item.label.toLowerCase()} →
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <WhatsAppLink location="header" size="sm">
              Falar no WhatsApp
            </WhatsAppLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-sand-50 ring-1 ring-white/15 transition hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </header>

      {/* Menu mobile (fora do <header>: o backdrop-blur criaria um contêiner para o "fixed") */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto overscroll-contain bg-ink-900 lg:hidden"
      >
        <nav aria-label="Menu mobile" className="container-x flex min-h-full flex-col py-6">
          <ul className="divide-y divide-white/8">
            {NAV.map((item) =>
              item.menu ? (
                <li key={item.to}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-2xl text-sand-50">
                      {item.label}
                      <ChevronDown className="h-5 w-5 text-sun-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="space-y-1 pb-4">
                      {MENUS[item.menu].map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={servicePath(s)}
                            className="block rounded-lg px-3 py-2.5 font-semibold text-sand-100 hover:bg-white/5"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link to={item.page} className="block px-3 py-2.5 font-bold text-sun-400">
                          Ver todos →
                        </Link>
                      </li>
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.to}>
                  <Link to={item.to} className="block py-4 font-display text-2xl text-sand-50">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-auto pt-8">
            <WhatsAppLink location="mobile_menu" size="lg" className="w-full">
              Pedir orçamento no WhatsApp
            </WhatsAppLink>
          </div>
        </nav>
      </div>
    </>
  )
}
