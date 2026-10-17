import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Copy, MessageCircle, Crown, Coffee, Smartphone, ChevronDown } from 'lucide-react'
import { SERVER } from '../data/config'
import HeroBackground from './HeroBackground'
import { copyText } from '../lib/copy'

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
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-4 pb-24 pt-24 sm:px-6 lg:pb-20 lg:pt-28">
      <HeroBackground />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-10">
        {/* logo grande */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 14 }}
          className="relative order-1 flex justify-center lg:order-2"
        >
          <div aria-hidden className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-amber-300/40 blur-3xl" />
          <img
            src="/logo.webp"
            alt="Minearte Survival"
            className="relative h-48 w-48 animate-float object-contain drop-shadow-[0_24px_30px_rgba(217,119,6,0.3)] sm:h-60 sm:w-60 lg:h-[26rem] lg:w-[26rem]"
          />
        </motion.div>

        {/* texto y conexión */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="text-3xl font-extrabold leading-tight tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] sm:text-4xl xl:text-5xl"
          >
            Tu aventura <span className="gold-text">Survival</span>, sin límites
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-3 max-w-lg text-sm font-semibold text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.65)] sm:text-base"
          >
            Economía de jugadores, protecciones anti-grifeo, mazmorras, misiones exclusivas y eventos cada semana.
            Juega desde Java o Bedrock, tú eliges.
          </motion.p>

          {/* selector de plataforma */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="glass-card mt-6 w-full max-w-lg rounded-2xl p-3.5 text-left sm:p-4"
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
                    className={`relative z-10 flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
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
                className="mt-3 flex flex-col items-stretch gap-2.5 sm:flex-row"
              >
                <div className="flex h-14 flex-1 items-center justify-between gap-3 rounded-xl border border-amber-200/70 bg-white px-3.5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-500">
                      IP {tab === 'java' ? 'Java' : 'Bedrock'}
                    </p>
                    <p className="truncate font-mono text-base font-bold leading-tight text-stone-900 sm:text-lg">{ip}</p>
                  </div>
                  {tab === 'bedrock' && (
                    <div className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-center">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-amber-500">Puerto</p>
                      <p className="font-mono text-sm font-bold leading-tight text-amber-900">{SERVER.bedrockPort}</p>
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
                    className={`flex h-14 w-full items-center justify-center gap-2 rounded-xl px-5 font-bold text-white shadow-lg transition-colors sm:w-auto ${
                      copied ? 'bg-emerald-500 shadow-emerald-500/30' : 'gold-gradient shadow-amber-500/30'
                    }`}
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? 'Copiada' : 'Copiar IP'}
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="mt-2.5 min-h-8 text-xs text-stone-500">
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
            className="mt-5 flex w-full max-w-lg flex-col gap-2.5 sm:flex-row"
          >
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              href={SERVER.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-gradient flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-glow sm:text-base"
            >
              <MessageCircle size={20} /> Unirme al Discord
            </motion.a>
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="#rangos"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-amber-400 bg-white/80 px-5 py-3 text-sm font-bold sm:text-base text-amber-800 shadow-lg shadow-amber-500/15 backdrop-blur-md transition-colors hover:bg-amber-50"
            >
              <Crown size={20} /> Ver rangos
            </motion.a>
          </motion.div>
        </div>
      </div>
      <a
        href="#caracteristicas"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-stone-500 transition hover:text-amber-500"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Descubre más</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={22} />
        </motion.span>
      </a>
    </section>
  )
}








