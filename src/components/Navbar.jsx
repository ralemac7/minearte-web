import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle, Users } from 'lucide-react'
import { NAV_LINKS, SERVER } from '../data/config'

function StatusPill({ status }) {
  const { loading, online, players, max } = status
  const dot = loading ? 'bg-amber-400' : online ? 'bg-emerald-500' : 'bg-red-500'
  const label = loading ? 'Conectando…' : online ? `${players}/${max}` : 'Offline'

  return (
    <a
      href="#estado"
      title="Estado del servidor en tiempo real"
      className="group hidden items-center gap-2 rounded-full border border-amber-200/70 bg-white/80 px-3 py-1.5 text-sm font-semibold text-stone-700 transition hover:border-amber-400 hover:bg-white sm:flex"
    >
      <span className="relative flex h-2.5 w-2.5">
        {online && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-60`} />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
      </span>
      <Users size={14} className="text-amber-600" />
      <span className="tabular-nums">{label}</span>
    </a>
  )
}

export default function Navbar({ status }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3 py-2 backdrop-blur-md transition-all duration-300 sm:px-4 ${
          scrolled
            ? 'border-amber-200/80 bg-white/90 shadow-xl shadow-amber-900/10'
            : 'border-amber-200/50 bg-white/70 shadow-lg shadow-amber-900/5'
        }`}
      >
        <a href="#inicio" className="flex items-center gap-2.5">
          <img src="/logo.webp" alt="Logo de Minearte" className="h-10 w-10 rounded-xl object-contain" />
          <span className="text-lg font-extrabold tracking-tight text-stone-900">
            Minearte <span className="gold-text">Survival</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-amber-100/70 hover:text-amber-800"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <StatusPill status={status} />
          <a
            href={SERVER.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:shadow-glow sm:inline-flex"
          >
            <MessageCircle size={16} /> Discord
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="rounded-xl p-2 text-stone-700 transition hover:bg-amber-100 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-stone-700 hover:bg-amber-100/70"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SERVER.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-bold text-white sm:hidden"
            >
              <MessageCircle size={16} /> Unirme al Discord
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
