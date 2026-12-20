import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * Injeta o Google Tag Manager somente quando VITE_GTM_ID estiver definido.
 * O Consent Mode v2 (padrão "negado") é configurado em index.html antes do GTM.
 */
function googleTagManager(gtmId: string): Plugin {
  return {
    name: 'google-tag-manager',
    transformIndexHtml() {
      if (!/^GTM-[A-Z0-9]+$/.test(gtmId)) return []
      return [
        {
          tag: 'script',
          injectTo: 'head',
          children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
        },
        {
          tag: 'noscript',
          injectTo: 'body-prepend',
          children: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
        },
      ]
    },
  }
}

/** No `npm run preview`, serve /rota → dist/rota/index.html (igual à Vercel). */
function prerenderedPreview(): Plugin {
  return {
    name: 'prerendered-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [path, query] = (req.url ?? '/').split('?')
        if (path !== '/' && !/\.[a-z0-9]+$/i.test(path)) {
          const file = resolve('dist', `.${path.replace(/\/$/, '')}`, 'index.html')
          req.url = existsSync(file)
            ? `${path.replace(/\/$/, '')}/index.html${query ? `?${query}` : ''}`
            : '/404.html'
        }
        next()
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), tailwindcss(), googleTagManager(env.VITE_GTM_ID ?? ''), prerenderedPreview()],
    build: {
      cssCodeSplit: true,
      sourcemap: false,
    },
  }
})
