// El contenido de la wiki pesa bastante: va en un archivo aparte que solo se descarga al entrar en ella.
let content = null

export const isWiki = (page) => page === 'wiki' || page.startsWith('wiki/')

export async function loadWiki() {
  content ??= (await import('../wiki/content.js')).default
}

export const getWiki = () => content
