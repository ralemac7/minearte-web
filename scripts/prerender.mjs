// Después de compilar, escribe el HTML completo de cada página en dist/.
// Inicio y legal llevan el contenido ya dentro; la tienda es dinámica (Tebex, sesión) y solo lleva sus metadatos.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { PAGES, SITE } from '../src/lib/seo.js'
import { WIKI } from '../src/data/wikiIndex.js'

const template = readFileSync('dist/index.html', 'utf8')
const { render, loadWiki } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
await loadWiki()

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Minearte Survival', url: `${SITE}/`, inLanguage: 'es' },
    {
      '@type': 'Organization',
      name: 'Minearte Survival',
      url: `${SITE}/`,
      logo: `${SITE}/logo.webp`,
      email: 'contacto.minearte@gmail.com',
      sameAs: ['https://discord.minearte.net', 'https://www.twitch.tv/petecuh'],
    },
  ],
}

const swap = (html, regex, value) => {
  if (!regex.test(html)) throw new Error(`Plantilla sin ${regex}`)
  return html.replace(regex, () => value)
}

function build(page, prerender) {
  const meta = PAGES[page]
  const url = SITE + meta.path
  let html = template
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = swap(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(meta.description)}" />`)
  html = swap(html, /<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
  html = swap(html, /<meta property="og:description"[^>]*\/>/, `<meta property="og:description" content="${esc(meta.description)}" />`)
  html = swap(html, /<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${url}" />`)
  html = html.replace('</head>', `    <link rel="canonical" href="${url}" />\n${page === 'inicio' ? `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n` : ''}  </head>`)
  if (prerender) {
    html = swap(html, /<div id="root"><\/div>/, `<div id="root" data-prerendered="true">${render(page)}</div>`)
  }
  return html
}

// la tienda se pinta en el navegador: sin contenido prerenderizado
const jobs = [
  ['inicio', 'dist/index.html', true],
  ['legal', 'dist/legal/index.html', true],
  ['reglas', 'dist/reglas/index.html', true],
  ['postulaciones', 'dist/postulaciones/index.html', true],
  ['tienda', 'dist/tienda/index.html', false],
  ['wiki', 'dist/wiki/index.html', true],
  ...WIKI.map((c) => [`wiki/${c.slug}`, `dist/wiki/${c.slug}/index.html`, true]),
]
for (const [page, file, prerender] of jobs) {
  mkdirSync(file.replace(/\/index\.html$/, ''), { recursive: true })
  writeFileSync(file, build(page, prerender))
  console.log(`prerender ${page} -> ${file}${prerender ? '' : ' (solo metadatos)'}`)
}

// direcciones alternativas: GitHub Pages no tiene redirecciones, así que se sirve una página que reenvía
const redirects = [
  ['normas', '/reglas/'],
  ['discord', 'https://discord.minearte.net'],
  ['instagram', 'https://www.instagram.com/mineartesurv/'],
  ['tiktok', 'https://www.tiktok.com/@minearte.net'],
  ['youtube', 'https://youtube.com/@mineartesurv'],
  ['x', 'https://x.com/MinearteSurv'],
  ['votar','https://www.40servidoresmc.es/minearte-survival/votar'],
]
for (const [from, to] of redirects) {
  mkdirSync(`dist/${from}`, { recursive: true })
  writeFileSync(
    `dist/${from}/index.html`,
    `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Redirigiendo…</title>
    <link rel="canonical" href="${new URL(to, SITE).href}" />
    <script>location.replace('${to}' + location.hash)</script>
    <meta http-equiv="refresh" content="0; url=${to}" />
  </head>
  <body><a href="${to}">Ir a ${to}</a></body>
</html>
`,
  )
  console.log(`redirección /${from}/ -> ${to}`)
}

rmSync('dist-ssr', { recursive: true, force: true })
