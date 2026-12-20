/**
 * Pré-renderização (SSG): gera um HTML completo para cada rota,
 * com <title>, meta tags e dados estruturados próprios — ótimo para SEO
 * e para as páginas de destino do Google Ads. Também gera sitemap.xml,
 * robots.txt e 404.html.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, routes, siteUrl } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const page = (url) => {
  const { html, head } = render(url)
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
}

for (const url of routes) {
  const file = url === '/' ? join(dist, 'index.html') : join(dist, url.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(url))
  console.log('  ✓', url)
}

await writeFile(join(dist, '404.html'), page('/404'))
console.log('  ✓ /404.html')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((u) => {
    const priority = u === '/' ? '1.0' : u.split('/').length === 2 ? '0.9' : '0.8'
    return `  <url><loc>${siteUrl}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`
  })
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)

await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)
console.log('  ✓ sitemap.xml, robots.txt')

await rm(ssrDir, { recursive: true, force: true })
console.log(`\nPré-renderização concluída: ${routes.length} páginas.`)
