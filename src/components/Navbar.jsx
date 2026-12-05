import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Users } from 'lucide-react'
import DiscordIcon from './DiscordIcon'
import { NAV_LINKS, SERVER } from '../data/config'
import { copyText } from '../lib/copy'

function StatusPill({ status }) {
  const { loading, online, players, max } = status
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const dot = loading ? 'bg-amber-400' : online ? 'bg-emerald-500' : 'bg-red-500'
  const label = loading ? '…' : online ? `${players}/${max}` : 'Offline'

  const onCopy = async () => {
    if (!(await copyText(SERVER.javaIp))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      <button
        onClick={onCopy}
        title={`Copiar IP (${SERVER.javaIp})`}
        aria-label={`Jugadores online ${label}. Pulsa para copiar la IP ${SERVER.javaIp}`}
        className="flex items-center gap-1.5 rounded-full border border-stone-700/70 bg-stone-900/80 px-2.5 py-1.5 text-sm font-semibold text-stone-200 transition hover:border-amber-400 hover:bg-stone-800 active:scale-95 sm:gap-2 sm:px-3"
      >
        <span className="relative flex h-2.5 w-2.5">
          {online && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-60`} />}
          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dot}`} />
        </span>
        <Users size={14} className="text-amber-500" />
        <span className="tabular-nums">{label}</span>
      </button>
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-stone-700 px-3 py-1.5 text-xs font-bold text-white shadow-lg"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-stone-700" />
            ¡IP copiada!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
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
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-3 py-2 backdrop-blur-md transition-all duration-300 sm:px-4 ${
          scrolled
            ? 'border-stone-700/80 bg-stone-900/90 shadow-xl shadow-black/40'
            : 'border-stone-700/50 bg-stone-900/70 shadow-lg shadow-black/40'
        }`}
      >
        <a href="#inicio" className="flex items-center gap-2.5">
          <img src="/logo.webp" alt="Logo de Minearte" className="h-10 w-10 rounded-xl object-contain" />
          <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-stone-50 sm:text-lg">
            Minearte <span className="hidden sm:inline">Survival</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-stone-300 transition hover:bg-amber-500/15 hover:text-amber-300"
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
            className="gold-gradient hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-600 sm:inline-flex"
          >
            <DiscordIcon size={16} /> Discord
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="rounded-xl p-2 text-stone-200 transition hover:bg-amber-500/15 lg:hidden"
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
            className="glass-card mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-stone-200 hover:bg-amber-500/15"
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
              <DiscordIcon size={16} /> Unirme al Discord
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
