import { useEffect } from 'react'
import { SectionTitle } from './Features'
import { SERVER } from '../data/config'

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-naranja-300">
    {children}
  </a>
)

const SECTIONS = [
  {
    title: 'Quién lleva esta web',
    body: (
      <p>
        {SERVER.name} es un servidor de Minecraft. Para cualquier consulta, reclamación o petición sobre tus datos,
        escríbenos a <A href={`mailto:${SERVER.email}`}>{SERVER.email}</A>.
      </p>
    ),
  },
  {
    title: 'Pagos',
    body: (
      <p>
        Los pagos de la tienda los procesa <A href="https://www.tebex.io">Tebex</A>, que actúa como revendedor y vendedor
        de cada compra. Sus condiciones y su política de privacidad se muestran durante el pago. Nosotros no vemos ni
        guardamos los datos de tu tarjeta.
      </p>
    ),
  },
  {
    title: 'Entrega',
    body: (
      <p>
        Las compras son contenido digital para el servidor y se entregan al usuario de Minecraft que indiques. Revisa que
        esté bien escrito antes de pagar. La entrega puede tardar unos minutos; si no te llega, escríbenos con tu usuario
        y el justificante de compra.
      </p>
    ),
  },
  {
    title: 'Reembolsos',
    body: (
      <p>
        Una vez entregada la compra no hay devoluciones, salvo que haya habido un error en el cobro o en la entrega, o
        que la ley exija otra cosa. Al ser contenido digital de entrega inmediata, el derecho de desistimiento puede no
        aplicarse una vez entregado.
      </p>
    ),
  },
  {
    title: 'Normas y sanciones',
    body: (
      <p>
        Comprar un rango no exime de cumplir las normas del servidor. Una sanción por incumplirlas puede impedirte
        disfrutar de lo comprado y no da derecho a devolución, salvo lo que exija la ley.
      </p>
    ),
  },
  {
    title: 'Menores',
    body: <p>Si eres menor de edad, necesitas el permiso de tu padre, madre o tutor antes de comprar.</p>,
  },
  {
    title: 'Tus datos',
    body: (
      <>
        <p>
          Para vender usamos tu nombre de usuario de Minecraft, que se envía a Tebex. Tu navegador guarda ese nombre y el
          identificador de tu carrito; se borran al pulsar «Cambiar de usuario» o al limpiar los datos del navegador.
        </p>
        <p>
          La tienda muestra en público el nombre de usuario de quien más ha aportado en el mes, sin indicar cuánto. Si no
          quieres aparecer, escríbenos al correo de contacto.
        </p>
        <p>
          La web usa servicios externos que reciben datos técnicos como tu dirección IP: GitHub Pages (alojamiento),
          Google Fonts (tipografía), mcsrvstat.us (jugadores conectados), mc-heads.net (imagen de tu personaje), Tebex
          (tienda y pago, que puede usar sus propias cookies) y Cloudflare (formulario de postulaciones y meta de la tienda).
        </p>
        <p>
          Puedes pedir acceder, corregir o borrar tus datos en el correo de contacto, y reclamar ante la{' '}
          <A href="https://www.aepd.es">Agencia Española de Protección de Datos</A>.
        </p>
      </>
    ),
  },
  {
    title: 'Postulaciones de staff',
    body: (
      <>
        <p>
          Si envías una postulación, tus respuestas (nombre, nick de Minecraft, plataforma, edad, país y ciudad,
          tiempo libre, usuario de Discord y todo lo que escribas en el formulario) se publican en un canal privado de
          nuestro Discord que solo ve el equipo del servidor. Las usamos únicamente para valorar tu postulación y, si te
          aceptamos, para contactarte por Discord.
        </p>
        <p>
          El envío pasa por Cloudflare, que lo reenvía a Discord sin guardarlo, y el formulario usa Cloudflare Turnstile
          para frenar bots. No guardamos las postulaciones en ningún otro sitio. Puedes pedir que borremos la tuya en el
          correo de contacto. Si tienes menos de 14 años, necesitas el permiso de tu padre, madre o tutor para enviarla.
        </p>
      </>
    ),
  },
  {
    title: 'Mojang y Microsoft',
    body: <p>No es un producto oficial de Minecraft ni está asociado o aprobado por Mojang o Microsoft.</p>,
  },
]

export default function LegalPage() {
  useEffect(() => {
    document.title = 'Minearte Survival - Legal e info'
  }, [])

  return (
    <section className="px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="Legal e info" subtitle="Lo que conviene saber antes de acceder a nuestra web." />
        <div className="divide-y divide-carbon-700 border-y border-carbon-700">
          {SECTIONS.map((s) => (
            <div key={s.title} className="py-6">
              <h3 className="text-2xl text-humo-50">{s.title}</h3>
              <div className="mt-2 space-y-3 leading-relaxed text-humo-300">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
