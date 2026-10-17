import { motion } from 'framer-motion'
import { Crown, Check, ShoppingBag } from 'lucide-react'
import { RANKS, SERVER } from '../data/config'
import { SectionTitle } from './Features'

export default function Ranks() {
  return (
    <section id="rangos" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          badge="Tienda"
          title="Rangos de"
          accent="apoyo"
          subtitle="Apoya al servidor y obtén comodidades y cosméticos. Sin ventajas injustas: el progreso se gana jugando."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RANKS.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={`glass-card relative flex flex-col rounded-3xl p-6 transition-shadow hover:shadow-2xl hover:shadow-amber-500/20 ${
                r.featured ? 'border-2 !border-amber-400 lg:-translate-y-3' : ''
              }`}
            >
              {r.featured && (
                <span className="gold-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-lg shadow-amber-500/40">
                  Más popular
                </span>
              )}
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${r.color} text-white shadow-lg`}>
                <Crown size={24} />
              </div>
              <h3 className="text-2xl font-extrabold text-stone-900">{r.name}</h3>
              <ul className="my-5 flex-1 space-y-2.5">
                {r.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-stone-600">
                    <Check size={16} className="mt-0.5 shrink-0 text-amber-600" />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href={SERVER.store}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  r.featured
                    ? 'gold-gradient text-white shadow-lg shadow-amber-500/30 hover:shadow-glow'
                    : 'border border-amber-300 bg-white text-amber-800 hover:bg-amber-50'
                }`}
              >
                <ShoppingBag size={16} /> Ver en la tienda
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
