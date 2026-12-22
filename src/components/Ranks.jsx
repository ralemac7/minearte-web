import { RANKS, SERVER } from '../data/config'
import { SectionTitle } from './Features'
import TwitchIcon from './TwitchIcon'

// con la tienda cerrada, sus botones salen desactivados
const SHOP_CLOSED = import.meta.env.VITE_SHOP_MAINTENANCE === 'true'

const HOW = {
  vote: { url: () => SERVER.voteUrl, cta: 'Votar en 40servidoresmc' },
  twitch: { url: () => SERVER.twitchUrl, cta: 'Suscribirme en Twitch', short: 'Suscribirse', icon: TwitchIcon },
  shop: { url: () => SERVER.shopUrl, cta: 'Ir a la tienda', short: 'Ir a la tienda' },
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
                {/* cabecera con el nombre del rango, sin dibujos */}
                <h3
                  className={`flex h-28 items-center justify-center text-5xl uppercase ${
                    r.featured ? 'bg-naranja-400 text-carbon-950' : 'bg-carbon-700 text-humo-50'
                  }`}
                >
                  {r.name}
                </h3>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-bold text-humo-50">{r.howTitle}</p>
                  <p className="mt-1 text-humo-300">{r.howText}</p>

                  {r.perks.length > 0 ? (
                    <ul className="my-5 flex-1 list-[square] space-y-1 pl-5 text-humo-300 marker:text-naranja-400">
                      {r.perks.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="my-5 flex-1 text-humo-400">Ventajas disponibles próximamente...</p>
                  )}

                  {/* una sola fila: con dos botones, cada uno ocupa la mitad */}
                  <div className="flex gap-3">
                    {url && r.how === 'shop' && SHOP_CLOSED ? (
                      <button type="button" disabled className="btn-secundario flex-1 cursor-not-allowed !px-2 text-center opacity-50 hover:!text-humo-50">
                        Próximamente
                      </button>
                    ) : url && (
                      <a
                        href={url}
                        target={url.startsWith('/') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className={`${r.how === 'shop' ? 'btn-principal' : 'btn-secundario'} flex-1 !px-2 text-center`}
                      >
                        {also ? how.short : how.cta}
                      </a>
                    )}
                    {also && (
                      <a
                        href={also.url()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secundario flex-1 !px-2 text-center"
                      >
                        {also.icon && <also.icon size={16} />}
                        {also.short}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
