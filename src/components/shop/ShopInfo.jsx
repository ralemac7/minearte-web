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

function Block({ title, body }) {
  return (
    <div className="min-w-0 md:flex-1">
      <h3 className="text-[32px] leading-tight text-[#ffd54a]">{title}</h3>
      <p className="mt-3 text-lg leading-relaxed text-humo-300">{body}</p>
    </div>
  )
}

// personajes decorativos: los dos ocupan una columna del mismo ancho, así los textos miden igual
function Character({ src, className }) {
  return (
    <div className="flex shrink-0 justify-center md:w-60">
      <img src={src} alt="" loading="lazy" className={`w-auto ${className}`} />
    </div>
  )
}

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

      <div className="mt-14 space-y-14 text-center md:text-left">
        <section className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
          {/* esta imagen lleva los interrogantes encima: más alta para que el muñeco mida como el otro */}
          <Character src="/tienda/personaje-dudas.webp" className="h-[320px] md:h-[390px]" />
          <Block {...BLOCKS[0]} />
        </section>
        {/* en móvil el personaje va encima; en escritorio, a la derecha */}
        <section className="flex flex-col-reverse items-center gap-6 md:flex-row md:gap-10">
          <Block {...BLOCKS[1]} />
          <Character src="/tienda/personaje-hijo-y-loro.webp" className="h-[260px] md:h-[310px]" />
        </section>
        <section>
          <Block {...BLOCKS[2]} />
          <img src="/tienda/pirata-vagoneta-pagos.webp" alt="" loading="lazy" className="mx-auto mt-4 w-full max-w-[600px]" />
        </section>
      </div>
    </div>
  )
}
