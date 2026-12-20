// Título, descripción y dirección de cada página.
// Lo usa el prerenderizado (HTML que ve Google) y la navegación sin recarga (pestaña del navegador).
export const SITE = 'https://minearte.net'

export const PAGES = {
  inicio: {
    path: '/',
    title: 'Minearte Survival - Inicio',
    description:
      'Minearte Survival: servidor Survival Custom para Minecraft Java y Bedrock con economía de jugadores, protecciones anti-grifeo, mazmorras y eventos semanales. IP: mc.minearte.net',
  },
  tienda: {
    path: '/tienda/',
    title: 'Minearte Survival - Tienda',
    description: 'Tienda oficial de Minearte Survival: rangos y extras para tu aventura. Pagos seguros con Tebex.',
  },
  legal: {
    path: '/legal/',
    title: 'Minearte Survival - Legal e info',
    description: 'Condiciones de compra, entrega, reembolsos y tratamiento de datos de Minearte Survival.',
  },
  reglas: {
    path: '/reglas/',
    title: 'Minearte Survival - Reglas',
    description: 'Reglas de Minearte Survival: respeto, juego limpio, protecciones, economía y sanciones.',
  },
  postulaciones: {
    path: '/postulaciones/',
    title: 'Minearte Survival - Postulaciones de staff',
    description: '¿Quieres formar parte del staff de Minearte Survival? Envía tu postulación para entrar como Ayudante.',
  },
}

export const pageOf = (pathname) =>
  Object.keys(PAGES).find((page) => page !== 'inicio' && pathname.startsWith(PAGES[page].path.slice(0, -1))) ?? 'inicio'

// Actualiza título, descripción y canonical en el navegador al cambiar de página
export function applyMeta(page) {
  const meta = PAGES[page]
  document.title = meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title)
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description)
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', SITE + meta.path)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE + meta.path)
}
