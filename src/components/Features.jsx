import { FEATURES } from '../data/config'

export function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`mb-10 max-w-2xl ${className}`}>
      <h2 className="text-3xl leading-tight text-humo-50 sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-humo-300">{subtitle}</p>}
    </div>
  )
}

// Una sola modalidad: una captura grande con sus características debajo
export default function Features() {
  return (
    <section id="caracteristicas" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Un survival que se siente diferente"
          subtitle="Mecánicas pensadas para que tu progreso importe y tu mundo esté siempre a salvo."
        />

        <div className="border-b-4 border-black bg-carbon-800">
          <div className="relative h-72 sm:h-96">
            <img
              src="/survival.webp"
              alt="Paisaje volcánico con aguas termales en Minecraft"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-800 via-carbon-800/20 to-transparent" />
            <h3 className="absolute bottom-4 left-5 text-4xl uppercase text-humo-50 sm:left-8 sm:text-6xl">
              Survival <span className="text-naranja-400">Custom</span>
            </h3>
          </div>

          <dl className="grid gap-x-8 gap-y-8 p-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="border-t-4 border-naranja-400 pt-4">
                <dt className="font-display text-xl font-black text-humo-50">{f.title}</dt>
                <dd className="mt-2 leading-relaxed text-humo-300">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
