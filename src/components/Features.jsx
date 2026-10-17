import { motion } from 'framer-motion'
import { Coins, ShieldCheck, Swords, CalendarDays } from 'lucide-react'
import { FEATURES } from '../data/config'
import { Scene } from './Art'

const ICONS = { Coins, ShieldCheck, Swords, CalendarDays }
const SCENE_BY_ICON = { Coins: 'economia', ShieldCheck: 'reinos', Swords: 'mazmorras', CalendarDays: 'eventos' }
const ACCENT = { Coins: '#f59e0b', ShieldCheck: '#f59e0b', Swords: '#f59e0b', CalendarDays: '#f59e0b' }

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
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          badge="Survival Custom"
          title="Un survival que se siente"
          accent="diferente"
          subtitle="Mecánicas pensadas para que tu progreso importe y tu mundo esté siempre a salvo."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon]
            const accent = ACCENT[f.icon]
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 2) * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-shadow hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/20 sm:flex-row"
              >
                <Scene
                  name={SCENE_BY_ICON[f.icon]}
                  accent={accent}
                  className="h-36 shrink-0 sm:h-auto sm:w-48 md:w-56"
                />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="gold-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg shadow-amber-500/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={22} />
                    </div>
                    <span className="badge !py-1 !text-[10px]">{f.tag}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold text-stone-900">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-600">{f.text}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

