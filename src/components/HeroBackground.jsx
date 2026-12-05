import { useState } from 'react'

// Captura del mundo: public/hero-bg.webp
const HERO_IMAGE = '/hero-bg.webp'

export default function HeroBackground() {
  const [loaded, setLoaded] = useState(false)

  return (
    // el color de base evita destellos mientras carga la imagen
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-carbon-900">
      <img
        src={HERO_IMAGE}
        alt=""
        fetchpriority="high"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0) setLoaded(true)
        }}
        className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-500 ${
          loaded ? 'opacity-60' : 'opacity-0'
        }`}
      />
      {/* oscurecido suave arriba para que el texto blanco se lea sobre la imagen */}
      <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/50 via-black/20 to-transparent" />
      {/* degradado inferior que se funde con el fondo oscuro de la sección siguiente (carbon-950) */}
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-carbon-950 via-carbon-950/60 to-transparent" />
    </div>
  )
}
