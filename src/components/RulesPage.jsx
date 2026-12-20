import { SectionTitle } from './Features'
import { RULES, SERVER } from '../data/config'

export default function RulesPage() {
  return (
    <section className="px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle
          title="Reglas del servidor"
          subtitle="Para que todos disfrutemos del servidor. Al jugar en Minearte aceptas cumplirlas."
        />

        <div className="divide-y divide-carbon-700 border-y border-carbon-700">
          {RULES.map((group) => (
            <div key={group.title} className="py-6">
              <h3 className="text-2xl text-humo-50">{group.title}</h3>
              <ol className="mt-3 space-y-3 leading-relaxed text-humo-300">
                {group.items.map((rule, i) => (
                  <li key={rule} className="flex gap-3">
                    <span aria-hidden className="w-6 shrink-0 font-bold tabular-nums text-naranja-400">
                      {i + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <p className="mt-8 text-humo-300">
          ¿Dudas sobre alguna regla? Pregunta en{' '}
          <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-naranja-300">
            nuestro Discord
          </a>
          .
        </p>
      </div>
    </section>
  )
}
