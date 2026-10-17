import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FAQ } from '../data/config'
import { SectionTitle } from './Features'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle badge="Ayuda" title="Preguntas" accent="frecuentes" />

        <div className="space-y-3">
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
                  <motion.span animate={{ rotate: open ? 180 : 0 }} className="shrink-0 text-amber-600">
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
      </div>
    </section>
  )
}
