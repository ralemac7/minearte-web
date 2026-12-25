import { useEffect, useRef, useState } from 'react'
import { SERVER } from '../../data/config'
import DiscordIcon from '../DiscordIcon'
import { getCategories, TEBEX_TOKEN } from '../../lib/tebex'
import { useShop } from '../../hooks/useShop'
import UserCard from './UserCard'
import ShopInfo from './ShopInfo'
import LoginDialog from './LoginDialog'
import { useInnerScroll } from '../../hooks/useInnerScroll'
import PackageCard from './PackageCard'
import Cart from './Cart'
import Checkout from './Checkout'

// Interruptor de la tienda: VITE_SHOP_MAINTENANCE=true la deja en mantenimiento
const MAINTENANCE = import.meta.env.VITE_SHOP_MAINTENANCE === 'true'
const OPEN = TEBEX_TOKEN && !MAINTENANCE

const initialResult = () => {
  if (typeof window === 'undefined') return null
  const value = new URLSearchParams(window.location.search).get('pago')
  return value === 'completado' || value === 'cancelado' ? value : null
}

export default function ShopPage() {
  const shop = useShop()
  const panel = useRef(null) // columna derecha, con su propio scroll en escritorio
  useInnerScroll(panel)
  const [categories, setCategories] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [result, setResult] = useState(initialResult)
  const [paying, setPaying] = useState(false)
  const [selected, setSelected] = useState(null) // sección elegida
  const [asking, setAsking] = useState(false) // popup de login
  const [opened, setOpened] = useState({}) // categorías desplegadas

  const load = () => {
    setLoadError('')
    getCategories()
      .then(setCategories)
      .catch((err) => setLoadError(err.message))
  }

  useEffect(() => {
    document.title = 'Minearte Survival - Tienda'
    if (OPEN) load()
    if (initialResult()) window.history.replaceState(null, '', '/tienda/')
    if (initialResult() === 'completado') shop.clearBasket()
  }, [])

  const completed = () => {
    setPaying(false)
    setResult('completado')
    shop.clearBasket()
    window.scrollTo({ top: 0 })
  }

  const cancelled = async () => {
    setPaying(false)
    const current = await shop.refresh()
    setResult(current?.complete ? 'completado' : 'cancelado')
    window.scrollTo({ top: 0 })
  }

  const add = (pkg, variables) => {
    setResult(null)
    shop.add(pkg, variables)
  }

  const inCart = new Set(shop.basket?.packages?.map((p) => p.id))
  const visible = (categories ?? []).filter((c) => c.packages?.length)

  // Tebex devuelve las subcategorías sueltas, con su `parent`: aquí se agrupan bajo él
  const byOrder = (x, y) => x.order - y.order
  const menu = (categories ?? [])
    .filter((c) => !c.parent)
    .map((c) => ({ ...c, children: visible.filter((v) => v.parent?.id === c.id).sort(byOrder) }))
    .filter((c) => c.packages?.length || c.children.length)
    .sort(byOrder)

  // sin sección elegida se muestra la información de la tienda
  const current = shop.username ? visible.find((c) => c.id === selected) : null

  const choose = (id) => {
    panel.current?.scrollTo({ top: 0 })
    setSelected(id)
    setResult(null)
    if (!shop.username) setAsking(true)
  }

  const sectionButton = (category) => (
    <button
      key={category.id}
      type="button"
      onClick={() => choose(category.id)}
      aria-pressed={current?.id === category.id}
      className={`${current?.id === category.id ? 'btn-principal' : 'btn-secundario'} w-full !justify-start text-left !py-3 text-lg`}
    >
      {category.name}
    </button>
  )

  return (
    <>
    <section className="min-h-screen px-4 pb-20 pt-24 sm:px-6 lg:min-h-0 lg:pb-6">
      <div className="mx-auto max-w-6xl">
        {result && (
          <div
            role="status"
            className={`mb-8 border-l-4 bg-carbon-800 p-5 ${result === 'completado' ? 'border-palma' : 'border-naranja-400'}`}
          >
            <h3 className="text-2xl text-humo-50">
              {result === 'completado' ? '¡Compra completada!' : 'Compra cancelada'}
            </h3>
            <p className="mt-1 text-humo-300">
              {result === 'completado'
                ? `Gracias por apoyar al servidor. Entra en ${SERVER.javaIp} para recibirla; puede tardar unos minutos.`
                : 'No has completado el pago. Tu carrito sigue aquí por si quieres retomarlo.'}
            </p>
          </div>
        )}

        {MAINTENANCE && (
          <div className="flex min-h-[calc(100svh-11rem)] flex-col items-center justify-center text-center">
            <img src="/logo.webp" alt="" className="h-44 w-44 object-contain sm:h-56 sm:w-56" />
            <h1 className="mt-6 text-4xl uppercase text-humo-50 sm:text-5xl">
              Disponible <span className="text-naranja-400">próximamente</span>
            </h1>
            <p className="mt-3 max-w-md text-lg text-humo-300">
              Estamos preparando la tienda. Los avisos salen en Discord.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={SERVER.discord} target="_blank" rel="noopener noreferrer" className="btn-principal">
                <DiscordIcon size={20} /> Unirme al Discord
              </a>
              <a href="/#inicio" className="btn-secundario">
                Volver a la web
              </a>
            </div>
          </div>
        )}

        {!TEBEX_TOKEN && !MAINTENANCE && (
          <p className="border-l-4 border-naranja-400 bg-carbon-800 p-5 text-humo-200">
            La tienda todavía no está disponible. Pregunta en nuestro{' '}
            <a href={SERVER.discord} className="underline">
              Discord
            </a>
            .
          </p>
        )}

        {OPEN && paying && shop.basket && (
          <Checkout ident={shop.basket.ident} onComplete={completed} onCancel={cancelled} />
        )}

        {/* secciones a la izquierda; a la derecha la información o los paquetes */}
        {OPEN && !paying && (
          <div className="grid items-start gap-6 lg:h-[calc(100vh-7.5rem)] lg:grid-cols-[17rem_1fr] lg:grid-rows-[100%] lg:gap-16">
            {/* en móvil la columna se deshace (contents) para poder mandar el carrito al final */}
            <aside className="contents lg:flex lg:flex-col lg:gap-4 lg:h-full lg:overflow-y-auto lg:[scrollbar-width:none]">
              <UserCard username={shop.username} onLogin={() => setAsking(true)} onLogout={shop.logout} />

              <nav aria-label="Secciones de la tienda" className="flex flex-col gap-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:[scrollbar-width:none]">
                <button
                  type="button"
                  onClick={() => {
                    panel.current?.scrollTo({ top: 0 })
                    setSelected(null)
                  }}
                  aria-pressed={!current}
                  className={`${!current ? 'btn-secundario !border-naranja-400 !text-naranja-300' : 'btn-secundario'} w-full !justify-start text-left !py-3 text-lg`}
                >
                  Bienvenida
                </button>
                {menu.map((group) =>
                  group.children.length ? (
                    // categoría de Tebex con subcategorías: desplegable
                    <div key={group.id} className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setOpened({ ...opened, [group.id]: !opened[group.id] })}
                        aria-expanded={!!opened[group.id]}
                        className="btn-secundario w-full !justify-between text-left !py-3 text-lg"
                      >
                        {group.name}
                        <svg
                          aria-hidden
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          className={`transition-transform ${opened[group.id] ? 'rotate-180' : ''}`}
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                      {opened[group.id] && (
                        <div className="flex flex-col gap-2 border-l-4 border-carbon-700 pl-3">
                          {/* si la categoría tiene paquetes propios, también se puede elegir */}
                          {group.packages?.length > 0 && sectionButton(group)}
                          {group.children.map(sectionButton)}
                        </div>
                      )}
                    </div>
                  ) : (
                    sectionButton(group)
                  ),
                )}
              </nav>

              {shop.username && (
                <div className="order-last lg:order-none lg:shrink-0">
                <Cart
                  basket={shop.basket}
                  busy={shop.busy}
                  onRemove={shop.remove}
                  onCheckout={() => {
                    setResult(null)
                    setPaying(true)
                    window.scrollTo({ top: 0 })
                  }}
                />
                </div>
              )}
            </aside>

            <div ref={panel} className="min-w-0 space-y-8 lg:h-full lg:overflow-y-auto lg:[scrollbar-width:none]">
              {shop.username && shop.error && (
                <p role="alert" className="border-l-4 border-lava bg-carbon-800 p-4 text-humo-100">
                  {shop.error}
                </p>
              )}
              {loadError && (
                <div role="alert" className="border-l-4 border-lava bg-carbon-800 p-4 text-humo-100">
                  <p>{loadError}</p>
                  <button type="button" onClick={load} className="btn-secundario mt-3">
                    Reintentar
                  </button>
                </div>
              )}
              {!categories && !loadError && <p className="text-humo-300">Cargando la tienda…</p>}
              {categories && visible.length === 0 && <p className="text-humo-300">Todavía no hay productos.</p>}

              {current ? (
                <div>
                  <h2 className="mb-4 text-3xl text-humo-50">{current.name}</h2>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {current.packages.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} inCart={inCart.has(pkg.id)} busy={shop.busy} onAdd={add} />
                    ))}
                  </div>
                </div>
              ) : (
                <ShopInfo />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
    <LoginDialog
      open={asking && !shop.username}
      busy={shop.busy}
      error={shop.error}
      onLogin={shop.login}
      onClose={() => {
        setAsking(false)
        if (!shop.username) setSelected(null)
      }}
    />
    </>
  )
}
