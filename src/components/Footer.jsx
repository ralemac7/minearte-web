import { NAV_LINKS, SERVER } from '../data/config'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-amber-200/60 bg-white/60 px-4 py-12 backdrop-blur-md sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/logo.webp" alt="" className="h-11 w-11 object-contain" />
            <span className="text-lg font-extrabold text-stone-900">
              Minearte <span className="gold-text">Survival</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-stone-600">
            Survival Custom para Java y Bedrock en la versión {SERVER.version}.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-amber-500">Navegación</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-amber-500">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-amber-500">Comunidad</h4>
          <ul className="space-y-2 text-sm text-stone-600">
            <li>
              <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-500">
                Discord
              </a>
            </li>
            {SERVER.voteUrl && (
              <li>
                <a href={SERVER.voteUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-500">
                  Votar en 40servidoresmc
                </a>
              </li>
            )}
            {SERVER.twitchUrl && (
              <li>
                <a href={SERVER.twitchUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-500">
                  Twitch
                </a>
              </li>
            )}
            <li className="font-mono text-xs">{SERVER.javaIp}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-amber-200/60 pt-6 text-center text-xs text-stone-500">
        <p>© {new Date().getFullYear()} Minearte Survival. Todos los derechos reservados.</p>
        <p className="mt-1">
          No es un producto oficial de Minecraft ni está asociado o aprobado por Mojang o Microsoft.
        </p>
      </div>
    </footer>
  )
}



