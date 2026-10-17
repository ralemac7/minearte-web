import { motion } from 'framer-motion'
import { RefreshCw, Server, Users, Tag, WifiOff } from 'lucide-react'
import { SERVER } from '../data/config'

function Stat({ icon: Icon, label, children }) {
  return (
    <div className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-4">
      <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
        <Icon size={14} /> {label}
      </div>
      <div className="text-xl font-extrabold text-stone-900">{children}</div>
    </div>
  )
}

export default function StatusWidget({ status }) {
  const { loading, error, online, players, max, motd, version, updatedAt, refresh } = status
  const pct = max > 0 ? Math.min(100, Math.round((players / max) * 100)) : 0

  return (
    <section id="estado" className="px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="glass-card mx-auto max-w-4xl rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="gold-gradient flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg shadow-amber-500/30">
              <Server size={22} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-stone-900">Estado en vivo</h2>
              <p className="font-mono text-sm text-stone-500">{SERVER.javaIp}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${
                loading
                  ? 'bg-amber-100 text-amber-800'
                  : online
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-700'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  loading ? 'animate-pulse bg-amber-500' : online ? 'animate-pulse bg-emerald-500' : 'bg-red-500'
                }`}
              />
              {loading ? 'Consultando…' : online ? 'Online' : 'Offline'}
            </span>
            <button
              onClick={refresh}
              aria-label="Actualizar estado"
              className="rounded-xl border border-amber-200 bg-white p-2 text-amber-700 transition hover:bg-amber-50 active:scale-90"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {error && !loading && (
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <WifiOff size={18} />
            No hemos podido consultar el estado ahora mismo. Puedes intentar conectarte igualmente o reintentar en unos segundos.
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat icon={Users} label="Jugadores">
            {loading ? '…' : online ? (
              <span className="tabular-nums">
                {players} <span className="text-base font-semibold text-stone-400">/ {max}</span>
              </span>
            ) : (
              '—'
            )}
            {online && (
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-amber-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8 }}
                  className="gold-gradient h-full rounded-full"
                />
              </div>
            )}
          </Stat>
          <Stat icon={Tag} label="Versión">
            {loading ? '…' : online && version ? version : `${SERVER.version}`}
          </Stat>
          <Stat icon={Server} label="Modalidad">
            {SERVER.mode}
          </Stat>
        </div>

        <div className="mt-4 rounded-2xl border border-stone-200 bg-stone-900 p-4 font-mono text-sm">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">MOTD</p>
          <p className="whitespace-pre-line text-amber-100">
            {loading ? 'Cargando…' : online && motd ? motd : online ? 'Minearte Survival' : 'El servidor no responde ahora mismo.'}
          </p>
        </div>

        {updatedAt && (
          <p className="mt-3 text-right text-xs text-stone-400">
            Actualizado a las {updatedAt.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })} · se refresca cada minuto
          </p>
        )}
      </motion.div>
    </section>
  )
}
