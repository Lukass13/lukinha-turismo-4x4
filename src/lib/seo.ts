import { SITE } from '../config/site'
import { GENERAL_FAQ } from '../data/content'
import { IMAGES } from '../data/images'
import { CATEGORY_PATH, SERVICES, findService, servicePath, type Service } from '../data/services'
import { imageUrl, ogImage } from './image'

export type SeoData = {
  title: string
  description: string
  path: string
  image: string
  noindex?: boolean
  preloadImage?: string
  preloadSrcSet?: string
  jsonLd: Record<string, unknown>[]
}

/** Todas as rotas públicas (usadas no prerender e no sitemap). */
export const STATIC_ROUTES = [
  '/',
  '/transfers',
  '/passeios',
  ...SERVICES.map(servicePath),
  '/politica-de-privacidade',
]

const abs = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`

const businessId = `${SITE.url}/#empresa`

function businessLd(): Record<string, unknown> {
  const sameAs = [SITE.instagram].filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': businessId,
    name: SITE.name,
    url: abs('/'),
    logo: abs('/images/logo.png'),
    image: ogImage(IMAGES.hero),
    description:
      'Transfers e passeios em veículos 4x4 e buggy em Jericoacoara, Fortaleza e na Rota das Emoções.',
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    ...(SITE.whatsappNumber ? { telephone: `+${SITE.whatsappNumber}` } : {}),
    ...(SITE.email ? { email: SITE.email } : {}),
    ...(SITE.address
      ? { address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressRegion: 'CE', addressCountry: 'BR' } }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}

function faqLd(items: { q: string; a: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

function breadcrumbLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  }
}

function serviceLd(s: Service): Record<string, unknown> {
  const base = {
    '@context': 'https://schema.org',
    name: s.title,
    description: s.seoDescription,
    url: abs(servicePath(s)),
    image: imageUrl(IMAGES[s.image].src, 1200, 630),
    provider: { '@id': businessId },
  }
  if (s.category === 'passeio') {
    return {
      ...base,
      '@type': 'TouristTrip',
      touristType: 'Turismo de aventura',
      itinerary: {
        '@type': 'ItemList',
        itemListElement: s.route.map((r, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'TouristAttraction', name: r.title },
        })),
      },
    }
  }
  return { ...base, '@type': 'Service', serviceType: 'Transfer', areaServed: SITE.areaServed }
}

const withBrand = (t: string) => `${t} | ${SITE.name}`

export function getSeo(pathname: string): SeoData {
  const path = pathname.replace(/\/+$/, '') || '/'
  const business = businessLd()

  if (path === '/') {
    return {
      title: `${SITE.name} | Transfers e passeios 4x4 em Jericoacoara`,
      description:
        'Transfers e passeios em Jericoacoara com Hilux, SW4 e buggy. Fortaleza, Aeroporto JJD, Barreirinhas, Parnaíba, Barra Grande e Rota das Emoções. Orçamento rápido no WhatsApp.',
      path,
      image: ogImage(IMAGES.hero),
      preloadImage: IMAGES.hero.src,
      preloadSrcSet: IMAGES.hero.srcSet,
      jsonLd: [
        business,
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE.name,
          url: abs('/'),
          inLanguage: 'pt-BR',
          publisher: { '@id': businessId },
        },
        faqLd(GENERAL_FAQ),
      ],
    }
  }

  if (path === '/transfers' || path === '/passeios') {
    const isT = path === '/transfers'
    const name = isT ? 'Transfers' : 'Passeios'
    return {
      title: withBrand(
        isT ? 'Transfers para Jericoacoara e Rota das Emoções' : 'Passeios de buggy e 4x4 em Jericoacoara',
      ),
      description: isT
        ? 'Transfers privativos e compartilhados: Fortaleza ⇄ Jericoacoara, Aeroporto JJD, Barreirinhas, Parnaíba e Barra Grande, em Hilux ou SW4 com ar. Orçamento no WhatsApp.'
        : 'Passeios em Jericoacoara de buggy ou 4x4: Rota Leste, Rota Oeste e Rota das Emoções, com motorista local. Solicite orçamento pelo WhatsApp.',
      path,
      image: imageUrl(IMAGES[isT ? 'suvConvoy' : 'buggyGroup'].src, 1200, 630),
      jsonLd: [business, breadcrumbLd([{ name: 'Início', path: '/' }, { name, path }])],
    }
  }

  const m = path.match(/^\/(transfers|passeios)\/([a-z0-9-]+)$/)
  if (m) {
    const category = m[1] === 'transfers' ? 'transfer' : 'passeio'
    const s = findService(category, m[2])
    if (s) {
      const listName = category === 'transfer' ? 'Transfers' : 'Passeios'
      return {
        title: withBrand(s.seoTitle),
        description: s.seoDescription,
        path,
        image: imageUrl(IMAGES[s.image].src, 1200, 630),
        preloadImage: IMAGES[s.image].src,
        jsonLd: [
          business,
          serviceLd(s),
          breadcrumbLd([
            { name: 'Início', path: '/' },
            { name: listName, path: CATEGORY_PATH[category] },
            { name: s.title, path },
          ]),
          faqLd(s.faq),
        ],
      }
    }
  }

  if (path === '/politica-de-privacidade') {
    return {
      title: withBrand('Política de Privacidade'),
      description: `Como a ${SITE.name} trata os dados pessoais e cookies dos visitantes do site, conforme a LGPD.`,
      path,
      image: ogImage(IMAGES.hero),
      jsonLd: [business],
    }
  }

  return {
    title: withBrand('Página não encontrada'),
    description: 'A página que você procura não existe ou mudou de endereço.',
    path,
    image: ogImage(IMAGES.hero),
    noindex: true,
    jsonLd: [],
  }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Serializa JSON-LD com segurança para dentro de <script>. */
const ldJson = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

/** Gera as tags de <head> (usado no prerender/SSG). */
export function seoToHtml(seo: SeoData): string {
  const url = abs(seo.path)
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(seo.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  if (seo.preloadSrcSet) {
    tags.push(
      `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${esc(seo.preloadSrcSet)}" imagesizes="100vw" />`,
    )
  } else if (seo.preloadImage?.startsWith('https://images.unsplash.com/')) {
    const set = [480, 768, 1080, 1440, 1920].map((w) => `${imageUrl(seo.preloadImage!, w)} ${w}w`).join(', ')
    tags.push(
      `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${esc(set)}" imagesizes="100vw" />`,
    )
  }
  for (const ld of seo.jsonLd) tags.push(`<script type="application/ld+json">${ldJson(ld)}</script>`)
  return tags.join('\n    ')
}

/** Atualiza o <head> no navegador ao trocar de página (SPA). */
export function applySeo(seo: SeoData): void {
  document.title = seo.title
  const url = abs(seo.path)
  const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.content = content
  }
  setMeta('name', 'description', seo.description)
  setMeta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  setMeta('property', 'og:title', seo.title)
  setMeta('property', 'og:description', seo.description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', seo.image)

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url

  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove())
  for (const ld of seo.jsonLd) {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.textContent = JSON.stringify(ld)
    document.head.appendChild(s)
  }
}
