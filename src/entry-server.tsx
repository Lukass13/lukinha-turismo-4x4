import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { SITE } from './config/site'
import { STATIC_ROUTES, getSeo, seoToHtml } from './lib/seo'

/** Usado por scripts/prerender.mjs para gerar o HTML estático de cada página. */
export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, head: seoToHtml(getSeo(url)) }
}

export const routes = STATIC_ROUTES
export const siteUrl = SITE.url
