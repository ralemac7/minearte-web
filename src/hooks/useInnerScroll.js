// En escritorio la rueda mueve primero el panel derecho de la tienda (estés donde estés);
// cuando llega al final, la página sigue bajando hasta el footer. Al subir, al revés.
import { useEffect } from 'react'

export function useInnerScroll(ref) {
  useEffect(() => {
    const onWheel = (event) => {
      const panel = ref.current
      if (!panel || event.ctrlKey || window.innerWidth < 1024 || document.querySelector('dialog[open]')) return

      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY
      const max = panel.scrollHeight - panel.clientHeight
      // la página primero vuelve arriba del todo antes de mover el panel
      const canMove = delta > 0 ? panel.scrollTop < max - 1 : panel.scrollTop > 0 && window.scrollY <= 0
      if (!canMove) return

      event.preventDefault()
      panel.scrollTop += delta
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [ref])
}
