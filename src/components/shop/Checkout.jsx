// Checkout embebido con Tebex.js (render en lugar de launch, para no salir de la web)
import { useEffect, useRef, useState } from 'react'

const SCRIPT = 'https://js.tebex.io/v/1.js'
let loading
const handlers = {} // los listeners de Tebex.js se registran una sola vez

function loadTebex() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = SCRIPT
      script.onload = () => {
        window.Tebex.checkout.on('payment:complete', () => handlers.complete?.())
        window.Tebex.checkout.on('payment:error', () => handlers.error?.())
        resolve(window.Tebex)
      }
      script.onerror = () => {
        loading = null
        script.remove()
        reject(new Error('No se ha podido cargar el pago de Tebex. Desactiva bloqueadores e inténtalo de nuevo.'))
      }
      document.head.appendChild(script)
    })
  }
  return loading
}

export default function Checkout({ ident, onComplete, onCancel }) {
  const box = useRef(null)
  const [error, setError] = useState('')

  handlers.complete = onComplete
  handlers.error = () => setError('El pago no se ha podido completar. Revisa los datos o prueba otro método.')

  useEffect(() => {
    let alive = true
    loadTebex()
      .then((Tebex) => {
        const el = box.current
        if (!alive || !el) return
        el.replaceChildren()
        Tebex.checkout.init({
          ident,
          locale: 'es_ES',
          theme: 'dark',
          colors: [
            { name: 'primary', color: '#FF7A00' },
            { name: 'secondary', color: '#2b2f35' },
          ],
        })
        Tebex.checkout.render(el, el.clientWidth, 700, false)
      })
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [ident])

  return (
    <div className="border-b-4 border-black bg-carbon-800 p-3 sm:p-6">
      {error && (
        <p role="alert" className="mb-4 border-l-4 border-lava pl-3 text-humo-100">
          {error}
        </p>
      )}
      <div ref={box} className="min-h-[700px] w-full overflow-hidden" />
      <button type="button" onClick={onCancel} className="btn-secundario mt-4">
        Cancelar y volver a la tienda
      </button>
    </div>
  )
}
