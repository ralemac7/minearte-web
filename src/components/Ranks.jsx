import { RANKS, SERVER } from '../data/config'
import { SectionTitle } from './Features'
import { RankArt } from './Art'

const HOW = {
  vote: { url: () => SERVER.voteUrl, cta: 'Votar en 40servidoresmc' },
  twitch: { url: () => SERVER.twitchUrl, cta: 'Suscribirme en Twitch' },
  shop: { url: () => SERVER.shopUrl, cta: 'Ir a la tienda' },
}

export default function Ranks() {
  return (
    <section id="rangos" className="bg-carbon-900 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Consigue tu rango" subtitle="Vota, suscríbete en Twitch o pásate por la tienda." />

        <div className="grid gap-6 lg:grid-cols-3">
          {RANKS.map((r) => {
            const how = HOW[r.how]
            const url = how.url()
            const also = r.also && HOW[r.also]
            return (
              <article
                key={r.name}
                className={`flex flex-col border-b-4 bg-carbon-800 ${r.featured ? 'border-naranja-400' : 'border-black'}`}
              >
                <div className="flex h-36 items-center justify-center bg-carbon-700">
                  <div className="scale-125">
                    <RankArt name={r.name} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className={`text-4xl ${r.featured ? 'text-naranja-400' : 'text-humo-50'}`}>{r.name}</h3>
                  <p className="mt-3 font-bold text-humo-50">{r.howTitle}</p>
                  <p className="mt-1 text-humo-300">{r.howText}</p>

                  <ul className="my-5 flex-1 list-[square] space-y-1 pl-5 text-humo-300 marker:text-naranja-400">
                    {r.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={r.featured ? 'btn-principal' : 'btn-secundario'}
                    >
                      {how.cta}
                    </a>
                  )}
                  {also && (
                    <a href={also.url()} target="_blank" rel="noopener noreferrer" className="btn-secundario mt-3">
                      {also.cta}
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
