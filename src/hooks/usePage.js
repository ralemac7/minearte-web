// Navegación entre páginas sin recargar, con un fundido (View Transitions).
// Las URL siguen siendo reales (/, /tienda/, /legal/): al entrar directo o recargar funciona igual.
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { applyMeta, pageOf } from '../lib/seo'
import { isWiki, loadWiki } from '../lib/wiki'

// initialPage lo pasa el prerenderizado (en el servidor no existe window)
export function usePage(initialPage) {
  const [page, setPage] = useState(() => initialPage ?? pageOf(window.location.pathname))

  useEffect(() => {
    window.history.scrollRestoration = 'manual'

    const show = async (url) => {
      if (isWiki(pageOf(url.pathname))) await loadWiki()
      const update = () => {
        flushSync(() => setPage(pageOf(url.pathname)))
        applyMeta(pageOf(url.pathname))
        const target = url.hash && url.hash !== '#inicio' && document.getElementById(url.hash.slice(1))
        if (target) target.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }
      // navegadores sin View Transitions: cambia al momento, sin recargar
      // si llega otra navegación antes de acabar, el navegador salta el fundido: no es un error
      if (document.startViewTransition) document.startViewTransition(update).ready.catch(() => {})
      else update()
    }

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
      const link = event.target.closest?.('a[href]')
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin) return
      // los saltos dentro de la misma página los hace el navegador
      if (url.pathname === window.location.pathname && url.hash) return

      event.preventDefault()
      if (url.href !== window.location.href) window.history.pushState(null, '', url)
      show(url)
    }

    let current = window.location.pathname
    const onPop = () => {
      const url = new URL(window.location.href)
      if (pageOf(url.pathname) !== pageOf(current)) show(url)
      current = url.pathname
    }
    const track = () => {
      current = window.location.pathname
    }

    document.addEventListener('click', onClick)
    document.addEventListener('click', track)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('click', track)
      window.removeEventListener('popstate', onPop)
    }
  }, [])

  return page
}
