import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Crown, ChevronDown } from 'lucide-react'
import DiscordIcon from './DiscordIcon'
import { SERVER } from '../data/config'
import HeroBackground from './HeroBackground'
import { copyText } from '../lib/copy'

export default function Hero() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  const handleCopy = useCallback(async () => {
    const ok = await copyText(SERVER.javaIp)
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }, [])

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
          <img
            src="/logo.webp"
            alt="Minearte Survival"
            className="relative h-48 w-48 animate-float object-contain sm:h-60 sm:w-60 lg:h-[26rem] lg:w-[26rem]"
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

          {/* IP */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-5 flex max-w-full flex-col items-center lg:items-start"
          >
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copiar la IP ${SERVER.javaIp}`}
              className="inline-flex max-w-full items-center gap-8 rounded-lg border border-white/15 bg-black/50 px-3.5 py-2 backdrop-blur-md transition-colors hover:border-amber-500"
            >
              <span className="truncate font-mono text-sm font-bold text-white sm:text-base">{SERVER.javaIp}</span>
              <span role="status" className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-amber-500">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copiada' : 'Copiar'}
              </span>
            </button>
            <p className="mt-2 text-xs font-semibold text-stone-300">
              Java y Bedrock (puerto {SERVER.bedrockPort}) · versión {SERVER.version}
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
              className="gold-gradient flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white sm:text-base"
            >
              <DiscordIcon size={20} /> Unirme al Discord
            </motion.a>
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="#rangos"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-amber-400 bg-stone-900/80 px-5 py-3 text-sm font-bold sm:text-base text-amber-300 shadow-lg backdrop-blur-md transition-colors hover:bg-stone-800"
            >
              <Crown size={20} /> Ver rangos
            </motion.a>
          </motion.div>
        </div>
      </div>
      <a
        href="#caracteristicas"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-stone-400 transition hover:text-amber-500"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Descubre más</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={22} />
        </motion.span>
      </a>
    </section>
  )
}
