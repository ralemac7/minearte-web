import { useMemo, useRef, useState } from 'react'
import { useDescription } from '../../hooks/useDescription'
import { cleanHtml, price } from '../../lib/shopFormat'

const FIELD =
  'mt-1 w-full rounded-control border border-carbon-700 bg-carbon-950 px-3 py-2 text-humo-50 focus:border-naranja-400 focus:outline-none'

function Picture({ pkg, className }) {
  return (
    <span className={`flex items-center justify-center bg-carbon-700 ${className}`}>
      {pkg.image ? (
        <img src={pkg.image} alt="" loading="lazy" className="h-full w-full object-contain p-4" />
      ) : (
        <img src="/logo.webp" alt="" className="h-24 w-24 object-contain opacity-60" />
      )}
    </span>
  )
}

// Tarjeta del package: al pulsarla se abre el detalle con la descripción completa
export default function PackageCard({ pkg, inCart, busy, onAdd }) {
  const dialog = useRef(null)
  const [values, setValues] = useState({})
  const html = useMemo(() => cleanHtml(pkg.description), [pkg.description])
  const variables = pkg.variables ?? []
  // con apartados (títulos en la descripción) la ventana se ensancha y el texto va en dos columnas
  const sections = html.includes('<h4')
  // las imágenes verticales van en una columna a la izquierda del texto; las apaisadas, a lo ancho
  const { intro, wide, tall, rest, hasImages } = useDescription(html)
  const long = sections || hasImages
  // apaisadas: como mucho 700 px, alineadas a la izquierda y sin deformarse
  const images = '[&_img]:block [&_img]:h-auto [&_img]:max-w-[min(100%,700px)]'
  const links = '[&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-[square] [&_ul]:pl-5 [&_ul]:marker:text-naranja-400'
  const locked = inCart && pkg.disable_quantity
  const label = busy === pkg.id ? 'Añadiendo…' : locked ? 'En el carrito' : 'Añadir al carrito'

  const open = () => {
    dialog.current.showModal()
    dialog.current.scrollTop = 0 // el foco cae en el botón de abajo y la abría desplazada
  }
  const close = () => dialog.current.close()

  const submit = (event) => {
    event.preventDefault()
    close()
    onAdd(pkg, variables.length ? values : undefined)
  }

  return (
    <article className="flex flex-col border-b-4 border-black bg-carbon-800">
      <button type="button" onClick={open} aria-haspopup="dialog" className="group flex flex-1 flex-col text-left">
        <Picture pkg={pkg} className="h-44 w-full" />
        <span className="block p-6 pb-0">
          <span className="block font-display text-2xl font-black text-humo-50 group-hover:text-naranja-300">
            {pkg.name}
          </span>
          <span className="mt-2 block text-2xl font-bold text-naranja-400">{price(pkg.total_price, pkg.currency)}</span>
          <span className="mt-2 block text-sm font-bold text-humo-300 underline underline-offset-4">Ver detalles</span>
        </span>
      </button>

      <div className="p-6">
        <button
          type="button"
          onClick={() => (variables.length ? open() : onAdd(pkg))}
          disabled={busy === pkg.id || locked}
          className="btn-principal w-full disabled:opacity-60"
        >
          {label}
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={pkg.name}
        // pulsar fuera del contenido cierra la ventana
        onClick={(e) => e.target === dialog.current && close()}
        className={`${long ? 'w-[min(94vw,76rem)] max-h-[96vh]' : 'w-[min(92vw,34rem)]'} border-b-4 border-naranja-400 bg-carbon-800 p-0 text-humo-200 backdrop:bg-black/75`}
      >
        <form onSubmit={submit}>
          {!long && <Picture pkg={pkg} className="h-48 w-full" />}
          <div className={long ? 'p-5' : 'p-6'}>
            {/* en la ventana ancha la imagen va junto al nombre para ahorrar altura */}
            <div className="flex items-center gap-4">
              {long && <Picture pkg={pkg} className="h-20 w-20 shrink-0 [&>img]:!p-2" />}
              <div>
                <h3 className="text-3xl text-humo-50">{pkg.name}</h3>
                <p className="mt-1 text-2xl font-bold text-naranja-400">{price(pkg.total_price, pkg.currency)}</p>
              </div>
            </div>
            {tall ? (
              <div className={`mt-4 space-y-3 break-words leading-relaxed text-humo-300 ${links}`}>
                <div dangerouslySetInnerHTML={{ __html: intro }} />
                {wide && <div className={images} dangerouslySetInnerHTML={{ __html: wide }} />}
                <div className="grid items-start gap-6 lg:grid-cols-[20rem_1fr] lg:gap-10">
                  <div className="space-y-2 [&_img]:h-auto [&_img]:max-w-full" dangerouslySetInnerHTML={{ __html: tall }} />
                  <div
                    className="space-y-3 [&>h4]:!mt-4 [&>h4]:text-base [&>h4]:text-humo-50 [&>h4+p]:!mt-1 [&>h4:first-child]:!mt-0 [&_strong]:text-humo-50"
                    dangerouslySetInnerHTML={{ __html: rest }}
                  />
                </div>
              </div>
            ) : (
              <div
                className={`${
                  sections
                    ? 'md:columns-2 md:gap-10 xl:columns-3 [&>h4]:mb-1 [&>h4]:break-after-avoid [&>h4]:text-base [&>h4]:text-humo-50 [&>h4+p]:break-inside-avoid [&>p]:mb-4 [&>p:first-child]:[column-span:all] [&>p:has(img)]:[column-span:all]'
                    : 'space-y-2'
                } mt-4 break-words leading-relaxed text-humo-300 ${images} ${links}`}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            )}

            {variables.map((v) => (
              <label key={v.identifier} className="mt-3 block text-sm text-humo-200">
                {v.description || v.identifier}
                {v.type === 'dropdown' ? (
                  <select required className={FIELD} onChange={(e) => setValues({ ...values, [v.identifier]: e.target.value })}>
                    <option value="">Elige una opción</option>
                    {v.options?.map((o) => (
                      <option key={o.id} value={o.value}>
                        {o.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    type={v.type === 'numeric' ? 'number' : v.type === 'email' ? 'email' : 'text'}
                    className={FIELD}
                    onChange={(e) => setValues({ ...values, [v.identifier]: e.target.value })}
                  />
                )}
              </label>
            ))}

            <div className={`${long ? 'mt-4' : 'mt-6'} flex flex-col gap-3 sm:flex-row`}>
              <button type="submit" disabled={busy === pkg.id || locked} className="btn-principal flex-1 disabled:opacity-60">
                {label}
              </button>
              <button type="button" onClick={close} className="btn-secundario">
                Cerrar
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </article>
  )
}
