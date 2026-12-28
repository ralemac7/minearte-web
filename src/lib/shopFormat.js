export function price(amount, currency = 'EUR') {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency }).format(amount ?? 0)
}

// Las descripciones llegan como HTML desde Tebex: solo se conservan etiquetas de texto.
const ALLOWED = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'UL', 'OL', 'LI', 'A', 'SPAN', 'DIV', 'H1', 'H2', 'H3', 'H4', 'IMG'])

export function cleanHtml(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  doc.body.querySelectorAll('script,style,iframe,object,embed,template').forEach((el) => el.remove())
  doc.body.querySelectorAll('*').forEach((el) => {
    if (!ALLOWED.has(el.tagName)) {
      el.replaceWith(...el.childNodes)
      return
    }
    const href = el.tagName === 'A' ? el.getAttribute('href') : null
    // imágenes de la descripción: solo direcciones https
    const src = el.tagName === 'IMG' ? el.getAttribute('src') : null
    // de las imágenes se conservan las medidas, para saber si son apaisadas o verticales
    const size = el.tagName === 'IMG' ? ['width', 'height'].map((n) => [n, el.getAttribute(n)]) : []
    ;[...el.attributes].forEach((attr) => el.removeAttribute(attr.name))
    if (el.tagName === 'IMG') {
      if (!src || !/^https:\/\//i.test(src)) return el.remove()
      el.setAttribute('src', src)
      el.setAttribute('alt', '')
      el.setAttribute('loading', 'lazy')
      for (const [n, v] of size) if (/^\d+$/.test(v ?? '')) el.setAttribute(n, v)
    }
    if (href && /^https?:\/\//i.test(href)) {
      el.setAttribute('href', href)
      el.setAttribute('target', '_blank')
      el.setAttribute('rel', 'noopener noreferrer')
    }
  })
  // en el editor de Tebex cada cual usa un nivel de título distinto: todos se tratan igual
  doc.body.querySelectorAll('h1,h2,h3').forEach((el) => {
    const h4 = doc.createElement('h4')
    h4.append(...el.childNodes)
    el.replaceWith(h4)
  })
  return doc.body.innerHTML
}
