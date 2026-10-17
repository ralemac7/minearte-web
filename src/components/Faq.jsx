import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { FAQ, SERVER } from '../data/config'
import { SectionTitle } from './Features'
import { PlayerHead } from './Art'
import PixelSprite, { TORCH } from './PixelSprite'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle badge="Ayuda" title="Preguntas" accent="frecuentes" />

        <div className="grid items-start gap-8 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {FAQ.map((item, i) => {
              const open = openIndex === i
              return (
                <div
                  key={item.q}
                  className={`glass-card overflow-hidden rounded-2xl transition-colors ${open ? '!border-amber-400' : ''}`}
                >
                  <button
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-bold text-stone-900">{item.q}</span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} className="shrink-0 text-amber-500">
                      <ChevronDown size={20} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-5 pb-5 leading-relaxed text-stone-600">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          <aside className="glass-card relative overflow-hidden rounded-3xl p-6 text-center lg:sticky lg:top-28">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/70 via-transparent to-amber-50/40" />
            <div className="relative">
              <div className="flex items-end justify-center gap-3 drop-shadow-[0_8px_6px_rgba(60,40,10,0.22)]">
                <PlayerHead skin="b" size={6} />
                <PixelSprite {...TORCH} size={9} />
                <PlayerHead skin="c" size={7} />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-stone-900">¿Te queda alguna duda?</h3>
              <p className="mt-2 text-sm text-stone-600">
                Nuestro equipo y la comunidad te ayudan en el Discord, a cualquier hora.
              </p>
              <a
                href={SERVER.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-gradient mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold text-white shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                <MessageCircle size={18} /> Preguntar en Discord
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

