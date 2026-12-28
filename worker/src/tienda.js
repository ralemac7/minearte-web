// Meta del mes y mayor donador de la tienda.
// Lee los pagos con la clave secreta de Tebex y solo devuelve un porcentaje y un nick: ningún importe sale de aquí.
// Secretos: TEBEX_SECRET (clave del servidor de juego) y META_MENSUAL (objetivo en euros).

const TTL = 5 * 60 * 1000
const MAX_PAGES = 40 // 25 pagos por página; el plan gratuito permite 50 peticiones por llamada
let cache = null // { at, data }

async function monthPayments(secret, since) {
  const out = []
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await fetch(`https://plugin.tebex.io/payments?paged=1&page=${page}`, {
      headers: { 'X-Tebex-Secret': secret },
    })
    if (!res.ok) throw new Error(`Tebex ${res.status}`)
    const body = await res.json()
    const rows = body.data ?? []
    // vienen del más nuevo al más antiguo
    out.push(...rows.filter((p) => Date.parse(p.date) >= since))
    if (!body.next_page_url || rows.some((p) => Date.parse(p.date) < since)) break
  }
  return out
}

export function summarize(payments, goal) {
  let total = 0
  const donors = new Map()
  for (const p of payments) {
    if (p.status !== 'Complete') continue // fuera reembolsos y contracargos
    if (p.currency?.iso_4217 && p.currency.iso_4217 !== 'EUR') {
      console.log('pago en otra moneda, no se cuenta', p.currency.iso_4217)
      continue
    }
    const amount = Number(p.amount) || 0
    total += amount
    const name = p.player?.name
    if (!name || amount <= 0) continue
    const key = p.player.uuid || name.toLowerCase()
    const donor = donors.get(key) ?? { name, sum: 0 }
    donor.sum += amount
    donors.set(key, donor)
  }
  const top = [...donors.values()].sort((a, b) => b.sum - a.sum)[0]
  return {
    percent: goal > 0 ? Math.min(100, Math.floor((total / goal) * 100)) : null,
    top: top?.name ?? null,
  }
}

export async function shopStats(env) {
  if (!env.TEBEX_SECRET) return { percent: null, top: null }
  if (cache && Date.now() - cache.at < TTL) return cache.data
  const now = new Date()
  const since = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
  const data = summarize(await monthPayments(env.TEBEX_SECRET, since), Number(env.META_MENSUAL))
  cache = { at: Date.now(), data }
  return data
}
