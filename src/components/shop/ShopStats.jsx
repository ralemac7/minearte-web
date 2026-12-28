import { useEffect, useState } from 'react'

// El mismo Worker de las postulaciones: devuelve solo { percent, top }, sin importes
const ENDPOINT = import.meta.env.VITE_APPLY_ENDPOINT

// Meta del mes y mayor donador. Si no hay datos, no se pinta nada.
export default function ShopStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (!ENDPOINT) return
    fetch(`${ENDPOINT.replace(/\/$/, '')}/tienda`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setStats)
      .catch(() => {})
  }, [])

  const percent = typeof stats?.percent === 'number' ? stats.percent : null
  if (percent === null && !stats?.top) return null

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {percent !== null && (
        <div className="bg-carbon-800 p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl text-humo-50">Meta del mes</h3>
            <span className="text-xl font-black text-naranja-400">{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Meta del mes"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-4 h-4 overflow-hidden bg-carbon-700"
          >
            <div className="h-full bg-naranja-400" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
      {stats?.top && (
        <div className="flex items-center gap-4 bg-carbon-800 p-5">
          <img src={`https://mc-heads.net/avatar/${encodeURIComponent(stats.top)}/56`} alt="" width="56" height="56" />
          <div className="min-w-0">
            <h3 className="text-xl text-humo-50">Mayor donador del mes</h3>
            <p className="truncate text-lg font-bold text-naranja-300">{stats.top}</p>
          </div>
        </div>
      )}
    </div>
  )
}
