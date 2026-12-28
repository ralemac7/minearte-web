// Recibe las postulaciones de staff de la web y las reenvía a un canal privado de Discord.
// La URL del webhook y la clave de Turnstile son secretos del Worker: nunca llegan al navegador.

import { shopStats } from './tienda.js'

const FIELDS = {
  name: { label: 'Presentación', min: 2, max: 500 },
  minecraft: { label: 'Nick de Minecraft', min: 3, max: 32, inline: true },
  platform: { label: 'Plataforma', min: 4, max: 7, inline: true },
  age: { label: 'Edad', min: 1, max: 3, inline: true },
  location: { label: 'País y ciudad', min: 2, max: 80, inline: true },
  freeTime: { label: 'Tiempo libre a diario', min: 1, max: 100, inline: true },
  discord: { label: 'Usuario de Discord', min: 2, max: 40, inline: true },
  experience: { label: '¿Ha sido staff en otro servidor?', min: 2, max: 1000 },
  mature: { label: '¿Se considera lo suficientemente maduro?', min: 2, max: 500 },
  contribute: { label: 'Qué puede aportar y comandos que conoce', min: 10, max: 1000 },
}

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } })

function cors(request, env) {
  const origin = request.headers.get('Origin') ?? ''
  const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim())
  if (!allowed.includes(origin)) return null
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function validate(data) {
  const clean = {}
  for (const [key, { min, max }] of Object.entries(FIELDS)) {
    const value = typeof data[key] === 'string' ? data[key].trim() : ''
    if (value.length < min || value.length > max) return { error: key }
    clean[key] = value
  }
  if (!/^\d{1,3}$/.test(clean.age) || +clean.age < 8 || +clean.age > 99) return { error: 'age' }
  if (!/^[.\w]{3,32}$/.test(clean.minecraft)) return { error: 'minecraft' }
  if (!['Java', 'Bedrock'].includes(clean.platform)) return { error: 'platform' }
  if (data.consent !== true) return { error: 'consent' }
  return { clean }
}

async function turnstileOk(token, ip, env) {
  if (typeof token !== 'string' || !token) return false
  const form = new FormData()
  form.append('secret', env.TURNSTILE_SECRET)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
  const out = await res.json().catch(() => ({}))
  if (out.success !== true) console.log('turnstile', JSON.stringify(out['error-codes'] ?? out))
  return out.success === true
}

function embed(clean) {
  return {
    username: 'Postulaciones Web',
    allowed_mentions: { parse: [] }, // nadie puede colar un @everyone
    embeds: [
      {
        title: `Postulación de staff: ${clean.minecraft}`,
        color: 0xff7a00,
        thumbnail: { url: `https://mc-heads.net/avatar/${encodeURIComponent(clean.minecraft)}/64` },
        fields: Object.entries(FIELDS).map(([key, { label, inline }]) => ({
          name: label,
          value: clean[key],
          inline: Boolean(inline),
        })),
        timestamp: new Date().toISOString(),
      },
    ],
  }
}

export default {
  async fetch(request, env) {
    const headers = cors(request, env)
    if (!headers) return new Response('Origen no permitido', { status: 403 })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method === 'GET' && new URL(request.url).pathname === '/tienda') {
      try {
        return json(await shopStats(env), 200, headers)
      } catch (err) {
        console.log('tienda', err.message)
        return json({ error: 'tebex' }, 502, headers)
      }
    }
    if (request.method !== 'POST') return json({ error: 'method' }, 405, headers)

    const ip = request.headers.get('CF-Connecting-IP') ?? ''
    if (env.APPLY_LIMIT) {
      const { success } = await env.APPLY_LIMIT.limit({ key: ip || 'sin-ip' })
      if (!success) return json({ error: 'rate' }, 429, headers)
    }

    if (Number(request.headers.get('Content-Length') ?? 0) > 20000) return json({ error: 'size' }, 413, headers)
    const data = await request.json().catch(() => null)
    if (!data || typeof data !== 'object') return json({ error: 'body' }, 400, headers)

    // campo trampa: invisible para personas, los bots lo rellenan
    if (data.website) return json({ ok: true }, 200, headers)

    const { clean, error } = validate(data)
    if (error) return json({ error: 'field', field: error }, 400, headers)

    if (!(await turnstileOk(data.token, ip, env))) return json({ error: 'captcha' }, 400, headers)

    const res = await fetch(`${env.DISCORD_WEBHOOK}?wait=true`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(embed(clean)),
    })
    if (!res.ok) return json({ error: 'discord' }, 502, headers)
    return json({ ok: true }, 200, headers)
  },
}
