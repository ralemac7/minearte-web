import { SERVER } from '../../data/config'
import ShopStats from './ShopStats'

const LINK = 'underline underline-offset-4 hover:text-naranja-300'

const BLOCKS = [
  {
    title: '¿Tienes dudas al comprar?',
    body: (
      <>
        Después de comprar, la entrega puede tardar unos minutos. Entra al servidor con el mismo usuario que pusiste en
        la tienda. Si no te llega, escríbenos por{' '}
        <a href={SERVER.discord} className={LINK}>
          Discord
        </a>{' '}
        con tu usuario y el justificante de compra.
      </>
    ),
  },
  {
    title: '¿Tu hijo juega en Minearte?',
    body: (
      <>
        Los menores necesitan permiso de su padre, madre o tutor para comprar. Queremos una comunidad respetuosa y
        segura; si tienes cualquier duda, escríbenos a{' '}
        <a href={`mailto:${SERVER.email}`} className={LINK}>
          {SERVER.email}
        </a>
        .
      </>
    ),
  },
  {
    title: 'Pagos y reembolsos',
    body: (
      <>
        Todos los pagos se procesan a través de Tebex. No hay reembolsos una vez entregada la compra, salvo error en el
        cobro o en la entrega, o que la ley exija otra cosa.{' '}
        <a href="/legal/" className={LINK}>
          Ver condiciones
        </a>
        .
      </>
    ),
  },
]

// Bienvenida e información de la tienda
export default function ShopInfo() {
  return (
    <div>
      <div>
        <p className="font-bold uppercase tracking-wide text-naranja-400">Bienvenido a la tienda oficial</p>
        <h2 className="mt-1 text-4xl uppercase text-humo-50 sm:text-5xl">{SERVER.name}</h2>
        <p className="mt-6 max-w-2xl text-lg text-humo-300">
          Aquí encontrarás ventajas para disfrutar más del servidor. Lo que se recauda se dedica a mantenerlo y seguir
          mejorándolo.
        </p>
      </div>

      <ShopStats />

      <div className="mt-10 divide-y divide-carbon-700 border-y border-carbon-700">
        {BLOCKS.map((block) => (
          <div key={block.title} className="py-7">
            <h3 className="text-2xl text-humo-50">{block.title}</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-humo-300">{block.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
