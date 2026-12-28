// Reparte la descripción de un paquete según la proporción de sus imágenes:
// intro (texto antes de la primera imagen), apaisadas, verticales y el resto.
import { useEffect, useMemo, useState } from 'react'

export function useDescription(html) {
  const [measured, setMeasured] = useState({}) // imágenes que llegan sin medidas: src → vertical

  const images = useMemo(
    () => [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('img')],
    [html],
  )

  useEffect(() => {
    for (const img of images) {
      if (img.getAttribute('width') && img.getAttribute('height')) continue
      const probe = new Image()
      probe.onload = () => setMeasured((m) => ({ ...m, [img.getAttribute('src')]: probe.naturalHeight > probe.naturalWidth }))
      probe.src = img.getAttribute('src')
    }
  }, [images])

  return useMemo(() => {
    const isTall = (img) => {
      const [w, h] = [img.getAttribute('width'), img.getAttribute('height')]
      return w && h ? Number(h) > Number(w) : !!measured[img.getAttribute('src')]
    }
    const parts = { intro: '', wide: '', tall: '', rest: '', hasImages: images.length > 0 }
    if (!images.some(isTall)) return parts

    let seenImage = false
    for (const node of new DOMParser().parseFromString(html, 'text/html').body.children) {
      const img = node.querySelector('img') ?? (node.tagName === 'IMG' ? node : null)
      if (img) {
        seenImage = true
        parts[isTall(img) ? 'tall' : 'wide'] += node.outerHTML
      } else parts[seenImage ? 'rest' : 'intro'] += node.outerHTML
    }
    return parts
  }, [html, images, measured])
}
