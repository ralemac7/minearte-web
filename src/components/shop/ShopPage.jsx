import { useEffect, useState } from 'react'
import { SectionTitle } from '../Features'
import { SERVER } from '../../data/config'
import { getCategories, TEBEX_TOKEN } from '../../lib/tebex'
import { useShop } from '../../hooks/useShop'
import LoginPanel from './LoginPanel'
import PackageCard from './PackageCard'
import Cart from './Cart'
import Checkout from './Checkout'

// Interruptor de la tienda: VITE_SHOP_MAINTENANCE=true la deja en mantenimiento
const MAINTENANCE = import.meta.env.VITE_SHOP_MAINTENANCE === 'true'
const OPEN = TEBEX_TOKEN && !MAINTENANCE

const initialResult = () => {
  const value = new URLSearchParams(window.location.search).get('pago')
  return value === 'completado' || value === 'cancelado' ? value : null
}

export default function ShopPage() {
  const shop = useShop()
  const [categories, setCategories] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [result, setResult] = useState(initialResult)
  const [paying, setPaying] = useState(false)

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

  return (
    <section className="min-h-screen px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="Tienda" subtitle="Rangos y extras para tu aventura. La entrega se hace en el servidor." />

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
          <div className="border-l-4 border-naranja-400 bg-carbon-800 p-5">
            <h3 className="text-2xl text-humo-50">Tienda en mantenimiento</h3>
            <p className="mt-1 text-humo-300">
              Volvemos pronto. Si tienes alguna duda, pregunta en nuestro{' '}
              <a href={SERVER.discord} className="underline underline-offset-4">
                Discord
              </a>
              .
            </p>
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

        {/* primero el login: los paquetes y el carrito salen después */}
        {OPEN && !paying && !shop.username && (
          <div className="mx-auto max-w-2xl space-y-4">
            <LoginPanel username={null} busy={shop.busy} onLogin={shop.login} />
            {shop.error && (
              <p role="alert" className="border-l-4 border-lava bg-carbon-800 p-4 text-humo-100">
                {shop.error}
              </p>
            )}
          </div>
        )}

        {OPEN && !paying && shop.username && (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
            <div className="space-y-10">
              <LoginPanel username={shop.username} busy={shop.busy} onLogin={shop.login} onLogout={shop.logout} />

              {shop.error && (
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

              {visible.map((category) => (
                <div key={category.id}>
                  <h2 className="mb-4 text-3xl text-humo-50">{category.name}</h2>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {category.packages.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} inCart={inCart.has(pkg.id)} busy={shop.busy} onAdd={add} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:sticky lg:top-24">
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
          </div>
        )}
      </div>
    </section>
  )
}
