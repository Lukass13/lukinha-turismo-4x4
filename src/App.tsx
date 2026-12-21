import { useEffect, useRef } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router'
import { CookieBanner } from './components/CookieBanner'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { track } from './lib/analytics'
import { applySeo, getSeo } from './lib/seo'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { ServiceDetail } from './pages/ServiceDetail'
import { ServiceList } from './pages/ServiceList'

function Layout() {
  const { pathname, hash, key } = useLocation()
  const firstRender = useRef(true)
  const prevPathname = useRef(pathname)

  // SEO a cada troca de página + page_view virtual para o GTM (navegação interna).
  useEffect(() => {
    applySeo(getSeo(pathname))
    if (!firstRender.current) {
      track('virtual_page_view', { page_title: document.title, page_location: window.location.href })
    }
  }, [pathname])

  // Rolagem: âncora (#transfers) ou topo da página.
  // Depende de `key` (muda a cada clique, mesmo para a URL atual): assim "Início" na própria
  // página inicial volta ao topo e um link de seção funciona de novo após rolar a página.
  useEffect(() => {
    const isFirst = firstRender.current
    const samePage = prevPathname.current === pathname
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const smooth: ScrollBehavior = reduceMotion ? 'auto' : 'smooth'
    prevPathname.current = pathname
    // Espera o menu mobile fechar e liberar a rolagem (body overflow) antes de rolar.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        firstRender.current = false
        const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
        if (el) el.scrollIntoView({ behavior: isFirst ? 'auto' : smooth, block: 'start' })
        else if (!isFirst) window.scrollTo({ top: 0, left: 0, behavior: samePage ? smooth : 'instant' })
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  return (
    <>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CookieBanner />
    </>
  )
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="transfers" element={<ServiceList category="transfer" />} />
        <Route path="transfers/:slug" element={<ServiceDetail category="transfer" />} />
        <Route path="passeios" element={<ServiceList category="passeio" />} />
        <Route path="passeios/:slug" element={<ServiceDetail category="passeio" />} />
        <Route path="politica-de-privacidade" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
