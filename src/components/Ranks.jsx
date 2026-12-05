import { motion } from 'framer-motion'
import { Check, ThumbsUp, Twitch, ShoppingBag, ExternalLink } from 'lucide-react'
import { RANKS, SERVER } from '../data/config'
import { SectionTitle } from './Features'
import { RankArt } from './Art'

const TINT = { VIP: '#f59e0b', Arte: '#f59e0b', 'Arte+': '#f59e0b' }
const HOW = {
  vote: { icon: ThumbsUp, url: () => SERVER.voteUrl, cta: 'Votar en 40servidoresmc', chip: 'bg-amber-500/15 text-amber-300' },
  twitch: { icon: Twitch, url: () => SERVER.twitchUrl, cta: 'Suscribirme en Twitch', chip: 'bg-amber-500/15 text-amber-300' },
  shop: { icon: ShoppingBag, url: () => SERVER.shopUrl, cta: 'Ir a la tienda', chip: 'bg-amber-500/15 text-amber-300' },
}

export default function Ranks() {
  return (
    <section id="rangos" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          badge="Rangos"
          title="Consigue tu"
          accent="rango"
          subtitle="Vota, suscríbete en Twitch o pásate por la tienda."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {RANKS.map((r, i) => {
            const how = HOW[r.how]
            const HowIcon = how.icon
            const url = how.url()
            return (
              <motion.article
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card relative flex flex-col overflow-hidden rounded-3xl transition-shadow hover:shadow-2xl sm:flex-row lg:flex-col ${
                  r.featured ? 'border-2 !border-amber-400' : ''
                }`}
              >
                <div
                  className="relative flex h-36 shrink-0 items-center justify-center sm:h-auto sm:w-52 lg:h-36 lg:w-full"
                  style={{ background: `linear-gradient(135deg, ${TINT[r.name]}33, ${TINT[r.name]}0d)` }}
                >
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      backgroundImage: `radial-gradient(${TINT[r.name]}33 2px, transparent 2px)`,
                      backgroundSize: '16px 16px',
                    }}
                  />
                  <div className="relative drop-shadow-[0_8px_6px_rgba(60,40,10,0.25)]">
                    <RankArt name={r.name} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-3xl font-extrabold text-stone-50">{r.name}</h3>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${how.chip}`}>
                      <HowIcon size={13} /> {r.howTitle}
                    </span>
                  </div>
                  <p className="mt-2 text-stone-300">{r.howText}</p>

                  <ul className="my-4 grid flex-1 content-start gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {r.perks.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-stone-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-amber-500" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-fit items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                        r.featured
                          ? 'gold-gradient text-white shadow-lg'
                          : 'border border-amber-500/40 bg-stone-800 text-amber-300 hover:bg-stone-800'
                      }`}
                    >
                      <ExternalLink size={16} /> {how.cta}
                    </a>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

