import { useEffect, useRef, useState } from 'react'
import DiscordIcon from './DiscordIcon'
import { PlayerHead } from './Art'
import { NAV_LINKS, SERVER } from '../data/config'
import { copyText } from '../lib/copy'

function StatusPill({ status }) {
  const { loading, online, players, max } = status
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const dot = loading ? 'bg-naranja-400' : online ? 'bg-palma' : 'bg-lava'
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
        className="flex h-9 min-w-24 items-center justify-center gap-2 rounded-control border border-carbon-700 px-3 text-sm font-bold text-humo-100 transition-colors hover:border-naranja-400"
      >
        <span className={`h-2 w-2 ${dot}`} />
        <PlayerHead skin="a" size={2} />
        <span className="tabular-nums">{label}</span>
      </button>
      {copied && (
        <div
          role="status"
          className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-control bg-humo-100 px-3 py-1.5 text-xs font-bold text-carbon-950"
        >
          ¡IP copiada!
        </div>
      )}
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-4 backdrop-blur-md transition-colors sm:px-6 ${
        scrolled || open ? 'border-carbon-700 bg-carbon-950/90' : 'border-transparent bg-carbon-950/60'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between py-2.5">
        <a href="/#inicio" className="flex items-center gap-2.5">
          <img src="/logo.webp" alt="Logo de Minearte" className="h-10 w-10 object-contain" />
          <span className="whitespace-nowrap font-display font-black text-base text-humo-50 sm:text-lg">
            Minearte <span className="hidden sm:inline">Survival</span>
          </span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-bold text-humo-200 transition-colors hover:text-naranja-300">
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
            className="hidden h-9 w-24 items-center justify-center gap-1.5 rounded-control border border-naranja-400 bg-naranja-400 text-sm font-bold text-carbon-950 transition-colors hover:bg-naranja-300 sm:inline-flex"
          >
            <DiscordIcon size={16} /> Discord
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="px-2 py-2 text-sm font-bold text-humo-50 lg:hidden"
          >
            {open ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto max-w-7xl border-t border-carbon-700 pb-3 lg:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-carbon-700 py-3 font-bold text-humo-100"
            >
              {l.label}
            </a>
          ))}
          <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal mt-3 !flex sm:!hidden">
            <DiscordIcon size={16} /> Unirme al Discord
          </a>
        </div>
      )}
    </header>
  )
}
