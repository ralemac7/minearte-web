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
    <div className="mt-12 grid gap-5 sm:grid-cols-[5fr_4fr]">
      {percent !== null && (
        <div className="flex flex-col justify-between gap-6 border-b-4 border-black bg-carbon-800 p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl text-humo-50">Meta del mes</h3>
            <span className="text-[44px] font-black leading-none text-naranja-400">{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Meta del mes"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-4 overflow-hidden bg-carbon-700"
          >
            <div className="h-full bg-naranja-400" style={{ width: `${percent}%` }} />
          </div>
        </div>
      )}
      {stats?.top && (
        <div className="relative min-h-[10.5rem] border-b-4 border-[#a84f00] bg-naranja-400 p-6 text-carbon-950">
          <div className="mr-36">
            <h3 className="max-w-[9rem] text-xl leading-tight text-carbon-950">Mayor donador del mes</h3>
            <p className="mt-2 break-words text-2xl font-black">{stats.top}</p>
          </div>
          {/* la skin asoma por arriba y queda cortada por abajo */}
          <div className="absolute -top-5 bottom-0 right-5 w-32 overflow-hidden">
            <img src={`https://mc-heads.net/body/${encodeURIComponent(stats.top)}/300`} alt="" className="w-full" />
          </div>
        </div>
      )}
    </div>
  )
}
