import DiscordIcon from './DiscordIcon'
import { SERVER } from '../data/config'
import VoxelWumpus from './VoxelWumpus'

// Una sola frase grande y la acción
export default function DiscordCard() {
  return (
    <section className="bg-carbon-900 px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <h2 className="text-4xl leading-tight text-humo-50 sm:text-6xl">Únete a nuestra Comunidad</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-humo-300 lg:mx-0">
            Conoce jugadores, recibe soporte y entérate antes que nadie de eventos, sorteos y novedades.
          </p>
          <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal mt-8 text-lg">
            <DiscordIcon size={22} /> Entrar al Discord
          </a>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <VoxelWumpus className="h-56 w-auto sm:h-72" />
        </div>
      </div>
    </section>
  )
}
