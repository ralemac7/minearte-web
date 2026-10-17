import { motion } from 'framer-motion'
import { MessageCircle, Headphones, Megaphone, Users } from 'lucide-react'
import { SERVER } from '../data/config'
import VoxelWumpus from './VoxelWumpus'

const PERKS = [
  { icon: Headphones, text: 'Soporte eficiente' },
  { icon: Megaphone, text: 'Noticias y sorteos' },
  { icon: Users, text: 'Comunidad activa' },
]

export default function DiscordCard() {
  return (
    <section className="px-4 pb-16 pt-6 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        className="glass-card relative mx-auto grid max-w-7xl items-center gap-6 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-2 lg:p-14"
      >
        {/* decoración */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: 'radial-gradient(rgba(180,120,20,.14) 2px, transparent 2px)',
              backgroundSize: '22px 22px',
            }}
          />
        </div>

        <div className="relative order-2 text-center lg:order-1 lg:text-left">
          <span className="badge">Comunidad</span>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-5xl">
            Únete a nuestra <span className="gold-text">Comunidad</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-stone-600 lg:mx-0">
            Conoce jugadores, recibe soporte y entérate antes que nadie de eventos, sorteos y novedades.
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
            {PERKS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 font-semibold text-stone-700">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-500">
                  <Icon size={16} />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <a
            href={SERVER.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl gold-gradient px-8 py-4 text-lg font-extrabold text-white shadow-xl shadow-amber-500/30 transition hover:-translate-y-1 hover:bg-amber-600 hover:shadow-2xl hover:shadow-amber-500/40"
          >
            <MessageCircle size={22} /> Entrar al Discord
          </a>
        </div>

        <div className="relative order-1 flex justify-center lg:order-2">
          <div aria-hidden className="absolute bottom-4 h-10 w-56 rounded-[50%] bg-stone-900/15 blur-xl" />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <VoxelWumpus className="h-60 w-auto sm:h-72 lg:h-96" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}


