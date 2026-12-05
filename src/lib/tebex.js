// Cliente del Headless API de Tebex, adaptado de tebexio/Headless-Template
// (services/basket.ts, services/categories.ts y composables/useApi.ts).
// Solo usa el token público: no hace falta clave privada ni servidor.

const BASE = 'https://headless.tebex.io/api'

export const TEBEX_TOKEN = (import.meta.env.VITE_TEBEX_PUBLIC_TOKEN || '').trim()

export class TebexError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`${BASE}${path}`, {
      method,
      headers: { Accept: 'application/json', ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new TebexError('No se ha podido conectar con la tienda. Revisa tu conexión.', 0)
  }

  const data = await response.json().catch(() => null)
  if (!response.ok || data?.status === 'error') {
    throw new TebexError(data?.detail || data?.title || `Error de la tienda (${response.status})`, response.status)
  }
  return data?.data ?? data
}

const account = `/accounts/${TEBEX_TOKEN}`

export const getCategories = () => request(`${account}/categories?includePackages=1`)

export const createBasket = ({ username, completeUrl, cancelUrl }) =>
  request(`${account}/baskets`, {
    method: 'POST',
    body: { username, complete_url: completeUrl, cancel_url: cancelUrl, complete_auto_redirect: false },
  })

export const getBasket = (ident) => request(`${account}/baskets/${ident}`)

export const addPackage = (ident, packageId, variables) =>
  request(`/baskets/${ident}/packages`, {
    method: 'POST',
    body: { package_id: String(packageId), quantity: 1, variable_data: variables },
  })

export const removePackage = (ident, packageId) =>
  request(`/baskets/${ident}/packages/remove`, { method: 'POST', body: { package_id: String(packageId) } })
