import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { SITE } from '../config/site'
import { setConsent } from '../lib/analytics'

/** Banner LGPD — só aparece quando o Google Tag Manager está configurado. */
export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!SITE.gtmId) return
    try {
      if (!localStorage.getItem('lk_consent')) setShow(true)
    } catch {
      setShow(true)
    }
  }, [])

  if (!show) return null

  const choose = (granted: boolean) => {
    setConsent(granted)
    setShow(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-xl rounded-2xl bg-ink-900 p-5 text-sm text-sand-100 shadow-card ring-1 ring-white/10 sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <p>
        Usamos cookies para medir o desempenho do site e de nossos anúncios. Você pode aceitar ou recusar.{' '}
        <Link to="/politica-de-privacidade" className="font-semibold text-sun-400 underline underline-offset-2">
          Saiba mais
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-full bg-sun-400 px-5 py-2 font-bold text-ink-950 hover:bg-sun-300"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-full px-5 py-2 font-bold text-sand-100 ring-1 ring-white/25 hover:bg-white/10"
        >
          Recusar
        </button>
      </div>
    </div>
  )
}
