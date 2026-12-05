import { price } from '../../lib/shopFormat'

export default function Cart({ basket, busy, onRemove, onCheckout }) {
  const items = basket?.packages ?? []

  return (
    <aside className="border-b-4 border-black bg-carbon-800 p-5">
      <h3 className="text-2xl text-humo-50">Tu carrito</h3>

      {items.length === 0 ? (
        <p className="mt-3 text-humo-300">Todavía no has añadido nada.</p>
      ) : (
        <ul className="mt-3 divide-y divide-carbon-700 border-y border-carbon-700">
          {items.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-3 py-3">
              <div>
                <p className="font-bold text-humo-50">{item.name}</p>
                <p className="text-sm text-humo-300">
                  {item.in_basket.quantity} × {price(item.in_basket.price, basket.currency)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                disabled={busy === item.id}
                className="shrink-0 text-sm font-bold text-naranja-300 underline underline-offset-4 disabled:opacity-60"
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 flex justify-between text-xl font-bold text-humo-50">
        <span>Total</span>
        <span>{price(basket?.total_price, basket?.currency)}</span>
      </p>
      <button
        type="button"
        onClick={onCheckout}
        disabled={items.length === 0 || busy !== null}
        className="btn-principal mt-4 w-full disabled:opacity-60"
      >
        Pagar
      </button>
      <p className="mt-3 text-sm text-humo-300">
        Pagos procesados por Tebex.{' '}
        <a href="/legal/" className="underline underline-offset-4 hover:text-naranja-300">
          Condiciones y reembolsos
        </a>
      </p>
    </aside>
  )
}
