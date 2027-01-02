// Convierte wiki.md en el HTML de cada categoría. Se carga solo al entrar en la wiki.
//
// Para actualizar la wiki: editar wiki.md. Para añadir una captura: guardarla en img/ con el nombre
// que indica su comentario "CAPTURA" (vale .png, .jpg o .webp) y aparece sola en su sitio.
import { marked } from 'marked'
import source from './wiki.md?raw'
import { WIKI } from '../data/wikiIndex'

const files = import.meta.glob('./img/*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' })
const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.slice('./img/'.length).replace(/\.\w+$/, ''), url]),
)

const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const plain = (html) => html.replace(/<[^>]+>/g, '')

// los enlaces internos del documento (#protecciones, #economía) van a la página de cada categoría
const anchors = { 'ayuda-y-preguntas-frecuentes': 'ayuda', 'rangos-y-tienda-web': 'rangos-y-tienda' }

const symbols = { '◆': 'gema', '❖': 'runa' }
const rarities = { C: 'comun', R: 'rara', É: 'epica', L: 'legendaria' }

const markdown = source
  .replace(/\r/g, '')
  // las capturas que aún no existen no se muestran
  .replace(/<!--\s*CAPTURA[\s\S]*?(!\[[^\]]*\]\(img\/([\w-]+)\.\w+\))\s*-->/g, (_, image, name) =>
    images[name] ? image : '',
  )
  .replace(/<!--[\s\S]*?-->/g, '')

function toHtml(body) {
  const sections = []
  const html = marked
    .parse(body, { gfm: true })
    .replace(/<h3>([\s\S]*?)<\/h3>/g, (_, inner) => {
      const id = slugify(plain(inner))
      sections.push({ id, title: plain(inner) })
      return `<h2 id="${id}">${inner}</h2>`
    })
    .replace(/<h4>([\s\S]*?)<\/h4>/g, '<h3>$1</h3>')
    .replace(/<table>/g, '<div class="wiki-tabla"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<img src="img\/([\w-]+)\.\w+" alt="([^"]*)">/g, (_, name, alt) =>
      images[name]
        ? `<a href="${images[name]}" target="_blank" rel="noopener" title="Ver en grande"><img src="${images[name]}" alt="${alt}" loading="lazy"></a>`
        : '',
    )
    .replace(/href="#([^"]+)"/g, (_, anchor) => {
      const slug = slugify(decodeURIComponent(anchor))
      return `href="/wiki/${anchors[slug] ?? slug}/"`
    })
    .replace(/href="https:\/\/tienda\.minearte\.net\/?"/g, 'href="/tienda/"')
    .replace(/href="(https?:[^"]+)"/g, 'href="$1" target="_blank" rel="noopener noreferrer"')
    .replace(/(<hr>\s*)+$/, '')
    // monedas, gemas, runas y rarezas con su color, como en el juego
    // la moneda se dibuja con CSS: el carácter ⛁ no se ve bien en casi ningún tipo de letra
    .replace(/⛁/g, '<span class="moneda" role="img" aria-label="monedas"></span>')
    .replace(/[◆❖]/g, (symbol) => `<span class="simbolo ${symbols[symbol]}">${symbol}</span>`)
    .replace(/<td>(?=(?:<strong>)?(Común|Comunes|Rara|Épic[oa]s?|Legendari[oa]s?)(?:<\/strong>)?<\/td>)/g, (_, rarity) => `<td class="${rarities[rarity[0]]}">`)
  return { html, sections }
}

// cada "## " es una categoría; lo anterior al primero es la portada del documento
const parts = markdown.split(/^## .*$/m).slice(1)

export default Object.fromEntries(
  WIKI.map((category, index) => {
    // la cabecera ya lleva el título dibujado: se saca del texto y se pinta aparte
    let header = null
    const body = (parts[index] ?? '').replace(/!\[[^\]]*\]\(img\/(cab-[\w-]+)\.\w+\)/, (_, name) => {
      header = images[name]
      return ''
    })
    return [category.slug, { header, ...toHtml(body) }]
  }),
)
