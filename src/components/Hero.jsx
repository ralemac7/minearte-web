import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Copy, MessageCircle, ShoppingBag, Sparkles, Coffee, Smartphone } from 'lucide-react'
import { SERVER } from '../data/config'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    document.body.removeChild(ta)
    return ok
  }
}

const TABS = [
  { id: 'java', label: 'Java Edition', icon: Coffee },
  { id: 'bedrock', label: 'Bedrock Edition', icon: Smartphone },
]

export default function Hero() {
  const [tab, setTab] = useState('java')
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  const ip = tab === 'java' ? SERVER.javaIp : SERVER.bedrockIp

  const handleCopy = useCallback(async () => {
    const ok = await copyText(ip)
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }, [ip])

  return (
    <section id="inicio" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      {/* fondo decorativo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 via-stone-50 to-stone-50" />
        <div className="absolute -top-24 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="absolute right-[-120px] top-40 h-72 w-72 rounded-full bg-orange-300/25 blur-3xl" />
        <div className="absolute left-[-120px] top-72 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <motion.img
          src="/logo.webp"
          alt="Minearte Survival"
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 14 }}
          className="h-56 w-56 animate-float object-contain drop-shadow-[0_20px_30px_rgba(217,119,6,0.25)] sm:h-72 sm:w-72"
        />

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="badge mt-4"
        >
          <Sparkles size={14} /> Survival Custom • Versión {SERVER.version} (Java &amp; Bedrock)
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-6xl"
        >
          Tu aventura <span className="gold-text">Survival</span>, sin límites
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-4 max-w-xl text-base text-stone-600 sm:text-lg"
        >
          Economía de jugadores, protecciones anti-grifeo, mazmorras, misiones exclusivas y eventos cada semana.
          Juega desde Java o Bedrock, tú eliges.
        </motion.p>

        {/* selector de plataforma */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card mt-9 w-full max-w-xl rounded-3xl p-4 sm:p-5"
        >
          <div role="tablist" aria-label="Plataforma" className="relative grid grid-cols-2 rounded-2xl bg-amber-100/60 p-1">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTab(id)
                    setCopied(false)
                  }}
                  className={`relative z-10 flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
                    active ? 'text-amber-900' : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="platform-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-white shadow-md shadow-amber-900/10"
                    />
                  )}
                  <Icon size={16} /> {label}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row"
            >
              <div className="flex flex-1 items-center justify-between gap-3 rounded-2xl border border-amber-200/70 bg-white px-4 py-3 text-left">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    IP {tab === 'java' ? 'Java' : 'Bedrock'}
                  </p>
                  <p className="truncate font-mono text-lg font-bold text-stone-900 sm:text-xl">{ip}</p>
                </div>
                {tab === 'bedrock' && (
                  <div className="shrink-0 rounded-xl bg-amber-100 px-3 py-1.5 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Puerto</p>
                    <p className="font-mono text-base font-bold text-amber-900">{SERVER.bedrockPort}</p>
                  </div>
                )}
              </div>

              <div className="relative">
                <AnimatePresence>
                  {copied && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.9 }}
                      className="absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-bold text-white shadow-lg"
                    >
                      ¡IP copiada!
                      <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-stone-900" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className={`flex h-full w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-bold text-white shadow-lg transition-colors sm:w-auto ${
                    copied ? 'bg-emerald-500 shadow-emerald-500/30' : 'gold-gradient shadow-amber-500/30'
                  }`}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copiada' : 'Copiar IP'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-3 text-xs text-stone-500">
            {tab === 'java'
              ? `Añade el servidor en Multijugador con la versión ${SERVER.version}.`
              : `En Bedrock introduce la dirección y el puerto ${SERVER.bedrockPort}.`}
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
        >
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            href={SERVER.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-gradient flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 font-bold text-white shadow-glow"
          >
            <MessageCircle size={20} /> Unirme al Discord
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            href={SERVER.store}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-amber-400 bg-white/80 px-6 py-4 font-bold text-amber-800 shadow-lg shadow-amber-500/15 backdrop-blur-md transition-colors hover:bg-amber-50"
          >
            <ShoppingBag size={20} /> Visitar la tienda
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
