import { NAV_LINKS, SERVER } from '../data/config'

export default function Footer() {
  return (
    <footer className="border-t border-carbon-700 bg-carbon-950 px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/logo.webp" alt="" className="h-11 w-11 object-contain" />
            <span className="font-display font-black text-lg text-humo-50">
              Minearte Survival
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-humo-300">
            Survival Custom para Java y Bedrock en la versión {SERVER.version}.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-lg text-humo-50">Navegación</h4>
          <ul className="space-y-2 text-sm text-humo-300">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-naranja-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-lg text-humo-50">Comunidad</h4>
          <ul className="space-y-2 text-sm text-humo-300">
            <li>
              <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="transition hover:text-naranja-300">
                Discord
              </a>
            </li>
            <li>
              <a href="/postulaciones/" className="transition hover:text-naranja-300">
                Postulaciones de staff
              </a>
            </li>
            {SERVER.voteUrl && (
              <li>
                <a href={SERVER.voteUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-naranja-300">
                  Vota por nosotros en 40servidoresMC
                </a>
              </li>
            )}
            {SERVER.twitchUrl && (
              <li>
                <a href={SERVER.twitchUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-naranja-300">
                  Twitch
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-carbon-700 pt-6 text-center text-xs text-humo-400">
        <p className="mb-2">
          <a href="/legal/" className="underline underline-offset-4 hover:text-naranja-300">
            Legal e info
          </a>
        </p>
        <p>© {new Date().getFullYear()} Minearte Survival. Todos los derechos reservados.</p>
        <p className="mt-1">
          No es un producto oficial de Minecraft ni está asociado o aprobado por Mojang o Microsoft.
        </p>
      </div>
    </footer>
  )
}



