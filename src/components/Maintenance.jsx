import DiscordIcon from './DiscordIcon'
import { SERVER } from '../data/config'

// Pantalla de mantenimiento de toda la web (VITE_SITE_MAINTENANCE=true)
export default function Maintenance() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-carbon-950 px-4 py-10 text-center">
      <img src="/logo.webp" alt="Minearte Survival" className="h-48 w-48 object-contain sm:h-60 sm:w-60" />
      <h1 className="mt-6 text-4xl uppercase text-humo-50 sm:text-5xl">En mantenimiento</h1>
      <p className="mt-3 max-w-md text-lg text-humo-300">
        Estamos haciendo cambios en la web. Volvemos pronto; mientras tanto, te contamos todo en Discord.
      </p>
      <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal mt-8">
        <DiscordIcon size={20} /> Unirme al Discord
      </a>
      <p className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-humo-300">
        <a href={SERVER.voteUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Vota por nosotros en 40servidoresMC
        </a>
      </p>
      <p className="mt-4 text-xs text-humo-400">
        No es un producto oficial de Minecraft ni está asociado o aprobado por Mojang o Microsoft.
      </p>
    </main>
  )
}
