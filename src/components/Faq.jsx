import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DiscordIcon from './DiscordIcon'
import { FAQ, SERVER } from '../data/config'
import { SectionTitle } from './Features'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28">
          <SectionTitle title="Preguntas frecuentes" className="!mb-8" />
          <h3 className="text-xl text-humo-50">¿Te queda alguna duda?</h3>
          <p className="mt-2 text-humo-300">Nuestro equipo y la comunidad te ayudan en el Discord, a cualquier hora.</p>
          <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-secundario mt-5">
            <DiscordIcon size={18} /> Preguntar en Discord
          </a>
        </div>

        <div className="divide-y divide-carbon-700 border-y border-carbon-700">
          {FAQ.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-lg font-bold text-humo-50">{item.q}</span>
                  <span aria-hidden className="shrink-0 font-mono text-2xl text-naranja-400">
                    {open ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-humo-300">
                        {item.a}
                        {item.link && (
                          <>
                            {' '}
                            <a href={item.link.href} className="font-bold text-naranja-400 underline underline-offset-4 hover:text-naranja-300">
                              {item.link.label}
                            </a>
                          </>
                        )}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
