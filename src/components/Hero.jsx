import { useCallback, useRef, useState } from 'react'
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
        <div className="order-1 flex justify-center lg:order-2">
          <img
            src="/logo.webp"
            alt="Minearte Survival"
            className="h-48 w-48 object-contain sm:h-60 sm:w-60 lg:h-[26rem] lg:w-[26rem]"
          />
        </div>

        {/* texto y conexión */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <h1 className="text-4xl uppercase leading-none text-humo-50 [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] sm:text-5xl xl:text-6xl">
            Tu aventura <span className="text-naranja-300">Survival</span>, sin límites
          </h1>

          <p className="mt-4 max-w-lg text-base text-humo-50 [text-shadow:0_1px_10px_rgba(0,0,0,0.75)] sm:text-lg">
            Economía de jugadores, protecciones anti-grifeo, mazmorras, misiones exclusivas y eventos cada semana.
            Juega desde Java o Bedrock, tú eliges.
          </p>

          {/* IP */}
          <div className="mt-6 flex max-w-full flex-col items-center lg:items-start">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copiar la IP ${SERVER.javaIp}`}
              className="group inline-flex max-w-full items-stretch overflow-hidden rounded-control border-b-2 border-black bg-carbon-800 transition-transform active:translate-y-0.5"
            >
              <span className="flex min-w-0 items-center truncate px-3.5 py-1 text-base font-black text-humo-50">
                {SERVER.javaIp}
              </span>
              <span
                role="status"
                className="flex w-20 shrink-0 items-center justify-center bg-naranja-400 text-sm font-bold text-carbon-950 group-hover:bg-naranja-300"
              >
                {copied ? 'Copiada' : 'Copiar'}
              </span>
            </button>
            <p className="mt-2 text-sm text-humo-100 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
              Java y Bedrock (puerto {SERVER.bedrockPort}) · versión {SERVER.version}
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-6 flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal">
              <DiscordIcon size={20} /> Unirme al Discord
            </a>
            <a href="#rangos" className="btn-secundario bg-carbon-950">
              Ver rangos
            </a>
          </div>
        </div>
      </div>
      <a
        href="#caracteristicas"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-humo-200 underline underline-offset-4 hover:text-naranja-300"
      >
        Descubre más
      </a>
    </section>
  )
}
