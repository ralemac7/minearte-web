import { motion } from 'framer-motion'
import { Coins, ShieldCheck, Swords, CalendarDays } from 'lucide-react'
import { FEATURES } from '../data/config'

const ICONS = { Coins, ShieldCheck, Swords, CalendarDays }

export function SectionTitle({ badge, title, accent, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="badge">{badge}</span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
        {title} <span className="gold-text">{accent}</span>
      </h2>
      {subtitle && <p className="mt-3 text-stone-600">{subtitle}</p>}
    </div>
  )
}

export default function Features() {
  return (
    <section id="caracteristicas" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          badge="Survival Custom"
          title="Un survival que se siente"
          accent="diferente"
          subtitle="Mecánicas pensadas para que tu progreso importe y tu mundo esté siempre a salvo."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon]
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-7 transition-shadow hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/20"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-300/20 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-amber-400/30" />
                <div className="gold-gradient mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg shadow-amber-500/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={28} />
                </div>
                <span className="badge !py-1 !text-[10px]">{f.tag}</span>
                <h3 className="mt-3 text-xl font-extrabold text-stone-900">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{f.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
